# Steward web

The three Steward screens, in Next.js and Tailwind: Daily Flash (`/`), Valuation Bridge (`/bridge`), Value Over Time (`/value`).

The app does no financial arithmetic. Server code calls `python3 -m steward_agent.api`, which reads MongoDB (falling back to `data/`) and computes every figure with `steward_core`.

```bash
# from the repo root, once
python3 -m venv .venv && . .venv/bin/activate && pip install pymongo openpyxl claude-agent-sdk pytest
cd web && npm install

npm run dev        # http://localhost:3000
```

The app uses `../.venv/bin/python3` if it exists; set `STEWARD_PYTHON` to use another interpreter. `MONGODB_URI` is read from the repo-root `.env`.
