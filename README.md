# MUST Power Desk — Self-Hosted MUST Solar Inverter Dashboard (PV1800 / PV18-3224, Modbus RTU)

![Python](https://img.shields.io/badge/Python-3.10%2B-3776AB?style=flat-square&logo=python&logoColor=white)
![Modbus](https://img.shields.io/badge/Modbus-RTU%20Safe%20Control-00A8A8?style=flat-square)
![Auth](https://img.shields.io/badge/Auth-scrypt%20%2B%20Lockout-7C3AED?style=flat-square)
![Status](https://img.shields.io/badge/status-local%20production%20service-FF6B6B?style=flat-square)
[![Docs](https://img.shields.io/badge/Docs-GitHub%20Pages-0F62FE?style=flat-square)](https://weby-homelab.github.io/Must-Inverter-Dashboard/)

**MUST Power Desk** is a lightweight, self-hosted, local-first solar inverter monitoring and password-protected safe control dashboard for **MUST inverters** (`PV18-3224 VPM II` / `PV1800`, `PH1800`, `PC1600`, `PH3000`, `PV3500`) connected via **USB CH340 / RS485 Modbus RTU** on **Linux, Raspberry Pi, Docker, or Proxmox LXC**. It requires only Python 3.10+ and `pyserial>=3.5`, reads live PV, battery, grid, AC output, load, temperature, and accumulated-energy telemetry every 10 seconds, stores time-series history and configuration audit trails in SQLite WAL, streams live updates over Server-Sent Events (SSE), and sends optional Telegram outage alerts. The responsive UI supports Ukrainian and English (`UKR | ENG`) plus 3 distinct UI styles (`CLASSIC`, `CARBON` — IBM/ISA-101 SCADA, `SOLAR` — Apple HIG/Tesla Energy), each with Dark and Light modes.

It is built for home energy monitoring, solar PV visibility, off-grid and backup-power diagnostics, and safe operation of MUST inverter systems. By default (`MUST_ENABLE_WRITE=true`), inverter writes remain locked until you complete the lightweight first-run onboarding wizard to set a control password (OWASP `scrypt`), and every write session is protected by progressive brute-force lockout (30 minutes after 5 failed attempts, escalating to 24 hours on recidivism within 7 days). Setting `MUST_ENABLE_WRITE=false` forces a hard server-side Read-Only mode. When unlocked, changes are restricted to an allowlisted parameter table with UI unlock timers, Before→After diff previews, Hold-to-Confirm interlocks, EEPROM no-op/cooldown protection, and read-after-write verification.

The live-validated device for this release is a **MUST PV18-3224 VPM II**, identified by the firmware as **PV1800**.

> **Українською:** **MUST Power Desk** — легка self-hosted веб-панель для локального моніторингу та захищеного паролем керування сонячними інверторами **MUST PV18-3224 VPM II (`PV1800`)**, `PH1800`, `PC1600`, `PH3000`, `PV3500` через USB CH340 / RS485 (Modbus RTU) на Linux, Raspberry Pi, Docker та Proxmox LXC. Включає графіки в реальному часі (SSE), журнал відключень світла (`/api/outages`), опційні **Telegram-сповіщення** про зникнення/відновлення мережі й низьку напругу АКБ, онбордінг при першому запуску, OWASP `scrypt`-пароль із блокуванням брутфорсингу (30 хв → 24 год при рецидиві) та 3 стилі інтерфейсу (`CLASSIC`, `CARBON`, `SOLAR`) у темному/світлому режимах.

## Table of Contents

- [Dashboard Screenshots](#dashboard-screenshots)
- [Highlights](#highlights)
- [Architecture](#architecture)
- [Supported Inverter Models](#supported-inverter-models)
- [Quick Start & AI-Agent Installation](#quick-start)
- [Configuration](#configuration)
- [Modbus Register Map](#modbus-register-map)
- [History Resolutions](#history-resolutions)
- [API](#api)
- [systemd Deployment & Tailscale](#systemd-deployment)
- [Security Model](#security-model)
- [Frequently Asked Questions (FAQ)](#frequently-asked-questions--часті-питання)
- [Development and Verification](#development-and-verification)
- [Changelog](#changelog)

## Dashboard Screenshots

The gallery shows the live-validated MUST PV18-3224 VPM II / PV1800 dashboard UI (`v0.3.x` screenshots; `v0.4.0` adds first-run onboarding and password-gated control modals) with real-time power flow, grid outage tracking, diagnostics, and the safe control panel.

<table>
  <tr>
    <td colspan="2" align="center">
      <a href="screenshots/Screenshot_MUST_Power_Desk-1.jpg"><img src="screenshots/Screenshot_MUST_Power_Desk-1.jpg" alt="MUST Power Desk hero header and animated SVG power flow schematic" width="100%"></a><br>
      <sub><strong>Hero &amp; Power Flow:</strong> live telemetry header and animated SVG power-flow schematic</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <a href="screenshots/Screenshot_MUST_Power_Desk-2.jpg"><img src="screenshots/Screenshot_MUST_Power_Desk-2.jpg" alt="MUST Power Desk energy flow cards and live operational charts with tooltip" width="100%"></a><br>
      <sub><strong>Energy Flow &amp; Operations:</strong> PV, load, grid outage, battery cards and live charts with tooltip</sub>
    </td>
    <td align="center" width="50%">
      <a href="screenshots/Screenshot_MUST_Power_Desk-3.jpg"><img src="screenshots/Screenshot_MUST_Power_Desk-3.jpg" alt="MUST Power Desk system behavior history chart, range summary, status, and grid outages" width="100%"></a><br>
      <sub><strong>History, Status &amp; Outages:</strong> charted behavior, range summary, system state, and grid outage log</sub>
    </td>
  </tr>
  <tr>
    <td colspan="2" align="center">
      <a href="screenshots/Screenshot_MUST_Power_Desk-4.png"><img src="screenshots/Screenshot_MUST_Power_Desk-4.png" alt="MUST Power Desk AC/DC telemetry details, temperatures, and accumulated energy" width="100%"></a><br>
      <sub><strong>Signal Details:</strong> AC output, DC bus, temperatures, and accumulated kWh counters</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <a href="screenshots/Screenshot_MUST_Power_Desk-5.jpg"><img src="screenshots/Screenshot_MUST_Power_Desk-5.jpg" alt="MUST Power Desk configuration and opt-in safe control with presets, Tier 1, Tier 2, and audit log" width="100%"></a><br>
      <sub><strong>Configuration &amp; Safe Control:</strong> locked-by-default presets, Tier 1/Tier 2 controls, and audit log</sub>
    </td>
    <td align="center" width="50%">
      <a href="screenshots/Screenshot_MUST_Power_Desk-6.jpg"><img src="screenshots/Screenshot_MUST_Power_Desk-6.jpg" alt="MUST Power Desk diagnostics with decoded charger flags and Telegram alert status" width="100%"></a><br>
      <sub><strong>Diagnostics &amp; Alerts:</strong> serial health, decoded charger flags, Telegram status, and raw frames</sub>
    </td>
  </tr>
</table>

## Highlights

- Modbus RTU polling (`Function 03`) with password-protected allowlisted safe write control (`Function 06`, locked until password setup & unlock; set `MUST_ENABLE_WRITE=false` for hard Read-Only mode).
- Lightweight first-run onboarding wizard: quick language (`UKR | ENG`) and style/mode selection (`CLASSIC`, `CARBON`, `SOLAR` × `DARK`/`LIGHT`), plus atomic one-time password creation with optional `MUST_SETUP_TOKEN`.
- OWASP `scrypt` password storage (`N=131072, r=8, p=1`), NIST SP 800-63B passphrase-friendly validation, and SQLite-persisted progressive brute-force lockout (**30 min** after 5 failures / 15 min per IP or 15 globally, **24 h** on recidivism within 7 days).
- Multi-layered control safety: `HttpOnly; SameSite=Strict` session cookie, UI unlock timer, Before→After diff preview, Hold-to-Confirm interlock, Tier 1/Tier 2 guardrails (24V voltage invariants), EEPROM no-op/cooldown/hourly-budget protection, read-after-write verification, SQLite audit log, and one-click rollback.
- Animated SVG power-flow schematic, human-readable `UKR | ENG` decoding of modes and error/warning bitmasks, battery autonomy estimate, and grid outage timeline (`/api/outages`).
- Current telemetry for PV, battery, grid, AC output, load, temperatures, and accumulated counters.
- History resolutions: 1 minute, 30 minutes, hour, day, week, month, and raw samples across 1h, 6h, 24h, 7d, 30d, 1y, and all retained data.
- Operational power-flow, battery-voltage, and temperature charts with a six-hour live browser buffer and touch/pointer tooltips.
- Selected-range summary with estimated energy, extrema, grid availability, and data-gap visibility.
- CSV export and a streaming `/api/events` endpoint.
- Responsive UI with `UKR | ENG` language switching and 3 styles (`CLASSIC`, `CARBON` — IBM/ISA-101 SCADA, `SOLAR` — Apple HIG/Tesla Energy) × 2 modes (`DARK`, `LIGHT`).
- Optional Telegram alerts (`MUST_TELEGRAM_ENABLED`) for grid outages/restoration, low battery voltage, critical faults, and telemetry loss.
- SQLite WAL persistence with a 730-day default retention policy.
- Localhost binding by default, with documented Tailscale-only deployment, and defensive HTTP/systemd security headers.

## Architecture

The application is deliberately small: a Python standard-library HTTP server, a serial poller, a SQLite store, and a static browser UI.

```mermaid
flowchart LR
    operator([Operator]):::actor -->|HTTP| ui

    subgraph host["Local host"]
        ui["MUST Power Desk UI<br/>UKR | ENG · 3 Styles × 2 Modes<br/>Onboarding + Safe Control"]:::ui
        api["Python HTTP API<br/>HTTP / SSE · scrypt Auth<br/>127.0.0.1:8090"]:::api
        poller["Poller &amp; Control<br/>10 s cycle + alerts"]:::poller
        modbus["Modbus RTU client<br/>Fn 03 + guarded Fn 06"]:::modbus
        device[("MUST inverter<br/>supported register map")]:::device
        db[("SQLite WAL<br/>Samples · audit · auth/lockouts<br/>730-day retention")]:::data

        ui -->|GET / SSE / Cookie POST| api
        api -->|latest / health / control| poller
        api -->|history / outages / audit| db
        poller -->|validated snapshots| db
        poller --> modbus
        modbus -->|USB CH340<br/>19200 8N1 / slave 4| device
    end

    proxy["Optional reverse proxy<br/>authentication required"]:::proxy -.->|remote exposure| ui
    telegram["Optional Telegram Bot API<br/>outage &amp; safety alerts"]:::proxy
    poller -.->|opt-in alerts| telegram

    classDef actor fill:#FFE66D,stroke:#F59E0B,color:#172033,stroke-width:2px;
    classDef ui fill:#FF4FA3,stroke:#C026D3,color:#FFFFFF,stroke-width:2px;
    classDef api fill:#6C63FF,stroke:#4338CA,color:#FFFFFF,stroke-width:2px;
    classDef poller fill:#00C2A8,stroke:#008F7A,color:#062A2A,stroke-width:2px;
    classDef modbus fill:#38BDF8,stroke:#0284C7,color:#062033,stroke-width:2px;
    classDef device fill:#FF9F43,stroke:#EA580C,color:#321000,stroke-width:2px;
    classDef data fill:#A78BFA,stroke:#7C3AED,color:#1E1038,stroke-width:2px;
    classDef proxy fill:#F472B6,stroke:#DB2777,color:#FFFFFF,stroke-width:2px,stroke-dasharray:5 5;
    linkStyle default stroke:#64748B,stroke-width:2px;
```

The optional reverse proxy is not part of the default deployment. If the dashboard is exposed beyond localhost, add authentication, TLS, rate limiting, and an explicit network policy first. A Tailscale-only bind is documented below as the private-network alternative.

## Supported Inverter Models

Compatibility is protocol-scoped, not a claim that every hardware revision of a product family is identical. The decoder recognizes the following MUST machine types from the identity register block:

| Model family | Identity detection | Compatibility status |
| --- | --- | --- |
| `PC1600` | Machine type code `1600` | Register decoder implemented; hardware not validated in this deployment |
| `PH1800` | Machine type code `1800`, legacy software-version branch | Register decoder implemented; hardware not validated in this deployment |
| `PV1800` | Machine type code `1800`, PV software-version branch | **Live validated** with PV18-3224 VPM II |
| `PH3000` | Machine type code `3000` | Register decoder implemented; hardware not validated in this deployment |
| `PV3500` | Machine type code `3500` | Register decoder implemented; hardware not validated in this deployment |

These are the complete model labels currently recognized by the application code. Other MUST models, rebrands, or firmware revisions may work only if they expose the same addresses, lengths, scaling, signed-value conventions, and response framing. Always validate a new device on an isolated serial connection before relying on the readings.

## Requirements

- Linux with access to the USB serial device.
- Python 3.10 or newer.
- `pyserial` 3.5 or newer.
- A MUST inverter with the compatible register map.

## Quick Start

```bash
git clone https://github.com/weby-homelab/Must-Inverter-Dashboard.git
cd Must-Inverter-Dashboard
python3 -m venv .venv
. .venv/bin/activate
python3 -m pip install -r requirements.txt
cp .env.example .env
python3 -m unittest discover -s tests -v
python3 main.py
```

Open `http://127.0.0.1:8090` in a browser. The default `.env` keeps the service on localhost and uses the stable USB by-id path.

### One-command Linux installation

On Debian or Ubuntu, this command installs the OS prerequisites, clones the pinned release, creates the isolated Python environment, installs `pyserial`, creates the non-root service account, enables systemd, runs the tests, and waits for `/healthz`:

```bash
sudo apt-get update && sudo apt-get install -y ca-certificates curl && curl -fsSL https://raw.githubusercontent.com/weby-homelab/Must-Inverter-Dashboard/v0.4.1/install.sh | sudo bash
```

The installer places the application in `/opt/must-inverter-dashboard`, creates the `mustdash` account with serial access through `dialout`, and starts `must-inverter-dashboard.service`. If a `/dev/serial/by-id/` adapter is present, its first device is selected automatically; otherwise edit `/opt/must-inverter-dashboard/.env` before starting the service. The installer is intended for a clean or previously installer-managed directory and refuses to overwrite a checkout with local changes.

### Install with an AI Agent (Claude Code, Codex, OpenCode, Cursor, Copilot, Antigravity)

This repository ships machine-readable installation and safety playbooks in [`AGENTS.md`](AGENTS.md), [`CLAUDE.md`](CLAUDE.md), and [`llms.txt`](llms.txt) (covering systemd, Raspberry Pi, hardened Docker, and unprivileged Proxmox LXC USB CH340 passthrough). Paste this prompt into your AI agent:

```text
Clone https://github.com/weby-homelab/Must-Inverter-Dashboard (tag v0.4.1), read AGENTS.md and llms.txt first, and install MUST Power Desk on my host following the matching playbook (systemd, Docker, or Proxmox LXC). Do not invent a control password, never send live Modbus Function 06 writes, keep .env chmod 0600/0640, and run the full verification gate.
```

## Configuration

All runtime settings are optional and are documented in `.env.example`:

| Variable | Default | Purpose |
| --- | --- | --- |
| `MUST_DASH_HOST` | `127.0.0.1` | HTTP bind address; use this node's Tailscale IPv4 for tailnet-only access |
| `MUST_DASH_PORT` | `8090` | HTTP port |
| `MUST_SERIAL_PORT` | `/dev/serial/by-id/usb-1a86_USB_Serial-if00-port0` | Stable serial device path |
| `MUST_SLAVE_ID` | `4` | Modbus unit ID |
| `MUST_BAUDRATE` | `19200` | Serial baud rate; framing is 8N1 |
| `MUST_POLL_INTERVAL` | `10` | Telemetry poll interval in seconds |
| `MUST_SAMPLE_INTERVAL` | `60` | Minimum persistence interval in seconds |
| `MUST_CONFIG_INTERVAL` | `300` | Configuration register refresh interval |
| `MUST_SERIAL_TIMEOUT` | `2.5` | Serial response timeout in seconds |
| `MUST_INTER_REQUEST_DELAY` | `0.5` | Delay between Modbus requests |
| `MUST_RETENTION_DAYS` | `730` | SQLite retention window |
| `MUST_DB_PATH` | `data/inverter.sqlite3` | SQLite database path |
| `MUST_ENABLE_WRITE` | `true` | Enables password-gated Modbus Function `06` control; set `false` for hard Read-Only mode |
| `MUST_WRITE_UNLOCK_TTL` | `300` | UI control unlock timeout in seconds |
| `MUST_WRITE_COOLDOWN` | `3.0` | Minimum delay between EEPROM register writes |
| `MUST_MAX_WRITES_PER_HOUR` | `30` | Hourly write budget ceiling |
| `MUST_CONTROL_PASSWORD_HASH` | - | Optional pre-provisioned OWASP `scrypt` hash (`python3 main.py --hash-password`) |
| `MUST_SETUP_TOKEN` | - | Optional one-time token required for first-run onboarding password setup |
| `MUST_AUTH_MAX_ATTEMPTS` | `5` | Failed attempts per IP before lockout (global threshold is `max(3×, 15)`) |
| `MUST_AUTH_FAILURE_WINDOW_SECONDS` | `900` | Observation window for consecutive failed attempts (15 min) |
| `MUST_AUTH_LOCKOUT_SECONDS` | `1800` | Initial brute-force lockout duration (30 min) |
| `MUST_AUTH_RECIDIVISM_SECONDS` | `86400` | Repeat-offense lockout duration (24 hours) |
| `MUST_AUTH_RECIDIVISM_WINDOW_SECONDS` | `604800` | Window during which repeat lockouts escalate to 24h (7 days) |
| `MUST_TRUST_PROXY_HEADERS` | `false` | Trust `X-Forwarded-For` only from loopback/private reverse proxies |
| `MUST_TELEGRAM_ENABLED` | `false` | Opt-in Telegram alerts for outages, low battery, faults |
| `MUST_TELEGRAM_BOT_TOKEN` | - | Telegram bot token (keep only in server `.env`) |
| `MUST_TELEGRAM_CHAT_ID` | - | Target Telegram chat ID |
| `MUST_ALERT_LOW_BATTERY_V` | `24.6` | Low battery alert threshold (V) |
| `MUST_ALERT_COOLDOWN_SECONDS` | `900` | Minimum interval between repeat alerts |

The poller reads the inverter every 10 seconds, while persistence remains rate-limited to one sample per minute. The dashboard receives every successful snapshot over SSE and keeps a six-hour in-browser live buffer for operational charts; the SQLite history remains compact and durable.

## Modbus Register Map

The application polls only the following verified holding-register blocks via Function `03`. Addresses are shown using the device documentation's one-based notation.

| Section | Start | Count | Data |
| --- | ---: | ---: | --- |
| `identity` | `20001` | `16` | Model, serial, hardware/software versions |
| `charger_status` | `15201` | `21` | PV voltage/current/power, charger state, temperatures, accumulated PV energy/time |
| `inverter_status` | `25201` | `79` | AC, grid, load, battery, power, temperatures, accumulated energy counters |
| `charger_config` | `10101` | `24` | Charging parameters (locked until unlocked with password; allowlisted writes) |
| `inverter_config` | `20101` | `44` | Inverter parameters (locked until unlocked with password; allowlisted writes) |

### Allowlisted Writable Registers (Password-Protected Function `06`)

When `MUST_ENABLE_WRITE=true` and a session is unlocked with the control password, only the following allowlisted registers can be modified through `ControlManager` (with no-op skip, cooldown/hourly limits, and read-after-write verification):

| Tier | Register | Parameter | Bounds / Values |
| --- | ---: | --- | --- |
| Tier 1 | `20109` | `energy_use_mode` | `1=SBU`, `2=SUB`, `3=UTI`, `4=SOL` |
| Tier 1 | `20111` | `grid_protect_standard` | `0=APL`, `1=UPS` |
| Tier 1 | `20125` | `grid_max_charger_current_a` | `2.0–60.0 A` (`<= max_combine_charger_current_a`) |
| Tier 1 | `20132` | `max_combine_charger_current_a` | `10.0–60.0 A` |
| Tier 1 | `20142` | `system_setting` bitmask (RMW) | Bits `0x0001..0x0040` (restart, bypass, LCD, buzz flags) |
| Tier 1 | `20143` | `charger_source_priority` | `0=CSO`, `2=SNU`, `3=OSO` |
| Tier 2 | `20127` | `battery_low_voltage_v` | `20.0–26.0 V` (24V system guard) |
| Tier 2 | `20118` | `normal_voltage_point_v` | `21.0–27.0 V` (24V system guard) |
| Tier 2 | `20119` | `start_sell_voltage_point_v` | `24.0–29.0 V` (24V system guard) |
| Tier 2 | `10103` | `float_voltage_v` | `25.0–29.5 V` (24V system guard) |
| Tier 2 | `10104` | `absorption_voltage_v` | `25.5–30.0 V` (24V system guard) |

Tier 2 changes additionally enforce the 24V ordering invariant: `cutoff (20127) < back_to_grid (20118) < back_to_battery (20119) <= float (10103) <= absorption (10104) <= battery_high_limit`.

Every response is framed and CRC-validated before decoding. A failed section is reported as degraded data instead of being silently treated as valid.

PV1800 accumulated counters use decimal high/low words, not a binary 32-bit value: `high * 1000 kWh + low * 0.1 kWh`. The API keeps the existing `*_power_wh` field names and exposes the normalized result in Wh, which the dashboard renders in kWh. Charger registers `15219-15221` are accumulated `day:hour:minute` and are displayed as `D:H:M`.

## History Resolutions

`/api/history` and `/api/export.csv` support these period values:

| Period | Aliases | Behavior |
| --- | --- | --- |
| `raw` | - | Raw samples, limited to the newest 20,000 points |
| `minute` | `1m` | One UTC bucket per minute |
| `30m` | `30min` | UTC buckets starting at minute `00` or `30` |
| `hour` | - | One UTC bucket per hour |
| `day` | - | One UTC bucket per UTC day |
| `week` | - | Monday-based UTC week bucket |
| `month` | - | One UTC bucket per month |

When `period=auto` or no period is supplied, the server selects `minute` for ranges up to 6 hours, `30m` up to 3 days, `day` up to 45 days, `week` up to 180 days, and `month` for longer ranges.

`/api/summary?range=24h` analyzes the raw samples in the selected range. It returns per-metric min/average/max values, sample coverage, gaps, unavailable-grid intervals, and estimated energy. Energy is trapezoid-integrated from persisted power samples; intervals longer than 15 minutes are excluded. The decoded MUST sign convention is used for estimates: negative grid power is import, positive battery power is discharge, and negative battery power is charge. These are estimates and should not replace the inverter's accumulated counters.

The dashboard exposes one-hour and six-hour history ranges in addition to the longer views. Operational charts combine the selected persisted range with the latest six hours of live snapshots and are refreshed every 10 seconds.

## API

| Endpoint | Description |
| --- | --- |
| `GET /api/current` | Latest decoded snapshot and health object |
| `GET /api/health` | Poller status, errors, latency, and SQLite statistics |
| `GET /healthz` | Readiness endpoint; returns `503` when offline or stale |
| `GET /api/history?range=24h&period=minute` | One-minute history |
| `GET /api/history?range=24h&period=30m` | Thirty-minute history |
| `GET /api/history?range=30d&period=day` | Daily aggregation |
| `GET /api/history?range=1y&period=month` | Monthly aggregation |
| `GET /api/history?range=24h&period=raw` | Newest raw samples |
| `GET /api/summary?range=24h` | Quality, extrema, and estimated energy for raw samples |
| `GET /api/outages?range=7d` | Grid outage timeline and total outage duration |
| `GET /api/export.csv?range=30d&period=day` | CSV export for the same history query |
| `GET /api/control/status` | Write enablement, onboarding/auth/lockout state, unlock state, interlocks, allowlist |
| `GET /api/control/audit?limit=50` | Configuration write audit trail |
| `POST /api/control/setup` | Atomic one-time first-run control password setup (optional `MUST_SETUP_TOKEN`) |
| `POST /api/control/unlock` | Verify control password (`scrypt`), enforce 30m/24h lockout (`429`), set `HttpOnly` cookie |
| `POST /api/control/lock` | Invalidate active write session and clear `HttpOnly` session cookie |
| `POST /api/control/change-password` | Verify current password, update `scrypt` hash, and rotate session cookie |
| `POST /api/control/preview` | Validate and compute Before→After diff without writing |
| `POST /api/control/write` | Apply allowlisted changes with Function `06` + verification (requires session cookie) |
| `POST /api/control/preset` | Apply a named safe preset (`fast_charge`, `gentle_charge`, `ups_utility`, `solar_first`) |
| `POST /api/control/rollback` | Restore a previous configuration value from audit history |
| `GET /api/events` | Server-Sent Events for snapshots and health changes |

Example requests:

```bash
curl -fsS http://127.0.0.1:8090/api/health
curl -fsS 'http://127.0.0.1:8090/api/history?range=24h&period=1m'
curl -fsS -OJ 'http://127.0.0.1:8090/api/export.csv?range=30d&period=day'
```

## systemd Deployment

The repository includes `deploy/must-inverter-dashboard.service`. The unit runs as non-root user `mustdash`, adds only the `dialout` group for serial access, and applies systemd filesystem/device hardening. The one-command installer above is the recommended path.

```bash
sudo useradd --system --user-group --home-dir /opt/must-inverter-dashboard --shell /usr/sbin/nologin mustdash
sudo usermod --append --groups dialout mustdash
sudo install -d -o mustdash -g mustdash -m 0750 /opt/must-inverter-dashboard/data
sudo install -o root -g mustdash -m 0640 .env.example /opt/must-inverter-dashboard/.env
sudo install -m 0644 deploy/must-inverter-dashboard.service /etc/systemd/system/must-inverter-dashboard.service
sudo systemctl daemon-reload
sudo systemctl enable --now must-inverter-dashboard.service
systemctl status must-inverter-dashboard.service
journalctl -u must-inverter-dashboard.service -f
```

The default deployment binds only to `127.0.0.1:8090` and grants write access only to `data`. Do not expose the service directly to the Internet.

### Tailscale-only access

Keep the default loopback bind for a local-only deployment. To make the dashboard reachable from the Tailscale network without opening it on public or LAN interfaces, set `MUST_DASH_HOST` in the service environment file to this node's Tailscale IPv4 address (the `100.x.y.z` value from `tailscale ip -4`):

```bash
sudoedit /etc/must-inverter-dashboard.env
# MUST_DASH_HOST=100.x.y.z
sudo chmod 0640 /etc/must-inverter-dashboard.env
sudo systemctl restart must-inverter-dashboard.service
curl -fsS "http://$(tailscale ip -4):8090/healthz"
```

The environment file must be readable by the service account. The unit loads overrides from `/etc/must-inverter-dashboard.env` (process environment takes precedence over `/opt/must-inverter-dashboard/.env`). Do not replace the address with `0.0.0.0`. Verify the listener with `ss -ltnp` and test the health endpoint from another authorized Tailscale peer.

## Security Model

- Write control is password-protected by default (`MUST_ENABLE_WRITE=true`) and remains locked until a password is set via first-run onboarding (or `MUST_CONTROL_PASSWORD_HASH`) and unlocked. Set `MUST_ENABLE_WRITE=false` for a hard server-side Read-Only mode.
- Passwords are validated following NIST SP 800-63B (NFKC normalization, 8–128 chars, passphrase-friendly, common-password blocklist) and stored using OWASP-recommended `scrypt` (`N=131072, r=8, p=1`, random 16-byte salt, constant-time `hmac.compare_digest`, serialized to prevent memory-amplification DoS).
- Progressive brute-force protection is persisted in SQLite (`auth_lockouts`): 5 consecutive failures per IP (or 15 globally across rotating IPs) within 15 minutes trigger a **30-minute lockout** (`HTTP 429` + `Retry-After`). A repeat lockout within 7 days escalates to a **24-hour lockout**.
- Unlock sessions use 256-bit tokens stored server-side as SHA-256 digests and delivered via `HttpOnly; SameSite=Strict; Path=/api/control` cookies (with `; Secure` over HTTPS reverse proxies), rotated on unlock and password change, and never stored in browser `sessionStorage`.
- Local recovery CLI commands (no credentials sent over HTTP):
  - `python3 main.py --hash-password` — generate a `MUST_CONTROL_PASSWORD_HASH` entry.
  - `python3 main.py --clear-lockouts` — clear all active brute-force lockouts from SQLite.
  - `python3 main.py --reset-control-auth` — clear stored password and lockouts so onboarding runs again.
- Only allowlisted `101xx`/`201xx` configuration registers can be written via Function `06`, with range bounds, 24V threshold ordering invariants, no-op skipping, cooldown throttling, and read-after-write verification.
- Control `POST` endpoints enforce `X-Requested-With`, `Sec-Fetch-Site`, `Origin`/`Referer` CSRF protection, an active unlock session cookie, and live telemetry interlocks (`offline`/`stale` blocks writes).
- Monitoring endpoints (`GET /api/current`, `/healthz`, `/api/events`, `/api/history`, `/api/summary`, `/api/outages`) remain unauthenticated for local dashboards and heartbeat scripts.
- The HTTP server defaults to loopback binding; Tailscale exposure binds to the node's Tailscale address, never `0.0.0.0`.
- Responses include CSP (`style-src 'self'`), frame, MIME-sniffing, referrer, permissions, and cross-origin policy headers.
- `.env`, SQLite databases, logs, and Python caches are excluded by `.gitignore`.
- Keep credentials outside the repository and never place tokens in README, source, issues, or release notes.

## Frequently Asked Questions / Часті питання

### Which MUST solar inverter models work with MUST Power Desk?
The **MUST PV18-3224 VPM II** (firmware `PV1800`, 24V, `19200 8N1`, slave ID `4`) is live-validated on hardware. Register decoders are also implemented for `PC1600`, `PH1800`, `PH3000`, and `PV3500` using the same Modbus RTU register map.

### How do I fix USB CH340 (`1a86:7523`) disappearing on Ubuntu or Raspberry Pi?
On Ubuntu, the `brltty` braille daemon sometimes grabs CH340 USB-serial adapters. Check with `sudo journalctl -k | grep -i brltty` and remove `brltty` if unused. Always prefer `/dev/serial/by-id/...` over `/dev/ttyUSB0`, and ensure the service user belongs to the `dialout` group.

### Can I run this in Docker or an unprivileged Proxmox LXC?
Yes. See [`AGENTS.md`](AGENTS.md) Playbook 3 for a hardened non-root `Dockerfile`, `docker-compose.yml` (`read_only: true`, `cap_drop: [ALL]`, `device_cgroup_rules: ["c 188:* rmw"]`, `memory: 256M+` for OWASP `scrypt`), and a hotplug-safe Proxmox LXC udev + bind-mount pattern for CH340 adapters (safer than static `dev0:`).

### How do I recover from a forgotten control password or a 30-minute / 24-hour lockout?
Use the local CLI recovery flags directly on the host (never exposed over HTTP):
- `python3 main.py --clear-lockouts` — lifts all active 30m/24h brute-force lockouts from SQLite.
- `python3 main.py --reset-control-auth` — clears both password hash and lockouts so first-run onboarding runs again.
- `python3 main.py --hash-password` — generates a `MUST_CONTROL_PASSWORD_HASH=scrypt$...` string for declarative `.env` provisioning.

### Is remote access over Tailscale supported?
Yes. Bind `MUST_DASH_HOST` to the host's Tailscale IPv4 address (`100.x.y.z`) instead of `0.0.0.0`, keeping the dashboard private to your tailnet without opening firewall ports to the Internet.

### How does it compare to Home Assistant or Solar Assistant?
MUST Power Desk requires only Python 3.10+ and `pyserial`, uses zero MQTT brokers or cloud accounts, keeps 2 years of metrics in one SQLite WAL file, and stays lightweight enough for small homelab LXC containers or Raspberry Pi boards.

### Чи підтримує панель українську мову та сповіщення про відключення світла?
Так. Інтерфейс повністю локалізований (`UKR | ENG`), відстежує історію та тривалість відключень електроенергії (`/api/outages`), оцінює автономність батареї та підтримує опційні Telegram-сповіщення (`MUST_TELEGRAM_ENABLED=true`) про зникнення/відновлення світла, низьку напругу АКБ і критичні помилки інвертора.

## Development and Verification

```bash
python3 -m unittest discover -s tests -v
python3 -m compileall -q .
node --check public/app.js
curl -fsS http://127.0.0.1:8090/healthz
```

The test suite (37 mocked unit and HTTP tests) covers signed register decoding, decimal energy counters, enum/bitmask flag decoding, battery autonomy estimation, CRC and Modbus Function `03`/`06` handling, OWASP `scrypt` hashing and NIST password validation, atomic onboarding setup, progressive 30m/24h brute-force lockout (per-IP, global, and persistence), password change and session rotation, Tier 1/Tier 2 control validation, bitmask RMW and rollback, SQLite migration, history/summary/outage/audit queries, Telegram alert debounce/hysteresis, and HTTP CSRF (`X-Requested-With` / `Sec-Fetch-Site`), `HttpOnly` cookie sessions, `429 Retry-After`, readiness, and security headers. Browser verification should also check the live power-flow schematic, pointer/touch chart tooltips, style/mode switchers (`CLASSIC`/`CARBON`/`SOLAR` × `DARK`/`LIGHT`), first-run onboarding modal, password unlock modal with lockout countdown, and Hold-to-Confirm preview modal.

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for the release history (`v0.4.1`, `v0.4.0`, `v0.3.1`, `v0.3.0`, `v0.2.1`, `v0.2.0`, `v0.1.1`).

## Contributing

Contributions are welcome through issues and pull requests. Hardware compatibility changes should include the inverter model, firmware version, register evidence, and mocked tests that do not send write commands to live hardware.
