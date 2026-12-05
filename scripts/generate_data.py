"""
Generate synthetic data for Steward: a full annual USALI operating statement
(the valuation base) plus one month of daily performance, and the valuation
bridge that ties daily performance to value.

The P&L STRUCTURE and realistic cost ratios are modeled on a standard USALI
hotel operating statement (the format taught in Cornell SHA615 and used across
the industry). The property, its scale, and every figure here are our own and
synthetic. No licensed figures are copied; no real STR/PMS/financial data is used.

Run:  python3 scripts/generate_data.py
Writes: data/hotel.json, data/budget.json, data/budget_pnl.json,
        data/daily_performance.csv, data/valuation_bridge.json
"""

import csv
import json
import datetime as dt
from pathlib import Path

DATA = Path(__file__).resolve().parent.parent / "data"

# --- Synthetic hotel -------------------------------------------------------
HOTEL = {
    "name": "Birchwood Hotel (illustrative)",
    "keys": 150,
    "segment": "Upscale select-service",
    "market": "Secondary U.S. metro",
    "reporting_month": "2026-11",
    "cap_rate": 0.080,       # market cap rate: NOI -> value
    "flow_through": 0.60,    # share of a revenue change that reaches NOI
    "note": "Synthetic. USALI structure is an industry standard; all figures are our own.",
}

# Budget line the daily actuals are measured against.
BUDGET = {"occupancy": 0.72, "adr": 175.00}

# --- Annual budget P&L (USALI), built from ratio assumptions ---------------
# Revenue mix as a share of total operating revenue (rooms drives the rest).
REV_MIX = {
    "rooms": 0.600, "food": 0.230, "beverage": 0.090,
    "other_operated": 0.025, "business_center": 0.030, "misc_income": 0.025,
}
# Departmental expense as a share of that department's revenue.
DEPT_EXP = {
    "rooms": 0.230, "food_beverage": 0.700, "other_operated": 0.780,
    "business_center": 0.400, "misc_income": 0.500,
}
# Undistributed operating expenses, as a share of total operating revenue.
UDOE = {
    "admin_general": 0.073, "it_telecom": 0.015, "marketing": 0.039,
    "franchise_fees": 0.048, "property_maintenance": 0.043, "utilities": 0.040,
}
MGMT_FEE = 0.035          # of total revenue
PROPERTY_TAX = 0.030      # of total revenue
INSURANCE = 0.012         # of total revenue
NON_OP_INCOME = 0.009     # of total revenue (reduces NOIE)
REPLACEMENT_RESERVE = 0.040  # of total revenue


def build_annual_pnl():
    keys = HOTEL["keys"]
    rooms_rev = keys * 365 * BUDGET["occupancy"] * BUDGET["adr"]
    total_rev = rooms_rev / REV_MIX["rooms"]

    rev = {k: round(total_rev * s, 2) for k, s in REV_MIX.items()}
    rev["rooms"] = round(rooms_rev, 2)

    dept = {
        "rooms": rev["rooms"] * DEPT_EXP["rooms"],
        "food_beverage": (rev["food"] + rev["beverage"]) * DEPT_EXP["food_beverage"],
        "other_operated": rev["other_operated"] * DEPT_EXP["other_operated"],
        "business_center": rev["business_center"] * DEPT_EXP["business_center"],
        "misc_income": rev["misc_income"] * DEPT_EXP["misc_income"],
    }
    total_dept_exp = sum(dept.values())
    dept_income = total_rev - total_dept_exp

    udoe = {k: total_rev * s for k, s in UDOE.items()}
    total_udoe = sum(udoe.values())
    gop = dept_income - total_udoe

    mgmt = total_rev * MGMT_FEE
    income_before_noie = gop - mgmt

    prop_tax = total_rev * PROPERTY_TAX
    insurance = total_rev * INSURANCE
    non_op_income = total_rev * NON_OP_INCOME
    total_noie = prop_tax + insurance - non_op_income
    ebitda = income_before_noie - total_noie

    reserve = total_rev * REPLACEMENT_RESERVE
    noi = ebitda - reserve  # EBITDA less replacement reserve = valuation NOI

    pnl = {
        "total_operating_revenue": round(total_rev, 2),
        "revenue": {k: round(v, 2) for k, v in rev.items()},
        "total_departmental_expense": round(total_dept_exp, 2),
        "departmental_income": round(dept_income, 2),
        "total_udoe": round(total_udoe, 2),
        "gross_operating_profit": round(gop, 2),
        "management_fees": round(mgmt, 2),
        "income_before_noie": round(income_before_noie, 2),
        "property_tax": round(prop_tax, 2),
        "insurance": round(insurance, 2),
        "non_operating_income": round(non_op_income, 2),
        "ebitda": round(ebitda, 2),
        "replacement_reserve": round(reserve, 2),
        "net_operating_income": round(noi, 2),
        "gop_margin": round(gop / total_rev, 4),
        "noi_margin": round(noi / total_rev, 4),
    }
    return pnl


# --- One month of daily performance ---------------------------------------
COMP_REVPAR = {"weekday": 130.00, "weekend": 165.00}
ACTUAL = {
    "weekday": {"occupancy": 0.73, "adr": 176.00},   # on budget
    "weekend": {"occupancy": 0.80, "adr": 150.00},   # full but underpriced
    "sunday":  {"occupancy": 0.68, "adr": 170.00},   # shoulder, on track
}


def day_type(d):
    wd = d.weekday()
    if wd in (4, 5):
        return "weekend"
    if wd == 6:
        return "sunday"
    return "weekday"


def build_daily():
    keys = HOTEL["keys"]
    d = dt.date(2026, 11, 1)
    rows, tot_act, tot_bud = [], 0.0, 0.0
    while d.month == 11:
        dt_ = day_type(d)
        a = ACTUAL[dt_]
        sold = round(keys * a["occupancy"])
        rev_a = round(sold * a["adr"], 2)
        revpar_a = round(rev_a / keys, 2)
        rev_b = round(keys * BUDGET["occupancy"] * BUDGET["adr"], 2)
        revpar_b = round(rev_b / keys, 2)
        comp = COMP_REVPAR["weekend" if dt_ == "weekend" else "weekday"]
        rows.append({
            "date": d.isoformat(), "day_type": dt_, "rooms_available": keys,
            "rooms_sold": sold, "occupancy": round(sold / keys, 4),
            "adr": round(a["adr"], 2), "revpar": revpar_a, "rooms_revenue": rev_a,
            "budget_revpar": revpar_b, "budget_rooms_revenue": rev_b,
            "comp_revpar": comp, "rgi": round(revpar_a / comp * 100, 1),
            "revpar_var_vs_budget": round(revpar_a - revpar_b, 2),
        })
        tot_act += rev_a
        tot_bud += rev_b
        d += dt.timedelta(days=1)
    return rows, round(tot_act, 2), round(tot_bud, 2)


def main():
    pnl = build_annual_pnl()
    rows, month_act, month_bud = build_daily()

    noi = pnl["net_operating_income"]
    cap, flow = HOTEL["cap_rate"], HOTEL["flow_through"]
    base_value = round(noi / cap, 2)

    month_var = round(month_act - month_bud, 2)
    annualized = round(month_var * 12, 2)
    noi_impact = round(annualized * flow, 2)
    value_impact = round(noi_impact / cap, 2)
    implied_value = round(base_value + value_impact, 2)

    bridge = {
        "method": "Daily rooms-revenue variance vs budget, annualized x12, times "
                  "flow-through, divided by the cap rate; added to base value (NOI/cap).",
        "base_noi": noi, "cap_rate": cap, "base_value": base_value,
        "month_rooms_revenue_actual": month_act,
        "month_rooms_revenue_budget": month_bud,
        "month_rooms_revenue_variance": month_var,
        "annualized_revenue_variance": annualized,
        "flow_through": flow, "noi_impact": noi_impact,
        "value_impact": value_impact, "implied_value": implied_value,
    }

    DATA.mkdir(exist_ok=True)
    (DATA / "hotel.json").write_text(json.dumps(HOTEL, indent=2))
    (DATA / "budget.json").write_text(json.dumps(BUDGET, indent=2))
    (DATA / "budget_pnl.json").write_text(json.dumps(pnl, indent=2))
    (DATA / "valuation_bridge.json").write_text(json.dumps(bridge, indent=2))
    with (DATA / "daily_performance.csv").open("w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
        w.writeheader()
        w.writerows(rows)

    print(f"Annual total revenue:   ${pnl['total_operating_revenue']:,.0f}")
    print(f"GOP ({pnl['gop_margin']*100:.1f}%):           ${pnl['gross_operating_profit']:,.0f}")
    print(f"Base NOI ({pnl['noi_margin']*100:.1f}%):      ${noi:,.0f}")
    print(f"Base value (NOI/{cap}): ${base_value:,.0f}")
    print("-" * 40)
    print(f"Month rooms rev actual: ${month_act:,.0f}")
    print(f"Month rooms rev budget: ${month_bud:,.0f}")
    print(f"Month variance:         ${month_var:,.0f}")
    print(f"Value impact:           ${value_impact:,.0f}")
    print(f"Implied value today:    ${implied_value:,.0f}")


if __name__ == "__main__":
    main()
