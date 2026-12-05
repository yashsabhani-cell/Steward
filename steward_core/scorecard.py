"""
Scorecard: daily and month-to-date hotel performance metrics.

Pure functions. Every figure Steward reports comes from here, never from the
model. The agent narrates; this module computes.
"""

from __future__ import annotations
from dataclasses import dataclass


def revpar(occupancy: float, adr: float) -> float:
    """Revenue per available room = occupancy x ADR."""
    return round(occupancy * adr, 2)


def index(value: float, benchmark: float) -> float:
    """A penetration index (RGI/ARI/MPI): value vs benchmark, 100 = parity."""
    if benchmark == 0:
        raise ValueError("benchmark must be non-zero")
    return round(value / benchmark * 100, 1)


def rgi(property_revpar: float, comp_revpar: float) -> float:
    """Revenue Generation Index: property RevPAR vs competitive-set RevPAR."""
    return index(property_revpar, comp_revpar)


def variance(actual: float, budget: float) -> float:
    """Actual minus budget. Negative is unfavourable for revenue."""
    return round(actual - budget, 2)


@dataclass
class DayScore:
    date: str
    occupancy: float
    adr: float
    revpar: float
    comp_revpar: float
    rgi: float
    rooms_revenue: float
    budget_rooms_revenue: float
    revenue_variance: float


def score_day(row: dict) -> DayScore:
    """Compute one day's scorecard from a daily_performance.csv row."""
    keys = float(row["rooms_available"])
    rooms_sold = float(row["rooms_sold"])
    adr = float(row["adr"])
    occ = round(rooms_sold / keys, 4)
    rooms_rev = round(rooms_sold * adr, 2)   # revenue = rooms sold x ADR
    rp = round(rooms_rev / keys, 2)          # RevPAR follows from revenue
    comp = float(row["comp_revpar"])
    budget_rev = float(row["budget_rooms_revenue"])
    return DayScore(
        date=row["date"],
        occupancy=occ,
        adr=adr,
        revpar=rp,
        comp_revpar=comp,
        rgi=rgi(rp, comp),
        rooms_revenue=rooms_rev,
        budget_rooms_revenue=budget_rev,
        revenue_variance=variance(rooms_rev, budget_rev),
    )


def month_to_date(rows: list[dict]) -> dict:
    """Aggregate a list of daily rows into a month-to-date scorecard."""
    if not rows:
        raise ValueError("no rows")
    keys = float(rows[0]["rooms_available"])
    days = len(rows)
    rooms_sold = sum(float(r["rooms_sold"]) for r in rows)
    rooms_rev = sum(float(r["rooms_revenue"]) for r in rows)
    budget_rev = sum(float(r["budget_rooms_revenue"]) for r in rows)
    comp_rev = sum(float(r["comp_revpar"]) * keys for r in rows)
    available = keys * days
    mtd_revpar = round(rooms_rev / available, 2)
    comp_revpar = round(comp_rev / available, 2)
    return {
        "days": days,
        "occupancy": round(rooms_sold / available, 4),
        "adr": round(rooms_rev / rooms_sold, 2) if rooms_sold else 0.0,
        "revpar": mtd_revpar,
        "comp_revpar": comp_revpar,
        "rgi": rgi(mtd_revpar, comp_revpar),
        "rooms_revenue": round(rooms_rev, 2),
        "budget_rooms_revenue": round(budget_rev, 2),
        "revenue_variance": variance(rooms_rev, budget_rev),
    }
