import type { ReactNode } from "react";

export function KpiTile({
  label,
  value,
  sub,
  tone,
}: {
  label: string;
  value: ReactNode;
  sub?: ReactNode;
  tone?: "favourable" | "unfavourable";
}) {
  const color =
    tone === "unfavourable" ? "text-unfavourable" : tone === "favourable" ? "text-favourable" : "";
  return (
    <div className="border border-foreground p-5">
      <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted">{label}</p>
      <p className={`num mt-3 font-serif text-4xl font-light ${color}`}>{value}</p>
      {sub && <p className="num mt-2 text-sm text-muted">{sub}</p>}
    </div>
  );
}
