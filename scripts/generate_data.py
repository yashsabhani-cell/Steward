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
        data/daily_performance.csv, data/daily_history.csv,
        data/monthly_performance.csv, data/valuation_bridge.json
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
    "escalation_threshold": 82000,  # owner-set: flag a day whose value move exceeds this ($); ~0.25% of value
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


# Today is 2026-12-05. December is not a complete month, so the dataset ends at
# the last complete reporting month, November (2026-11-30). Nothing is dated
# after 2026-12-04.
LAST_DAY = dt.date(2026, 11, 30)
DATA_END = dt.date(2026, 12, 4)  # last day with daily data: the tracker runs to yesterday
REPORTING_MONTH = 11  # November: the reporting month used for the bridge


def build_daily():
    keys = HOTEL["keys"]
    d = dt.date(2026, 11, 1)
    rows = []
    rm_act, rm_bud = 0.0, 0.0  # reporting-month (November) totals for the bridge
    while d <= LAST_DAY:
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
        if d.month == REPORTING_MONTH:
            rm_act += rev_a
            rm_bud += rev_b
        d += dt.timedelta(days=1)
    return rows, round(rm_act, 2), round(rm_bud, 2)


# --- One year of monthly performance (penetration method, A.CRE-style) -----
# Competitive-set annual averages; monthly seasonality; property penetration.
# The budget is held at plan penetration so that variance isolates the pricing
# story (soft weekend/shoulder pricing), not seasonality.
MARKET = {"occupancy": 0.758, "adr": 173.60}  # tuned so plan penetration reproduces the budget base
OCC_SEASON = [0.82, 0.85, 0.98, 1.05, 1.08, 1.10, 1.06, 1.05, 1.08, 1.07, 0.95, 0.91]
ADR_SEASON = [0.90, 0.92, 0.98, 1.03, 1.06, 1.08, 1.05, 1.04, 1.07, 1.06, 0.98, 0.93]
DAYS_2026 = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
BUDGET_MPI, BUDGET_ARI = 0.95, 1.00           # plan penetration
ACTUAL_MPI = [0.92, 0.92, 0.95, 0.95, 0.96, 0.98, 0.95, 0.95, 0.98, 0.96, 0.95, 0.94]
ACTUAL_ARI = [0.88, 0.89, 0.99, 1.00, 1.01, 1.02, 1.00, 1.00, 1.02, 1.01, 0.98, 0.96]


def build_monthly(pnl, cap, complete_only=True):
    keys = HOTEL["keys"]
    total_rev = pnl["total_operating_revenue"]
    dept_ratio = pnl["total_departmental_expense"] / total_rev            # variable
    mgmt_ratio = MGMT_FEE                                                 # variable
    fixed_annual = (pnl["total_udoe"] + pnl["property_tax"]
                    + pnl["insurance"] - pnl["non_operating_income"]
                    + pnl["replacement_reserve"])                        # fixed
    rooms_share = REV_MIX["rooms"]

    def noi_for(occ, adr, days):
        room_rev = keys * days * occ * adr
        total_rev_m = room_rev / rooms_share
        return room_rev, total_rev_m, total_rev_m * (1 - dept_ratio - mgmt_ratio) - fixed_annual / 12

    # Per month: market line, actual (2026), and budget (also the prior-year baseline).
    actual_noi, budget_noi, meta = [], [], []
    for i in range(12):
        days = DAYS_2026[i]
        m_occ = MARKET["occupancy"] * OCC_SEASON[i]
        m_adr = MARKET["adr"] * ADR_SEASON[i]
        a_occ, a_adr = m_occ * ACTUAL_MPI[i], m_adr * ACTUAL_ARI[i]
        b_occ, b_adr = m_occ * BUDGET_MPI, m_adr * BUDGET_ARI
        room_rev, total_rev_m, a_noi = noi_for(a_occ, a_adr, days)
        _, _, b_noi = noi_for(b_occ, b_adr, days)
        actual_noi.append(a_noi)
        budget_noi.append(b_noi)
        meta.append((days, m_occ, m_adr, a_occ, a_adr, room_rev, total_rev_m))

    # Trailing-twelve-month NOI: 2026 actuals replace prior-year budget months one by one.
    rows = []
    for i in range(12):
        ttm_noi = sum(actual_noi[: i + 1]) + sum(budget_noi[i + 1:])
        implied_value = ttm_noi / cap
        days, m_occ, m_adr, a_occ, a_adr, room_rev, total_rev_m = meta[i]
        m_revpar, revpar = m_occ * m_adr, a_occ * a_adr
        rows.append({
            "month": f"2026-{i+1:02d}", "days": days,
            "market_occ": round(m_occ, 4), "market_adr": round(m_adr, 2),
            "market_revpar": round(m_revpar, 2),
            "occupancy": round(a_occ, 4), "adr": round(a_adr, 2),
            "revpar": round(revpar, 2),
            "mpi": round(a_occ / m_occ * 100, 1),
            "ari": round(a_adr / m_adr * 100, 1),
            "rgi": round(revpar / m_revpar * 100, 1),
            "room_revenue": round(room_rev, 2),
            "total_revenue": round(total_rev_m, 2),
            "monthly_noi": round(actual_noi[i], 2),
            "ttm_noi": round(ttm_noi, 2),
            "implied_value": round(implied_value, 2),
        })
    # Today is 2026-12-05; December is not yet a complete month, so the value
    # line ends at November. (TTM math still uses all 12 months internally.)
    return rows[:11] if complete_only else rows


# --- Daily history: the other eleven months, day by day ---------------------
def build_daily_history(monthly):
    """
    Daily rows for every day outside the reporting month, up to DATA_END
    (2026-12-04), so the Daily Flash can open any day of the year so far, including
    the first days of the current month. `monthly` is the full twelve-month series
    (December is not published as a month, but its first days are tracked daily).
    Each month is built from its monthly row:
    the day-type shape (weekend full but underpriced, Sunday shoulder) comes from
    the reporting month, then occupancy, ADR and comp RevPAR are scaled so the
    month reconciles to the monthly row. The daily budget is the month's plan
    (plan penetration of the market line), flat across the month's days.
    """
    keys = HOTEL["keys"]
    nov, _, _ = build_daily()
    nov_sold = sum(r["rooms_sold"] for r in nov)
    nov_occ = nov_sold / (keys * len(nov))
    nov_adr = sum(r["rooms_revenue"] for r in nov) / nov_sold
    occ_f = {t: ACTUAL[t]["occupancy"] / nov_occ for t in ACTUAL}
    adr_f = {t: ACTUAL[t]["adr"] / nov_adr for t in ACTUAL}
    comp_f = {"weekday": 1.0, "sunday": 1.0,
              "weekend": COMP_REVPAR["weekend"] / COMP_REVPAR["weekday"]}

    rows = []
    for i, m in enumerate(monthly):
        if m["month"] == HOTEL["reporting_month"]:
            continue
        dates = [dt.date(2026, i + 1, n + 1) for n in range(m["days"])]
        types = [day_type(d) for d in dates]
        sold = [min(keys, round(keys * m["occupancy"] * occ_f[t])) for t in types]
        raw_adr = [m["adr"] * adr_f[t] for t in types]
        adr_scale = m["room_revenue"] / sum(n * a for n, a in zip(sold, raw_adr))
        adr = [round(a * adr_scale, 2) for a in raw_adr]
        raw_comp = [m["market_revpar"] * comp_f[t] for t in types]
        comp_scale = m["market_revpar"] * m["days"] / sum(raw_comp)
        comp = [round(c * comp_scale, 2) for c in raw_comp]
        rev_b = round(keys * (m["market_occ"] * BUDGET_MPI) * (m["market_adr"] * BUDGET_ARI), 2)
        revpar_b = round(rev_b / keys, 2)
        for d, t, n, a, c in zip(dates, types, sold, adr, comp):
            if d > DATA_END:  # scaled over the whole month, published only to DATA_END
                continue
            rev_a = round(n * a, 2)
            revpar_a = round(rev_a / keys, 2)
            rows.append({
                "date": d.isoformat(), "day_type": t, "rooms_available": keys,
                "rooms_sold": n, "occupancy": round(n / keys, 4),
                "adr": a, "revpar": revpar_a, "rooms_revenue": rev_a,
                "budget_revpar": revpar_b, "budget_rooms_revenue": rev_b,
                "comp_revpar": c, "rgi": round(revpar_a / c * 100, 1),
                "revpar_var_vs_budget": round(revpar_a - revpar_b, 2),
            })
    return rows


def main():
    pnl = build_annual_pnl()
    rows, month_act, month_bud = build_daily()
    monthly = build_monthly(pnl, HOTEL["cap_rate"])
    history = build_daily_history(build_monthly(pnl, HOTEL["cap_rate"], complete_only=False))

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
    with (DATA / "daily_history.csv").open("w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(history[0].keys()))
        w.writeheader()
        w.writerows(history)
    with (DATA / "monthly_performance.csv").open("w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(monthly[0].keys()))
        w.writeheader()
        w.writerows(monthly)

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
    print("-" * 40)
    print("Monthly series (month: RGI, implied value):")
    for m in monthly:
        print(f"  {m['month']}  RGI {m['rgi']:5.1f}   value ${m['implied_value']:,.0f}")


if __name__ == "__main__":
    main()
