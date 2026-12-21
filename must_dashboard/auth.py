from __future__ import annotations

import base64
import binascii
import hashlib
import hmac
import logging
import secrets
import threading
import time
import unicodedata
from datetime import datetime, timezone
from typing import Any, Callable

from .config import Settings
from .storage import Storage


LOGGER = logging.getLogger(__name__)

# OWASP Password Storage Cheat Sheet minimum recommended scrypt configuration.
SCRYPT_N = 131072  # 2^17 (~128 MiB RAM)
SCRYPT_R = 8
SCRYPT_P = 1
SCRYPT_DKLEN = 32
SCRYPT_SALT_BYTES = 16
SCRYPT_MAXMEM = 256 * 1024 * 1024

# NIST SP 800-63B friendly length policy (no artificial composition rules).
MIN_PASSWORD_LENGTH = 8
MAX_PASSWORD_LENGTH = 128

COMMON_PASSWORD_BLOCKLIST: frozenset[str] = frozenset({
    "password",
    "password1",
    "password123",
    "12345678",
    "123456789",
    "1234567890",
    "qwerty123",
    "qwertyui",
    "qwertyuiop",
    "admin123",
    "admin1234",
    "administrator",
    "must1234",
    "mustinverter",
    "inverter",
    "inverter123",
    "powerdesk",
    "00000000",
    "11111111",
    "letmein1",
    "welcome1",
    "changeme",
    "passw0rd",
    "iloveyou",
    "solar123",
    "solar1234",
})


class AuthError(RuntimeError):
    """Authentication, password validation, session, or brute-force lockout error."""

    def __init__(
        self,
        message: str,
        status_code: int = 400,
        *,
        code: str = "auth_error",
        details: dict[str, Any] | None = None,
        headers: dict[str, str] | None = None,
    ) -> None:
        super().__init__(message)
        self.status_code = status_code
        self.code = code
        self.details = details or {}
        self.headers = headers or {}


def _iso_from_ts(ts: int) -> str:
    return datetime.fromtimestamp(int(ts), timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z")


def normalize_password(raw: str) -> str:
    if not isinstance(raw, str):
        raise AuthError("Password must be a string", 400, code="invalid_password_format")
    return unicodedata.normalize("NFKC", raw)


def validate_new_password(password: str, confirm_password: str | None = None) -> str:
    norm = normalize_password(password)
    if not norm or not norm.strip():
        raise AuthError("Password cannot be empty", 400, code="password_empty")
    if len(norm) < MIN_PASSWORD_LENGTH:
        raise AuthError(
            f"Password must be at least {MIN_PASSWORD_LENGTH} characters long",
            400,
            code="password_too_short",
            details={"min_length": MIN_PASSWORD_LENGTH},
        )
    if len(norm) > MAX_PASSWORD_LENGTH:
        raise AuthError(
            f"Password must not exceed {MAX_PASSWORD_LENGTH} characters",
            400,
            code="password_too_long",
            details={"max_length": MAX_PASSWORD_LENGTH},
        )
    if len(set(norm)) < 2:
        raise AuthError(
            "Password must contain at least two distinct characters",
            400,
            code="password_too_simple",
        )
    if norm.strip().lower() in COMMON_PASSWORD_BLOCKLIST:
        raise AuthError(
            "This password is too common or predictable; choose a stronger passphrase",
            400,
            code="password_common",
        )
    if confirm_password is not None:
        confirm_norm = normalize_password(confirm_password)
        if not hmac.compare_digest(norm.encode("utf-8"), confirm_norm.encode("utf-8")):
            raise AuthError("Passwords do not match", 400, code="password_mismatch")
    return norm


def hash_password(
    password: str,
    *,
    n: int = SCRYPT_N,
    r: int = SCRYPT_R,
    p: int = SCRYPT_P,
) -> str:
    norm = normalize_password(password)
    salt = secrets.token_bytes(SCRYPT_SALT_BYTES)
    maxmem = max(SCRYPT_MAXMEM, 128 * r * n * 2)
    derived = hashlib.scrypt(
        norm.encode("utf-8"),
        salt=salt,
        n=n,
        r=r,
        p=p,
        maxmem=maxmem,
        dklen=SCRYPT_DKLEN,
    )
    salt_b64 = base64.b64encode(salt).decode("ascii")
    dk_b64 = base64.b64encode(derived).decode("ascii")
    return f"scrypt$n={n}$r={r}$p={p}${salt_b64}${dk_b64}"


def _is_power_of_two(value: int) -> bool:
    return value > 0 and (value & (value - 1)) == 0


def verify_password(password: str, encoded_hash: str) -> bool:
    if not isinstance(password, str) or not isinstance(encoded_hash, str):
        return False
    parts = encoded_hash.strip().split("$")
    if len(parts) != 6 or parts[0] != "scrypt":
        return False
    try:
        n_key, n_val = parts[1].split("=", 1)
        r_key, r_val = parts[2].split("=", 1)
        p_key, p_val = parts[3].split("=", 1)
        if (n_key, r_key, p_key) != ("n", "r", "p"):
            return False
        n = int(n_val)
        r = int(r_val)
        p = int(p_val)
        if not _is_power_of_two(n) or not (1024 <= n <= 2**20):
            return False
        if not (1 <= r <= 32) or not (1 <= p <= 16):
            return False
        salt = base64.b64decode(parts[4].encode("ascii"), validate=True)
        expected = base64.b64decode(parts[5].encode("ascii"), validate=True)
        if len(salt) < 8 or len(expected) < 16:
            return False
        norm = normalize_password(password)
        maxmem = max(SCRYPT_MAXMEM, 128 * r * n * 2)
        derived = hashlib.scrypt(
            norm.encode("utf-8"),
            salt=salt,
            n=n,
            r=r,
            p=p,
            maxmem=maxmem,
            dklen=len(expected),
        )
    except (ValueError, TypeError, binascii.Error, AuthError, MemoryError):
        return False
    return hmac.compare_digest(derived, expected)


class ControlAuthManager:
    """Password-protected control authentication with SQLite-persisted progressive lockout."""

    def __init__(
        self,
        settings: Settings,
        storage: Storage,
        *,
        clock: Callable[[], float] | None = None,
        scrypt_params: tuple[int, int, int] = (SCRYPT_N, SCRYPT_R, SCRYPT_P),
    ) -> None:
        self.settings = settings
        self.storage = storage
        self._clock = clock or time.time
        self._scrypt_params = scrypt_params
        # Serialize scrypt invocations to prevent memory-amplification DoS on small containers.
        self._hash_lock = threading.Lock()
        self._state_lock = threading.RLock()
        self._session_digest: str | None = None
        self._session_expires_at: float = 0.0

    def _ip_scope(self, client_ip: str) -> str:
        ip = (client_ip or "unknown").strip() or "unknown"
        return f"ip:{ip}"

    def _global_threshold(self) -> int:
        return max(self.settings.auth_max_attempts * 3, 15)

    def _token_digest(self, token: str) -> str:
        return hashlib.sha256(token.encode("utf-8")).hexdigest()

    def is_managed_by_env(self) -> bool:
        return bool(self.settings.control_password_hash.strip())

    def is_configured(self) -> bool:
        return self.is_managed_by_env() or (self.storage.get_control_auth() is not None)

    def active_password_hash(self) -> str | None:
        env_hash = self.settings.control_password_hash.strip()
        if env_hash:
            return env_hash
        record = self.storage.get_control_auth()
        return record["password_hash"] if record else None

    def _hash_password_serialized(self, password: str) -> str:
        n, r, p = self._scrypt_params
        with self._hash_lock:
            return hash_password(password, n=n, r=r, p=p)

    def _verify_password_serialized(self, password: str, encoded_hash: str) -> bool:
        with self._hash_lock:
            return verify_password(password, encoded_hash)

    def lockout_state(self, client_ip: str = "unknown") -> dict[str, Any]:
        now = int(self._clock())
        ip_scope = self._ip_scope(client_ip)
        ip_row = self.storage.get_auth_lockout(ip_scope)
        global_row = self.storage.get_auth_lockout("global")

        active_until = 0
        active_recidivism = False
        for row in (ip_row, global_row):
            if not row:
                continue
            until_ts = int(row["locked_until_ts"])
            if until_ts > now and until_ts > active_until:
                active_until = until_ts
                active_recidivism = int(row["lockout_count"]) >= 2

        if active_until > now:
            return {
                "locked_out": True,
                "retry_after_seconds": active_until - now,
                "locked_until": _iso_from_ts(active_until),
                "recidivism": active_recidivism,
                "attempts_remaining": 0,
            }

        attempts_used = 0
        if ip_row and int(ip_row["first_failed_ts"]) > 0:
            if now - int(ip_row["first_failed_ts"]) <= self.settings.auth_failure_window_seconds:
                attempts_used = int(ip_row["failed_attempts"])

        return {
            "locked_out": False,
            "retry_after_seconds": 0,
            "locked_until": None,
            "recidivism": False,
            "attempts_remaining": max(0, self.settings.auth_max_attempts - attempts_used),
        }

    def _raise_locked(self, state: dict[str, Any]) -> None:
        retry_after = max(1, int(state["retry_after_seconds"]))
        recidivism = bool(state["recidivism"])
        details = {
            "retry_after_seconds": retry_after,
            "locked_until": state["locked_until"],
            "recidivism": recidivism,
        }
        msg = (
            "Repeated failed attempts detected; control unlock is locked for 24 hours"
            if recidivism
            else "Too many failed attempts; control unlock is temporarily locked"
        )
        raise AuthError(
            msg,
            429,
            code="auth_locked",
            details=details,
            headers={"Retry-After": str(retry_after)},
        )

    def _check_not_locked(self, client_ip: str) -> None:
        state = self.lockout_state(client_ip)
        if state["locked_out"]:
            self._raise_locked(state)

    def _update_scope_failure(self, scope_key: str, threshold: int, now: int) -> dict[str, Any]:
        row = self.storage.get_auth_lockout(scope_key)
        failed_attempts = int(row["failed_attempts"]) if row else 0
        first_failed_ts = int(row["first_failed_ts"]) if row else 0
        lockout_count = int(row["lockout_count"]) if row else 0
        locked_until_ts = int(row["locked_until_ts"]) if row else 0
        last_lockout_ts = int(row["last_lockout_ts"]) if row else 0

        if (
            lockout_count > 0
            and last_lockout_ts > 0
            and now - last_lockout_ts > self.settings.auth_recidivism_window_seconds
        ):
            lockout_count = 0

        if first_failed_ts == 0 or now - first_failed_ts > self.settings.auth_failure_window_seconds:
            failed_attempts = 1
            first_failed_ts = now
        else:
            failed_attempts += 1

        triggered = False
        recidivism = False
        if failed_attempts >= threshold:
            triggered = True
            recidivism = lockout_count >= 1
            duration = self.settings.auth_recidivism_seconds if recidivism else self.settings.auth_lockout_seconds
            lockout_count += 1
            locked_until_ts = now + duration
            last_lockout_ts = now
            failed_attempts = 0
            first_failed_ts = 0
            LOGGER.warning(
                "Control auth lockout triggered for %s (recidivism=%s, duration=%ss)",
                scope_key,
                recidivism,
                duration,
            )

        self.storage.upsert_auth_lockout(
            scope_key,
            failed_attempts=failed_attempts,
            first_failed_ts=first_failed_ts,
            lockout_count=lockout_count,
            locked_until_ts=locked_until_ts,
            last_lockout_ts=last_lockout_ts,
            updated_ts=now,
        )
        return {
            "triggered": triggered,
            "failed_attempts": failed_attempts,
            "locked_until_ts": locked_until_ts,
            "recidivism": recidivism,
        }

    def _record_failure(self, client_ip: str) -> dict[str, Any]:
        with self._state_lock:
            now = int(self._clock())
            ip_scope = self._ip_scope(client_ip)
            ip_result = self._update_scope_failure(ip_scope, self.settings.auth_max_attempts, now)
            global_result = self._update_scope_failure("global", self._global_threshold(), now)

            if ip_result["triggered"] or global_result["triggered"]:
                locked_state = self.lockout_state(client_ip)
                self._raise_locked(locked_state)

            attempts_remaining = max(0, self.settings.auth_max_attempts - int(ip_result["failed_attempts"]))
            return {"attempts_remaining": attempts_remaining}

    def _record_success(self, client_ip: str) -> None:
        with self._state_lock:
            ip_scope = self._ip_scope(client_ip)
            self.storage.clear_auth_lockout(ip_scope)
            global_row = self.storage.get_auth_lockout("global")
            if global_row:
                now = int(self._clock())
                self.storage.upsert_auth_lockout(
                    "global",
                    failed_attempts=0,
                    first_failed_ts=0,
                    lockout_count=int(global_row["lockout_count"]),
                    locked_until_ts=int(global_row["locked_until_ts"]),
                    last_lockout_ts=int(global_row["last_lockout_ts"]),
                    updated_ts=now,
                )

    def issue_session(self) -> tuple[str, int]:
        token = secrets.token_urlsafe(32)
        ttl = self.settings.write_unlock_ttl
        with self._state_lock:
            self._session_digest = self._token_digest(token)
            self._session_expires_at = self._clock() + ttl
        return token, ttl

    def _is_valid_session_locked(self, token: str | None) -> bool:
        if not self._session_digest:
            return False
        if self._clock() >= self._session_expires_at:
            self._session_digest = None
            self._session_expires_at = 0.0
            return False
        if not token:
            return False
        return hmac.compare_digest(self._token_digest(token), self._session_digest)

    def is_valid_session(self, token: str | None) -> bool:
        with self._state_lock:
            return self._is_valid_session_locked(token)

    def session_remaining_seconds(self, token: str | None) -> int:
        with self._state_lock:
            if not self._is_valid_session_locked(token):
                return 0
            return max(0, int(round(self._session_expires_at - self._clock())))

    def clear_session(self, token: str | None = None, *, force: bool = False) -> None:
        with self._state_lock:
            if self._session_digest and self._clock() < self._session_expires_at and not force:
                if not token or not hmac.compare_digest(self._token_digest(token), self._session_digest):
                    raise AuthError("Invalid control session", 403, code="invalid_session")
            self._session_digest = None
            self._session_expires_at = 0.0

    def status(self, client_ip: str = "unknown") -> dict[str, Any]:
        managed_by_env = self.is_managed_by_env()
        configured = self.is_configured()
        lockout = self.lockout_state(client_ip)
        return {
            "configured": configured,
            "setup_required": not configured,
            "managed_by_env": managed_by_env,
            "requires_setup_token": bool(self.settings.setup_token.strip()) and not configured,
            "min_password_length": MIN_PASSWORD_LENGTH,
            "max_password_length": MAX_PASSWORD_LENGTH,
            "max_attempts": self.settings.auth_max_attempts,
            "lockout_seconds": self.settings.auth_lockout_seconds,
            "recidivism_seconds": self.settings.auth_recidivism_seconds,
            "recidivism_window_seconds": self.settings.auth_recidivism_window_seconds,
            **lockout,
        }

    def setup_password(
        self,
        password: str,
        confirm_password: str,
        *,
        setup_token: str = "",
        client_ip: str = "unknown",
    ) -> None:
        if self.is_configured():
            raise AuthError(
                "Control password is already configured",
                409,
                code="already_configured",
            )
        self._check_not_locked(client_ip)

        expected_token = self.settings.setup_token.strip()
        if expected_token:
            provided = (setup_token or "").strip()
            if not provided or not hmac.compare_digest(provided.encode("utf-8"), expected_token.encode("utf-8")):
                failure = self._record_failure(client_ip)
                raise AuthError(
                    "Invalid setup token",
                    403,
                    code="invalid_setup_token",
                    details=failure,
                )

        valid_password = validate_new_password(password, confirm_password)
        encoded = self._hash_password_serialized(valid_password)
        timestamp = _iso_from_ts(int(self._clock()))
        created = self.storage.create_control_auth_if_empty(encoded, timestamp)
        if not created:
            raise AuthError(
                "Control password is already configured",
                409,
                code="already_configured",
            )
        self._record_success(client_ip)
        LOGGER.info("Control password configured via first-run onboarding")

    def verify_and_issue_session(
        self,
        password: str,
        *,
        client_ip: str = "unknown",
        issue: bool = True,
    ) -> tuple[str | None, int]:
        encoded_hash = self.active_password_hash()
        if not encoded_hash:
            raise AuthError(
                "Control password is not configured yet; complete onboarding setup first",
                403,
                code="password_not_configured",
            )
        self._check_not_locked(client_ip)

        if not isinstance(password, str) or not password or not self._verify_password_serialized(password, encoded_hash):
            failure = self._record_failure(client_ip)
            raise AuthError(
                "Invalid control password",
                401,
                code="invalid_password",
                details=failure,
            )

        self._record_success(client_ip)
        if issue:
            return self.issue_session()
        return None, 0

    def change_password(
        self,
        current_password: str,
        new_password: str,
        confirm_password: str,
        *,
        token: str,
        client_ip: str = "unknown",
    ) -> tuple[str, int]:
        if self.is_managed_by_env():
            raise AuthError(
                "Control password is managed by MUST_CONTROL_PASSWORD_HASH and cannot be changed in the UI",
                409,
                code="managed_by_env",
            )
        if not self.is_valid_session(token):
            raise AuthError(
                "Control session is locked or expired; unlock before changing the password",
                403,
                code="session_locked",
            )
        self._check_not_locked(client_ip)

        encoded_hash = self.active_password_hash()
        if not encoded_hash:
            raise AuthError(
                "Control password is not configured",
                403,
                code="password_not_configured",
            )

        if not isinstance(current_password, str) or not current_password or not self._verify_password_serialized(current_password, encoded_hash):
            failure = self._record_failure(client_ip)
            raise AuthError(
                "Current password is incorrect",
                401,
                code="invalid_password",
                details=failure,
            )

        valid_new = validate_new_password(new_password, confirm_password)
        if hmac.compare_digest(
            normalize_password(current_password).encode("utf-8"),
            valid_new.encode("utf-8"),
        ):
            raise AuthError(
                "New password must differ from the current password",
                400,
                code="password_unchanged",
            )

        new_encoded = self._hash_password_serialized(valid_new)
        timestamp = _iso_from_ts(int(self._clock()))
        self.storage.update_control_auth(new_encoded, timestamp)
        self._record_success(client_ip)
        LOGGER.info("Control password updated by unlocked session")
        return self.issue_session()

    def reset_local_auth(self) -> dict[str, Any]:
        cleared_password = self.storage.clear_control_auth()
        cleared_lockouts = self.storage.clear_all_auth_lockouts()
        self.clear_session(force=True)
        return {
            "password_cleared": cleared_password,
            "lockouts_cleared": cleared_lockouts,
        }

    def clear_lockouts(self) -> int:
        return self.storage.clear_all_auth_lockouts()
