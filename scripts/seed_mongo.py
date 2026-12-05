"""Load Steward's synthetic data into MongoDB Atlas.

Reads MONGODB_URI from your .env (never commit .env), then loads everything
in data/ into the database named by MONGODB_DB (default: "steward").
Safe to re-run: each run replaces the seed data, and never touches the
snapshots the agent has written.

Run:  python3 scripts/seed_mongo.py           (load into Atlas)
      python3 scripts/seed_mongo.py --dry-run (show what would load, no connection)

Collections
-----------
hotel                 1 doc   _id "birchwood"   profile + cap_rate + flow_through
budget                1 doc   _id "2026"        daily budget line + annual USALI P&L
daily_performance    30 docs  _id "2026-11-01"  one per day; `date` is a real date
daily_history       308 docs  _id "2026-01-01"  January to October plus December 1-4, one per day (same fields)
monthly_performance  11 docs  _id "2026-01"     one per month; `month` is a real date
valuation_bridge      1 doc   _id "2026-11"     the worked bridge for the demo month
daily_snapshots       agent-written, one per hotel per day (schema below)

daily_snapshots schema (agree with Yash; the bridge fills the numbers)
----------------------------------------------------------------------
{
  _id:            "birchwood:2026-11-14",
  hotel_id:       "birchwood",
  date:           ISODate("2026-11-14"),
  kpis:           { occupancy, adr, revpar, comp_revpar, rgi,
                    revpar_var_vs_budget, rooms_revenue, budget_rooms_revenue },
  mtd:            { rooms_revenue_actual, rooms_revenue_budget, rooms_revenue_variance },
  bridge:         { annualized_revenue_variance, flow_through, noi_impact,
                    cap_rate, value_impact, base_value, implied_value },
  day_value_impact: number,   # change in implied_value vs the previous day
  driver:         string,     # the one driver, e.g. "weekend ADR"
  flash:          string,     # the agent's narrative (model writes words, never numbers)
  escalated:      bool,       # true when day_value_impact passes the threshold
  created_at:     ISODate
}
The "Value Over Time" line is daily_snapshots sorted by date, plotting
bridge.implied_value. Index: unique (hotel_id, date).
"""

import csv
import json
import os
import sys
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
HOTEL_ID = "birchwood"


def load_env():
    """Read KEY=value lines from .env into os.environ (no extra package needed)."""
    env_file = ROOT / ".env"
    if not env_file.exists():
        return
    for line in env_file.read_text().splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        os.environ.setdefault(key.strip(), value.strip().strip('"').strip("'"))


def to_number(value):
    """CSV cells arrive as text; turn numbers back into numbers."""
    try:
        number = float(value)
    except ValueError:
        return value
    return int(number) if number.is_integer() and "." not in value else number


def read_csv(name):
    with open(DATA / name, newline="") as f:
        return [{k: to_number(v) for k, v in row.items()} for row in csv.DictReader(f)]


def read_json(name):
    with open(DATA / name) as f:
        return json.load(f)


def utc_date(text, fmt):
    return datetime.strptime(text, fmt).replace(tzinfo=timezone.utc)


def build_documents():
    hotel = read_json("hotel.json")
    reporting_month = hotel["reporting_month"]

    def daily_docs(name):
        docs = []
        for row in read_csv(name):
            day = row["date"]
            row["_id"] = day
            row["hotel_id"] = HOTEL_ID
            row["date"] = utc_date(day, "%Y-%m-%d")
            docs.append(row)
        return docs

    daily = daily_docs("daily_performance.csv")
    history = daily_docs("daily_history.csv")

    monthly = []
    for row in read_csv("monthly_performance.csv"):
        month = row["month"]
        row["_id"] = month
        row["hotel_id"] = HOTEL_ID
        row["month"] = utc_date(month, "%Y-%m")
        monthly.append(row)

    return {
        "hotel": [{"_id": HOTEL_ID, **hotel}],
        "budget": [{
            "_id": "2026",
            "hotel_id": HOTEL_ID,
            "daily": read_json("budget.json"),
            "annual_pnl": read_json("budget_pnl.json"),
        }],
        "daily_performance": daily,
        "daily_history": history,
        "monthly_performance": monthly,
        "valuation_bridge": [{
            "_id": reporting_month,
            "hotel_id": HOTEL_ID,
            "month": utc_date(reporting_month, "%Y-%m"),
            **read_json("valuation_bridge.json"),
        }],
    }


def main():
    docs = build_documents()

    if "--dry-run" in sys.argv:
        for name, items in docs.items():
            print(f"{name:20} {len(items):3} docs   e.g. _id={items[0]['_id']!r}")
        print("daily_snapshots      (created empty, with a unique hotel_id+date index)")
        return

    load_env()
    uri = os.environ.get("MONGODB_URI")
    if not uri:
        sys.exit("MONGODB_URI is missing. Copy .env.example to .env and paste your Atlas string.")

    try:
        from pymongo import ASCENDING, MongoClient
    except ImportError:
        sys.exit("pymongo is not installed. Run: pip install pymongo")

    client = MongoClient(uri, serverSelectionTimeoutMS=10000)
    client.admin.command("ping")  # fails fast with a clear error if Atlas can't be reached
    db = client[os.environ.get("MONGODB_DB", "steward")]

    for name, items in docs.items():
        db[name].delete_many({})
        db[name].insert_many(items)
        print(f"loaded {len(items):3} docs into {name}")

    db.daily_performance.create_index([("hotel_id", ASCENDING), ("date", ASCENDING)])
    db.daily_history.create_index([("hotel_id", ASCENDING), ("date", ASCENDING)])
    db.monthly_performance.create_index([("hotel_id", ASCENDING), ("month", ASCENDING)])
    db.daily_snapshots.create_index(
        [("hotel_id", ASCENDING), ("date", ASCENDING)], unique=True
    )
    print(f"daily_snapshots ready ({db.daily_snapshots.count_documents({})} existing, untouched)")
    print(f"Done. Database: {db.name}")


if __name__ == "__main__":
    main()
