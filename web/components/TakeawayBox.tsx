import type { ReactNode } from "react";

/** The one thing to take away, stated plainly. */
export function TakeawayBox({
  label = "Takeaway",
  children,
  footer,
}: {
  label?: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <section className="border-l-4 border-foreground bg-[#f5f5f5] px-6 py-5">
      <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted">{label}</p>
      <div className="mt-2 max-w-3xl font-serif text-xl font-light leading-snug">{children}</div>
      {footer && <div className="mt-3 text-xs text-muted">{footer}</div>}
    </section>
  );
}
