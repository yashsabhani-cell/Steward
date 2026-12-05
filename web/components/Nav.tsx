"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/", label: "Daily Flash" },
  { href: "/bridge", label: "Valuation Bridge" },
  { href: "/value", label: "Value Over Time" },
];

export function Nav() {
  const pathname = usePathname();
  return (
    <header className="border-b border-foreground">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-baseline justify-between gap-4 px-6 py-5">
        <Link href="/" className="font-serif text-2xl font-light tracking-tight">
          Steward
        </Link>
        <nav className="flex gap-6 text-sm">
          {TABS.map((t) => {
            const active = t.href === "/" ? pathname === "/" : pathname.startsWith(t.href);
            return (
              <Link
                key={t.href}
                href={t.href}
                aria-current={active ? "page" : undefined}
                className={
                  active
                    ? "border-b-2 border-foreground pb-1 font-medium"
                    : "border-b-2 border-transparent pb-1 text-muted hover:text-foreground"
                }
              >
                {t.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
