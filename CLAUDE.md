# CLAUDE.md

Read and follow [AGENTS.md](./AGENTS.md) as the single source of truth for installing, operating, troubleshooting, and contributing to **MUST Power Desk**.

## Quick Verification Gate

```bash
python3 -m unittest discover -s tests -v   # 37/37 OK (no hardware needed)
python3 -m compileall -q .
node --check public/app.js
bash -n install.sh
```

## Critical Invariants

- Only dependency in `requirements.txt` is `pyserial>=3.5` (do not add packages or CDNs).
- Keep zero inline `style=` attributes in `public/index.html` (CSP `style-src 'self'` enforced by `tests/test_http.py`).
- Never store control session tokens in `sessionStorage`/`localStorage` or return raw tokens in JSON.
- Never invent control passwords or run live Modbus `Function 06` writes during install/tests.
- Never print or commit `.env` secrets or `data/*.sqlite3`.
