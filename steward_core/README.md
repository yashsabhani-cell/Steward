# steward_core

The tested math the agent and the UI both import. The model never computes figures; it calls these functions.

```python
from steward_core import score_day, month_to_date, run_bridge, ttm_value_series

day = score_day(csv_row)                      # RevPAR, RGI, revenue variance for one day
mtd = month_to_date(csv_rows)                 # month-to-date scorecard
bridge = run_bridge(                          # performance -> value
    base_noi=2_621_430, revenue_variance=-7_180,
    cap_rate=0.08, flow_through=0.60, annualize=12,
)
values = ttm_value_series(actual_noi, budget_noi, cap_rate=0.08)  # 12-pt value line
```

- `scorecard.py` — `revpar`, `rgi`, `index`, `variance`, `score_day`, `month_to_date`.
- `valuation.py` — `value_from_noi`, `value_impact`, `run_bridge`, `ttm_value_series`.

Run the tests: `python3 tests/test_core.py` (or `pytest`). They assert the module reproduces the figures in `data/` to the cent, so the agent and UI can never disagree on a number.
