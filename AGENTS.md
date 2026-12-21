# AGENTS.md — MUST Power Desk

Universal installation, operations, and contributor guide for AI coding agents
(Claude Code, Codex, OpenCode, Cursor, GitHub Copilot, Windsurf, Antigravity).

> **Repository:** `https://github.com/weby-homelab/Must-Inverter-Dashboard`
> **Current release:** `v0.4.1`
> **Live-validated hardware:** MUST `PV18-3224 VPM II` (firmware family `PV1800`, 24V, `19200 8N1`, slave ID `4`, USB CH340 `1a86:7523`)
> **Languages:** Ukrainian (`uk`) and English (`en`) UI; 3 styles (`CLASSIC`, `CARBON`, `SOLAR`) × 2 modes (`DARK`, `LIGHT`)

---

## 1. Project Identity & Hard Constraints

- **Runtime:** Python 3.10+ (stdlib HTTP server, stdlib `sqlite3`, stdlib `hashlib.scrypt`).
- **Single pip dependency:** `pyserial>=3.5` (in `requirements.txt`). Do **not** add external Python packages, Node bundlers, or CSS/JS CDNs.
- **Static UI:** `public/index.html`, `public/styles.css`, `public/app.js`, `public/favicon.svg`.
- **Strict CSP invariant:** `public/index.html` must have **zero inline `style=` attributes** and zero inline `<script>` tags (`style-src 'self'`). `tests/test_http.py` enforces this.
- **Session security invariant:** Never store control session tokens in `sessionStorage` or `localStorage`, and never return raw tokens in JSON responses. Sessions use `HttpOnly; SameSite=Strict; Path=/api/control` cookies backed by server-side SHA-256 digests.
- **Unauthenticated read endpoints:** Keep `GET /api/current`, `/api/health`, `/healthz`, `/api/events`, `/api/history`, `/api/summary`, and `/api/outages` unauthenticated so monitoring tools and heartbeat scripts work without sessions.

---

## 2. Mandatory Safety Rules When Installing for a User

1. **Network binding:** Never set `MUST_DASH_HOST=0.0.0.0` on an Internet-exposed interface. Default to `127.0.0.1` for local-only access or the node's Tailscale IPv4 (`100.x.y.z`) for private tailnet access. Use `0.0.0.0` inside Docker **only** when the host firewall/LAN/Tailscale isolates port `8090`.
2. **Never invent or hardcode control passwords:** Leave `MUST_ENABLE_WRITE=true` with no password pre-set so the owner creates their own password through the first-run onboarding wizard in the browser.
   - If the user wants strict **Read-Only** mode, set `MUST_ENABLE_WRITE=false`.
   - For unattended deployments on a shared network, optionally set `MUST_SETUP_TOKEN=<one-time-token>` or pre-provision `MUST_CONTROL_PASSWORD_HASH` via `python3 main.py --hash-password`.
3. **Never send live Modbus `Function 06` write commands** during installation or testing. Use the mocked `unittest` suite exclusively.
4. **Never commit or print secrets:** Keep `.env` chmod `0600` (Docker) or `0640` (systemd with group `mustdash`). Exclude `.env` and `data/*.sqlite3` from Git.
5. **Preserve existing SQLite data:** Never delete or overwrite `data/inverter.sqlite3` during upgrades. Always create an online backup first (`sqlite3.Connection.backup()`).
6. **Memory floor for OWASP `scrypt`:** Password hashing uses `scrypt` (`N=131072, r=8, p=1`, ~128 MiB RAM serialized under a lock). Allocate **at least `256M` RAM** (recommended `320M–512M` on shared containers) for Docker/LXC.

---

## 3. Deterministic Installation Playbooks

### Playbook 1 — One-Command Linux Installation (Debian / Ubuntu / Raspberry Pi OS)

Recommended for bare-metal Linux hosts and Raspberry Pi with USB access:

```bash
sudo apt-get update && sudo apt-get install -y ca-certificates curl
curl -fsSL https://raw.githubusercontent.com/weby-homelab/Must-Inverter-Dashboard/v0.4.1/install.sh | sudo bash
```

What `install.sh` does:
- Installs `ca-certificates`, `curl`, `git`, `python3`, `python3-venv`, `python3-pip`, `acl`.
- Clones release tag `v0.4.1` into `/opt/must-inverter-dashboard`.
- Creates non-root system user `mustdash` and adds it to `dialout`.
- Creates `.venv` and installs `requirements.txt` (`pyserial>=3.5`).
- Auto-selects the first `/dev/serial/by-id/*` device when creating `.env` (mode `0640`).
- Installs & starts `deploy/must-inverter-dashboard.service` with systemd hardening (`NoNewPrivileges`, `ProtectSystem=strict`, `DevicePolicy=closed`).
- Runs `python3 -m unittest discover -s tests -v` and waits for `http://127.0.0.1:8090/healthz`.

### Playbook 2 — Manual `venv` + `systemd` Installation

```bash
git clone --branch v0.4.1 --depth 1 https://github.com/weby-homelab/Must-Inverter-Dashboard.git /opt/must-inverter-dashboard
cd /opt/must-inverter-dashboard
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
cp .env.example .env
# Edit .env: confirm MUST_SERIAL_PORT, MUST_SLAVE_ID, MUST_BAUDRATE, MUST_DASH_HOST
.venv/bin/python -m unittest discover -s tests -v

# Create unprivileged service account
sudo useradd --system --user-group --home-dir /opt/must-inverter-dashboard --shell /usr/sbin/nologin mustdash
sudo usermod --append --groups dialout mustdash
sudo install -d -o mustdash -g mustdash -m 0750 /opt/must-inverter-dashboard/data
sudo chown root:mustdash /opt/must-inverter-dashboard/.env
sudo chmod 0640 /opt/must-inverter-dashboard/.env
sudo install -m 0644 deploy/must-inverter-dashboard.service /etc/systemd/system/must-inverter-dashboard.service
sudo systemctl daemon-reload
sudo systemctl enable --now must-inverter-dashboard.service
```

For Tailscale-only access, create `/etc/must-inverter-dashboard.env` (process env overrides `/opt/must-inverter-dashboard/.env`):

```bash
MUST_DASH_HOST=100.x.y.z
```

### Playbook 3 — Hardened Docker & Unprivileged Proxmox LXC

Use `python:3.12-slim-bookworm`, non-root user `appuser` (`1000:1000`) in group `dialout` (`20`), read-only rootfs, and `cap_drop: [ALL]`.

Minimal `Dockerfile`:

```dockerfile
FROM python:3.12-slim-bookworm
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1
WORKDIR /app
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates \
    && rm -rf /var/lib/apt/lists/*
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
RUN groupadd -r -g 1000 appuser \
    && useradd -r -g appuser -u 1000 --no-log-init --no-create-home -d /app -s /sbin/nologin appuser \
    && usermod -aG dialout appuser \
    && mkdir -p /app/data && chown -R appuser:appuser /app && chmod 0750 /app/data
COPY --chown=appuser:appuser main.py .env.example ./
COPY --chown=appuser:appuser must_dashboard ./must_dashboard
COPY --chown=appuser:appuser public ./public
COPY --chown=appuser:appuser tests ./tests
USER appuser
EXPOSE 8090
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
    CMD python3 -c "import json, urllib.request; r = urllib.request.urlopen('http://127.0.0.1:8090/api/health', timeout=4); assert r.status == 200; assert 'status' in json.loads(r.read())" || exit 1
CMD ["python3", "/app/main.py"]
```

Minimal `docker-compose.yml`:

```yaml
services:
  must-inverter-dashboard:
    build: .
    image: local/must-inverter-dashboard:0.4.1
    container_name: must-inverter-dashboard
    restart: unless-stopped
    init: true
    user: "1000:1000"
    group_add: ["20"]
    security_opt: ["no-new-privileges:true"]
    cap_drop: [ALL]
    device_cgroup_rules: ["c 188:* rmw"]
    read_only: true
    tmpfs: ["/tmp:rw,noexec,nosuid,size=32m"]
    ports: ["127.0.0.1:8090:8090"]
    env_file: [.env]
    volumes:
      - ./data:/app/data:rw
      - /etc/ssl/certs:/etc/ssl/certs:ro
      - /dev/must-serial:/dev/must-serial:rw
    deploy:
      resources:
        limits:
          cpus: "1.0"
          memory: 256M
```

**Proxmox Unprivileged LXC USB CH340 Hotplug Pattern (recommended over `pct set --dev0`):**
- `dev0:` breaks LXC boot if the USB cable is disconnected at boot and locks to one minor (`ttyUSB0`).
- Instead, on the Proxmox host:
  1. `/etc/tmpfiles.d/must-inverter.conf`:
     `d /dev/must-serial 0755 100000 100000 -`
  2. `/etc/udev/rules.d/99-must-inverter.rules` + `/usr/local/sbin/must-inverter-udev.sh`: match `ID_VENDOR_ID=="1a86"`, `ID_MODEL_ID=="7523"`, atomically `mknod /dev/must-serial/ttyUSB c $MAJOR $MINOR` with `chmod 0660` and `chown 100000:100020` on `add`/`change`, and `rm -f` on `remove`.
  3. Add to `/etc/pve/lxc/<CTID>.conf`:
     ```conf
     lxc.cgroup2.devices.allow: c 188:* rwm
     lxc.mount.entry: /dev/must-serial dev/must-serial none bind,optional,create=dir 0 0
     ```
  4. In `.env`, set `MUST_SERIAL_PORT=/dev/must-serial/ttyUSB` and `MUST_DB_PATH=/app/data/inverter.sqlite3`.

Note: Use `/api/health` (not `/healthz`) for container `HEALTHCHECK`, because `/healthz` intentionally returns HTTP `503` when the USB cable is temporarily unplugged (`status: "offline"`).

---

## 4. USB Serial Discovery & Troubleshooting Matrix

| Symptom | Check | Fix |
| --- | --- | --- |
| Adapter path unknown | `ls -la /dev/serial/by-id/` and `lsusb` | Use the `/dev/serial/by-id/...` path (survives `ttyUSB0`/`ttyUSB1` renumbering) |
| CH340 (`1a86:7523`) disappears on Ubuntu | `sudo journalctl -k \| grep -i brltty` | `sudo apt-get remove brltty` or disable its udev rule |
| `Permission denied` on serial port | `id mustdash` / `ls -l /dev/ttyUSB*` | `sudo usermod -aG dialout mustdash` and restart service |
| Modbus timeout / CRC errors | Check baudrate & slave ID | MUST PV1800 default is `MUST_BAUDRATE=19200`, `MUST_SLAVE_ID=4`, framing `8N1` |
| `/healthz` returns `503` | `curl -fsS http://127.0.0.1:8090/api/health` | Check `last_error`; `503` means inverter telemetry is `offline` or `stale` |
| Locked out (HTTP `429`, 30m or 24h) | `docker logs` or `journalctl` | Run local recovery: `python3 main.py --clear-lockouts` |
| Forgotten control password | Owner has shell access | Run `python3 main.py --reset-control-auth` and complete onboarding again |

---

## 5. Local CLI Recovery Commands

Run with the same environment / database path as the service (e.g., `docker exec -it must-inverter-dashboard python3 main.py ...` or `/opt/must-inverter-dashboard/.venv/bin/python main.py ...`):

- `python3 main.py --hash-password` — prompts twice and prints `MUST_CONTROL_PASSWORD_HASH=scrypt$...`.
- `python3 main.py --clear-lockouts` — clears all active 30m/24h brute-force lockouts from SQLite.
- `python3 main.py --reset-control-auth` — clears stored control password and all lockouts so first-run onboarding runs again.

---

## 6. Post-Installation Verification Gate

Always run and report the exact output of these checks before claiming installation succeeded:

```bash
python3 -m unittest discover -s tests -v   # Expect: 37/37 OK
python3 -m compileall -q .                 # Expect: exit 0
node --check public/app.js                 # Expect: exit 0 (if Node installed)
curl -fsS http://127.0.0.1:8090/api/health
curl -fsS http://127.0.0.1:8090/api/control/status
```

Expected `/api/control/status` invariants on a fresh install:
- `write_enabled: true` (unless user explicitly requested Read-Only `MUST_ENABLE_WRITE=false`)
- `unlocked: false`
- `auth.setup_required: true`
- `auth.lockout_seconds: 1800`
- `auth.recidivism_seconds: 86400`

Expected `/api/health` when inverter is connected:
- `version: "0.4.1"`
- `status: "online"` (or `"degraded"` if one non-critical register block failed)
- `consecutive_failures: 0`

---

## 7. Codebase Map (for Contributors & Maintenance Agents)

- `main.py` — server entrypoint + CLI flags (`--reset-control-auth`, `--clear-lockouts`, `--hash-password`).
- `must_dashboard/config.py` — `.env` loader and immutable `Settings` dataclass.
- `must_dashboard/modbus.py` — CRC-16 Modbus RTU client (`Function 03` reads, allowlisted `Function 06` writes with read-after-write verify & no-op skip).
- `must_dashboard/decode.py` — register decoding (`PC1600`, `PH1800`, `PV1800`, `PH3000`, `PV3500`), PV1800 decimal energy words, error/warning bitmasks, autonomy estimate.
- `must_dashboard/poller.py` — background poller thread, `EventHub` SSE broadcaster, health state.
- `must_dashboard/storage.py` — SQLite WAL store (`samples`, `config_audit`, `control_auth`, `auth_lockouts`), history buckets, summaries, outage detection.
- `must_dashboard/auth.py` — OWASP `scrypt` hashing, NIST SP 800-63B password validation, SHA-256 session tokens, SQLite progressive lockout (30m → 24h recidivism).
- `must_dashboard/control.py` — allowlisted Tier 1/Tier 2 parameter specs, 24V threshold ordering invariants, presets, cooldown/hourly budget, rollback.
- `must_dashboard/alerts.py` — opt-in Telegram alerts (grid outage/restore debounce, low battery hysteresis, critical faults, offline alerts).
- `must_dashboard/http.py` — stdlib `ThreadingHTTPServer`, REST/SSE API, `HttpOnly; SameSite=Strict` cookies, CSRF (`X-Requested-With`, `Sec-Fetch-Site`, `Origin`, `Referer`), CSP headers.
- `public/` — static vanilla JS/CSS/HTML UI (`CLASSIC`, `CARBON`, `SOLAR` × `DARK`/`LIGHT`, `UKR | ENG`, Canvas charts, onboarding/unlock/change-password/confirm modals).
- `tests/` — 37 mocked unit and HTTP integration tests (no live serial port required).
