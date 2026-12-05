"""Tests for steward_agent.store: the Mongo write, the file fallback, overrides."""

import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from steward_agent import store  # noqa: E402


class FakeSnapshots:
    def __init__(self):
        self.docs = {}

    def update_one(self, flt, update, upsert=False):
        doc = self.docs.setdefault(flt["_id"], {"_id": flt["_id"]} if upsert else None)
        assert doc is not None, "upsert expected"
        if "created_at" not in doc:
            doc.update(update.get("$setOnInsert", {}))
        doc.update(update["$set"])

    def find_one(self, flt):
        return self.docs.get(flt["_id"])


class FakeDb:
    def __init__(self):
        self.daily_snapshots = FakeSnapshots()


def test_save_flash_upserts_snapshot_with_bridge_numbers():
    db = FakeDb()
    out = store.save_flash("2026-11-14", "Weekend pricing cost value.", db=db)
    assert out == {"stored_in": "mongodb", "id": "birchwood:2026-11-14"}
    doc = db.daily_snapshots.docs["birchwood:2026-11-14"]
    assert doc["flash"] == "Weekend pricing cost value."
    assert doc["bridge"]["value_impact"] == -273600.0
    assert "created_at" in doc
    created = doc["created_at"]
    store.save_flash("2026-11-14", "Second version.", db=db)
    assert db.daily_snapshots.docs["birchwood:2026-11-14"]["created_at"] == created


def test_get_snapshot_returns_stored_flash_then_overrides_recompute():
    db = FakeDb()
    store.save_flash("2026-11-14", "Stored words.", db=db)
    got = store.get_snapshot("2026-11-14", db=db)
    assert got["source"] == "mongodb" and got["snapshot"]["flash"] == "Stored words."
    assert got["snapshot"]["date"] == "2026-11-14"
    # a changed cap rate is rebuilt by steward_core, not read from storage
    alt = store.get_snapshot("2026-11-14", cap_rate=0.09, db=db)
    assert alt["source"] == "files"
    assert alt["snapshot"]["bridge"]["cap_rate"] == 0.09
    assert alt["snapshot"]["bridge"]["value_impact"] == -243200.0


def test_annualize_override_flows_through_bridge():
    real_get_db = store.get_db
    store.get_db = lambda: None
    try:
        got = store.get_snapshot("2026-11-14", annualize=6)
        base = store.get_snapshot("2026-11-14")
    finally:
        store.get_db = real_get_db
    assert got["applied"]["annualize"] == 6 and base["applied"]["annualize"] == 12
    b = got["snapshot"]["bridge"]
    assert b["annualized_revenue_variance"] == -3040.0 * 6
    assert b["value_impact"] == base["snapshot"]["bridge"]["value_impact"] / 2
    assert got["snapshot"]["day_value_impact"] == base["snapshot"]["day_value_impact"] / 2


def test_threshold_override_flags_day_and_keeps_saved_flash():
    db = FakeDb()
    store.save_flash("2026-11-14", "Words.", db=db, threshold=50_000)
    assert db.daily_snapshots.docs["birchwood:2026-11-14"]["threshold"] == 50_000
    default = store.get_snapshot("2026-11-14", db=db)
    assert default["snapshot"]["threshold"] == 50_000  # the stored doc is returned as saved
    hi = store.get_snapshot("2026-11-14", threshold=5_000_000, db=db)
    lo = store.get_snapshot("2026-11-14", threshold=1, db=db)
    assert hi["snapshot"]["escalated"] is False and lo["snapshot"]["escalated"] is True
    assert hi["snapshot"]["flash"] == "Words." and hi["flash_saved"] is True
    assert hi["applied"]["threshold"] == 5_000_000


def test_local_fallback_when_no_mongo():
    real_get_db, real_path = store.get_db, store.LOCAL_FLASHES
    with tempfile.TemporaryDirectory() as tmp:
        store.get_db = lambda: None
        store.LOCAL_FLASHES = Path(tmp) / ".local" / "flashes.json"
        try:
            out = store.save_flash("2026-11-14", "Local words.")
            got = store.get_snapshot("2026-11-14")
            assert out["stored_in"] == "local file"
            assert got["source"] == "files" and got["snapshot"]["flash"] == "Local words."
            assert got["flash_saved"] is True
            assert store.get_snapshot("2026-11-15")["flash_saved"] is False
        finally:
            store.get_db, store.LOCAL_FLASHES = real_get_db, real_path


def test_series_cap_override_uses_core():
    real_get_db = store.get_db
    store.get_db = lambda: None
    try:
        base = store.get_series()
        alt = store.get_series(cap_rate=0.07)
    finally:
        store.get_db = real_get_db
    assert len(base["months"]) == 11
    assert len(base["daily"]) == 30
    assert base["daily"][-1]["implied_value"] == 32121675.0
    assert alt["daily"][-1]["implied_value"] != base["daily"][-1]["implied_value"]
    first = base["months"][0]
    assert abs(first["implied_value"] - first["ttm_noi"] / 0.08) <= 5
    assert abs(alt["months"][0]["implied_value"] - first["ttm_noi"] / 0.07) <= 1


def run_all():
    tests = [v for k, v in globals().items() if k.startswith("test_")]
    for t in tests:
        t()
        print(f"  ok  {t.__name__}")
    print(f"\n{len(tests)}/{len(tests)} tests passed")


if __name__ == "__main__":
    run_all()
