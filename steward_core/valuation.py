"""
Valuation: turn performance into value.

The bridge is the core of the product. Every figure is produced here, with the
assumptions (cap rate, flow-through) as explicit arguments the owner can change.
"""

from __future__ import annotations
from dataclasses import dataclass, asdict


def value_from_noi(noi: float, cap_rate: float) -> float:
    """Direct-capitalization value = NOI / cap rate."""
    if cap_rate <= 0:
        raise ValueError("cap_rate must be positive")
    return round(noi / cap_rate, 2)


def value_impact(revenue_variance: float, flow_through: float, cap_rate: float,
                 annualize: int = 12) -> float:
    """
    Value impact of a period's revenue variance:
    variance x annualize x flow-through / cap rate.
    `annualize` scales a period to a year (12 for one month, 1 for a full year).
    """
    annual_rev = revenue_variance * annualize
    noi_impact = annual_rev * flow_through
    return round(noi_impact / cap_rate, 2)


@dataclass
class Bridge:
    base_noi: float
    cap_rate: float
    base_value: float
    revenue_variance: float
    annualize: int
    flow_through: float
    noi_impact: float
    value_impact: float
    implied_value: float


def run_bridge(base_noi: float, revenue_variance: float, cap_rate: float,
               flow_through: float, annualize: int = 12) -> Bridge:
    """Full performance-to-value bridge for one reporting period."""
    base_value = value_from_noi(base_noi, cap_rate)
    noi_impact = round(revenue_variance * annualize * flow_through, 2)
    vi = round(noi_impact / cap_rate, 2)
    return Bridge(
        base_noi=round(base_noi, 2),
        cap_rate=cap_rate,
        base_value=base_value,
        revenue_variance=round(revenue_variance, 2),
        annualize=annualize,
        flow_through=flow_through,
        noi_impact=noi_impact,
        value_impact=vi,
        implied_value=round(base_value + vi, 2),
    )


def ttm_value_series(actual_noi: list[float], budget_noi: list[float],
                     cap_rate: float) -> list[float]:
    """
    Trailing-twelve-month implied value for each month of a year, as actual
    months replace the prior-year budget baseline one at a time.
    Both lists are 12 monthly NOI figures, in order.
    """
    if len(actual_noi) != 12 or len(budget_noi) != 12:
        raise ValueError("both series must have 12 months")
    out = []
    for i in range(12):
        ttm = sum(actual_noi[: i + 1]) + sum(budget_noi[i + 1:])
        out.append(value_from_noi(ttm, cap_rate))
    return out


def as_dict(bridge: Bridge) -> dict:
    return asdict(bridge)
