"""Tests for steward_agent.snapshot: schema shape and reconciliation to data."""

import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from steward_agent import build_daily_snapshot  # noqa: E402

DATA = Path(__file__).resolve().parent.parent / "data"


def approx(a, b, tol=1.0):
    return abs(a - b) <= tol


def test_snapshot_has_schema_shape():
    snap = build_daily_snapshot("2026-11-14")
    assert snap["_id"] == "birchwood:2026-11-14"
    assert snap["hotel_id"] == "birchwood"
    for section in ("kpis", "mtd", "bridge"):
        assert isinstance(snap[section], dict)
    for k in ("occupancy", "adr", "revpar", "comp_revpar", "rgi",
              "revpar_var_vs_budget", "rooms_revenue", "budget_rooms_revenue"):
        assert k in snap["kpis"], k
    for k in ("annualized_revenue_variance", "flow_through", "noi_impact",
              "cap_rate", "value_impact", "base_value", "implied_value"):
        assert k in snap["bridge"], k
    assert isinstance(snap["escalated"], bool)
    assert snap["flash"]  # fallback flash is non-empty


def test_full_month_snapshot_reconciles_to_bridge():
    # On the last day, month-to-date equals the whole month in valuation_bridge.json.
    snap = build_daily_snapshot("2026-11-30")
    bridge = json.loads((DATA / "valuation_bridge.json").read_text())
    assert approx(snap["mtd"]["rooms_revenue_variance"],
                  bridge["month_rooms_revenue_variance"])
    assert approx(snap["bridge"]["value_impact"], bridge["value_impact"])
    assert approx(snap["bridge"]["implied_value"], bridge["implied_value"])


def test_owner_threshold_can_be_overridden():
    # A low threshold flags the day; a very high one does not. Same day, owner's choice.
    low = build_daily_snapshot("2026-11-01", threshold=50_000)
    high = build_daily_snapshot("2026-11-01", threshold=5_000_000)
    assert low["threshold"] == 50_000 and high["threshold"] == 5_000_000
    assert low["escalated"] is True
    assert high["escalated"] is False


def test_default_threshold_comes_from_hotel_json():
    import json as _json
    hotel = _json.loads((DATA / "hotel.json").read_text())
    snap = build_daily_snapshot("2026-11-14")  # no override
    assert snap["threshold"] == hotel["escalation_threshold"]


def test_day_value_impact_first_day_is_vs_base():
    snap = build_daily_snapshot("2026-11-01")
    # first day's change in value is measured from base value
    assert approx(snap["day_value_impact"],
                  snap["bridge"]["implied_value"] - snap["bridge"]["base_value"])


def run_all():
    tests = [v for k, v in globals().items() if k.startswith("test_")]
    for t in tests:
        t()
        print(f"  ok  {t.__name__}")
    print(f"\n{len(tests)}/{len(tests)} tests passed")


if __name__ == "__main__":
    run_all()
