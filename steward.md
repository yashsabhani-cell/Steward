# steward.md

Project brief for Claude Code. Read first, every session. Keep decisions consistent with it.

## What we are building

**Steward** is an AI asset manager for small hotel owners. Each day it reports how the hotel performed against budget and shows how that day moved the hotel's estimated value. A small owner usually sees performance monthly and never ties it to what the asset is worth; Steward closes that gap daily.

**In scope:** ingest daily performance, compute the scorecard (RevPAR, RGI, variance vs budget, month-to-date), run the valuation bridge, and produce a daily flash plus a live valuation.

**Out of scope:** Steward only reads and reports — it moves no money and takes no action on the owner's behalf. Also out: forecasting, hold-vs-sell, and CapEx planning. No real STR/PMS/financial data, ever.

## The valuation bridge (the core)

Deterministic Python, never model arithmetic:

```
daily rooms-revenue variance vs budget
  → month-to-date → annualized (× 12)
  → × flow-through (0.60)       = NOI impact
  → ÷ cap rate (0.080)          = value impact
base value (stabilized NOI ÷ cap rate) + value impact = implied value today
```

Every figure comes from a function we can show on screen. Flow-through and cap rate are visible inputs the owner can change.

## Architecture

```
daily performance (CSV) + budget + assumptions
  → parser (pandas) → scorecard tools (Python) → valuation bridge (Python)
  → Claude agent (Agent SDK): writes the daily flash narrative
  → MongoDB: daily snapshots + value time series
  → Next.js + Tailwind UI (Steward design system)
```

The model narrates; it never computes figures.

## Design system

The source is in the repo at `design-system/` (tokens.json, README brand book, components/bundle.css and component previews). Also viewable at https://claude.ai/code/artifact/ac0e1af5-13c7-42c2-9669-438d26b4f936
Black on white, light serif headlines, square corners; Excel colour code in tables (blue inputs, black formulas, green links, red external, yellow assumptions); answer-first insights with a dollar value impact.

Screens:
1. **Daily Flash** — today's headline, the one driver, KPI tiles, the day's value impact.
2. **Valuation Bridge** — a `FinancialTable` walking variance → NOI → value, with assumptions shown.
3. **Value Over Time** — the running implied-value line for the month.

Components: `ActionTitle`, `KpiTile`, `FinancialTable`, `TakeawayBox`, `FindingCard`, `StatusBadge`, `Button`.

## Data (synthetic only)

`scripts/generate_data.py` builds one 150-key hotel (Birchwood), 2026. The P&L structure follows USALI; the monthly series uses the penetration method (market vs property, MPI/ARI/RGI) in the A.CRE style. All figures are our own — nothing licensed is copied or committed. Today is 2026-12-05, so the daily tracker runs to 2026-12-04 (nothing after) and the monthly value line ends at the last complete month, November. `data/daily_history.csv` holds every tracked day outside November: January to October and December 1 to 4. Outputs: `data/daily_performance.csv` (November, daily), `data/monthly_performance.csv` (January–November, with trailing-12-month NOI and implied value), `data/budget.json`, `data/budget_pnl.json`, `data/hotel.json`, `data/valuation_bridge.json`. Base NOI ≈ $2.62M → base value ≈ $32.8M at the 8% cap rate. Daily story: soft weekend pricing → low RGI → ~$7,200 monthly shortfall → ~$646K value impact. Yearly story: the TTM value line moves with RGI, ~$31.9M in the soft shoulder season up to ~$33M in peak. Regenerate with `python3 scripts/generate_data.py`.

## Sponsor tools

- **MongoDB** — daily snapshots + value time series (core).
- **You.com** — market context for the cap-rate assumption (optional, after the core runs).
- **Oasis** — shared team-and-agent workspace. **Coder** — identical dev environments.
- Not used: Archil, Cognee.

## Rules

- No model arithmetic — every figure from a tool.
- Synthetic data only.
- Not open source: private repo, proprietary `LICENSE`, secrets in `.env` only (git-ignored).
- If it is not in scope above, do not build it during the event.

## Team split

- **Yash** — scorecard tools and the valuation bridge.
- **Kiki** — the Claude agent, the daily-flash narrative, the three screens, and the MongoDB snapshots.
- Agree the MongoDB snapshot schema early; both sides use it.

## Demo (3 min)

1. Problem (20s): owners see performance monthly, never tied to value.
2. Daily Flash (45s): today's headline and the weekend-pricing driver.
3. The bridge (70s): a ~$7,200 weekend-pricing miss becomes a ~$646K value impact; change the cap rate, watch value move.
4. Value over time (25s): the month's implied-value line.
5. Close (20s): "Every independent owner, with a daily, institutional read on what their hotel is worth."

## Submission (deadline 4:30 PM ET)

Private GitHub repo reviewers can access · demo video with a shareable link · description naming the tools (MongoDB, Agent SDK) · team names and emails · working link and a screenshot (welcome, not required).
