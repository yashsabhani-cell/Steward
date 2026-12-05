# Synthetic data

All synthetic, for the demo only. The P&L **structure** and cost ratios follow a standard USALI hotel operating statement (the format taught in Cornell SHA615 and used across the industry); the property, its scale, and every figure are our own. No licensed figures are copied, and no real STR, PMS or financial data is used. Regenerate with `python3 scripts/generate_data.py`.

One illustrative 150-key upscale select-service hotel (Birchwood Hotel), November 2026.

| File | What it holds |
| --- | --- |
| `hotel.json` | Property profile and valuation assumptions: cap rate (8.0%), flow-through (0.60) |
| `budget.json` | The budget line (occupancy 72%, ADR $175) the daily actuals are measured against |
| `budget_pnl.json` | The full annual budget P&L (USALI): revenues, departmental and undistributed expenses, GOP, EBITDA, replacement reserve, and NOI |
| `daily_performance.csv` | 30 days: occupancy, ADR, RevPAR, comp-set RevPAR, RGI, and RevPAR variance vs budget |
| `valuation_bridge.json` | The worked bridge: revenue variance → NOI impact → value impact → implied value |

## The base and the story

- **Base:** the annual P&L lands at a net operating income of about **$2.62M**, which at the 8% cap rate is a base value of about **$32.8M**.
- **The story:** weekend demand is strong (high comp-set RevPAR) but the hotel underprices weekends (soft ADR), so weekend RGI runs low. Over the month that is only a **~$7,200 rooms-revenue shortfall** — but the valuation bridge turns it into roughly a **$646,000 reduction in value** at the 8% cap rate. The leverage of a small daily pricing miss into a large value move is the demo's through-line.
