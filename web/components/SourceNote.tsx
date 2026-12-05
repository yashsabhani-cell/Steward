export function SourceNote({ source }: { source: "mongodb" | "files" }) {
  return (
    <p className="text-xs text-muted">
      Data: {source === "mongodb" ? "MongoDB Atlas" : "local files in data/ (Atlas not connected)"}.
      Every figure is computed by steward_core.
    </p>
  );
}
