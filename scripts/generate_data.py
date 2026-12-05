"""
Generate synthetic daily-performance and valuation data for Steward.

Scope: daily performance reporting and how it affects valuation.
One illustrative select-service hotel, one month of daily actuals vs budget and
comp set, plus the valuation bridge (performance -> NOI -> value at a cap rate).

All figures are synthetic. No real STR, PMS or financial data is used.
Run:  python3 scripts/generate_data.py
Writes: data/hotel.json, data/budget.json, data/daily_performance.csv, data/valuation_bridge.json
"""

import csv
import json
import datetime as dt
from pathlib import Path

DATA = Path(__file__).resolve().parent.parent / "data"

# --- Hotel profile and valuation assumptions -------------------------------
HOTEL = {
    "name": "The Hungerford (illustrative)",
    "keys": 120,
    "segment": "Upscale select-service",
    "market": "Secondary U.S. metro",
    "reporting_month": "2026-11",
    "cap_rate": 0.080,            # market cap rate used to convert NOI to value
    "flow_through": 0.60,         # share of a revenue change that reaches NOI
    "stabilized_annual_noi": 2314000,  # budgeted annual NOI (used as the value base)
    "note": "Synthetic data for a hackathon demo. Not a real property.",
}

# Budget held flat for simplicity: the story is actuals vs this line.
BUDGET = {
    "occupancy": 0.75,
    "adr": 185.00,
}

# Comp-set RevPAR by day type (what the market is achieving).
COMP_REVPAR = {"weekday": 140.00, "weekend": 178.00}

# Actual performance by day type. The planted story: weekend demand is strong
# (high comp RevPAR) but the hotel underprices weekends (soft ADR) -> low RGI,
# which is the single finding that drives the value impact.
ACTUAL = {
    "weekday": {"occupancy": 0.76, "adr": 186.00},   # roughly on budget
    "weekend": {"occupancy": 0.82, "adr": 158.00},   # full, but underpriced
    "sunday":  {"occupancy": 0.70, "adr": 179.00},   # shoulder day, on track
}


def day_type(d: dt.date) -> str:
    wd = d.weekday()  # Mon=0 ... Sun=6
    if wd in (4, 5):          # Fri, Sat
        return "weekend"
    if wd == 6:               # Sun
        return "sunday"
    return "weekday"


def comp_key(day_t: str) -> str:
    return "weekend" if day_t in ("weekend",) else "weekday"


def build():
    year, month = 2026, 11
    d = dt.date(year, month, 1)
    rows = []
    keys = HOTEL["keys"]

    tot_rooms_rev_act = 0.0
    tot_rooms_rev_bud = 0.0

    while d.month == month:
        dt_ = day_type(d)
        a = ACTUAL[dt_] if dt_ != "sunday" else ACTUAL["sunday"]
        occ_a, adr_a = a["occupancy"], a["adr"]
        rooms_sold = round(keys * occ_a)
        rooms_rev_a = round(rooms_sold * adr_a, 2)
        revpar_a = round(rooms_rev_a / keys, 2)

        occ_b, adr_b = BUDGET["occupancy"], BUDGET["adr"]
        rooms_rev_b = round(keys * occ_b * adr_b, 2)
        revpar_b = round(rooms_rev_b / keys, 2)

        comp = COMP_REVPAR[comp_key(dt_)]
        rgi = round(revpar_a / comp * 100, 1)

        rows.append({
            "date": d.isoformat(),
            "day_type": dt_,
            "rooms_available": keys,
            "rooms_sold": rooms_sold,
            "occupancy": round(rooms_sold / keys, 4),
            "adr": round(adr_a, 2),
            "revpar": revpar_a,
            "rooms_revenue": rooms_rev_a,
            "budget_revpar": revpar_b,
            "budget_rooms_revenue": rooms_rev_b,
            "comp_revpar": comp,
            "rgi": rgi,
            "revpar_var_vs_budget": round(revpar_a - revpar_b, 2),
        })
        tot_rooms_rev_act += rooms_rev_a
        tot_rooms_rev_bud += rooms_rev_b
        d += dt.timedelta(days=1)

    # --- Valuation bridge: performance -> NOI -> value ---------------------
    month_rev_var = round(tot_rooms_rev_act - tot_rooms_rev_bud, 2)   # negative = shortfall
    annualized_rev_var = round(month_rev_var * 12, 2)
    noi_impact = round(annualized_rev_var * HOTEL["flow_through"], 2)
    value_impact = round(noi_impact / HOTEL["cap_rate"], 2)

    base_value = round(HOTEL["stabilized_annual_noi"] / HOTEL["cap_rate"], 2)
    implied_value = round(base_value + value_impact, 2)

    bridge = {
        "method": "Daily rooms-revenue variance vs budget, annualized x12, "
                  "times flow-through, divided by the market cap rate.",
        "month_rooms_revenue_actual": round(tot_rooms_rev_act, 2),
        "month_rooms_revenue_budget": round(tot_rooms_rev_bud, 2),
        "month_rooms_revenue_variance": month_rev_var,
        "annualized_revenue_variance": annualized_rev_var,
        "flow_through": HOTEL["flow_through"],
        "noi_impact": noi_impact,
        "cap_rate": HOTEL["cap_rate"],
        "base_value_at_budget": base_value,
        "value_impact": value_impact,
        "implied_value": implied_value,
    }

    DATA.mkdir(exist_ok=True)
    (DATA / "hotel.json").write_text(json.dumps(HOTEL, indent=2))
    (DATA / "budget.json").write_text(json.dumps(BUDGET, indent=2))
    (DATA / "valuation_bridge.json").write_text(json.dumps(bridge, indent=2))
    with (DATA / "daily_performance.csv").open("w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
        w.writeheader()
        w.writerows(rows)

    print(f"Days written: {len(rows)}")
    print(f"Month rooms revenue  actual: ${tot_rooms_rev_act:,.0f}")
    print(f"Month rooms revenue  budget: ${tot_rooms_rev_bud:,.0f}")
    print(f"Month variance:              ${month_rev_var:,.0f}")
    print(f"Annualized variance:         ${annualized_rev_var:,.0f}")
    print(f"NOI impact (x{HOTEL['flow_through']}):           ${noi_impact:,.0f}")
    print(f"Value impact (/{HOTEL['cap_rate']}):        ${value_impact:,.0f}")
    print(f"Implied value:               ${implied_value:,.0f}")


if __name__ == "__main__":
    build()
