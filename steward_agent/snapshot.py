"""
Build the daily snapshot Steward writes to MongoDB.

This is the numeric core the agent calls. It produces a document matching the
`daily_snapshots` schema in scripts/seed_mongo.py exactly, using the tested
functions in steward_core. The model writes the `flash` prose; every number
here comes from code.

For the demo these read the files in data/. In production they would read the
same records from MongoDB (seed_mongo.py loads identical data), so the numbers
are the same either way.
"""

from __future__ import annotations

import csv
import json
from datetime import datetime, timezone
from pathlib import Path

from steward_core import score_day, month_to_date, run_bridge

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
HOTEL_ID = "birchwood"
DEFAULT_ANNUALIZE = 12  # one reporting month to one year


DAILY_FILES = ("daily_performance.csv", "daily_history.csv")


def _daily_rows(data_dir: Path) -> list[dict]:
    """Every day we have: the reporting month plus the rest of the year."""
    rows = []
    for name in DAILY_FILES:
        path = data_dir / name
        if path.exists():
            with path.open() as f:
                rows.extend(csv.DictReader(f))
    return sorted(rows, key=lambda r: r["date"])


def _assumptions(data_dir: Path) -> tuple[float, float, float, float]:
    hotel = json.loads((data_dir / "hotel.json").read_text())
    pnl = json.loads((data_dir / "budget_pnl.json").read_text())
    threshold = hotel.get("escalation_threshold", 82000)
    return pnl["net_operating_income"], hotel["cap_rate"], hotel["flow_through"], threshold


def _driver(row: dict) -> str:
    """The single, deterministic driver of the day. Rules, not the model."""
    rgi = float(row["rgi"])
    day_type = row.get("day_type", "")
    if rgi < 95 and day_type == "weekend":
        return "weekend ADR below the competitive set"
    if rgi < 95:
        return "ADR below the competitive set"
    if float(row["occupancy"]) < 0.72:
        return "occupancy below budget"
    return "on plan"


def _fallback_flash(snap: dict) -> str:
    """A plain factual line, used only if the agent does not write the prose."""
    vi = snap["bridge"]["value_impact"]
    direction = "reduced" if vi < 0 else "added to"
    return (f"On {snap['date'].date()}, RGI was {snap['kpis']['rgi']:.0f} "
            f"({snap['driver']}); month-to-date performance {direction} estimated "
            f"value by ${abs(vi):,.0f}.")


def _implied_value(rows: list[dict], base_noi: float, cap: float, flow: float,
                   annualize: float = DEFAULT_ANNUALIZE) -> float:
    mtd = month_to_date(rows)
    return run_bridge(base_noi, mtd["revenue_variance"], cap, flow, annualize=annualize).implied_value


def build_daily_snapshot(date: str, data_dir: Path = DATA,
                         threshold: float | None = None,
                         cap_rate: float | None = None,
                         flow_through: float | None = None,
                         annualize: float | None = None) -> dict:
    """
    Build the daily_snapshots document for one date (YYYY-MM-DD).
    `threshold` flags a day whose change in implied value is material. When None,
    the owner's threshold from hotel.json is used; pass a value to override it
    (for example, the figure the owner typed in the UI).
    `cap_rate`, `flow_through` and `annualize` override the assumptions (the
    owner changing them on the Valuation Bridge screen); the math is unchanged.
    """
    rows = _daily_rows(data_dir)
    by_date = {r["date"]: r for r in rows}
    if date not in by_date:
        raise ValueError(f"no performance data for {date}")
    base_noi, cap, flow, owner_threshold = _assumptions(data_dir)
    if threshold is None:
        threshold = owner_threshold
    cap = cap_rate if cap_rate is not None else cap
    flow = flow_through if flow_through is not None else flow
    annualize = annualize if annualize is not None else DEFAULT_ANNUALIZE

    # The bridge is month to date: only this month's days up to the date count.
    month = date[:7]
    upto = [r for r in rows if r["date"][:7] == month and r["date"] <= date]
    prior = upto[:-1]

    day = score_day(by_date[date])
    mtd = month_to_date(upto)
    bridge = run_bridge(base_noi, mtd["revenue_variance"], cap, flow, annualize=annualize)

    prior_value = (_implied_value(prior, base_noi, cap, flow, annualize)
                   if prior else bridge.base_value)
    day_value_impact = round(bridge.implied_value - prior_value, 2)

    snap = {
        "_id": f"{HOTEL_ID}:{date}",
        "hotel_id": HOTEL_ID,
        "date": datetime.strptime(date, "%Y-%m-%d").replace(tzinfo=timezone.utc),
        "kpis": {
            "occupancy": day.occupancy,
            "adr": day.adr,
            "revpar": day.revpar,
            "comp_revpar": day.comp_revpar,
            "rgi": day.rgi,
            "revpar_var_vs_budget": float(by_date[date]["revpar_var_vs_budget"]),
            "rooms_revenue": day.rooms_revenue,
            "budget_rooms_revenue": day.budget_rooms_revenue,
        },
        "mtd": {
            "rooms_revenue_actual": mtd["rooms_revenue"],
            "rooms_revenue_budget": mtd["budget_rooms_revenue"],
            "rooms_revenue_variance": mtd["revenue_variance"],
        },
        "bridge": {
            "annualized_revenue_variance": round(bridge.revenue_variance * bridge.annualize, 2),
            "flow_through": bridge.flow_through,
            "noi_impact": bridge.noi_impact,
            "cap_rate": bridge.cap_rate,
            "value_impact": bridge.value_impact,
            "base_value": bridge.base_value,
            "implied_value": bridge.implied_value,
        },
        "day_value_impact": day_value_impact,
        "driver": _driver(by_date[date]),
        "flash": "",  # the agent fills this; fallback below if it does not
        "threshold": threshold,  # the owner's materiality threshold applied
        "escalated": abs(day_value_impact) >= threshold,
        "created_at": datetime.now(timezone.utc),
    }
    snap["flash"] = _fallback_flash(snap)
    return snap
