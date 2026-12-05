import type { ReactNode } from "react";
import { StatusBadge } from "./StatusBadge";

export function FindingCard({
  label,
  title,
  badge,
  children,
}: {
  label: string;
  title: string;
  badge?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <article className="border border-foreground p-6">
      <div className="flex items-start justify-between gap-4">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted">{label}</p>
        {badge}
      </div>
      <h3 className="mt-3 font-serif text-2xl font-light leading-snug">{title}</h3>
      {children && <div className="mt-4 text-sm leading-relaxed">{children}</div>}
    </article>
  );
}

export { StatusBadge };
