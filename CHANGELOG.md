# Changelog

All notable changes to **MUST Power Desk** are documented in this file.

## [v0.4.1] - 2026-12-21

- Replaced `PRISM` and `STUDIO` UI styles with two distinct, production-grade design systems (each with full `DARK` and `LIGHT` modes alongside `CLASSIC`):
  - **`CARBON`** — inspired by IBM Carbon Design System and ANSI/ISA-101 High-Performance SCADA: calm tonal layering (Gray 100 → 90 → 80 dark; Gray 10 → White light), sticky 56px UI shell topbar, compact SCADA overview strip keeping live KPIs above the fold, crisp `2px` corners, `8px` gutters, `2px` top status bars, and bottom-underlined active tabs.
  - **`SOLAR`** — inspired by Apple Human Interface Guidelines, Tesla Energy, and Dieter Rams ("Less, but Better"): obsidian dark / ceramic light canvas, zero ambient blobs, semantic energy colors (Solar Gold PV, Sky Blue Load, Green Battery, Indigo Grid, Red Outage), Apple segmented controls, large `2×2` tabular KPI cards (`46px`), and a full-width primary Power Flow chart above the Battery/Thermal pair.
- Updated `#styleSwitcher`, onboarding style picker, Canvas chart palettes, `<meta name="theme-color">`, `UKR | ENG` labels, and `tests/test_http.py` coverage.

## [v0.4.0] - 2026-12-21

- Added password-protected inverter control (`MUST_ENABLE_WRITE=true` by default; remains locked until password setup and unlock; set `MUST_ENABLE_WRITE=false` for a hard server-side Read-Only mode).
- Implemented OWASP `scrypt` password hashing (`N=131072, r=8, p=1`, random 16-byte salt, constant-time `hmac.compare_digest`, serialized to prevent memory-amplification DoS) with zero new Python dependencies.
- Applied NIST SP 800-63B password validation (NFKC normalization, 8–128 chars, passphrase-friendly with spaces/Unicode, common-password blocklist, no artificial composition rules).
- Added lightweight two-step first-run onboarding wizard in the UI (language + `CLASSIC`/`PRISM`/`STUDIO` × `DARK`/`LIGHT` style selection, followed by atomic one-time password setup with optional `MUST_SETUP_TOKEN`).
- Added SQLite-persisted progressive brute-force lockout (`auth_lockouts`): 5 consecutive failures per IP (or 15 globally across rotating IPs) within 15 minutes trigger a **30-minute lockout** (`HTTP 429` + `Retry-After`); repeat lockouts within 7 days escalate to a **24-hour lockout**.
- Migrated control session tokens from browser `sessionStorage` to 256-bit `HttpOnly; SameSite=Strict; Path=/api/control` cookies (stored server-side as SHA-256 digests), added `POST /api/control/setup` and `POST /api/control/change-password`, and strengthened CSRF checks with `Sec-Fetch-Site` and `Referer` fallback.
- Added local CLI recovery flags in `main.py`: `--reset-control-auth`, `--clear-lockouts`, and `--hash-password`.
- Fixed documentation, config, systemd unit comment, installer version, Mermaid host label, and test-count drift across `README.md`, `.env.example`, `install.sh`, and `deploy/must-inverter-dashboard.service`.
- Expanded the test suite to 37 mocked unit and HTTP tests with new `tests/test_auth.py` and full cookie/lockout/CSRF coverage in `tests/test_http.py`.

## [v0.3.1] - 2026-11-29

- Added two new distinct late-2026 dashboard styles (`PRISM` Spatial Bento Liquid Glass and `STUDIO` Swiss Command Rail & Hairline Instrument) alongside `CLASSIC`, each with independent `DARK` and `LIGHT` modes (6 full combinations).
- Replaced the single theme toggle with independent `#styleSwitcher` (`CLASSIC | PRISM | STUDIO`) and `#modeSwitcher` (`DARK | LIGHT`) controls with `localStorage` persistence (`must-power-desk-style`, `must-power-desk-mode`, plus migration from legacy `must-power-desk-theme`).
- Made all Canvas operational and history charts, legends, tooltips, and `<meta name="theme-color">` dynamically adapt across all 6 style×mode palettes with crisp `requestAnimationFrame` resize redraws on layout switches.
- Added HTTP static-asset test coverage (`test_static_assets_expose_three_styles_two_modes_and_csp`) verifying all styles, modes, and strict CSP compliance (`style-src 'self'`).

## [v0.3.0] - 2026-11-26

- Added opt-in safe inverter control (`MUST_ENABLE_WRITE=false` by default) using Modbus Function `06` with allowlisted Tier 1/Tier 2 parameters, 24V threshold cross-validation, EEPROM no-op skipping, cooldown/hourly limits, and read-after-write verification.
- Added control safety UX: session unlock timer, Before→After diff preview, Hold-to-Confirm interlock, quick presets, and SQLite configuration audit trail with one-click rollback.
- Added animated SVG power flow schematic, human-readable `UKR | ENG` decoding of modes and error/warning bitmasks, battery autonomy estimate, and grid outage timeline (`/api/outages`).
- Added range summary analytics (`/api/summary`) and PV1800 decimal high/low accumulated energy decoding.
- Added pointer/touch chart tooltips for mobile devices and Dark/Light theme toggle.
- Added opt-in Telegram alerts (`MUST_TELEGRAM_ENABLED`) for grid outages/restoration, low battery voltage, critical faults, and telemetry loss.

## [v0.2.1] - 2026-09-11

- Added pointer tooltips to the history, power-flow, battery-voltage, and temperature charts.
- Added nearest-sample timestamps, localized series labels, units, and unavailable-value handling to chart tooltips.
- Documented and deployed an opt-in Tailscale-only bind without exposing the dashboard on `0.0.0.0`.
- Updated the installer and health/server version metadata for the release.

## [v0.2.0] - 2026-09-11

- Added one-hour and six-hour dashboard history ranges with minute defaults.
- Added live operational charts for power flow, battery voltage thresholds, and temperatures.
- Reduced the default telemetry cycle and dashboard refresh cadence from 15 seconds to 10 seconds.
- Kept SQLite persistence at one sample per minute to avoid unnecessary database growth.

## [v0.1.1] - 2026-09-02

- Added one-minute and 30-minute history aggregation.
- Added automatic fine-resolution selection for short ranges.
- Added `UKR | ENG` language switching with browser persistence.
- Extended localization across current, history, diagnostics, and configuration views.
- Added version reporting to health responses.
- Documented the supported decoder model families and the read-only security boundary.
