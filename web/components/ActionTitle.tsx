import type { ReactNode } from "react";

/** Answer-first page title: the conclusion is the headline. */
export function ActionTitle({
  eyebrow,
  children,
  sub,
}: {
  eyebrow?: string;
  children: ReactNode;
  sub?: ReactNode;
}) {
  return (
    <div>
      {eyebrow && (
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.14em] text-muted">{eyebrow}</p>
      )}
      <h1 className="max-w-4xl font-serif text-4xl font-light leading-[1.1] tracking-tight md:text-5xl">
        {children}
      </h1>
      {sub && <p className="mt-4 max-w-3xl text-base text-muted">{sub}</p>}
    </div>
  );
}
