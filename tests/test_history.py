"""Tests for the rest-of-year daily data and month-scoped snapshots."""

import csv
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from steward_agent import build_daily_snapshot, store  # noqa: E402

DATA = Path(__file__).resolve().parent.parent / "data"


def rows(name):
    with (DATA / name).open() as f:
        return list(csv.DictReader(f))


def test_history_plus_reporting_month_cover_everything_up_to_december_4():
    days = {r["date"] for r in rows("daily_history.csv")} | {r["date"] for r in rows("daily_performance.csv")}
    assert len(days) == 338  # January to October (304), November (30), December 1-4 (4)
    assert max(days) == "2026-12-04"  # nothing after yesterday
    assert not {r["date"] for r in rows("daily_history.csv")} & {r["date"] for r in rows("daily_performance.csv")}


def test_history_months_reconcile_to_monthly_performance():
    monthly = {r["month"]: r for r in rows("monthly_performance.csv")}
    totals = {}
    for r in rows("daily_history.csv"):
        totals[r["date"][:7]] = totals.get(r["date"][:7], 0) + float(r["rooms_revenue"])
    assert len(totals) == 11
    totals.pop("2026-12")  # only December 1-4 are published, so no monthly row to match
    for month, rev in totals.items():
        assert abs(rev - float(monthly[month]["room_revenue"])) <= 50, month


def test_december_tracks_daily_to_the_fourth():
    snap = build_daily_snapshot("2026-12-04")
    assert snap["date"].date().isoformat() == "2026-12-04"
    dec = [r for r in rows("daily_history.csv") if r["date"].startswith("2026-12")]
    assert len(dec) == 4
    assert abs(snap["mtd"]["rooms_revenue_actual"] - sum(float(r["rooms_revenue"]) for r in dec)) <= 0.01
    try:
        build_daily_snapshot("2026-12-05")
    except ValueError:
        pass
    else:
        raise AssertionError("no data should exist after 2026-12-04")


def test_snapshot_is_month_to_date_within_its_own_month():
    first = build_daily_snapshot("2026-03-01")
    assert first["mtd"]["rooms_revenue_actual"] == first["kpis"]["rooms_revenue"]
    last = build_daily_snapshot("2026-03-31")
    month = [r for r in rows("daily_history.csv") if r["date"].startswith("2026-03")]
    total = sum(float(r["rooms_revenue"]) for r in month)
    assert abs(last["mtd"]["rooms_revenue_actual"] - total) <= 0.01
    # a new month starts again from the base value
    assert abs(first["day_value_impact"] - (first["bridge"]["implied_value"] - first["bridge"]["base_value"])) <= 0.01
    # November is unchanged by the extra months
    assert build_daily_snapshot("2026-11-30")["bridge"]["value_impact"] == -646200.0


def test_list_dates_defaults_to_latest_day():
    real = store.get_db
    store.get_db = lambda: None
    try:
        listing = store.list_dates()
        jan = store.get_series(month="2026-01")
    finally:
        store.get_db = real
    assert listing["default"] == "2026-12-04" and len(listing["dates"]) == 338
    assert len(jan["daily"]) == 31 and "2026-12" in jan["daily_months"] and jan["month"] == "2026-01"


def run_all():
    tests = [v for k, v in globals().items() if k.startswith("test_")]
    for t in tests:
        t()
        print(f"  ok  {t.__name__}")
    print(f"\n{len(tests)}/{len(tests)} tests passed")


if __name__ == "__main__":
    run_all()
