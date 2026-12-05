"use client";

export default function Error({ error }: { error: Error }) {
  return (
    <div className="border border-foreground p-6">
      <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted">Could not load</p>
      <p className="mt-2 font-serif text-2xl font-light">{error.message}</p>
    </div>
  );
}
