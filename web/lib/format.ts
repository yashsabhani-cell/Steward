// Display formatting only. No figure is calculated here; see steward_core.

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const usd2 = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** $1,234 with a leading minus for negatives. */
export const money = (n: number) => usd.format(n);
export const money2 = (n: number) => usd2.format(n);

/** Signed dollars: +$41,400 / -$81,000 (true minus sign). */
export function signedMoney(n: number): string {
  if (n === 0) return usd.format(0);
  return `${n > 0 ? "+" : "\u2212"}${usd.format(Math.abs(n))}`;
}

/** Signed dollars and cents: +$3.07 / −$10.40. */
export function signedMoney2(n: number): string {
  if (n === 0) return usd2.format(0);
  return `${n > 0 ? "+" : "\u2212"}${usd2.format(Math.abs(n))}`;
}

/** Accounting style for tables: negatives in parentheses. */
export function accounting(n: number): string {
  return n < 0 ? `(${usd.format(Math.abs(n))})` : usd.format(n);
}

export const pct1 = (n: number) => `${(n * 100).toFixed(1)}%`;
export const pct2 = (n: number) => `${(n * 100).toFixed(2)}%`;
export const ratio2 = (n: number) => n.toFixed(2);
export const index1 = (n: number) => n.toFixed(1);

/** $32.1M style, for chart labels. */
export function millions(n: number): string {
  return `$${(n / 1_000_000).toFixed(2)}M`;
}

export function longDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function monthLabel(ym: string): string {
  return new Date(`${ym}-01T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
