from __future__ import annotations

import argparse
import getpass
import logging
import signal
import sys
import threading

from must_dashboard.alerts import AlertManager
from must_dashboard.auth import AuthError, ControlAuthManager, hash_password, validate_new_password
from must_dashboard.config import Settings
from must_dashboard.control import ControlManager
from must_dashboard.http import AppContext, DashboardServer
from must_dashboard.poller import EventHub, InverterPoller
from must_dashboard.storage import Storage


def _build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description="MUST Power Desk monitoring and safe control service")
    parser.add_argument(
        "--reset-control-auth",
        action="store_true",
        help="Clear stored control password and all brute-force lockouts from SQLite, then exit",
    )
    parser.add_argument(
        "--clear-lockouts",
        action="store_true",
        help="Clear all brute-force lockout records from SQLite, then exit",
    )
    parser.add_argument(
        "--hash-password",
        action="store_true",
        help="Prompt for a password and print a MUST_CONTROL_PASSWORD_HASH entry, then exit",
    )
    return parser


def _handle_cli_action(args: argparse.Namespace, settings: Settings) -> int | None:
    if args.hash_password:
        try:
            password = getpass.getpass("New control password: ")
            confirm = getpass.getpass("Confirm control password: ")
            valid = validate_new_password(password, confirm)
        except (AuthError, EOFError, KeyboardInterrupt) as exc:
            print(f"ERROR: {exc}", file=sys.stderr)
            return 1
        print(f"MUST_CONTROL_PASSWORD_HASH={hash_password(valid)}")
        return 0

    if args.reset_control_auth:
        storage = Storage(settings.db_path)
        auth = ControlAuthManager(settings, storage)
        result = auth.reset_local_auth()
        print(
            f"Control authentication reset (password_cleared={result['password_cleared']}, "
            f"lockouts_cleared={result['lockouts_cleared']})."
        )
        return 0

    if args.clear_lockouts:
        storage = Storage(settings.db_path)
        auth = ControlAuthManager(settings, storage)
        count = auth.clear_lockouts()
        print(f"Cleared {count} brute-force lockout record(s).")
        return 0

    return None


def main(argv: list[str] | None = None) -> int:
    args = _build_parser().parse_args(argv)
    settings = Settings.from_env()
    cli_code = _handle_cli_action(args, settings)
    if cli_code is not None:
        return cli_code

    logging.basicConfig(
        level=logging.INFO,
        format="%(asctime)s %(levelname)s %(name)s: %(message)s",
    )
    storage = Storage(settings.db_path)
    events = EventHub()
    alerts = AlertManager(settings)
    poller = InverterPoller(settings, storage, events, alerts=alerts)
    auth = ControlAuthManager(settings, storage)
    control = ControlManager(settings, poller, storage, auth=auth)
    context = AppContext(settings=settings, storage=storage, poller=poller, control=control)
    server = DashboardServer((settings.host, settings.port), context)

    def stop(*_args: object) -> None:
        # BaseServer.shutdown must run outside the serve_forever thread.
        threading.Thread(target=server.shutdown, name="dashboard-shutdown", daemon=True).start()

    signal.signal(signal.SIGTERM, stop)
    signal.signal(signal.SIGINT, stop)
    poller.start()
    logging.getLogger(__name__).info("dashboard listening at http://%s:%s", settings.host, settings.port)
    try:
        server.serve_forever(poll_interval=0.5)
    finally:
        poller.stop()
        server.server_close()
    return 0


if __name__ == "__main__":
    sys.exit(main())
