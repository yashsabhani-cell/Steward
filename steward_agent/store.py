"""
Where Steward's data comes from and where the daily flash is saved.

MongoDB Atlas is the store (MONGODB_URI in .env). If it is not configured or
not reachable, everything falls back to the files in data/, and flashes are
kept in .local/flashes.json (git-ignored) so the app still works end to end.

Every figure is built by steward_core (through snapshot.py); this module only
moves documents. `source` in each result says which store answered.
"""

from __future__ import annotations

import csv
import json
import os
from datetime import datetime
from pathlib import Path

from steward_core import value_from_noi

from .snapshot import DAILY_FILES, DATA, DEFAULT_ANNUALIZE, HOTEL_ID, ROOT, build_daily_snapshot, _assumptions

# STEWARD_LOCAL_FLASHES lets tests point the no-Atlas fallback at a scratch file.
LOCAL_FLASHES = Path(os.environ.get("STEWARD_LOCAL_FLASHES") or ROOT / ".local" / "flashes.json")
_client = None


def load_env() -> None:
    """Read KEY=value lines from .env into os.environ (existing values win)."""
    env_file = ROOT / ".env"
    if not env_file.exists():
        return
    for line in env_file.read_text().splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        os.environ.setdefault(key.strip(), value.strip().strip('"').strip("'"))


def get_db():
    """The Mongo database, or None if Atlas is not configured or reachable."""
    global _client
    load_env()
    uri = os.environ.get("MONGODB_URI")
    if not uri:
        return None
    try:
        from pymongo import MongoClient
        if _client is None:
            _client = MongoClient(uri, serverSelectionTimeoutMS=4000)
            _client.admin.command("ping")
        return _client[os.environ.get("MONGODB_DB", "steward")]
    except Exception:
        _client = None
        return None


def _jsonable(doc: dict) -> dict:
    out = {}
    for key, value in doc.items():
        if isinstance(value, datetime):
            out[key] = value.date().isoformat() if key in ("date", "month") else value.isoformat()
        elif isinstance(value, dict):
            out[key] = _jsonable(value)
        else:
            out[key] = value
    return out


def _local_flashes() -> dict:
    try:
        return json.loads(LOCAL_FLASHES.read_text())
    except (OSError, ValueError):
        return {}


def save_flash(date: str, flash: str, db=None, threshold: float | None = None) -> dict:
    """
    Store the agent's flash on the day's daily_snapshots document.

    The numbers are rebuilt by steward_core, so the saved document always
    reconciles to the bridge; the model only supplies `flash`.
    Returns {"stored_in": "mongodb" | "local file", "id": ...}.
    """
    snap = build_daily_snapshot(date, threshold=threshold)
    snap["flash"] = flash
    db = db if db is not None else get_db()
    if db is not None:
        created_at = snap.pop("created_at")
        doc_id = snap.pop("_id")
        db.daily_snapshots.update_one(
            {"_id": doc_id},
            {"$set": snap, "$setOnInsert": {"created_at": created_at}},
            upsert=True,
        )
        return {"stored_in": "mongodb", "id": doc_id}
    LOCAL_FLASHES.parent.mkdir(exist_ok=True)
    flashes = _local_flashes()
    flashes[date] = flash
    LOCAL_FLASHES.write_text(json.dumps(flashes, indent=2))
    return {"stored_in": "local file", "id": snap["_id"]}


def _csv_rows(name: str) -> list[dict]:
    with (DATA / name).open(newline="") as f:
        return list(csv.DictReader(f))


def list_dates(db=None) -> dict:
    """All days available, plus `default`: the latest day (the tracker opens on it)."""
    db = db if db is not None else get_db()
    dates = {r["date"] for name in DAILY_FILES if (DATA / name).exists() for r in _csv_rows(name)}
    source = "files"
    if db is not None:
        stored = {d["_id"] for name in ("daily_performance", "daily_history")
                  for d in db[name].find({}, {"_id": 1})}
        if stored:
            dates |= stored
            source = "mongodb"
    ordered = sorted(dates)
    reporting = json.loads((DATA / "hotel.json").read_text())["reporting_month"]
    return {"source": source, "dates": ordered, "default": ordered[-1],
            "reporting_month": reporting}


def get_assumptions() -> dict:
    hotel = json.loads((DATA / "hotel.json").read_text())
    base_noi, cap, flow, threshold = _assumptions(DATA)
    return {
        "hotel": {k: hotel[k] for k in ("name", "keys", "segment", "market", "reporting_month")},
        "base_noi": base_noi,
        "cap_rate": cap,
        "flow_through": flow,
        "annualize": DEFAULT_ANNUALIZE,
        "escalation_threshold": threshold,
    }


def get_snapshot(date: str, cap_rate: float | None = None,
                 flow_through: float | None = None, annualize: float | None = None,
                 threshold: float | None = None, db=None) -> dict:
    """
    The day's snapshot. With the owner's defaults, the stored daily_snapshots
    document is returned if one exists (it carries the agent's flash); otherwise
    it is built by steward_core. A changed threshold is rebuilt by steward_core
    and keeps the stored flash; changed bridge assumptions are rebuilt and drop
    it, because the flash quotes the default figures.
    """
    bridge_override = any(v is not None for v in (cap_rate, flow_through, annualize))
    if bridge_override:
        db = None
    elif db is None:
        db = get_db()
    stored = db.daily_snapshots.find_one({"_id": f"{HOTEL_ID}:{date}"}) if db is not None else None
    source = "mongodb" if stored else "files"
    saved_flash = stored["flash"] if stored else _local_flashes().get(date)

    if stored and not bridge_override and threshold is None:
        snap, flash_saved = _jsonable(stored), True
    else:
        snap = _jsonable(build_daily_snapshot(date, threshold=threshold, cap_rate=cap_rate,
                                              flow_through=flow_through, annualize=annualize))
        flash_saved = bool(saved_flash) and not bridge_override
        if flash_saved:
            snap["flash"] = saved_flash
    assumptions = get_assumptions()
    applied = {"cap_rate": snap["bridge"]["cap_rate"],
               "flow_through": snap["bridge"]["flow_through"],
               "annualize": annualize if annualize is not None else assumptions["annualize"],
               "threshold": snap["threshold"]}
    return {"source": source, "flash_saved": flash_saved,
            "snapshot": snap, "assumptions": assumptions, "applied": applied}


def get_series(cap_rate: float | None = None, month: str | None = None, db=None) -> dict:
    """
    Trailing-12-month NOI and implied value by month, plus a month's
    running implied value by day. A changed cap rate re-capitalises
    through steward_core (value_from_noi for months, the bridge for days).
    """
    db = db if db is not None else get_db()
    rows, source = None, "files"
    if db is not None:
        found = [_jsonable(r) for r in db.monthly_performance.find({"hotel_id": HOTEL_ID}).sort("month", 1)]
        if found:
            rows, source = found, "mongodb"
    if rows is None:
        rows = [{k: _num(v) for k, v in r.items()} for r in _csv_rows("monthly_performance.csv")]
    cap = cap_rate if cap_rate is not None else get_assumptions()["cap_rate"]
    months = []
    for r in rows:
        value = r["implied_value"] if cap_rate is None else value_from_noi(r["ttm_noi"], cap)
        months.append({"month": str(r["month"])[:7], "rgi": r["rgi"], "monthly_noi": r["monthly_noi"],
                       "ttm_noi": r["ttm_noi"], "implied_value": value})
    listing = list_dates(db)
    month = month or listing["reporting_month"]
    daily = []
    for date in (d for d in listing["dates"] if d.startswith(month)):
        snap = build_daily_snapshot(date, cap_rate=cap_rate)
        daily.append({"date": date, "implied_value": snap["bridge"]["implied_value"],
                      "day_value_impact": snap["day_value_impact"]})
    return {"source": source, "cap_rate": cap, "months": months,
            "daily_months": sorted({d[:7] for d in listing["dates"]}),
            "month": month, "daily": daily}


def _num(value):
    try:
        return float(value)
    except (TypeError, ValueError):
        return value
