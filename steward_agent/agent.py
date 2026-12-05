"""
Steward's daily-flash agent, on the Claude Agent SDK.

The agent reads the day's numbers through tools that wrap steward_core, then
writes the flash narrative in words. It never computes figures: the tools do.

The Agent SDK is imported lazily so this file (and the tools it defines) can be
imported and unit-tested without the SDK installed. Run the agent with:
    python3 -m steward_agent.agent 2026-11-14
Requires ANTHROPIC_API_KEY in the environment (or .env).
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

from . import store
from .snapshot import build_daily_snapshot, HOTEL_ID

ROOT = Path(__file__).resolve().parent.parent

SYSTEM_PROMPT = """You are Steward, an asset manager reporting to the owner of one hotel.

Each day you write a short "flash": two or three sentences, formal and plain, in
the register of a senior asset manager. Lead with the answer. Name the one driver.
State the value impact in dollars.

Rules:
- Every number you use comes from the get_daily_snapshot tool. Never calculate a
  figure yourself; quote the tool's figures exactly.
- No contractions, no exclamation marks, no superlatives.
- If the day's change in value is material (the snapshot's `escalated` is true),
  say so plainly and recommend the owner review it.
- Do not invent causes. Use the `driver` the tool reports.
Then call save_flash with your text so it is stored on the snapshot.
"""


def _serialisable(snap: dict) -> dict:
    """Dates to ISO strings so the tool can return JSON to the model."""
    out = dict(snap)
    out["date"] = snap["date"].date().isoformat()
    out["created_at"] = snap["created_at"].isoformat()
    return out


def build_tools():
    """Define the SDK tools. Imported lazily so the module loads without the SDK."""
    from claude_agent_sdk import tool, create_sdk_mcp_server

    @tool("get_daily_snapshot",
          "Get the computed scorecard and valuation bridge for a date (YYYY-MM-DD). "
          "Optional `threshold` ($) overrides the owner's materiality threshold for flagging the day.",
          {"type": "object",
           "properties": {"date": {"type": "string"}, "threshold": {"type": "number"}},
           "required": ["date"]})
    async def get_daily_snapshot(args):
        snap = build_daily_snapshot(args["date"], threshold=args.get("threshold"))
        return {"content": [{"type": "text", "text": json.dumps(_serialisable(snap))}]}

    @tool("save_flash",
          "Save the flash narrative you wrote for a date. Pass the same `threshold` "
          "you used with get_daily_snapshot, if you passed one.",
          {"type": "object",
           "properties": {"date": {"type": "string"}, "flash": {"type": "string"},
                          "threshold": {"type": "number"}},
           "required": ["date", "flash"]})
    async def save_flash(args):
        # Updates the day's daily_snapshots document in MongoDB (numbers are
        # rebuilt by steward_core; only the flash text comes from the model).
        try:
            result = store.save_flash(args["date"], args["flash"],
                                      threshold=args.get("threshold"))
        except Exception as exc:
            return {"content": [{"type": "text", "text": f"Could not save flash: {exc}"}],
                    "is_error": True}
        return {"content": [{"type": "text",
                             "text": f"Saved flash for {result['id']} in {result['stored_in']}."}]}

    return create_sdk_mcp_server(name="steward", version="1.0.0",
                                 tools=[get_daily_snapshot, save_flash])


async def run(date: str):
    from claude_agent_sdk import query, ClaudeAgentOptions

    store.load_env()  # ANTHROPIC_API_KEY and MONGODB_URI from .env
    server = build_tools()
    options = ClaudeAgentOptions(
        system_prompt=SYSTEM_PROMPT,
        mcp_servers={"steward": server},
        allowed_tools=["mcp__steward__get_daily_snapshot", "mcp__steward__save_flash"],
    )
    prompt = f"Write and save the daily flash for {date}."
    async for message in query(prompt=prompt, options=options):
        print(message)


if __name__ == "__main__":
    import asyncio
    date = sys.argv[1] if len(sys.argv) > 1 else "2026-11-14"
    asyncio.run(run(date))
