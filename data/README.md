# Synthetic data

All synthetic, for the demo only. No real STR, PMS or financial data. Regenerate with `python3 scripts/generate_data.py`.

One illustrative 120-key upscale select-service hotel, one month (November 2026).

| File | What it holds |
| --- | --- |
| `hotel.json` | Property profile and valuation assumptions: cap rate (8.0%), flow-through (0.60), stabilized annual NOI |
| `budget.json` | The flat budget line (occupancy, ADR) the actuals are measured against |
| `daily_performance.csv` | 30 days: occupancy, ADR, RevPAR, comp-set RevPAR, RGI, and RevPAR variance vs budget |
| `valuation_bridge.json` | The worked bridge for the month: revenue variance → NOI impact → value impact → implied value |

## The planted story

Weekend demand is strong (high comp-set RevPAR) but the hotel underprices weekends (soft ADR), so weekend RGI runs low. Over the month that is a ~$12,700 rooms-revenue shortfall, which the valuation bridge turns into roughly a **$1.14M reduction in value** at the 8% cap rate. That single driver is the demo's through-line.
