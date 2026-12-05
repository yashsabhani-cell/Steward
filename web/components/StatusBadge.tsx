import type { ReactNode } from "react";

const TONES = {
  neutral: "border-foreground text-foreground",
  unfavourable: "border-unfavourable text-unfavourable",
  favourable: "border-favourable text-favourable",
  attention: "border-foreground bg-foreground text-background",
} as const;

export function StatusBadge({
  tone = "neutral",
  children,
}: {
  tone?: keyof typeof TONES;
  children: ReactNode;
}) {
  return (
    <span
      className={`inline-block border px-2 py-0.5 text-[11px] font-medium uppercase tracking-wider ${TONES[tone]}`}
    >
      {children}
    </span>
  );
}
