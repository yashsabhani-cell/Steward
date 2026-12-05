// Tokens& offline check of Steward's daily-flash workflow.
//
// The workflow under test is the one steward_agent/agent.py runs each day:
//   get_daily_snapshot (steward_core figures) -> the model writes the flash -> save_flash.
// The model step is a synthetic stand-in (tokensand/synthetic-flashes.json), so no
// provider is called and the budget is zero. The two tools are our real Python code,
// run with MongoDB disabled and the flash store pointed at a scratch file.
// Synthetic data only. No secrets are read or written.
import { execFile } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const run = promisify(execFile);
const here = fileURLToPath(new URL(".", import.meta.url));
const root = join(here, "..");
const read = (name) => JSON.parse(readFileSync(new URL(name, import.meta.url), "utf8"));
const golden = read("./tokensand/golden.json");
const { flashes } = read("./tokensand/synthetic-flashes.json");
// The owner's default threshold is whatever hotel.json says; the check is that it is honoured.
const hotelDefaultThreshold = JSON.parse(
  readFileSync(join(root, "data", "hotel.json"), "utf8"),
).escalation_threshold;

const venv = join(root, ".venv", "bin", "python3");
const python = process.env.STEWARD_PYTHON || (existsSync(venv) ? venv : "python3");

// The agent's two tools, as the Agent SDK runs them: steward_agent.store.
const TOOL = `
import json, sys
from steward_agent import store
op, date, threshold, flash = sys.argv[1:5]
threshold = float(threshold) if threshold else None
try:
    if op == "get_daily_snapshot":
        out = store.get_snapshot(date, threshold=threshold)
    else:
        out = store.save_flash(date, flash, threshold=threshold)
    print(json.dumps(out))
except Exception as exc:
    print(json.dumps({"error": str(exc)}))
    sys.exit(1)
`;

async function tool(scratch, op, { date, threshold, flash }) {
  const env = {
    ...process.env,
    MONGODB_URI: "", // offline: never reach Atlas
    STEWARD_LOCAL_FLASHES: join(scratch, "flashes.json"),
  };
  const args = ["-c", TOOL, op, date, threshold === undefined ? "" : String(threshold), flash ?? ""];
  try {
    const { stdout } = await run(python, args, { cwd: root, env, timeout: 15_000 });
    return JSON.parse(stdout);
  } catch (error) {
    if (error.stdout) return JSON.parse(error.stdout);
    throw error;
  }
}

async function flashWorkflow(input, ctx) {
  const scratch = mkdtempSync(join(tmpdir(), "steward-flash-"));
  try {
    const snapshot = await ctx.tool("get_daily_snapshot", () => tool(scratch, "get_daily_snapshot", input));
    if (snapshot.error) return { error: snapshot.error };
    const snap = snapshot.snapshot;

    // Synthetic model response: written words, never computed figures.
    const flash = await ctx.step("model_flash", async () =>
      input.flash ? flashes[input.flash] : undefined);

    let readBack;
    if (flash) {
      await ctx.tool("save_flash", () => tool(scratch, "save_flash", { ...input, flash }));
      readBack = (await ctx.tool("read_back", () => tool(scratch, "get_daily_snapshot", input)));
    }
    return {
      snap: {
        date: snap.date,
        value_impact: snap.bridge.value_impact,
        base_value: snap.bridge.base_value,
        implied_value: snap.bridge.implied_value,
        day_value_impact: snap.day_value_impact,
        driver: snap.driver,
        threshold: snap.threshold,
        escalated: snap.escalated,
      },
      flash,
      shown: readBack ? { flash: readBack.snapshot.flash, saved: readBack.flash_saved } : { flash: snap.flash, saved: false },
    };
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }
}

const dollars = (text) => [...text.matchAll(/\$([\d,]+)/g)].map((m) => Number(m[1].replaceAll(",", "")));

function evaluate({ input, output }) {
  if (input.expectError) {
    const rejected = typeof output.error === "string" && /no performance data/.test(output.error);
    return {
      figures_from_core: true, threshold_honoured: true, flash_persisted: true,
      fallback_quotes_core: true, no_data_after_last_day: rejected,
    };
  }
  const snap = output.snap;
  const want = golden.days[input.date];
  const threshold = input.threshold ?? hotelDefaultThreshold;
  return {
    figures_from_core: !!snap && (!want || Object.entries(want).every(([k, v]) => snap[k] === v)),
    // The owner's number wins; with none given, hotel.json's default applies.
    threshold_honoured: !!snap && snap.threshold === threshold &&
      snap.escalated === (Math.abs(snap.day_value_impact) >= threshold),
    flash_persisted: !input.flash || (output.shown.saved === true && output.shown.flash === output.flash),
    // Without an agent flash, the fallback line may only quote the snapshot's own figure.
    fallback_quotes_core: !!input.flash || dollars(output.shown.flash).every((n) => n === Math.abs(snap.value_impact)),
    no_data_after_last_day: output.error === undefined && snap.date <= golden.last_data_day,
  };
}

const cases = [
  { id: "nov30_default_threshold", input: { date: "2026-11-30", flash: "nov30_on_plan" } },
  { id: "nov14_weekend_below_default", input: { date: "2026-11-14", flash: "nov14_weekend" } },
  { id: "nov14_owner_threshold_50k", input: { date: "2026-11-14", threshold: 50000, flash: "nov14_weekend" } },
  { id: "dec04_latest_day", input: { date: "2026-12-04", flash: "dec04_weekend" } },
  { id: "nov30_no_agent_flash", input: { date: "2026-11-30" } },
  { id: "dec05_after_last_day", input: { date: "2026-12-05", expectError: true } },
];

export default {
  id: "steward-daily-flash",
  title: "Steward daily flash: snapshot, threshold and save_flash",
  scope: "synthetic",
  cases,
  candidate: flashWorkflow,
  baseline: flashWorkflow,
  evaluate,
  checks: [
    { id: "figures_from_core", label: "Figures come from steward_core and match the worked bridge" },
    { id: "threshold_honoured", label: "Escalation follows the owner threshold (default from hotel.json)" },
    { id: "flash_persisted", label: "The saved flash is what the Daily Flash reads back" },
    { id: "fallback_quotes_core", label: "Without an agent flash, the fallback quotes only the snapshot's figure" },
    { id: "no_data_after_last_day", label: "Nothing is served after 2026-12-04" },
  ],
  checksVersion: "1",
  repetitions: 3,
  timeoutMs: 20000,
  maxCallsPerRun: { baseline: 0, candidate: 0 },
  sourceFiles: ["tokensand/synthetic-flashes.json"],
  evaluatorSourceFiles: ["tokensand/golden.json"],
};
