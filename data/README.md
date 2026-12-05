# Synthetic data

All synthetic, for the demo only. Two industry methods shape the structure, with our own hotel and figures:
- the **P&L structure and cost ratios** follow a standard USALI operating statement (the SHA615 format);
- the **monthly performance** uses the **penetration method** (market vs property occupancy, ADR and RevPAR, with MPI/ARI/RGI indices) in the style of the A.CRE hotel model.

No licensed figures are copied, no licensed workbook is committed, and no real STR, PMS or financial data is used. Regenerate with `python3 scripts/generate_data.py`.

One illustrative 150-key upscale select-service hotel (Birchwood Hotel). Today is 2026-12-05, so the data ends at the last complete reporting month, November; nothing is dated after 2026-12-04.

| File | What it holds |
| --- | --- |
| `hotel.json` | Property profile and valuation assumptions: cap rate (8.0%), flow-through (0.60) |
| `budget.json` | The flat daily budget line (occupancy 72%, ADR $175) the daily actuals are measured against |
| `budget_pnl.json` | The full annual budget P&L (USALI): revenues, departmental and undistributed expenses, GOP, EBITDA, reserve, NOI |
| `daily_performance.csv` | One month (November), 30 days: occupancy, ADR, RevPAR, comp RevPAR, RGI, variance vs budget |
| `daily_history.csv` | Every other tracked day: January to October, plus December 1 to 4 (the data ends 2026-12-04), day by day, built from `monthly_performance.csv` so each month reconciles to its monthly row; the daily budget is that month's plan, flat across its days |
| `monthly_performance.csv` | January–November (the complete months as of today, 2026-12-05): market vs property occ/ADR/RevPAR, MPI/ARI/RGI, room and total revenue, monthly NOI, trailing-12-month NOI, and implied value |
| `valuation_bridge.json` | The worked bridge for the demo month: revenue variance → NOI impact → value impact → implied value |

## The base and the story

- **Base:** the annual P&L lands at a net operating income of about **$2.62M**, which at the 8% cap rate is a base value of about **$32.8M**.
- **Daily story (November):** weekend demand is strong but the hotel underprices weekends (soft ADR), so weekend RGI runs low. Over the month that is only a **~$7,200 rooms-revenue shortfall**, which the bridge turns into roughly a **$646,000 reduction in value** at the 8% cap rate.
- **Yearly story (monthly series):** soft shoulder-season pricing (RGI ~81 in January and February) pulls the trailing-12-month value down toward **$31.9M**; a strong summer and autumn (RGI 95–100) lift it back toward **$33M**. The implied-value line moves with RGI — the point of the product.
