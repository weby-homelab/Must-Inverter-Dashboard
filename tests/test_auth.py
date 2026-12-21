import tempfile
import unittest
from pathlib import Path

from must_dashboard.auth import (
    SCRYPT_N,
    SCRYPT_P,
    SCRYPT_R,
    AuthError,
    ControlAuthManager,
    hash_password,
    validate_new_password,
    verify_password,
)
from must_dashboard.config import Settings
from must_dashboard.storage import Storage


class ManualClock:
    def __init__(self, now: float = 1_800_000_000.0) -> None:
        self.now = now

    def __call__(self) -> float:
        return self.now

    def advance(self, seconds: float) -> None:
        self.now += seconds


def make_settings(
    db_path: Path,
    *,
    control_password_hash: str = "",
    setup_token: str = "",
    auth_max_attempts: int = 5,
    auth_lockout_seconds: int = 1800,
    auth_recidivism_seconds: int = 86400,
    auth_recidivism_window_seconds: int = 604800,
) -> Settings:
    return Settings(
        base_dir=Path("/tmp"),
        public_dir=Path("/tmp"),
        db_path=db_path,
        host="127.0.0.1",
        port=8090,
        serial_port="mock",
        slave_id=4,
        baudrate=19200,
        poll_interval=10,
        sample_interval=60,
        config_interval=300,
        serial_timeout=0.5,
        inter_request_delay=0.0,
        retention_days=30,
        enable_write=True,
        write_unlock_ttl=300,
        write_cooldown=3.0,
        max_writes_per_hour=20,
        control_password_hash=control_password_hash,
        setup_token=setup_token,
        auth_max_attempts=auth_max_attempts,
        auth_lockout_seconds=auth_lockout_seconds,
        auth_recidivism_seconds=auth_recidivism_seconds,
        auth_recidivism_window_seconds=auth_recidivism_window_seconds,
    )


class AuthTests(unittest.TestCase):
    def test_owasp_default_scrypt_hash_and_nfkc_verify(self):
        encoded = hash_password("сонячна енергія 2026")
        self.assertTrue(encoded.startswith(f"scrypt$n={SCRYPT_N}$r={SCRYPT_R}$p={SCRYPT_P}$"))
        self.assertTrue(verify_password("сонячна енергія 2026", encoded))
        self.assertFalse(verify_password("інший пароль 2026", encoded))
        # NFKC equivalence (fullwidth vs ASCII)
        nfkc_hash = hash_password("sunlight2026", n=1024, r=8, p=1)
        self.assertTrue(verify_password("ｓｕｎｌｉｇｈｔ２０２６", nfkc_hash))
        # Reject malformed hashes safely
        self.assertFalse(verify_password("sunlight2026", "not-a-hash"))
        self.assertFalse(verify_password("sunlight2026", "scrypt$n=999$r=8$p=1$aa$bb"))

    def test_nist_password_validation_policy(self):
        # Passphrases with spaces and Unicode are accepted with no forced symbols/case
        self.assertEqual(
            validate_new_password("тихе сонце над дахом", "тихе сонце над дахом"),
            "тихе сонце над дахом",
        )
        # Too short
        with self.assertRaises(AuthError) as ctx:
            validate_new_password("short7", "short7")
        self.assertEqual(ctx.exception.code, "password_too_short")
        # Too long
        long_pw = "a" * 129
        with self.assertRaises(AuthError) as ctx:
            validate_new_password(long_pw, long_pw)
        self.assertEqual(ctx.exception.code, "password_too_long")
        # Single repeated character
        with self.assertRaises(AuthError) as ctx:
            validate_new_password("aaaaaaaaaa", "aaaaaaaaaa")
        self.assertEqual(ctx.exception.code, "password_too_simple")
        # Common/default blocklist
        with self.assertRaises(AuthError) as ctx:
            validate_new_password("password123", "password123")
        self.assertEqual(ctx.exception.code, "password_common")
        # Mismatch
        with self.assertRaises(AuthError) as ctx:
            validate_new_password("valid phrase one", "valid phrase two")
        self.assertEqual(ctx.exception.code, "password_mismatch")

    def test_atomic_onboarding_setup_and_optional_setup_token(self):
        with tempfile.TemporaryDirectory() as directory:
            storage = Storage(Path(directory) / "auth.sqlite3")
            clock = ManualClock()
            settings = make_settings(storage.path, setup_token="init-secret-token")
            auth = ControlAuthManager(settings, storage, clock=clock, scrypt_params=(1024, 8, 1))

            self.assertTrue(auth.status()["setup_required"])
            self.assertTrue(auth.status()["requires_setup_token"])

            # Wrong setup token rejected with 403 and counts toward lockout
            with self.assertRaises(AuthError) as bad_tok:
                auth.setup_password("my solar pass", "my solar pass", setup_token="wrong", client_ip="10.0.0.2")
            self.assertEqual(bad_tok.exception.status_code, 403)
            self.assertEqual(bad_tok.exception.code, "invalid_setup_token")

            # Valid setup succeeds once
            auth.setup_password(
                "my solar pass",
                "my solar pass",
                setup_token="init-secret-token",
                client_ip="10.0.0.2",
            )
            self.assertFalse(auth.status()["setup_required"])
            self.assertTrue(auth.is_configured())

            # Second setup attempt rejected with 409
            with self.assertRaises(AuthError) as dup:
                auth.setup_password(
                    "another pass",
                    "another pass",
                    setup_token="init-secret-token",
                    client_ip="10.0.0.2",
                )
            self.assertEqual(dup.exception.status_code, 409)
            self.assertEqual(dup.exception.code, "already_configured")

    def test_progressive_lockout_30m_persistence_and_24h_recidivism(self):
        with tempfile.TemporaryDirectory() as directory:
            storage = Storage(Path(directory) / "lockout.sqlite3")
            clock = ManualClock()
            settings = make_settings(storage.path)
            auth = ControlAuthManager(settings, storage, clock=clock, scrypt_params=(1024, 8, 1))
            auth.setup_password("battery backup 24v", "battery backup 24v", client_ip="10.0.0.5")

            # First 4 failures return 401 with decreasing attempts_remaining
            for expected_remaining in (4, 3, 2, 1):
                with self.assertRaises(AuthError) as ctx:
                    auth.verify_and_issue_session("wrong-guess", client_ip="10.0.0.5")
                self.assertEqual(ctx.exception.status_code, 401)
                self.assertEqual(ctx.exception.details["attempts_remaining"], expected_remaining)

            # 5th failure triggers 30-minute lockout (1800s)
            with self.assertRaises(AuthError) as lock1:
                auth.verify_and_issue_session("wrong-guess", client_ip="10.0.0.5")
            self.assertEqual(lock1.exception.status_code, 429)
            self.assertEqual(lock1.exception.code, "auth_locked")
            self.assertEqual(lock1.exception.headers["Retry-After"], "1800")
            self.assertFalse(lock1.exception.details["recidivism"])

            # Attempt during lockout stays 429 and does not reset remaining timer
            clock.advance(600)
            with self.assertRaises(AuthError) as still_locked:
                auth.verify_and_issue_session("battery backup 24v", client_ip="10.0.0.5")
            self.assertEqual(still_locked.exception.status_code, 429)
            self.assertEqual(still_locked.exception.headers["Retry-After"], "1200")

            # Lockout persists across a brand-new ControlAuthManager instance on the same DB
            restarted_auth = ControlAuthManager(settings, storage, clock=clock, scrypt_params=(1024, 8, 1))
            state = restarted_auth.lockout_state("10.0.0.5")
            self.assertTrue(state["locked_out"])
            self.assertEqual(state["retry_after_seconds"], 1200)

            # Advance past 30m lockout, then fail 5 more times -> recidivism escalates to 24h (86400s)
            clock.advance(1201)
            for _ in range(4):
                with self.assertRaises(AuthError) as ctx:
                    restarted_auth.verify_and_issue_session("wrong-again", client_ip="10.0.0.5")
                self.assertEqual(ctx.exception.status_code, 401)
            with self.assertRaises(AuthError) as lock2:
                restarted_auth.verify_and_issue_session("wrong-again", client_ip="10.0.0.5")
            self.assertEqual(lock2.exception.status_code, 429)
            self.assertEqual(lock2.exception.headers["Retry-After"], "86400")
            self.assertTrue(lock2.exception.details["recidivism"])

            # After 24h expires, valid password succeeds and clears IP lockout record
            clock.advance(86401)
            token, ttl = restarted_auth.verify_and_issue_session("battery backup 24v", client_ip="10.0.0.5")
            self.assertIsNotNone(token)
            self.assertEqual(ttl, 300)
            self.assertIsNone(storage.get_auth_lockout("ip:10.0.0.5"))

    def test_global_lockout_blocks_rotating_ips_and_escalates(self):
        with tempfile.TemporaryDirectory() as directory:
            storage = Storage(Path(directory) / "global.sqlite3")
            clock = ManualClock()
            settings = make_settings(storage.path)
            auth = ControlAuthManager(settings, storage, clock=clock, scrypt_params=(1024, 8, 1))
            auth.setup_password("inverter guard 2026", "inverter guard 2026", client_ip="10.0.0.1")

            # 14 failures spread across rotating IPs stay below per-IP (5) and global (15)
            for i in range(14):
                ip = f"10.0.1.{i}"
                with self.assertRaises(AuthError) as ctx:
                    auth.verify_and_issue_session("bad", client_ip=ip)
                self.assertEqual(ctx.exception.status_code, 401)

            # 15th failure triggers global 30m lockout
            with self.assertRaises(AuthError) as glock1:
                auth.verify_and_issue_session("bad", client_ip="10.0.1.99")
            self.assertEqual(glock1.exception.status_code, 429)
            self.assertEqual(glock1.exception.headers["Retry-After"], "1800")

            # Another fresh IP is also blocked during global lockout
            with self.assertRaises(AuthError) as glock_fresh:
                auth.verify_and_issue_session("inverter guard 2026", client_ip="10.0.2.1")
            self.assertEqual(glock_fresh.exception.status_code, 429)

            # After 30m, 15 more distributed failures trigger 24h recidivism
            clock.advance(1801)
            for i in range(14):
                with self.assertRaises(AuthError) as ctx:
                    auth.verify_and_issue_session("bad", client_ip=f"10.0.3.{i}")
                self.assertEqual(ctx.exception.status_code, 401)
            with self.assertRaises(AuthError) as glock2:
                auth.verify_and_issue_session("bad", client_ip="10.0.3.99")
            self.assertEqual(glock2.exception.status_code, 429)
            self.assertEqual(glock2.exception.headers["Retry-After"], "86400")
            self.assertTrue(glock2.exception.details["recidivism"])

    def test_change_password_rotates_session_and_env_override(self):
        with tempfile.TemporaryDirectory() as directory:
            storage = Storage(Path(directory) / "change.sqlite3")
            clock = ManualClock()
            settings = make_settings(storage.path)
            auth = ControlAuthManager(settings, storage, clock=clock, scrypt_params=(1024, 8, 1))
            auth.setup_password("initial strong pass", "initial strong pass", client_ip="127.0.0.1")

            old_token, _ = auth.verify_and_issue_session("initial strong pass", client_ip="127.0.0.1")
            self.assertTrue(auth.is_valid_session(old_token))

            # Reject reusing current password
            with self.assertRaises(AuthError) as same_ctx:
                auth.change_password(
                    "initial strong pass",
                    "initial strong pass",
                    "initial strong pass",
                    token=old_token,
                    client_ip="127.0.0.1",
                )
            self.assertEqual(same_ctx.exception.code, "password_unchanged")

            # Change password rotates session token
            new_token, _ = auth.change_password(
                "initial strong pass",
                "updated strong pass",
                "updated strong pass",
                token=old_token,
                client_ip="127.0.0.1",
            )
            self.assertNotEqual(old_token, new_token)
            self.assertFalse(auth.is_valid_session(old_token))
            self.assertTrue(auth.is_valid_session(new_token))

            # Local reset clears password and lockouts
            reset = auth.reset_local_auth()
            self.assertTrue(reset["password_cleared"])
            self.assertTrue(auth.status()["setup_required"])

            # Env hash override marks managed_by_env and blocks setup/change
            env_hash = hash_password("env managed secret", n=1024, r=8, p=1)
            env_settings = make_settings(storage.path, control_password_hash=env_hash)
            env_auth = ControlAuthManager(env_settings, storage, clock=clock, scrypt_params=(1024, 8, 1))
            self.assertTrue(env_auth.status()["managed_by_env"])
            self.assertFalse(env_auth.status()["setup_required"])
            env_tok, _ = env_auth.verify_and_issue_session("env managed secret", client_ip="127.0.0.1")
            with self.assertRaises(AuthError) as managed_ctx:
                env_auth.change_password(
                    "env managed secret",
                    "new secret pass",
                    "new secret pass",
                    token=env_tok,
                    client_ip="127.0.0.1",
                )
            self.assertEqual(managed_ctx.exception.code, "managed_by_env")


if __name__ == "__main__":
    unittest.main()
