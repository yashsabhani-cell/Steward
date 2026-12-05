"""
Tests for steward_core. Runs with plain `python3 tests/test_core.py` or pytest.

The point of these tests: the module must reproduce the figures in the generated
data to the cent, so the agent and UI never disagree on a number.
"""

import csv
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from steward_core import (  # noqa: E402
    revpar, rgi, variance, score_day, month_to_date,
    value_from_noi, value_impact, run_bridge, ttm_value_series,
)

DATA = Path(__file__).resolve().parent.parent / "data"


def load_daily():
    with (DATA / "daily_performance.csv").open() as f:
        return list(csv.DictReader(f))


def load_monthly():
    with (DATA / "monthly_performance.csv").open() as f:
        return list(csv.DictReader(f))


def approx(a, b, tol=0.02):
    return abs(a - b) <= tol


def test_revpar_and_rgi():
    assert revpar(0.80, 150.0) == 120.0
    assert rgi(120.0, 165.0) == 72.7
    assert variance(100.0, 110.0) == -10.0


def test_score_day_matches_csv():
    rows = load_daily()
    for r in rows:
        s = score_day(r)
        assert approx(s.revpar, float(r["revpar"])), (s.date, s.revpar, r["revpar"])
        assert approx(s.rgi, float(r["rgi"])), (s.date, s.rgi, r["rgi"])
        assert approx(s.rooms_revenue, float(r["rooms_revenue"])), s.date
        assert approx(s.revenue_variance, float(r["revpar_var_vs_budget"]) * float(r["rooms_available"]), tol=1.0)


def test_mtd_matches_bridge():
    rows = load_daily()
    mtd = month_to_date(rows)
    bridge = json.loads((DATA / "valuation_bridge.json").read_text())
    assert approx(mtd["rooms_revenue"], bridge["month_rooms_revenue_actual"], tol=1.0)
    assert approx(mtd["budget_rooms_revenue"], bridge["month_rooms_revenue_budget"], tol=1.0)
    assert approx(mtd["revenue_variance"], bridge["month_rooms_revenue_variance"], tol=1.0)


def test_value_math():
    assert value_from_noi(2_621_430.0, 0.08) == 32_767_875.0
    # one month's variance, annualized, flowed to NOI, capitalized
    assert value_impact(-7180.0, 0.60, 0.08, annualize=12) == -646_200.0


def test_bridge_reconciles_to_data():
    bridge = json.loads((DATA / "valuation_bridge.json").read_text())
    b = run_bridge(
        base_noi=bridge["base_noi"],
        revenue_variance=bridge["month_rooms_revenue_variance"],
        cap_rate=bridge["cap_rate"],
        flow_through=bridge["flow_through"],
        annualize=12,
    )
    assert approx(b.base_value, bridge["base_value"], tol=1.0)
    assert approx(b.value_impact, bridge["value_impact"], tol=1.0)
    assert approx(b.implied_value, bridge["implied_value"], tol=1.0)


def test_ttm_series_matches_monthly_csv():
    monthly = load_monthly()
    actual = [float(m["monthly_noi"]) for m in monthly]
    # reconstruct the prior-year budget baseline from the identity:
    # implied_value[i] = (sum(actual[:i+1]) + sum(budget[i+1:])) / cap
    cap = 0.08
    # verify the published implied_value equals TTM of published monthly_noi + a
    # budget tail, by checking the last month = all-actual TTM.
    ttm_dec = sum(actual)
    assert approx(value_from_noi(ttm_dec, cap), float(monthly[-1]["implied_value"]), tol=5.0)
    # and the published ttm_noi column capitalizes to the published implied_value
    for m in monthly:
        assert approx(value_from_noi(float(m["ttm_noi"]), cap), float(m["implied_value"]), tol=5.0)


def run_all():
    tests = [v for k, v in globals().items() if k.startswith("test_")]
    passed = 0
    for t in tests:
        t()
        print(f"  ok  {t.__name__}")
        passed += 1
    print(f"\n{passed}/{len(tests)} tests passed")


if __name__ == "__main__":
    run_all()
