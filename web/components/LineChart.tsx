import { millions } from "@/lib/format";

export type ChartPoint = { label: string; value: number };

/**
 * A plain SVG line chart: black line, square markers, no decoration.
 * Positions are geometry only; every value plotted comes from steward_core.
 */
export function LineChart({
  points,
  title,
  baseline,
}: {
  points: ChartPoint[];
  title: string;
  baseline?: { label: string; value: number };
}) {
  const W = 960;
  const H = 340;
  const m = { top: 28, right: 24, bottom: 44, left: 84 };
  const all = [...points.map((p) => p.value), ...(baseline ? [baseline.value] : [])];
  const lo = Math.min(...all);
  const hi = Math.max(...all);
  const span = hi - lo || 1;
  const x = (i: number) =>
    m.left + (points.length === 1 ? 0 : (i / (points.length - 1)) * (W - m.left - m.right));
  const y = (v: number) => m.top + (1 - (v - lo) / span) * (H - m.top - m.bottom);
  const path = points.map((p, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(" ");
  const iMin = points.findIndex((p) => p.value === lo);
  const iMax = points.findIndex((p) => p.value === hi);
  const last = points.length - 1;
  const labelled = new Set([0, last, iMin, iMax]);
  const step = Math.ceil(points.length / 12);

  return (
    <figure>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title} className="w-full">
        <title>{title}</title>
        {/* axis lines at the data's own low and high */}
        {[hi, lo].map((v) => (
          <g key={v}>
            <line x1={m.left} x2={W - m.right} y1={y(v)} y2={y(v)} stroke="#d9d9d9" strokeDasharray="2 4" />
            <text x={m.left - 10} y={y(v) + 4} textAnchor="end" fontSize="12" fill="#5c5c5c" className="num">
              {millions(v)}
            </text>
          </g>
        ))}
        {baseline && (
          <g>
            <line x1={m.left} x2={W - m.right} y1={y(baseline.value)} y2={y(baseline.value)} stroke="#000" strokeWidth="1" strokeDasharray="6 4" />
            <text x={W - m.right} y={y(baseline.value) - 6} textAnchor="end" fontSize="12" fill="#000">
              {baseline.label} {millions(baseline.value)}
            </text>
          </g>
        )}
        <path d={path} fill="none" stroke="#000" strokeWidth="2" />
        {points.map((p, i) => (
          <g key={p.label}>
            <rect x={x(i) - 3} y={y(p.value) - 3} width="6" height="6" fill="#000">
              <title>{`${p.label}: ${millions(p.value)}`}</title>
            </rect>
            {labelled.has(i) && (
              <text
                x={x(i)}
                y={y(p.value) + (p.value === lo ? 22 : -10)}
                textAnchor={i === 0 ? "start" : i === last ? "end" : "middle"}
                fontSize="12"
                fontWeight="600"
                className="num"
              >
                {millions(p.value)}
              </text>
            )}
            {i % step === 0 && (
              <text x={x(i)} y={H - 16} textAnchor="middle" fontSize="12" fill="#5c5c5c">
                {p.label}
              </text>
            )}
          </g>
        ))}
      </svg>
    </figure>
  );
}
