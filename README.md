# Steward

An AI asset manager for small hotel owners. Steward turns a hotel's **daily performance into a live read on value**: each day it reports performance against budget and the competitive set, and shows how that day moved the hotel's estimated value. It publishes the daily flash and updates the valuation on its own, and escalates to the owner only when a day moves value past a set threshold.

Built for a finance hackathon. Proprietary — see `LICENSE`.

## Start here

- **`steward.md`** — the project brief: scope, the valuation bridge, architecture, data, the design system, team split, demo, and submission checklist. Read it first.

## Layout

```
steward.md                     project brief (read first)
scripts/generate_data.py       builds the synthetic hotel + month of data
data/                          generated synthetic data (see data/README.md)
steward_core/                  tested scorecard and valuation-bridge math
steward_agent/                 daily-flash agent, snapshot builder, MongoDB store, JSON API for the UI
web/                           Next.js + Tailwind app: Daily Flash, Valuation Bridge, Value Over Time
.env.example                   copy to .env and fill in keys (never commit .env)
```

## Setup

```bash
cp .env.example .env         # then fill in your keys
python3 scripts/generate_data.py   # regenerate the synthetic data
pip install pymongo                # once
python3 scripts/seed_mongo.py      # load data/ into MongoDB Atlas (reads MONGODB_URI from .env)
```

`scripts/seed_mongo.py` also documents the `daily_snapshots` schema the agent writes to.

All data is synthetic. No real STR, PMS or financial data is used.
