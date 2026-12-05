import "server-only";
import { execFile } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import { promisify } from "node:util";
import type { DateListing, Series, SnapshotResult } from "./types";

const run = promisify(execFile);

// The repo root holds steward_core and steward_agent; the app lives in web/.
const ROOT = path.resolve(process.cwd(), "..");

function python(): string {
  if (process.env.STEWARD_PYTHON) return process.env.STEWARD_PYTHON;
  const venv = path.join(ROOT, ".venv", "bin", "python3");
  return existsSync(venv) ? venv : "python3";
}

/**
 * Every figure on screen is produced by steward_core. The app asks the Python
 * layer (steward_agent.api), which reads MongoDB and falls back to data/.
 */
async function call<T>(args: string[]): Promise<T> {
  try {
    const { stdout } = await run(python(), ["-m", "steward_agent.api", ...args], {
      cwd: ROOT,
      env: process.env,
      timeout: 30_000,
      maxBuffer: 4 * 1024 * 1024,
    });
    return JSON.parse(stdout) as T;
  } catch (err) {
    const stdout = (err as { stdout?: string }).stdout;
    if (stdout) {
      try {
        const parsed = JSON.parse(stdout) as { error?: string };
        if (parsed.error) throw new Error(parsed.error);
      } catch (inner) {
        if (inner instanceof Error && !(inner instanceof SyntaxError)) throw inner;
      }
    }
    throw err;
  }
}

export async function getDates(): Promise<DateListing> {
  return call(["dates"]);
}

export async function getSnapshot(
  date: string,
  opts: { cap?: number; flow?: number; annualize?: number; threshold?: number } = {},
): Promise<SnapshotResult> {
  const args = ["snapshot", date];
  if (opts.cap !== undefined) args.push("--cap", String(opts.cap));
  if (opts.flow !== undefined) args.push("--flow", String(opts.flow));
  if (opts.annualize !== undefined) args.push("--annualize", String(opts.annualize));
  if (opts.threshold !== undefined) args.push("--threshold", String(opts.threshold));
  return call(args);
}

export async function getSeries(cap?: number, month?: string): Promise<Series> {
  const args = ["series"];
  if (cap !== undefined) args.push("--cap", String(cap));
  if (month !== undefined) args.push("--month", month);
  return call(args);
}
