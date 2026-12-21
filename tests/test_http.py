import http.cookiejar
import json
import re
import tempfile
import threading
import unittest
import urllib.error
import urllib.request
from html.parser import HTMLParser
from pathlib import Path

from must_dashboard import __version__
from must_dashboard.auth import ControlAuthManager
from must_dashboard.config import Settings
from must_dashboard.control import ControlManager
from must_dashboard.decode import decode_snapshot
from must_dashboard.http import AppContext, DashboardServer, _auto_period, _range_start
from must_dashboard.poller import EventHub
from must_dashboard.storage import Storage


class FakePoller:
    def __init__(self, snapshot=None):
        self.status = "online"
        self.events = EventHub()
        self._snapshot = snapshot
        self.writes = []

    def latest(self):
        return self._snapshot

    def health(self):
        return {"status": self.status, "storage": {"sample_count": 0}}

    def write_register(self, address, value, *, verify=True):
        self.writes.append((address, value))
        if self._snapshot and 20101 <= address <= 20144:
            self._snapshot["raw"]["inverter_config"][address - 20101] = value
        return {"address": address, "before": 3, "requested": value, "after": value, "status": "verified", "written": True}

    def refresh_now(self, *, include_config=True):
        return self._snapshot


class HttpTests(unittest.TestCase):
    def test_auto_period_uses_fine_resolution_for_short_ranges(self):
        self.assertEqual(_auto_period(3600), "minute")
        self.assertEqual(_auto_period(24 * 3600), "30m")
        self.assertEqual(_auto_period(7 * 86400), "day")

    def test_short_history_ranges_are_supported(self):
        with tempfile.TemporaryDirectory() as directory:
            storage = Storage(Path(directory) / "ranges.sqlite3")
            end_ts = 1_000_000
            self.assertEqual(_range_start("1h", end_ts, storage), end_ts - 3600)
            self.assertEqual(_range_start("6h", end_ts, storage), end_ts - 6 * 3600)

    def test_healthz_reports_readiness_and_security_headers(self):
        with tempfile.TemporaryDirectory() as directory:
            base_dir = Path(__file__).resolve().parents[1]
            settings = Settings(
                base_dir=base_dir,
                public_dir=base_dir / "public",
                db_path=Path(directory) / "test.sqlite3",
                host="127.0.0.1",
                port=0,
                serial_port="fake",
                slave_id=4,
                baudrate=19200,
                poll_interval=15,
                sample_interval=60,
                config_interval=300,
                serial_timeout=0.2,
                inter_request_delay=0,
                retention_days=1,
            )
            poller = FakePoller()
            server = DashboardServer(("127.0.0.1", 0), AppContext(settings, Storage(settings.db_path), poller))
            thread = threading.Thread(target=server.serve_forever, daemon=True)
            thread.start()
            url = f"http://127.0.0.1:{server.server_address[1]}"
            try:
                with urllib.request.urlopen(f"{url}/healthz", timeout=3) as response:
                    self.assertEqual(response.status, 200)
                    self.assertIn("Content-Security-Policy", response.headers)
                    self.assertEqual(response.headers["Server"].strip(), f"MUSTPowerDesk/{__version__}")
                poller.status = "offline"
                with self.assertRaises(urllib.error.HTTPError) as raised:
                    urllib.request.urlopen(f"{url}/healthz", timeout=3)
                self.assertEqual(raised.exception.code, 503)
                raised.exception.close()
            finally:
                server.shutdown()
                server.server_close()
                thread.join(timeout=3)

    def test_summary_endpoint_returns_raw_sample_analysis(self):
        with tempfile.TemporaryDirectory() as directory:
            base_dir = Path(__file__).resolve().parents[1]
            settings = Settings(
                base_dir=base_dir,
                public_dir=base_dir / "public",
                db_path=Path(directory) / "summary.sqlite3",
                host="127.0.0.1",
                port=0,
                serial_port="fake",
                slave_id=4,
                baudrate=19200,
                poll_interval=15,
                sample_interval=60,
                config_interval=300,
                serial_timeout=0.2,
                inter_request_delay=0,
                retention_days=1,
            )
            storage = Storage(settings.db_path)
            metrics = {
                "load_power_w": 100,
                "grid_power_w": -100,
                "battery_power_w": 0,
                "battery_voltage_v": 26.8,
                "grid_voltage_v": 230,
            }
            for timestamp in ("2026-09-02T10:00:00Z", "2026-09-02T10:01:00Z"):
                storage.insert_sample({
                    "captured_at": timestamp,
                    "connection": {"status": "online"},
                    "metrics": metrics,
                })
            server = DashboardServer(("127.0.0.1", 0), AppContext(settings, storage, FakePoller()))
            thread = threading.Thread(target=server.serve_forever, daemon=True)
            thread.start()
            url = f"http://127.0.0.1:{server.server_address[1]}"
            try:
                with urllib.request.urlopen(
                    f"{url}/api/summary?from=1788343200&to=1788343260",
                    timeout=3,
                ) as response:
                    payload = json.loads(response.read())
                self.assertEqual(payload["sample_count"], 2)
                self.assertEqual(payload["connection_status_counts"], {"online": 2})
                self.assertEqual(payload["statistics"]["load_power_w"]["max"], 100)
            finally:
                server.shutdown()
                server.server_close()
                thread.join(timeout=3)

    def test_outages_and_control_endpoints(self):
        with tempfile.TemporaryDirectory() as directory:
            base_dir = Path(__file__).resolve().parents[1]
            settings = Settings(
                base_dir=base_dir,
                public_dir=base_dir / "public",
                db_path=Path(directory) / "control.sqlite3",
                host="127.0.0.1",
                port=0,
                serial_port="fake",
                slave_id=4,
                baudrate=19200,
                poll_interval=10,
                sample_interval=60,
                config_interval=300,
                serial_timeout=0.2,
                inter_request_delay=0,
                retention_days=1,
                enable_write=True,
                write_cooldown=0.5,
            )
            storage = Storage(settings.db_path)
            storage.insert_sample({
                "captured_at": "2026-11-26T10:00:00Z",
                "connection": {"status": "online"},
                "metrics": {"grid_voltage_v": 0.0, "battery_voltage_v": 26.2, "load_power_w": 250},
            })
            chg_cfg = [1, 250, 270, 288, 170, 170, 300, 600, 100, 1, 200, 0, 24, 1, 0, 0, 0, 0, 288, 150, 60, 120, 30, 0]
            inv_cfg = [1, 2200, 5000, 0, 1, 1, 1, 0, 3, 0, 1, 0, 136, 136, 0, 0, 241, 244, 268, 0, 250, 270, 288, 24, 300, 200, 240, 300, 1, 200, 250, 600, 0, 0, 0, 0, 0, 0, 0, 0, 0, 35, 2, 0]
            inv_status = [0] * 79
            inv_status[74] = 24
            snap = decode_snapshot(
                sections={"charger_config": chg_cfg, "inverter_config": inv_cfg, "inverter_status": inv_status},
                captured_at="2026-11-26T10:01:00Z",
                source={"port": "fake", "slave_id": 4, "baudrate": 19200},
                errors={},
                latency_ms=10.0,
            )
            poller = FakePoller(snapshot=snap)
            auth = ControlAuthManager(settings, storage, scrypt_params=(1024, 8, 1))
            control = ControlManager(settings, poller, storage, auth=auth)
            server = DashboardServer(("127.0.0.1", 0), AppContext(settings, storage, poller, control))
            thread = threading.Thread(target=server.serve_forever, daemon=True)
            thread.start()
            url = f"http://127.0.0.1:{server.server_address[1]}"
            jar = http.cookiejar.CookieJar()
            opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(jar))
            try:
                with urllib.request.urlopen(f"{url}/api/outages?from=1795687100&to=1795687300", timeout=3) as resp:
                    outages = json.loads(resp.read())
                self.assertEqual(outages["total_outages"], 1)

                # Missing X-Requested-With header must be rejected with 403
                req_no_csrf = urllib.request.Request(f"{url}/api/control/unlock", data=b"{}", method="POST")
                with self.assertRaises(urllib.error.HTTPError) as raised:
                    opener.open(req_no_csrf, timeout=3)
                self.assertEqual(raised.exception.code, 403)
                raised.exception.close()

                # Cross-site Sec-Fetch-Site must be rejected with 403
                req_cross = urllib.request.Request(
                    f"{url}/api/control/unlock",
                    data=b"{}",
                    headers={
                        "Content-Type": "application/json",
                        "X-Requested-With": "MUSTPowerDesk",
                        "Sec-Fetch-Site": "cross-site",
                    },
                    method="POST",
                )
                with self.assertRaises(urllib.error.HTTPError) as raised:
                    opener.open(req_cross, timeout=3)
                self.assertEqual(raised.exception.code, 403)
                raised.exception.close()

                def post(path, body):
                    headers = {"Content-Type": "application/json", "X-Requested-With": "MUSTPowerDesk"}
                    req = urllib.request.Request(
                        f"{url}{path}",
                        data=json.dumps(body).encode("utf-8"),
                        headers=headers,
                        method="POST",
                    )
                    with opener.open(req, timeout=3) as r:
                        return json.loads(r.read()), r.headers

                # Onboarding setup sets HttpOnly SameSite=Strict cookie and never exposes raw token in JSON
                setup_data, setup_headers = post(
                    "/api/control/setup",
                    {"password": "solar-passphrase-2026", "confirm_password": "solar-passphrase-2026"},
                )
                self.assertTrue(setup_data["configured"])
                self.assertTrue(setup_data["auto_unlocked"])
                self.assertNotIn("token", setup_data)
                set_cookie = setup_headers.get("Set-Cookie", "")
                self.assertIn("must_control_session=", set_cookie)
                self.assertIn("HttpOnly", set_cookie)
                self.assertIn("SameSite=Strict", set_cookie)
                self.assertIn("Path=/api/control", set_cookie)

                # Lock clears cookie and blocks writes with 403
                _, lock_headers = post("/api/control/lock", {})
                self.assertIn("Max-Age=0", lock_headers.get("Set-Cookie", ""))
                with self.assertRaises(urllib.error.HTTPError) as locked_err:
                    post("/api/control/write", {"changes": {"energy_use_mode": 1}})
                self.assertEqual(locked_err.exception.code, 403)
                locked_err.exception.close()

                # Brute-force: 4x 401 then 5th -> 429 with Retry-After header
                for _ in range(4):
                    with self.assertRaises(urllib.error.HTTPError) as bad_err:
                        post("/api/control/unlock", {"password": "wrong-password"})
                    self.assertEqual(bad_err.exception.code, 401)
                    bad_err.exception.close()
                with self.assertRaises(urllib.error.HTTPError) as limit_err:
                    post("/api/control/unlock", {"password": "wrong-password"})
                self.assertEqual(limit_err.exception.code, 429)
                self.assertEqual(limit_err.exception.headers.get("Retry-After"), "1800")
                limit_err.exception.close()

                # Clear lockout via recovery helper, then Unlock -> Preview -> Write -> Audit -> Change Password
                auth.clear_lockouts()
                unlocked, _ = post("/api/control/unlock", {"password": "solar-passphrase-2026"})
                self.assertNotIn("token", unlocked)
                self.assertTrue(unlocked["status"]["unlocked"])

                preview, _ = post("/api/control/preview", {"changes": {"energy_use_mode": 1}})
                self.assertTrue(preview["has_changes"])
                written, _ = post("/api/control/write", {"changes": {"energy_use_mode": 1}})
                self.assertEqual(written["written_count"], 1)
                self.assertEqual(poller.writes, [(20109, 1)])

                changed, change_headers = post(
                    "/api/control/change-password",
                    {
                        "current_password": "solar-passphrase-2026",
                        "new_password": "new-solar-passphrase-2027",
                        "confirm_password": "new-solar-passphrase-2027",
                    },
                )
                self.assertNotIn("token", changed)
                self.assertIn("must_control_session=", change_headers.get("Set-Cookie", ""))

                with urllib.request.urlopen(f"{url}/api/control/audit?limit=10", timeout=3) as resp:
                    audit = json.loads(resp.read())
                self.assertEqual(len(audit["entries"]), 1)
                self.assertEqual(audit["entries"][0]["status"], "verified")
            finally:
                server.shutdown()
                server.server_close()
                thread.join(timeout=3)

    def test_static_assets_expose_three_styles_two_modes_and_csp(self):
        with tempfile.TemporaryDirectory() as directory:
            base_dir = Path(__file__).resolve().parents[1]
            settings = Settings(
                base_dir=base_dir,
                public_dir=base_dir / "public",
                db_path=Path(directory) / "themes.sqlite3",
                host="127.0.0.1",
                port=0,
                serial_port="fake",
                slave_id=4,
                baudrate=19200,
                poll_interval=15,
                sample_interval=60,
                config_interval=300,
                serial_timeout=0.2,
                inter_request_delay=0,
                retention_days=1,
            )
            server = DashboardServer(("127.0.0.1", 0), AppContext(settings, Storage(settings.db_path), FakePoller()))
            thread = threading.Thread(target=server.serve_forever, daemon=True)
            thread.start()
            url = f"http://127.0.0.1:{server.server_address[1]}"
            try:
                with urllib.request.urlopen(f"{url}/", timeout=3) as response:
                    self.assertEqual(response.status, 200)
                    self.assertIn("style-src 'self'", response.headers.get("Content-Security-Policy", ""))
                    html = response.read().decode("utf-8")
                self.assertIn('id="styleSwitcher"', html)
                self.assertIn('id="modeSwitcher"', html)
                self.assertIn('id="onboardingModal"', html)
                self.assertIn('id="unlockModal"', html)
                self.assertIn('id="changePasswordModal"', html)
                self.assertNotIn(" style=", html)
                for style in ("classic", "carbon", "solar"):
                    self.assertIn(f'data-style-choice="{style}"', html)
                for removed in ("prism", "studio"):
                    self.assertNotIn(f'data-style-choice="{removed}"', html)
                for mode in ("dark", "light"):
                    self.assertIn(f'data-mode-choice="{mode}"', html)

                with urllib.request.urlopen(f"{url}/assets/styles.css", timeout=3) as response:
                    self.assertEqual(response.status, 200)
                    css = response.read().decode("utf-8")
                for selector in (
                    ':root[data-style="classic"][data-mode="light"]',
                    ':root[data-style="carbon"][data-mode="dark"]',
                    ':root[data-style="carbon"][data-mode="light"]',
                    ':root[data-style="solar"][data-mode="dark"]',
                    ':root[data-style="solar"][data-mode="light"]',
                ):
                    self.assertIn(selector, css)
                self.assertNotIn('data-style="prism"', css)
                self.assertNotIn('data-style="studio"', css)

                with urllib.request.urlopen(f"{url}/assets/app.js", timeout=3) as response:
                    self.assertEqual(response.status, 200)
                    js = response.read().decode("utf-8")
                self.assertIn("VALID_STYLES", js)
                self.assertIn("VALID_MODES", js)
                self.assertNotIn("must-power-desk-control-token", js)
                self.assertNotIn("X-Control-Token", js)
                for combo in (
                    "classic:dark",
                    "classic:light",
                    "carbon:dark",
                    "carbon:light",
                    "solar:dark",
                    "solar:light",
                ):
                    self.assertIn(f'"{combo}"', js)
            finally:
                server.shutdown()
                server.server_close()
                thread.join(timeout=3)

    def test_ukrainian_localization_is_complete_and_clean(self):
        base_dir = Path(__file__).resolve().parents[1]
        html = (base_dir / "public" / "index.html").read_text(encoding="utf-8")
        js = (base_dir / "public" / "app.js").read_text(encoding="utf-8")

        def extract_object_dict(source: str, const_name: str, lang: str) -> dict[str, str]:
            block_match = re.search(rf"const {const_name} = \{{([\s\S]*?)\n  \}};", source)
            self.assertIsNotNone(block_match, f"Missing {const_name} dictionary")
            assert block_match is not None
            lang_match = re.search(rf"\n    {lang}: \{{([\s\S]*?)\n    \}},", block_match.group(1))
            self.assertIsNotNone(lang_match, f"Missing {const_name}.{lang}")
            assert lang_match is not None
            entries: dict[str, str] = {}
            for line in lang_match.group(1).splitlines():
                line = line.strip()
                if not line:
                    continue
                pair = re.match(r'(?:"([^"]+)"|([a-zA-Z0-9_]+)):\s*"((?:\\.|[^"\\])*)",?$', line)
                self.assertIsNotNone(pair, f"Unparseable {const_name}.{lang} line: {line}")
                assert pair is not None
                key = pair.group(1) or pair.group(2)
                value = json.loads(f'"{pair.group(3)}"')
                entries[key] = value
            return entries

        tr_uk = extract_object_dict(js, "translations", "uk")
        tr_en = extract_object_dict(js, "translations", "en")
        self.assertEqual(set(tr_uk.keys()), set(tr_en.keys()))

        fl_uk = extract_object_dict(js, "flagLabels", "uk")
        fl_en = extract_object_dict(js, "flagLabels", "en")
        self.assertEqual(set(fl_uk.keys()), set(fl_en.keys()))

        used_keys = set(re.findall(r'data-i18n(?:-[a-z-]+)?="([^"]+)"', html))
        self.assertTrue(used_keys)
        self.assertEqual(sorted(used_keys - set(tr_uk.keys())), [])
        self.assertEqual(sorted(used_keys - set(tr_en.keys())), [])

        def strip_allowed(text: str) -> str:
            cleaned = re.sub(r"\{(min|time|len|count)\}", "", text)
            cleaned = re.sub(r"\b(MUST|PV18-3224 VPM II)\b", "", cleaned)
            return cleaned.replace("°C", "")

        for key, value in tr_uk.items():
            self.assertIsNone(
                re.search(r"[A-Za-z]", strip_allowed(value)),
                f"Leftover Latin text in translations.uk[{key!r}]: {value!r}",
            )
        for key, value in fl_uk.items():
            self.assertIsNone(
                re.search(r"[A-Za-z]", strip_allowed(value)),
                f"Leftover Latin text in flagLabels.uk[{key!r}]: {value!r}",
            )

        class VisibleTextExtractor(HTMLParser):
            def __init__(self) -> None:
                super().__init__()
                self.skip = False
                self.texts: list[str] = []
                self.attrs: list[tuple[str, str, str]] = []

            def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
                if tag in ("script", "style"):
                    self.skip = True
                for name, val in attrs:
                    if name in ("title", "aria-label", "placeholder", "label") and val:
                        self.attrs.append((tag, name, val))

            def handle_endtag(self, tag: str) -> None:
                if tag in ("script", "style"):
                    self.skip = False

            def handle_data(self, data: str) -> None:
                if not self.skip and data.strip():
                    self.texts.append(data.strip())

        parser = VisibleTextExtractor()
        parser.feed(html)
        for text in parser.texts:
            self.assertIsNone(
                re.search(r"[A-Za-z]", strip_allowed(text)),
                f"Leftover Latin text in index.html: {text!r}",
            )
        for tag, attr, value in parser.attrs:
            self.assertIsNone(
                re.search(r"[A-Za-z]", strip_allowed(value)),
                f"Leftover Latin attribute in index.html <{tag} {attr}={value!r}>",
            )


if __name__ == "__main__":
    unittest.main()
