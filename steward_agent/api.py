"""
JSON command line the Next.js app calls, so every figure on screen comes from
steward_core and never from the UI.

    python3 -m steward_agent.api dates
    python3 -m steward_agent.api snapshot 2026-11-14 [--cap 0.08] [--flow 0.6] [--annualize 12] [--threshold 82000]
    python3 -m steward_agent.api series [--cap 0.08] [--month 2026-03]

Prints one JSON object on stdout. On error prints {"error": ...} and exits 1.
"""

from __future__ import annotations

import argparse
import json
import re
import sys

from . import store


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="steward_agent.api")
    sub = parser.add_subparsers(dest="cmd", required=True)
    sub.add_parser("dates")
    snap = sub.add_parser("snapshot")
    snap.add_argument("date")
    snap.add_argument("--cap", type=float)
    snap.add_argument("--flow", type=float)
    snap.add_argument("--annualize", type=float)
    snap.add_argument("--threshold", type=float)
    series = sub.add_parser("series")
    series.add_argument("--cap", type=float)
    series.add_argument("--month", help="YYYY-MM for the day-by-day line (default: reporting month)")
    args = parser.parse_args(argv)

    try:
        if args.cmd == "dates":
            out = store.list_dates()
        elif args.cmd == "snapshot":
            if args.cap is not None and not 0 < args.cap < 1:
                raise ValueError("cap rate must be between 0 and 1")
            if args.flow is not None and not 0 <= args.flow <= 1:
                raise ValueError("flow-through must be between 0 and 1")
            if args.threshold is not None and args.threshold < 0:
                raise ValueError("threshold must not be negative")
            if args.annualize is not None and not 0 < args.annualize <= 365:
                raise ValueError("annualisation factor must be above 0 and at most 365")
            out = store.get_snapshot(args.date, args.cap, args.flow, args.annualize, args.threshold)
        else:
            if args.cap is not None and not 0 < args.cap < 1:
                raise ValueError("cap rate must be between 0 and 1")
            if args.month is not None and not re.fullmatch(r"\d{4}-\d{2}", args.month):
                raise ValueError("month must be YYYY-MM")
            out = store.get_series(args.cap, args.month)
    except Exception as exc:  # surfaced to the UI as a readable message
        print(json.dumps({"error": str(exc)}))
        return 1
    print(json.dumps(out))
    return 0


if __name__ == "__main__":
    sys.exit(main())
