const watchReporterUrl = "data:text/javascript;base64,Ly8gTm9kZSAyMCBleHBvc2VzIGxhdGUgY2FsbGJhY2sgZXJyb3JzIGFzIGRpYWdub3N0aWNzLCBvdXRzaWRlIHRoZSBzY29yZWQgY2FzZXMuCmV4cG9ydCBmdW5jdGlvbiBpc0xhdGVDYWxsYmFja0Vycm9yKHR5cGUsIGRhdGEpIHsKICByZXR1cm4gdHlwZSA9PT0gInRlc3Q6ZGlhZ25vc3RpYyIgJiYgZGF0YS5uZXN0aW5nID09PSAwICYmCiAgICAvZ2VuZXJhdGVkIGFzeW5jaHJvbm91cyBhY3Rpdml0eSBhZnRlciB0aGUgdGVzdCBlbmRlZFtcc1xTXSogdHJpZ2dlcmVkIGFuICg/OnVuY2F1Z2h0RXhjZXB0aW9ufHVuaGFuZGxlZFJlamVjdGlvbikgZXZlbnRcLiQvLnRlc3QoZGF0YS5tZXNzYWdlKTsKfQoKZXhwb3J0IGZ1bmN0aW9uIGhhc0ZhaWxlZEFuZFVuc2NvcmVkQ2hlY2tzKGRhdGEpIHsKICByZXR1cm4gZGF0YS5kZXRhaWxzPy5lcnJvcj8uY2F1c2U/LmNvZGUgPT09ICJUT0tFTlNBTkRfRkFJTEVEX0FORF9VTlNDT1JFRCI7Cn0KCmV4cG9ydCBmdW5jdGlvbiBoYXNVbnNjb3JlZENoZWNrcyhkYXRhKSB7CiAgcmV0dXJuIGhhc0ZhaWxlZEFuZFVuc2NvcmVkQ2hlY2tzKGRhdGEpIHx8IGRhdGEuZGV0YWlscz8uZXJyb3I/LmNhdXNlPy5jb2RlID09PSAiVE9LRU5TQU5EX1VOU0NPUkVEIjsKfQoKZXhwb3J0IGZ1bmN0aW9uIGhhc1Njb3JlckVycm9yKGRhdGEpIHsKICByZXR1cm4gaGFzVW5zY29yZWRDaGVja3MoZGF0YSkgJiYgZGF0YS5kZXRhaWxzLmVycm9yLmNhdXNlLnNjb3JlckVycm9yID09PSB0cnVlOwp9CgovLyBOb2RlJ3MgdGVzdCBydW5uZXIgb3ducyBleGVjdXRpb24sIHRpbWVvdXRzIGFuZCB0aGUgZXhpdCBjb2RlLgpleHBvcnQgZGVmYXVsdCBhc3luYyBmdW5jdGlvbiogcmVwb3J0Q2FzZXMoZXZlbnRzKSB7CiAgbGV0IHBhc3NlZCA9IDA7CiAgbGV0IGZhaWxlZCA9IDA7CiAgbGV0IHNraXBwZWQgPSAwOwogIGxldCBpbmNvbXBsZXRlID0gMDsKICBsZXQgYWxzb0luY29tcGxldGUgPSAwOwogIGxldCBsYXRlRXJyb3IgPSBmYWxzZTsKICBmb3IgYXdhaXQgKGNvbnN0IHsgdHlwZSwgZGF0YSB9IG9mIGV2ZW50cykgewogICAgaWYgKGlzTGF0ZUNhbGxiYWNrRXJyb3IodHlwZSwgZGF0YSkpIGxhdGVFcnJvciA9IHRydWU7CiAgICBpZiAodHlwZSAhPT0gInRlc3Q6cGFzcyIgJiYgdHlwZSAhPT0gInRlc3Q6ZmFpbCIpIGNvbnRpbnVlOwogICAgaWYgKGRhdGEuc2tpcCB8fCBkYXRhLnRvZG8pIHsKICAgICAgc2tpcHBlZCsrOwogICAgfSBlbHNlIGlmICh0eXBlID09PSAidGVzdDpwYXNzIikgewogICAgICBwYXNzZWQrKzsKICAgIH0gZWxzZSB7CiAgICAgIGNvbnN0IG1peGVkID0gaGFzRmFpbGVkQW5kVW5zY29yZWRDaGVja3MoZGF0YSk7CiAgICAgIGNvbnN0IGluY29tcGxldGVPbmx5ID0gIW1peGVkICYmIGhhc1Vuc2NvcmVkQ2hlY2tzKGRhdGEpOwogICAgICBpZiAoaW5jb21wbGV0ZU9ubHkpIGluY29tcGxldGUrKzsKICAgICAgZWxzZSBmYWlsZWQrKzsKICAgICAgaWYgKG1peGVkKSBhbHNvSW5jb21wbGV0ZSsrOwogICAgICBjb25zdCBlcnJvciA9IGRhdGEuZGV0YWlscy5lcnJvcjsKICAgICAgLy8gVGhlIHN0YXJ0ZXIgYXNzZXJ0cyB0aGF0IHRoZSBmYWlsZWQtY2hlY2sgY291bnQgZXF1YWxzIHplcm8uIEtlZXAgaXRzCiAgICAgIC8vIGNvbXBsZXRlIGxpc3Qgb2Ygc2NvcmVyIGxhYmVscyBhbmQgZHJvcCB0aGUgcmVkdW5kYW50IG51bWVyaWMgZGlmZi4KICAgICAgY29uc3QgcmVhc29uID0gZXJyb3IubWVzc2FnZS5yZXBsYWNlKC9cblxuXGQrICE9PSAwXHMqJC8sICIiKS50cmltKCk7CiAgICAgIHlpZWxkIGAke2luY29tcGxldGVPbmx5ID8gIklOQ09NUExFVEUiIDogIkZBSUwifSAke2RhdGEubmFtZX0g4oCUICR7cmVhc29uLnJlcGxhY2UoL1xzKy9nLCAiICIpfVxuYDsKICAgIH0KICB9CiAgaWYgKHBhc3NlZCArIGZhaWxlZCArIHNraXBwZWQgKyBpbmNvbXBsZXRlID4gMCkgewogICAgY29uc3Qgb3ZlcmxhcCA9IGFsc29JbmNvbXBsZXRlID8gYCAoJHthbHNvSW5jb21wbGV0ZX0gYWxzbyBpbmNvbXBsZXRlKWAgOiAiIjsKICAgIGNvbnN0IGNvdW50cyA9IFtgJHtwYXNzZWR9IHBhc3NlZGAsIGAke2ZhaWxlZH0gZmFpbGVkJHtvdmVybGFwfWBdOwogICAgaWYgKGluY29tcGxldGUpIGNvdW50cy5wdXNoKGAke2luY29tcGxldGV9IGluY29tcGxldGUke2Fsc29JbmNvbXBsZXRlID8gIiBvbmx5IiA6ICIifWApOwogICAgaWYgKHNraXBwZWQpIGNvdW50cy5wdXNoKGAke3NraXBwZWR9IHNraXBwZWQgb3IgdG9kb2ApOwogICAgeWllbGQgY291bnRzLmpvaW4oIiwgIikgKyAiXG4iOwogICAgaWYgKGxhdGVFcnJvcikgewogICAgICB5aWVsZCAiV29ya2Zsb3cgZmFpbGVkIGFmdGVyIGEgY2FzZSBmaW5pc2hlZC4gQXdhaXQgb3V0c3RhbmRpbmcgY2FsbGJhY2tzLiBBcHBlbmQgLS12ZXJib3NlIGZvciB0aGUgbG9jYWwgZXJyb3IuXG4iOwogICAgfSBlbHNlIGlmIChhbHNvSW5jb21wbGV0ZSB8fCAoZmFpbGVkICYmIGluY29tcGxldGUpKSB7CiAgICAgIHlpZWxkICJGaXggdGhlIHdvcmtmbG93IGFuZCByZXN0b3JlIHRoZSB1bnNjb3JlZCBjaGVja3MsIHRoZW4gcmVydW4uXG4iOwogICAgfSBlbHNlIGlmIChpbmNvbXBsZXRlKSB7CiAgICAgIHlpZWxkICJSZXN0b3JlIHRoZSB1bnNjb3JlZCBjaGVja3MgYmVmb3JlIHJldmlld2luZyB0aGUgcmVzdWx0LlxuIjsKICAgIH0gZWxzZSBpZiAoIWZhaWxlZCAmJiBwcm9jZXNzLmV4aXRDb2RlICYmIHByb2Nlc3MuZXhpdENvZGUgIT09IDIpIHsKICAgICAgeWllbGQgIldvcmtmbG93IGZhaWxlZCBvdXRzaWRlIHRoZSBzY29yZWQgY2FzZXMuIEFwcGVuZCAtLXZlcmJvc2UgZm9yIGxvY2FsIGRpYWdub3N0aWNzLlxuIjsKICAgIH0gZWxzZSBpZiAoZmFpbGVkKSB5aWVsZCAiQWRkIC0taW5zcGVjdC12YWx1ZXMgdG8gYSBmb2N1c2VkIHJ1biB0byBzYXZlIHByaXZhdGUgZXhwZWN0ZWQgYW5kIGFjdHVhbCB2YWx1ZXMsIG9yIC0tdmVyYm9zZSBmb3IgZnVsbCBOb2RlIHRlc3Qgb3V0cHV0LlxuIjsKICB9Cn0K";
// Included in the installed, self-contained checker. The child runs the normal
// evaluator. Only watched paths cross its private IPC channel.
let reportWatchPaths;

async function reportWorkflowImports() {
  const modules = await import("node:module");
  const send = url => process.send({ type: "tokensand:watch-module", url });
  const { resolve } = await import("node:path");
  reportWatchPaths = (base, paths) => {
    if (!Array.isArray(paths)) return;
    for (const path of paths) {
      if (typeof path === "string" && path.length && !path.includes("\0")) {
        process.send({ type: "tokensand:watch-source", url: pathToFileURL(resolve(base, path)).href });
      }
    }
  };
  if (modules.registerHooks) {
    modules.registerHooks({
      resolve(specifier, context, nextResolve) {
        try {
          const result = nextResolve(specifier, context);
          if (result.url.startsWith("file:")) send(result.url);
          return result;
        } catch (error) {
          if (error.code === "ERR_MODULE_NOT_FOUND" && error.url?.startsWith("file:")) send(error.url);
          throw error;
        }
      },
    });
    return;
  }

  // Node 20 uses loader hooks in a worker, which needs a MessagePort to
  // reach this process. Register before importing the project's first module.
  const { MessageChannel } = await import("node:worker_threads");
  const { port1, port2 } = new MessageChannel();
  port1.on("message", send).unref();
  const loader = `
    let port;
    export function initialize(data) { port = data.port; }
    export async function resolve(specifier, context, nextResolve) {
      try {
        const result = await nextResolve(specifier, context);
        if (result.url.startsWith("file:")) port.postMessage(result.url);
        return result;
      } catch (error) {
        if (error.code === "ERR_MODULE_NOT_FOUND" && error.url?.startsWith("file:")) port.postMessage(error.url);
        throw error;
      }
    }`;
  modules.register("data:text/javascript," + encodeURIComponent(loader),
    { data: { port: port2 }, transferList: [port2] });
  // CommonJS dependencies loaded through require() can bypass Node 20's ESM hooks.
  const require = modules.createRequire(import.meta.url);
  process.once("beforeExit", () => {
    for (const filename of Object.keys(require.cache)) send(pathToFileURL(filename).href);
  });
}

async function watchWorkflow(runner) {
  const { fork } = await import("node:child_process");
  const { lstatSync, realpathSync: realpath, watch, watchFile, unwatchFile } = await import("node:fs");
  const { dirname, isAbsolute, join, relative, resolve, sep } = await import("node:path");
  runner = realpath.native(runner);
  const root = dirname(runner);
  const adapter = resolve(root, "observe.workflow.mjs");
  const args = process.argv.slice(3);
  const verbose = args.at(-1) === "--verbose";
  if (verbose) args.pop();
  const explicitReporter = process.execArgv.some(arg => arg === "--test-reporter" || arg.startsWith("--test-reporter="));
  const execArgv = verbose || explicitReporter ? process.execArgv : [...process.execArgv, "--test-reporter=" + watchReporterUrl];
  const files = new Set([runner, adapter]);
  const directories = new Map();
  const polling = new Set();
  let child, pending = false, stopping = false, timer;

  function changed() {
    clearTimeout(timer);
    timer = setTimeout(run, 80);
  }
  function statChanged(after, before) {
    if (after.mtimeMs !== before.mtimeMs || after.ino !== before.ino || after.size !== before.size) changed();
  }
  function fallback(file) {
    if (polling.has(file) || !safeToPoll(file)) return;
    polling.add(file);
    watchFile(file, { interval: 600 }, statChanged);
  }
  function ensureDirectory(dir) {
    if (directories.has(dir)) return;
    if (dir !== root) ensureDirectory(dirname(dir));
    try {
      const handle = watch(dir, (event, name) => {
        if (!name) return changed();
        const path = join(dir, name);
        if (event === "rename" && directories.has(path)) {
          // A folder was replaced. Rebind its watchers on the next run.
          for (const [key, old] of directories) if (key === path || key.startsWith(path + sep)) {
            old?.close();
            directories.delete(key);
          }
          return changed();
        }
        if (files.has(path)) changed();
      });
      directories.set(dir, handle);
      handle.on("error", () => {
        handle.close();
        directories.set(dir, null);
        for (const file of files) if (dirname(file) === dir) fallback(file);
      });
    } catch {
      directories.set(dir, null);
    }
  }
  // Watch the first missing or symlinked entry from its real parent. A later
  // replacement triggers discovery again without observing the symlink target.
  function watchEntry(file) {
    const parts = relative(root, file).split(sep);
    let entry = root;
    try {
      for (const part of parts) {
        entry = join(entry, part);
        const stat = lstatSync(entry, { throwIfNoEntry: false });
        if (!stat || stat.isSymbolicLink()) return entry;
        entry = realpath.native(entry);
        const local = relative(root, entry);
        if (!local || isAbsolute(local) || local.split(sep).includes("..")) return;
        if (!stat.isDirectory()) return entry;
      }
      return entry;
    } catch {
      return;
    }
  }
  function safeToPoll(file) {
    if (watchEntry(file) !== file) return false;
    const stat = lstatSync(file, { throwIfNoEntry: false });
    return !stat || stat.isFile();
  }
  function attach(file) {
    if (watchEntry(file) !== file) {
      if (polling.delete(file)) unwatchFile(file, statChanged);
      return;
    }
    const dir = dirname(file);
    ensureDirectory(dir);
    if (!directories.get(dir)) fallback(file);
    else if (polling.delete(file)) unwatchFile(file, statChanged);
  }
  function keep(used) {
    const needed = new Set([root]);
    for (const file of files) {
      if (used.has(file)) {
        for (let dir = dirname(file); !needed.has(dir); dir = dirname(dir)) needed.add(dir);
      } else {
        files.delete(file);
        if (polling.delete(file)) unwatchFile(file, statChanged);
      }
    }
    for (const [dir, handle] of directories) if (!needed.has(dir)) {
      handle?.close();
      directories.delete(dir);
    }
  }

  function stopChild() {
    const active = child;
    if (!active || active.killed) return;
    active.kill();
    const force = setTimeout(() => {
      if (child === active) active.kill("SIGKILL");
    }, 1000);
    force.unref();
    active.once("close", () => clearTimeout(force));
  }
  function run() {
    if (stopping) return;
    if (child) {
      pending = true;
      stopChild();
      return;
    }
    for (const file of files) attach(file);
    const used = new Set([runner, adapter]);
    child = fork(runner, ["--report-workflow-imports", ...args], { execArgv, stdio: ["inherit","inherit","inherit","ipc"] });
    child.on("message", message => {
      if (stopping || !["tokensand:watch-module", "tokensand:watch-source"].includes(message?.type)
          || typeof message.url !== "string" || !message.url.startsWith("file:")) return;
      let filename;
      try { filename = fileURLToPath(message.url); } catch { return; }
      const local = relative(root, filename);
      if (!local || isAbsolute(local) || local.toLowerCase().split(sep).some(part => part === ".." || part === "node_modules" ||
        part === ".git" || part === ".tokensand" || part === ".env" || part.startsWith(".env."))) return;
      filename = watchEntry(resolve(root, local));
      if (!filename) return;
      used.add(filename);
      if (files.has(filename)) return;
      files.add(filename);
      attach(filename);
    });
    child.once("close", code => {
      child = undefined;
      if (stopping) return;
      if (pending) { pending = false; run(); return; }
      if (code === 0) keep(used);
      console.log((code === 0 ? "Completed" : "Failed") + " running tokensand-check.mjs. Watching for changes.");
    });
  }
  await new Promise(done => {
    function stop() {
      stopping = true;
      clearTimeout(timer);
      for (const file of polling) unwatchFile(file, statChanged);
      for (const handle of directories.values()) handle?.close();
      if (child) {
        child.once("close", done);
        stopChild();
      } else done();
    }
    process.once("SIGINT", stop);
    process.once("SIGTERM", stop);
    run();
  });
}
// Generated by Tokens& for trusted local tests and trusted push CI.
import { fileURLToPath } from "node:url";
import { statSync } from "node:fs";
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) {
  if (process.argv[2] === "--watch-workflow") {
    await watchWorkflow(realpathSync(process.argv[1]));
    process.exit(0);
  }
  if (process.argv[2] === "--report-workflow-imports" && process.send) {
    process.argv.splice(2, 1);
    await reportWorkflowImports();
  }
  const hookIndex = process.argv.indexOf("--npm-test-hook", 2);
  const automatic = hookIndex !== -1 && ["pretest", "posttest"].includes(process.env.npm_lifecycle_event);
  if (hookIndex !== -1) process.argv.splice(hookIndex, 1);
  if (process.env.GITHUB_ACTIONS === "true" && !["push", "workflow_dispatch"].includes(process.env.GITHUB_EVENT_NAME)) {
    console.error("Tokens& unavailable in this GitHub event: no cases evaluated. Use the isolated Tokens& PR job or the revision-bound receipt.");
    if (automatic) console.error("Continuing the application's existing npm tests.");
    process.exit(automatic ? 0 : 2);
  }
  if (!process.argv.slice(2).some(arg => arg === "--offline-workflow" || arg.startsWith("--offline-workflow="))) {
    const workflowPath = fileURLToPath(new URL("./observe.workflow.mjs", import.meta.url));
    if (!statSync(workflowPath, { throwIfNoEntry: false })?.isFile()) {
      console.error("Tokens& setup: restore observe.workflow.mjs beside tokensand-check.mjs, then rerun npm test.");
      process.exit(2);
    }
    process.argv.push("--offline-workflow", workflowPath);
  }
}
// Offline starter. Replace planCalls with your own local function returning call IDs.
import assert from "node:assert/strict";
import { appendFileSync, closeSync, mkdtempSync, openSync, realpathSync, statSync as workflowFileStat } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { randomUUID } from "node:crypto";
import { inspect, isDeepStrictEqual, parseArgs, types } from "node:util";
import test from "node:test";
import { pathToFileURL } from "node:url";

function planCalls(calls) {
  return calls.map(call => call.id); // Bug: a redelivered call gets scheduled twice.
}

const first = { id: "call-1", tool: "reminder" };
const second = { id: "call-2", tool: "reminder" };
const cases = [
  { id: "one_call", input: { calls: [first], expected: ["call-1"] } },
  { id: "retried_call", input: { calls: [first, first], expected: ["call-1"] } },
  { id: "distinct_calls_same_tool", input: { calls: [first, second], expected: ["call-1", "call-2"] } },
];
const candidate = ({ calls }) => planCalls(calls);

// This definition also works as observe.workflow.mjs with the connected SDK.
const workflow = {
  id: "tool-call-retries", title: "Tool call retries", scope: "synthetic",
  cases, candidate,
  baseline: ({ calls }) => [...new Set(calls.map(call => call.id))],
  evaluate: ({ input, output }) => ({ planned_calls: isDeepStrictEqual(output, input.expected) }),
  checks: [{ id: "planned_calls", label: "Schedule each distinct call once" }],
  checksVersion: "1", repetitions: 3, timeoutMs: 1000,
  maxCallsPerRun: { baseline: 0, candidate: 0 }, sourceFiles: [], evaluatorSourceFiles: [],
};

export default workflow;

if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) {
  // Score receipts travel over a private IPC pipe. App and test reporter output stays in the child.
  const pairArm = process.send && process.argv[2] === "--_paired-arm" ? process.argv.splice(2, 2)[1] : undefined;
  function invalidSelection(message) {
    console.error(message);
    process.exit(2);
  }
  let values;
  try {
    ({ values } = parseArgs({
      options: {
        "offline-workflow": { type: "string", multiple: true }, case: { type: "string", multiple: true },
        "compare-baseline": { type: "boolean" },
        "require-case": { type: "string", multiple: true }, "require-check": { type: "string", multiple: true },
        "inspect-values": { type: "boolean" }, "inspect-tools": { type: "boolean" }, "require-hosted-labels": { type: "boolean" },
      },
    }));
  } catch {
    invalidSelection("Check your options. Use --offline-workflow PATH and repeat --case=ID to select cases.");
  }
  const { "offline-workflow": paths = [], case: caseIds = [], "inspect-values": inspectValues, "inspect-tools": inspectTools, "require-hosted-labels": requireHostedLabels } = values;
  if (paths.length > 1) invalidSelection("Use --offline-workflow once. Run each workflow in a separate command.");
  const [adapter] = paths;
  const requiredCases = values["require-case"] ?? [], requiredChecks = values["require-check"] ?? [];
  if (requiredCases.length || requiredChecks.length) {
    if (!pairArm && !values["compare-baseline"]) invalidSelection("Use --require-case and --require-check with --compare-baseline.");
    if ([requiredCases, requiredChecks].some(ids => new Set(ids).size !== ids.length || ids.some(id => !id.trim() || /[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u.test(id)))) {
      invalidSelection("Provide each required case or check ID once, with a nonempty, single-line ID.");
    }
    const excluded = requiredCases.findIndex(id => caseIds.length && !caseIds.includes(id));
    if (excluded >= 0) invalidSelection("Required case " + pairedId(requiredCases[excluded], excluded) + " is outside --case selection. Remove --case to run the full suite or include that case.");
  }
  if (values["compare-baseline"]) {
    if (!adapter || inspectTools || inspectValues || requireHostedLabels || pairArm) {
      invalidSelection("Use --compare-baseline with --offline-workflow PATH and optional --case IDs. Run inspection or hosted label checks separately.");
    }
    process.exit(await compareLocalArms(adapter, caseIds, requiredCases, requiredChecks));
  }
  if (adapter === "" || caseIds.includes("")) invalidSelection("Supply a workflow path or case ID after its option.");
  if (new Set(caseIds).size !== caseIds.length) invalidSelection("A --case ID was requested more than once. List each ID once.");
  if ((inspectTools || inspectValues) && caseIds.length !== 1) {
    invalidSelection((inspectTools ? "--inspect-tools" : "--inspect-values") + " requires --case CASE_ID. Select exactly one case to inspect.");
  }
  function setupError(message) {
    invalidSelection("No cases ran. " + message);
  }
  // Import only the trusted workflow explicitly selected by the developer.
  let selected = workflow;
  const importStarted = pairArm ? Date.now() : undefined;
  if (adapter) {
    let file;
    try {
      file = workflowFileStat(adapter, { throwIfNoEntry: false });
    } catch {
      setupError("Cannot read the workflow file. Check its path and read permissions, then rerun.");
    }
    if (!file) {
      setupError("Workflow file not found. From your service directory, pass the file path to --offline-workflow.\n"
        + "For a new workflow, download and adapt this example: https://github.com/giolux1235/tokensand-agent-pack/releases/download/workflow-check-0.1.25/observe.workflow.mjs\n"
        + "Codex or Claude Code: Create observe.workflow.mjs around my changed function with expected results and a zero provider budget. Run it locally.");
    }
    if (!file.isFile()) setupError("Select a workflow module file with --offline-workflow.");
    try {
      selected = (await import(pathToFileURL(adapter).href)).default;
    } catch (error) {
      const code = error && typeof error === "object" && !types.isProxy(error)
        ? Object.getOwnPropertyDescriptor(error, "code")?.value : undefined;
      if (code === "ENOENT" && typeof reportWatchPaths === "function") {
        // Top-level reads may fail before the module exports its declarations.
        reportWatchPaths(process.cwd(), [Object.getOwnPropertyDescriptor(error, "path")?.value]);
      }
      if (["ERR_MODULE_NOT_FOUND", "MODULE_NOT_FOUND", "ERR_PACKAGE_PATH_NOT_EXPORTED",
        "ERR_PACKAGE_IMPORT_NOT_DEFINED", "ERR_UNSUPPORTED_DIR_IMPORT"].includes(code)) {
        setupError("A workflow import could not be resolved. Restore the service dependencies or correct its import paths, then rerun.");
      }
      setupError("The workflow could not initialize. Check its module syntax and top-level setup, then rerun.");
    }
  }
  if (!selected || typeof selected !== "object") setupError("Provide a workflow object as the module's default export.");
  if (pairArm) {
    process.on("uncaughtExceptionMonitor", () => process.send({ type: "fatal" }));
    process.on("unhandledRejection", () => process.send({ type: "fatal" }));
    if (!["baseline", "candidate"].includes(pairArm) || ["baseline", "candidate"].some(arm =>
      selected.maxCallsPerRun?.[arm] !== 0 || typeof selected[arm] !== "function") || typeof selected.evaluate !== "function") {
      invalidSelection("Both callbacks, one evaluator and two zero provider budgets are required.");
    }
    if (Array.isArray(selected.cases) && Array.isArray(selected.checks)) {
      const missing = (ids, entries) => ids.filter(id => !entries.some(entry => entry?.id === id));
      const cases = missing([...new Set([...caseIds, ...requiredCases])], selected.cases);
      const checks = missing(requiredChecks, selected.checks);
      if (cases.length || checks.length) {
        await new Promise(resolve => process.send({ type: "missing-coverage", cases, checks }, resolve));
        process.exit(2);
      }
    }
    if (![selected.cases, selected.checks].every(entries => Array.isArray(entries) && entries.length &&
      entries.every(entry => typeof entry?.id === "string" && entry.id.length) &&
      new Set(entries.map(entry => entry.id)).size === entries.length)) invalidSelection("Declare unique case and check IDs.");
    if (selected.timeoutMs !== undefined && (!Number.isSafeInteger(selected.timeoutMs) || selected.timeoutMs < 1 || selected.timeoutMs > 2147480000)) {
      invalidSelection("Use a positive integer trial deadline.");
    }
    selected = { ...selected, timeoutMs: selected.timeoutMs ?? 30000,
      cases: selected.cases.map(({ id, input }) => ({ id, input: structuredClone(input) })),
      checks: selected.checks.map(({ id }) => ({ id })) };
  }
  if (adapter && typeof reportWatchPaths === "function") {
    const { dirname } = await import("node:path");
    reportWatchPaths(dirname(adapter), selected.sourceFiles);
    reportWatchPaths(dirname(adapter), selected.evaluatorSourceFiles);
  }
  if (selected.maxCallsPerRun?.candidate !== 0) setupError("Set the offline candidate provider budget to zero.");
  if (!Array.isArray(selected.cases) || !selected.cases.length) setupError("Provide at least one case.");
  if (!Array.isArray(selected.checks) || !selected.checks.length) setupError("Provide at least one named check.");
  const { isAbsolute, relative, resolve, sep } = await import("node:path");
  // A cached npx runner might have no bin in the app. Use the very file that
  // ran, and resolve the selected adapter against the caller's current directory.
  function commandPath(path) {
    const absolute = resolve(path);
    const local = relative(process.cwd(), absolute);
    return local && local !== ".." && !local.startsWith(".." + sep) && !isAbsolute(local) ? "." + sep + local : absolute;
  }
  function shellWord(value) {
    if (typeof value !== "string" || value.length > 2048 || /[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u.test(value)) return null;
    if (/^[A-Za-z0-9_./:@=,+-]+$/.test(value)) return value;
    if (process.platform === "win32") {
      // Avoid cmd/PowerShell expansion and embedded quotes. A Windows path may contain spaces.
      return /^[A-Za-z0-9_./:@=,+ \\-]+$/.test(value) && !value.endsWith("\\") ? '"' + value + '"' : null;
    }
    return "'" + value.replaceAll("'", "'\\''") + "'";
  }
  let firstReplayId;
  let showedAdditionalReplay = false;
  function showCaseReplay(id, interrupted = false) {
    if (caseIds.length === 1 || typeof id !== "string" || !id || firstReplayId === id) return;
    // A later timeout needs its own replay even if an earlier check already failed.
    if (firstReplayId === undefined) {
      firstReplayId = id;
    } else if (interrupted && !showedAdditionalReplay) {
      showedAdditionalReplay = true;
    } else {
      return;
    }
    const script = process.argv[1];
    const args = ["node", commandPath(script)];
    if (adapter) args.push("--offline-workflow", commandPath(adapter));
    args.push("--case=" + id, "--inspect-tools");
    const words = args.map(shellWord);
    if (words.includes(null)) {
      console.log("Replay this case with its exact ID from the workflow. Its ID or file path cannot be safely printed as a shell command.");
      return;
    }
    console.log("Replay this case: " + words.join(" "));
  }
  const focused = caseIds.length > 0;
  const items = focused ? caseIds.map(id => {
    const matches = selected.cases.filter(item => item.id === id);
    if (matches.length !== 1) {
      const choices = selected.cases.map(item => item.id)
        .filter(id => typeof id === "string" && /^[A-Za-z0-9_.:/ -]{1,100}$/.test(id)).slice(0, 8);
      const label = /^[A-Za-z0-9_.:/ -]{1,100}$/.test(id) ? " " + JSON.stringify(id) : "";
      const reason = matches.length ? "The requested case ID" + label + " is duplicated. Give each case a unique ID." : "Unknown case ID" + label + ". Use an exact ID from the selected workflow.";
      invalidSelection(reason + (choices.length ? " Available IDs include " + choices.map(id => JSON.stringify(id)).join(", ") + "." : ""));
    }
    return matches[0];
  }) : selected.cases;
  const definedTrials = Object.hasOwn(selected, "repetitions") ? selected.repetitions : 1;
  if (!Number.isInteger(definedTrials) || definedTrials < 1 || definedTrials > 10) {
    invalidSelection("Set workflow repetitions to a whole number from 1 to 10.");
  }
  const trials = focused ? Math.max(3, definedTrials) : definedTrials;
  let readCriteria, initialCriteria;
  if (pairArm) {
    const declared = selected.evaluatorSourceFiles;
    const paths = Array.isArray(declared) ? [...declared] : declared;
    readCriteria = () => declaredCriteriaDigest(adapter, paths, importStarted);
    try {
      initialCriteria = await readCriteria();
    } catch {
      await new Promise(resolve => process.send({ type: "criteria-unavailable" }, resolve));
      process.exit(2);
    }
    const { serialize } = await import("node:v8");
    const { createHash } = await import("node:crypto");
    process.send({ type: "matrix", cases: items.map(({ id, input }) => [id, createHash("sha256").update(serialize(input)).digest("hex")]),
      checks: selected.checks.map(c => c.id), trials, timeoutMs: selected.timeoutMs,
      declaredCriteria: initialCriteria, evaluator: createHash("sha256").update(Function.prototype.toString.call(selected.evaluate)).digest("hex"),
      checksVersion: selected.checksVersion });
  }
  let sdkInspector;
  if (inspectTools) {
    try {
      const { createTrialToolInspector } = await loadTrialToolInspector();
      sdkInspector = await createTrialToolInspector();
    } catch (error) {
      // Older single-file copies can still inspect explicitly wrapped callbacks.
      if (error.code !== "ERR_MODULE_NOT_FOUND") console.error("AI SDK tool inspection is unavailable for this replay.");
    }
  }
  if (focused) {
    const scope = caseIds.length === 1 ? "only " + JSON.stringify(caseIds[0]) : caseIds.length + " selected cases";
    console.log(`Checking ${scope} for ${trials} trials${caseIds.length > 1 ? " each" : ""}. Run the full suite before sharing a result.`);
  }
  let valuesFile;
  if (inspectValues) {
    valuesFile = join(mkdtempSync(join(tmpdir(), "tokensand-case-")), "values.jsonl");
    closeSync(openSync(valuesFile, "wx", 0o600));
    console.log("Private case values: " + valuesFile);
  }
  function preview(value) {
    return inspect(value, { customInspect: false, getters: false, depth: 2,
      maxArrayLength: 12, maxStringLength: 256, colors: false }).slice(0, 2048);
  }
  let observedLabels = 0;
  let invalidHostedLabel = false;
  function checkLabel(kind, label) {
    observedLabels++;
    const valid = typeof label === "string" && (kind === "step"
      ? /^[a-z][a-z0-9_]{0,63}$/.test(label)
      : /^[a-z][a-z0-9_-]{0,39}$/.test(label) && !/(?:^|[^a-z0-9])(?:sk[-_]|tobs_|dai_|tvly-)/i.test(label));
    if (!valid && !invalidHostedLabel) {
      invalidHostedLabel = true;
      console.error("Hosted label warning: an executed step or tool label would be rejected. Use a fixed, non-sensitive lowercase name starting with a letter. Tools allow digits, hyphens and underscores (40 characters total). Steps allow digits and underscores (64 total). For example, ctx.tool('inventory-get', callback). Rerun with --require-hosted-labels.");
    }
    return valid;
  }
  let interrupted = false;
  if (pairArm) test.after(async () => {
    try {
      if (await readCriteria() !== initialCriteria) process.send({ type: "criteria-unavailable" });
    } catch { process.send({ type: "criteria-unavailable" }); }
    process.send({ type: "done" });
  });
  test.after(() => {
    if (requireHostedLabels) {
      if (invalidHostedLabel || !observedLabels) {
        console.error(invalidHostedLabel ? "Hosted label check failed." : "No step or tool labels ran. Exercise an instrumented candidate path.");
        process.exitCode ||= 2;
      } else {
        console.log(`Hosted label syntax passed for ${observedLabels} executed candidate calls. A connected run checks the baseline and hosted scoring.`);
      }
    }
    if (!interrupted) return;
    // A callback can ignore its abort signal and leave a socket open. Allow
    // normal teardown and reporter completion first. Successful tests must
    // retain Node's normal handling of late asynchronous errors.
    setTimeout(() => {
      console.error("The interrupted workflow still has work running. Pass ctx.signal to tool requests and close open connections before retrying.");
      process.exit(1);
    }, 1000).unref();
  });
  function registerCase(item, repetition) {
    const label = trials > 1 ? `${item.id} (trial ${repetition + 1}/${trials})` : item.id;
    // The private receipt reporter groups complete trials by exact case ID.
    const name = process.env.TOKENSAND_STARTER_COUNTS
      ? JSON.stringify([item.id, repetition + 1, trials]) : label;
    test(name, { timeout: selected.timeoutMs }, async (t) => {
      if (pairArm) process.send({ type: "start", id: item.id, repetition });
      const timings = inspectTools ? focusedToolTimings(repetition + 1) : null;
      const sdkTrial = sdkInspector?.startTrial(repetition + 1);
      let inspectionClosed = false;
      function finishInspection(end) {
        if (inspectionClosed) return;
        inspectionClosed = true;
        const sdk = sdkTrial?.close();
        timings?.show(end, sdk?.available === true);
        if (sdk?.available) showSdkToolCalls(repetition + 1, sdk);
      }
      const executeLocal = async (kind, label, callback) => {
        t.signal.throwIfAborted();
        const validLabel = checkLabel(kind, label);
        if (timings && kind === "tool") return timings.run(validLabel ? label : "[unnamed]", callback);
        return callback();
      };
      let attemptedFetch = false;
      const context = {
        caseId: item.id, repetition, sessionId: randomUUID(), signal: t.signal,
        step: (label, callback) => executeLocal("step", label, callback),
        tool: (label, callback) => executeLocal("tool", label, callback),
        fetch: async () => {
          attemptedFetch = true;
          throw new Error("Provider transport is disabled for this offline check.");
        },
      };
      const onAbort = () => {
        interrupted = true;
        showCaseReplay(item.id, true);
        finishInspection("case interrupted");
      };
      t.signal.addEventListener("abort", onAbort, { once: true });
      const started = performance.now();
      try {
        const input = structuredClone(item.input);
        const output = sdkTrial
          ? await sdkTrial.run(() => selected.candidate(input, context))
          : await selected[pairArm || "candidate"](input, context);
        assert.ok(!attemptedFetch, "Provider transport is disabled for this offline check.");
        if (valuesFile) {
          t.signal.throwIfAborted();
          const row = { trial: repetition + 1, actual: preview(output) };
          if (item.input != null && Object.hasOwn(item.input, "expected")) row.expected = preview(item.input.expected);
          appendFileSync(valuesFile, JSON.stringify(row) + "\n");
        }
        let scores, evaluatorThrew = false;
        try {
          scores = await selected.evaluate({ input: structuredClone(item.input), output, variant: pairArm || "candidate" });
        } catch {
          evaluatorThrew = true;
        }
        const failed = [], unscored = [], scorersThatThrew = [];
        const pairScores = pairArm ? Array(selected.checks.length).fill(null) : null;
        for (const [index, check] of selected.checks.entries()) {
          t.signal.throwIfAborted();
          const label = check.label || check.id;
          try {
            const score = scores && Object.hasOwn(scores, check.id) ? scores[check.id] : undefined;
            const value = typeof score === "function" ? await score() : score;
            if (pairScores && typeof value === "boolean") pairScores[index] = value;
            if (value === false) failed.push(label);
            else if (value !== true) unscored.push(label);
          } catch {
            unscored.push(label);
            scorersThatThrew.push(label);
          }
        }
        // A synchronous callback can finish before Node gets a turn to fire its timer.
        const elapsed = performance.now() - started;
        if (Number.isFinite(selected.timeoutMs) && elapsed > selected.timeoutMs) {
          showCaseReplay(item.id, true);
          failed.push(`Case took ${Math.ceil(elapsed)} ms (deadline ${selected.timeoutMs} ms)`);
        } else if (pairArm && !t.signal.aborted) {
          process.send({ type: "scores", id: item.id, repetition, scores: pairScores });
        }
        if (unscored.length) {
          const reasons = failed.length ? [`Failed checks: ${failed.join(", ")}`] : [];
          reasons.push(`Unscored checks: ${unscored.join(", ")}`);
          if (evaluatorThrew) reasons.push("The evaluator threw before returning scores");
          if (scorersThatThrew.length) reasons.push(`Scorers that threw: ${scorersThatThrew.join(", ")}`);
          const error = new Error(reasons.join(". "));
          error.code = failed.length ? "TOKENSAND_FAILED_AND_UNSCORED" : "TOKENSAND_UNSCORED";
          error.scorerError = evaluatorThrew || scorersThatThrew.length > 0;
          throw error;
        }
        assert.equal(failed.length, 0, failed.join(", "));
      } catch (error) {
        showCaseReplay(item.id);
        throw error;
      } finally {
        finishInspection("case ended");
        t.signal.removeEventListener("abort", onAbort);
      }
    });
  }
  for (const item of items) {
    for (let repetition = 0; repetition < trials; repetition++) registerCase(item, repetition);
  }
}

// Only used on an explicitly inspected local replay. Keep active calls and the
// five slowest completed calls. A case timeout can fire before a tool settles.
function focusedToolTimings(trial) {
  const active = new Set();
  const completed = [];
  let total = 0;
  let shown = false;
  let firstRejection;
  return {
    async run(label, callback) {
      const call = { index: ++total, label, started: performance.now() };
      active.add(call);
      let outcome = "rejected";
      try {
        const result = await callback();
        outcome = "returned";
        return result;
      } finally {
        active.delete(call);
        const row = { ...call, outcome, ms: performance.now() - call.started };
        if (outcome === "rejected") firstRejection ??= row;
        completed.push(row);
        completed.sort((a, b) => b.ms - a.ms || a.index - b.index);
        if (completed.length > 5) completed.pop();
      }
    },
    show(end, hasSdk) {
      if (shown) return;
      shown = true;
      if (!total) {
        if (!hasSdk) console.log(`No ctx.tool callbacks recorded in trial ${trial}.`);
        return;
      }
      const now = performance.now();
      const rows = [];
      for (const call of active) {
        rows.push({ ...call, outcome: "still running", ms: now - call.started });
        if (rows.length === 5) break;
      }
      rows.push(...completed);
      if (firstRejection && !completed.includes(firstRejection)) rows.push(firstRejection);
      rows.sort((a, b) => a.index - b.index);
      console.log(`Local tool calls (trial ${trial}, ${end}): ${rows.length} of ${total} ctx.tool callbacks`);
      for (const row of rows) {
        console.log(`  #${row.index} ${row.label} — ${row.outcome}, ${Math.round(row.ms)} ms`);
      }
    },
  };
}

function showSdkToolCalls(trial, inspection) {
  const { tools, observed, omitted, comparison } = inspection;
  console.log(`AI SDK tool calls (trial ${trial}): ${observed} recorded`);
  // Surface errors and changes first. A conversion may be intentional.
  const ordered = [...tools].sort((a, b) => b.errors - a.errors || b.changed - a.changed || b.completed - a.completed);
  for (const row of ordered.slice(0, 5)) {
    const details = [`${row.completed - row.errors} returned`];
    if (row.errors) details.push(`${row.errors} errors`);
    if (comparison) {
      const paired = row.changed + row.equal;
      if (paired) details.push(`selected value changed in ${row.changed}/${paired} tool-to-model pairs`);
      if (row.unavailable) details.push(`${row.unavailable} without a matched pair`);
    }
    console.log(`  ${row.tool} — ${details.join(", ")}`);
  }
  if (ordered.length > 5) console.log(`  ${ordered.length - 5} additional tool names in the private trace.`);
  if (omitted) console.log("Some tool events were incomplete, ambiguous or over the capture limit.");
}

async function declaredCriteriaDigest(adapter, paths = [], importStarted) {
  if (!Array.isArray(paths)) throw new Error();
  if (!paths.length) return "";
  const { createHash } = await import("node:crypto");
  const { constants, open, realpath } = await import("node:fs/promises");
  const { dirname, isAbsolute, relative, resolve, sep } = await import("node:path");
  const root = dirname(await realpath(adapter));
  const digest = createHash("sha256");
  for (const path of paths) {
    if (typeof path !== "string" || !path || isAbsolute(path)) throw new Error();
    const resolved = await realpath(resolve(root, path));
    const local = relative(root, resolved);
    if (!local || isAbsolute(local) || local.split(sep).includes("..")) throw new Error();
    const file = await open(resolved, constants.O_RDONLY | constants.O_NONBLOCK | constants.O_NOFOLLOW);
    try {
      const initial = await file.stat();
      // A module can import an old value and change its source during initialization,
      // before we learn the declared file list. Hold on writes in that window.
      if (!initial.isFile() || initial.ctimeMs >= importStarted) throw new Error();
      const hash = createHash("sha256");
      for await (const chunk of file.createReadStream({ autoClose: false })) hash.update(chunk);
      if ((await file.stat()).ctimeMs !== initial.ctimeMs) throw new Error();
      digest.update(JSON.stringify([path, local, hash.digest("hex")]));
    } finally { await file.close(); }
  }
  return digest.digest("hex");
}

function pairedId(id, index) {
  return id.length <= 120 && !/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u.test(id) &&
    !/(?:^|[^a-z0-9])(?:sk[-_]|tobs_|dai_|tvly-)/i.test(id) ? JSON.stringify(id) : "#" + (index + 1);
}

async function runLocalArm(adapter, ids, requiredCases, requiredChecks, arm, baselineMatrix) {
  const { fork } = await import("node:child_process");
  const options = [...ids.map(id => "--case=" + id), ...requiredCases.map(id => "--require-case=" + id),
    ...requiredChecks.map(id => "--require-check=" + id)];
  const child = fork(process.argv[1], ["--_paired-arm", arm, "--offline-workflow", adapter, ...options], {
    execArgv: [], stdio: ["ignore", "ignore", "ignore", "ipc"],
  });
  return new Promise(resolve => {
    let matrix, timer, timedOut = false, finished = false, active, invalid = false, criteriaUnavailable = false;
    const scores = new Map();
    let missingCoverage, canReportFirstIssue = false;
    function deadline(ms) {
      clearTimeout(timer);
      timer = setTimeout(() => { timedOut = true; child.kill("SIGKILL"); }, ms);
    }
    deadline(30000);
    child.on("message", msg => {
      if (timedOut || !msg || typeof msg !== "object") return;
      if (msg.type === "matrix" && !matrix) {
        matrix = msg;
        canReportFirstIssue = baselineMatrix !== undefined && isDeepStrictEqual(baselineMatrix, matrix);
        deadline(30000);
      } else if (matrix && msg.type === "start") {
        active = JSON.stringify([msg.id, msg.repetition]);
        deadline(matrix.timeoutMs + 1000); // Covers a CPU-bound callback that never yields to Node's timer.
      } else if (matrix && msg.type === "scores" && Array.isArray(msg.scores) &&
          msg.scores.length === matrix.checks.length && msg.scores.every(s => s === null || typeof s === "boolean")) {
        const key = JSON.stringify([msg.id, msg.repetition]);
        if (active !== key || scores.has(key)) invalid = true;
        else {
          scores.set(key, msg.scores);
          if (canReportFirstIssue && !invalid && !finished && !criteriaUnavailable) {
            const checkIndex = msg.scores.findIndex(score => score !== true);
            if (checkIndex < 0 || !Number.isInteger(msg.repetition) || msg.repetition < 0 || msg.repetition >= baselineMatrix.trials) return;
            const caseIndex = baselineMatrix.cases.findIndex(([id]) => id === msg.id);
            if (caseIndex < 0) return;
            const status = msg.scores[checkIndex] === false ? "failed" : "unscored";
            const caseId = pairedId(baselineMatrix.cases[caseIndex][0], caseIndex);
            const checkId = pairedId(baselineMatrix.checks[checkIndex], checkIndex);
            console.error(`Candidate check ${status}: ${caseId} / ${checkId} · trial ${msg.repetition + 1}. Full check continues.`);
            canReportFirstIssue = false;
          }
        }
      } else if (msg.type === "missing-coverage" && !matrix && Array.isArray(msg.cases) && Array.isArray(msg.checks)) {
        // Only echo the caller's requirements, never a worker-supplied label.
        missingCoverage = {
          cases: [...new Set([...ids, ...requiredCases])].filter(id => msg.cases.includes(id)),
          checks: requiredChecks.filter(id => msg.checks.includes(id)),
        };
      } else if (msg.type === "criteria-unavailable") {
        criteriaUnavailable = true;
      } else if (msg.type === "done") {
        finished = true;
        deadline(2000);
      } else {
        invalid = true;
      }
    });
    child.on("error", () => { clearTimeout(timer); resolve(null); });
    child.on("close", code => {
      clearTimeout(timer);
      // A nonzero exit with a complete all-green matrix is a runtime failure.
      const reportedFailure = matrix && (scores.size < matrix.cases.length * matrix.trials ||
        [...scores.values()].some(values => values.some(value => value !== true)));
      const normal = finished && (code === 0 || code === 1 && reportedFailure);
      if (missingCoverage && code === 2 && !matrix && !invalid && (missingCoverage.cases.length || missingCoverage.checks.length)) {
        resolve({ missingCoverage });
      } else if (criteriaUnavailable || (timedOut && !finished && matrix?.declaredCriteria)) {
        resolve({ criteriaUnavailable: true });
      } else if (!matrix || invalid || !(normal || timedOut && active && !finished)) {
        resolve(null);
      } else {
        resolve({ matrix, scores });
      }
    });
  });
}

async function compareLocalArms(adapter, ids, requiredCases, requiredChecks) {
  const { createHash } = await import("node:crypto");
  const { readFile } = await import("node:fs/promises");
  const hash = async () => createHash("sha256").update(await readFile(adapter)).digest("hex");
  let before, after;
  try {
    const original = await hash();
    for (const arm of ["baseline", "candidate"]) {
      const result = await runLocalArm(adapter, ids, requiredCases, requiredChecks, arm, before?.matrix);
      if (result?.missingCoverage) {
        for (const [kind, missing] of Object.entries(result.missingCoverage)) {
          if (missing.length) console.error("Missing required " + kind + ": " + missing.map(pairedId).join(", "));
        }
        console.error("Restore the missing coverage in the workflow and rerun with the same requirements.");
        return 2;
      }
      if (result?.criteriaUnavailable) {
        console.error("Declared evaluator files changed or could not be verified. Check evaluatorSourceFiles in the service directory, keep the criteria fixed and rerun.");
        return 2;
      }
      if (!result) {
        console.error(`Could not score the ${arm}. Check the workflow path, selected IDs, both callbacks, evaluator and zero provider budgets. Run the ordinary local check for setup details.`);
        return 2;
      }
      if (await hash() !== original) {
        console.error("The workflow adapter changed during the check. Save it and rerun.");
        return 2;
      }
      if (arm === "baseline") before = result;
      else after = result;
    }
  } catch {
    console.error("Could not read the workflow or start a local worker. Check the --offline-workflow file path and Node subprocess access.");
    return 2;
  }
  if (!isDeepStrictEqual(before.matrix, after.matrix)) {
    console.error("The cases, inputs, repetitions, deadlines or evaluator changed between variants. Keep the declared fixtures and evaluator files fixed and rerun.");
    return 2;
  }
  const {cases, checks, trials} = before.matrix;
  let failed = false, incomplete = false, newFailure = false;
  console.log("Baseline and candidate on the same cases and checks");
  for (const [ci, [id]] of cases.entries()) {
    for (const [index, check] of checks.entries()) {
      const groups = new Map();
      for (let trial = 0; trial < trials; trial++) {
        const key = JSON.stringify([id, trial]);
        const old = before.scores.get(key)?.[index];
        const current = after.scores.get(key)?.[index];
        let transition;
        if (old == null || current == null) {
          const state = score => score == null ? "unscored" : score ? "passed" : "failed";
          transition = `Unscored (baseline ${state(old)}, candidate ${state(current)})`;
          incomplete = true;
        } else if (!current) {
          transition = old ? "New failure" : "Existing failure";
          newFailure ||= old;
          failed = true;
        } else {
          transition = old ? "Passed both" : "Recovered";
        }
        if (!groups.has(transition)) groups.set(transition, []);
        groups.get(transition).push(trial + 1);
      }
      for (const [transition, numbers] of groups) {
        console.log(`${transition}: ${pairedId(id, ci)} / ${pairedId(check, index)} · trials ${numbers.join(", ")}`);
      }
    }
  }
  if (!newFailure) console.log(incomplete ? "New failures: undetermined (unscored checks)" : "New failures: 0");
  return failed || incomplete ? 1 : 0;
}

async function loadTrialToolInspector() {
  const { createRequire } = await import("node:module");
  const require = createRequire(import.meta.url);
var tokensandScopedInspector = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
    get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
  }) : x)(function(x) {
    if (typeof require !== "undefined") return require.apply(this, arguments);
    throw Error('Dynamic require of "' + x + '" is not supported');
  });
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // trace_ai_sdk_7.mjs
  var trace_ai_sdk_7_exports = {};
  __export(trace_ai_sdk_7_exports, {
    createTrialToolInspector: () => createTrialToolInspector
  });
  var import_node_async_hooks = __require("node:async_hooks");
  var import_node_fs = __require("node:fs");
  var import_node_module = __require("node:module");
  var import_node_os = __require("node:os");
  var import_node_path = __require("node:path");
  var import_node_url = __require("node:url");
  var import_node_util = __require("node:util");
  var marker = /* @__PURE__ */ Symbol.for("tokensand.local.ai-sdk-7.tool-trace");
  var maxCalls = 256;
  var maxActiveGenerations = 64;
  var sensitiveField = /auth|token|cookie|secret|password|passcode|passphrase|otp|onetime|recovery|apikey|privatekey|signingkey|accesskey|sessionid|credential/i;
  var sensitive = /authorization|credential|password|private.?key|secret|(?:^|[_.-])(?:token|api.?key)(?:$|[_.-])|^(?:sk[-_]|gh[pousr]_|github_pat_|tobs_|dai_|eyJ)|\bBearer\s|BEGIN [A-Z ]*PRIVATE KEY/i;
  function message(text) {
    try {
      (0, import_node_fs.writeSync)(2, `Tokens& local tool trace: ${text}
`);
    } catch {
    }
  }
  function own(object, field) {
    if (object === null || typeof object !== "object" || import_node_util.types.isProxy(object)) return void 0;
    return Object.getOwnPropertyDescriptor(object, field)?.value;
  }
  function selectedPath(value) {
    if (value === ".") return [];
    if (!value || value.length > 120) return void 0;
    const fields = value.split(".");
    return fields.length <= 8 && fields.every((key) => /^[A-Za-z_][A-Za-z0-9_]{0,39}$/.test(key) && !/^(?:constructor|prototype|__proto__)$/.test(key) && !sensitiveField.test(key.replaceAll("_", ""))) ? fields : void 0;
  }
  function selectedScalar(value, fields) {
    for (const field of fields) value = own(value, field);
    if (value === null || typeof value === "boolean" || Number.isFinite(value)) return value;
    if (typeof value === "string" && value.length <= 120 && !/[\x00-\x1f\x7f]/.test(value) && !sensitive.test(value) && !/[A-Za-z0-9_+/=-]{30,}/.test(value)) return value;
  }
  function arraySize(value) {
    return value && typeof value === "object" && !import_node_util.types.isProxy(value) && Array.isArray(value) ? value.length : 0;
  }
  function validId(value) {
    return typeof value === "string" && value.length > 0 && value.length <= 256;
  }
  function toolLabel(value, groupId, callId) {
    return typeof value === "string" && value !== callId && value !== groupId && /^[A-Za-z][A-Za-z0-9_-]{0,39}$/.test(value) && !sensitive.test(value) && !/^[A-Za-z0-9]{30,}$/.test(value) ? value : "[unnamed]";
  }
  function recorder(fields, controller) {
    const active = /* @__PURE__ */ new Map();
    const closed = /* @__PURE__ */ new Set();
    let total = 0, generations = 0, written = 0, omitted = 0;
    let descriptor, failed = false;
    function save(row) {
      if (failed) return;
      try {
        if (descriptor === void 0) {
          const directory = (0, import_node_fs.mkdtempSync)((0, import_node_path.join)((0, import_node_os.tmpdir)(), "tokensand-tools-"));
          (0, import_node_fs.chmodSync)(directory, 448);
          const path = (0, import_node_path.join)(directory, "trace.jsonl");
          descriptor = (0, import_node_fs.openSync)(path, "wx", 384);
          (0, import_node_fs.fchmodSync)(descriptor, 384);
          message(`private JSONL ${JSON.stringify(path)}`);
        }
        (0, import_node_fs.writeSync)(descriptor, JSON.stringify(row) + "\n");
        written++;
      } catch {
        failed = true;
        message("Could not write a private report. Continue with the existing app check.");
      }
    }
    function eventId(event) {
      const version = own(event, "aiVersion");
      if (typeof version !== "string" || !version.startsWith("7.")) return void 0;
      const id = own(event, "callId");
      return validId(id) ? id : void 0;
    }
    function miss(group, count = 1) {
      omitted += count;
      if (group?.trial?.open) group.trial.omitted += count;
    }
    function toolEvent(event, start) {
      const groupId = eventId(event);
      const group = active.get(groupId);
      if (!group || group.collision) {
        if (!controller.scopedOnly || group?.trial?.open) miss(group);
        return;
      }
      if (controller.scopedOnly && !group.trial) return;
      if (group.trial && controller.scopes.getStore() !== group.trial) {
        miss(group);
        return;
      }
      const tool = own(event, "toolCall"), id = own(tool, "toolCallId");
      if (!validId(id)) {
        miss(group);
        return;
      }
      const label = toolLabel(own(tool, "toolName"), groupId, id);
      const previous = group.calls.get(id);
      if (!group.calls.has(id)) {
        if (total >= maxCalls) {
          miss(group);
          return;
        }
        total++;
        group.number ??= ++generations;
        group.calls.set(id, start ? {
          tool: label,
          startOrder: ++group.starts,
          step: group.step,
          allowValue: group.allowValue && own(event, "recordOutputs") !== false,
          allowInput: group.allowInput && own(event, "recordInputs") !== false
        } : null);
        if (!start) miss(group);
        return;
      }
      if (start || !previous || previous.row || previous.tool !== label || label === "[unnamed]") {
        group.calls.set(id, null);
        miss(group);
        return;
      }
      const envelope = own(event, "toolOutput");
      const kind = own(envelope, "type");
      if (kind !== "tool-result" && kind !== "tool-error") {
        group.calls.set(id, null);
        miss(group);
        return;
      }
      const duration = own(event, "toolExecutionMs");
      const row = {
        generation: group.number,
        startOrder: previous.startOrder,
        finishOrder: ++group.finishes,
        tool: label,
        status: kind === "tool-error" ? "error" : "returned"
      };
      if (Number.isFinite(duration) && duration >= 0) row.durationMs = Math.round(duration * 1e3) / 1e3;
      if (kind === "tool-result" && fields && previous.allowValue && own(event, "recordOutputs") !== false) {
        const value = selectedScalar(own(envelope, "output"), fields);
        if (value !== void 0) row.result = value;
      }
      previous.allowInput &&= own(event, "recordInputs") !== false && own(event, "recordOutputs") !== false;
      previous.row = row;
    }
    function modelExchange(event, startingModelCall) {
      const group = active.get(eventId(event));
      if (!group || group.collision || controller.scopedOnly && !group.trial || group.trial && controller.scopes.getStore() !== group.trial) return;
      const priorStep = group.step;
      if (startingModelCall) group.step++;
      if (!group.calls.size || !group.allowInput || !group.allowValue || own(event, "recordInputs") === false || own(event, "recordOutputs") === false) return;
      const eligible = /* @__PURE__ */ new Map();
      for (const [id, call] of group.calls) {
        if (priorStep > 0 && call?.step === priorStep && call.allowInput && call.allowValue && call.row?.status === "returned") {
          eligible.set(id, { call, starts: 0, results: 0 });
        }
      }
      if (!eligible.size) return;
      const messages = own(startingModelCall ? event : own(event, "response"), "messages");
      const count = arraySize(messages);
      if (count < 2) return;
      const assistant = own(messages, count - 2), tool = own(messages, count - 1);
      if (own(assistant, "role") !== "assistant" || own(tool, "role") !== "tool") return;
      const starts = own(assistant, "content"), results = own(tool, "content");
      if (!arraySize(starts) || !arraySize(results) || arraySize(starts) > 64 || arraySize(results) > 64) return;
      for (let i = 0; i < starts.length; i++) {
        const part = own(starts, i);
        if (own(part, "type") !== "tool-call") continue;
        const match = eligible.get(own(part, "toolCallId"));
        if (match) match.starts += own(part, "toolName") === match.call.tool ? 1 : 2;
      }
      for (let i = 0; i < results.length; i++) {
        const part = own(results, i);
        if (own(part, "type") !== "tool-result") continue;
        const match = eligible.get(own(part, "toolCallId"));
        if (!match || match.starts !== 1) continue;
        match.results++;
        if (own(part, "toolName") !== match.call.tool || match.results !== 1) continue;
        const envelope = own(part, "output");
        if (own(envelope, "type") === "text" || own(envelope, "type") === "json") {
          match.value = selectedScalar(own(envelope, "value"), fields);
        }
      }
      for (const match of eligible.values()) {
        if (match.results !== 1 || match.value === void 0) continue;
        if (!startingModelCall) {
          if (Object.hasOwn(match.call, "converted") && !Object.is(match.call.converted, match.value)) match.call.ambiguousConversion = true;
          match.call.converted = match.value;
        } else if (!match.call.ambiguousConversion && Object.is(match.call.converted, match.value)) match.call.row.modelResult = match.value;
      }
    }
    function finish(id, atExit = false) {
      const group = active.get(id);
      if (!group) return;
      if (!atExit && group.trial && controller.scopes.getStore() !== group.trial) {
        miss(group);
        return;
      }
      active.delete(id);
      if (controller.scopedOnly && !group.trial) return;
      if (!group.calls.size && !group.collision) return;
      if (closed.size < maxCalls * 2) closed.add(id);
      if (group.collision) {
        miss(group, Math.max(1, group.calls.size));
        return;
      }
      for (const entry of group.calls.values()) {
        if (!entry?.row) {
          if (entry) miss(group);
          continue;
        }
        const row = entry.row;
        if (group.trial) {
          if (!group.trial.open || atExit) continue;
          if (group.trial.number !== void 0) row.trial = group.trial.number;
          group.trial.observe(row);
        }
        save(row);
      }
    }
    controller.endTrial = (trial) => {
      for (const [id, group] of active) {
        if (group.trial !== trial) continue;
        miss(group, Math.max(1, group.calls.size));
        active.delete(id);
        if (closed.size < maxCalls * 2) closed.add(id);
      }
    };
    process.once("exit", () => {
      for (const id of active.keys()) finish(id, true);
      if (descriptor !== void 0) {
        try {
          (0, import_node_fs.closeSync)(descriptor);
        } catch {
        }
      }
      if (!controller.scopedOnly && !written) message("0 matched tool calls. Continue with the existing check. Disabled or locally overridden telemetry has no global coverage.");
      if (!controller.scopedOnly && omitted) message("Some tool events were incomplete, ambiguous or over the capture limit.");
    });
    return {
      onStart(event) {
        const id = eventId(event);
        const trial = controller.scopes.getStore();
        if (id === void 0 || closed.has(id)) {
          if (trial?.open) miss({ trial });
          return;
        }
        if (active.has(id)) {
          active.get(id).collision = true;
          if (trial?.open) miss({ trial });
          return;
        }
        if ((controller.scopedOnly || trial) && !trial?.open) return;
        if (active.size < maxActiveGenerations && total < maxCalls && closed.size < maxCalls * 2) {
          active.set(id, {
            trial,
            calls: /* @__PURE__ */ new Map(),
            starts: 0,
            finishes: 0,
            step: 0,
            allowInput: own(event, "recordInputs") !== false,
            allowValue: own(event, "recordOutputs") !== false
          });
        } else if (trial) miss({ trial });
      },
      // Avoid requesting model-call events at all for timing-only traces.
      ...fields ? {
        onStepEnd(event) {
          modelExchange(event, false);
        },
        onLanguageModelCallStart(event) {
          modelExchange(event, true);
        }
      } : {},
      onToolExecutionStart(event) {
        toolEvent(event, true);
      },
      onToolExecutionEnd(event) {
        toolEvent(event, false);
      },
      onEnd(event) {
        finish(eventId(event));
      },
      onError(event) {
        finish(eventId(event));
      },
      onAbort(event) {
        finish(eventId(event));
      }
    };
  }
  async function install(scopedOnly = false) {
    if (process.env.TOKENSAND_TOOL_TRACE === "0") return;
    if (globalThis[marker]) return globalThis[marker];
    const local = (0, import_node_module.createRequire)((0, import_node_path.join)(process.cwd(), "package.json"));
    try {
      const pkg = JSON.parse((0, import_node_fs.readFileSync)(local.resolve("ai/package.json"), "utf8"));
      if (pkg.name !== "ai" || !/^7\./.test(pkg.version)) throw new Error();
      const { registerTelemetry } = await import((0, import_node_url.pathToFileURL)(local.resolve("ai")).href);
      if (typeof registerTelemetry !== "function") throw new Error();
      if (globalThis[marker]) return globalThis[marker];
      const selector = process.env.TOKENSAND_TOOL_RESULT_FIELD;
      const fields = selectedPath(selector);
      if (selector !== void 0 && fields === void 0) message("Invalid result field. Capturing timing and status only.");
      const controller = { scopes: new import_node_async_hooks.AsyncLocalStorage(), scopedOnly, comparison: Boolean(fields) };
      registerTelemetry(recorder(fields, controller));
      globalThis[marker] = controller;
      return controller;
    } catch {
      if (!scopedOnly) message("Requires the service's installed Vercel AI SDK 7 with registerTelemetry. Continue with your existing check without --import.");
    }
  }
  async function createTrialToolInspector() {
    const controller = await install(true);
    const available = Boolean(controller?.scopes);
    if (available) controller.scopedOnly = true;
    const comparison = Boolean(controller?.comparison);
    return {
      startTrial(number) {
        const tools = /* @__PURE__ */ new Map();
        let observed = 0;
        const trial = {
          number: Number.isSafeInteger(number) && number > 0 && number <= 10 ? number : void 0,
          open: true,
          omitted: 0,
          observe(row) {
            let counts = tools.get(row.tool);
            if (!counts) {
              counts = { tool: row.tool, completed: 0, errors: 0, changed: 0, equal: 0, unavailable: 0 };
              tools.set(row.tool, counts);
            }
            observed++;
            counts.completed++;
            if (row.status === "error") counts.errors++;
            else if (comparison) {
              if (!Object.hasOwn(row, "result") || !Object.hasOwn(row, "modelResult")) counts.unavailable++;
              else if (row.result === row.modelResult) counts.equal++;
              else counts.changed++;
            }
          }
        };
        function seal() {
          if (!trial.open) return;
          if (available) controller.endTrial(trial);
          trial.open = false;
        }
        return {
          async run(callback) {
            try {
              let invoke = function() {
                const value = callback();
                if (value != null && (typeof value === "object" || typeof value === "function") && (import_node_util.types.isProxy(value) || "then" in value)) return Promise.resolve(value);
                return value;
              };
              const result = available && trial.open ? controller.scopes.run(trial, invoke) : invoke();
              if (import_node_util.types.isPromise(result)) return await result;
              return result;
            } finally {
              seal();
            }
          },
          close() {
            seal();
            return { available, comparison, observed, omitted: trial.omitted, tools: [...tools.values()] };
          }
        };
      }
    };
  }
  return __toCommonJS(trace_ai_sdk_7_exports);
})();
  return tokensandScopedInspector;
}
