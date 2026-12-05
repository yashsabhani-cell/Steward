import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

const BASE =
  "inline-flex items-center justify-center border border-foreground px-5 py-2.5 text-sm font-medium transition-colors";
const VARIANTS = {
  primary: "bg-foreground text-background hover:bg-background hover:text-foreground",
  secondary: "bg-background text-foreground hover:bg-foreground hover:text-background",
} as const;

type Common = { variant?: keyof typeof VARIANTS; children: ReactNode };

export function Button(
  props: Common & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined },
): React.JSX.Element;
export function Button(props: Common & { href: string; className?: string }): React.JSX.Element;
export function Button({
  variant = "primary",
  children,
  href,
  className = "",
  ...rest
}: Common & { href?: string; className?: string } & ButtonHTMLAttributes<HTMLButtonElement>) {
  const cls = `${BASE} ${VARIANTS[variant]} ${className}`;
  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}
