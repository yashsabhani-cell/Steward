import { numParam } from "@/lib/params";
import { getSnapshot } from "@/lib/steward";

// Recomputes the bridge (through steward_core) for the owner's cap rate and flow-through.
export async function GET(request: Request) {
  const q = new URL(request.url).searchParams;
  const date = q.get("date") ?? "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return Response.json({ error: "date must be YYYY-MM-DD" }, { status: 400 });
  }
  const cap = numParam(q.get("cap") ?? undefined, 0.01, 0.5);
  const flow = numParam(q.get("flow") ?? undefined, 0, 1);
  if ((q.has("cap") && cap === undefined) || (q.has("flow") && flow === undefined)) {
    return Response.json({ error: "cap must be 0.01 to 0.5 and flow 0 to 1" }, { status: 400 });
  }
  try {
    return Response.json(await getSnapshot(date, { cap, flow }));
  } catch (err) {
    return Response.json({ error: (err as Error).message }, { status: 500 });
  }
}
