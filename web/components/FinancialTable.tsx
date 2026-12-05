import type { ReactNode } from "react";

/**
 * Excel colour code: blue = input, black = formula, green = link to another
 * schedule, red = external source, yellow fill = assumption.
 */
export type CellKind = "input" | "formula" | "link" | "external" | "assumption";

export type FinancialRow = {
  label: string;
  value: ReactNode;
  kind: CellKind;
  /** Where the number comes from, shown in the last column. */
  source?: string;
  /** A line item (indented), a subtotal (ruled) or the total (double-ruled). */
  weight?: "item" | "subtotal" | "total";
};

const KIND_STYLE: Record<CellKind, string> = {
  input: "text-xl-input",
  formula: "text-foreground",
  link: "text-xl-link",
  external: "text-xl-external",
  assumption: "bg-xl-assumption text-xl-input",
};

export function FinancialTable({
  caption,
  rows,
  sourceHeading = "Source",
}: {
  caption?: string;
  rows: FinancialRow[];
  sourceHeading?: string;
}) {
  return (
    <table className="w-full border-collapse text-sm">
      {caption && <caption className="sr-only">{caption}</caption>}
      <thead>
        <tr className="border-b-2 border-foreground text-left text-xs uppercase tracking-wider text-muted">
          <th className="py-2 font-medium">Line</th>
          <th className="py-2 pr-2 text-right font-medium">Amount</th>
          <th className="hidden py-2 pl-6 font-medium md:table-cell">{sourceHeading}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => {
          const weight = r.weight ?? "item";
          const rule =
            weight === "total"
              ? "border-y-2 border-foreground font-semibold"
              : weight === "subtotal"
                ? "border-t border-foreground font-medium"
                : "border-b border-rule";
          return (
            <tr key={r.label} className={rule}>
              <td className={`py-2.5 ${weight === "item" ? "pl-4" : ""}`}>{r.label}</td>
              <td className={`num py-2.5 pr-2 text-right ${KIND_STYLE[r.kind]}`}>{r.value}</td>
              <td className="hidden py-2.5 pl-6 text-xs text-muted md:table-cell">{r.source}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export function ColourLegend() {
  const items: [string, string][] = [
    ["Input", "text-xl-input"],
    ["Formula", "text-foreground"],
    ["Link", "text-xl-link"],
    ["External", "text-xl-external"],
    ["Assumption", "bg-xl-assumption text-xl-input px-1"],
  ];
  return (
    <p className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted">
      {items.map(([name, cls]) => (
        <span key={name}>
          <span className={`font-medium ${cls}`}>{name}</span>
        </span>
      ))}
    </p>
  );
}
