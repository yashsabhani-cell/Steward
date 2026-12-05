"use client";

import { useRouter } from "next/navigation";
import { Button } from "./Button";
import { monthLabel } from "@/lib/format";

/** Pick any day: previous and next day, a month list, and the days of that month. */
export function DatePicker({
  action,
  dates,
  current,
}: {
  action: string;
  dates: string[];
  current: string;
}) {
  const router = useRouter();
  const go = (date: string) => router.push(`${action}?date=${date}`);

  const month = current.slice(0, 7);
  const months = [...new Set(dates.map((d) => d.slice(0, 7)))];
  const days = dates.filter((d) => d.startsWith(month));
  const i = dates.indexOf(current);
  const prev = i > 0 ? dates[i - 1] : undefined;
  const next = i >= 0 && i < dates.length - 1 ? dates[i + 1] : undefined;

  const select = "border border-foreground bg-background px-3 py-2.5 text-sm";

  const pickMonth = (m: string) => {
    // keep the same day of the month where it exists, else the month's last day
    const sameDay = dates.find((d) => d === `${m}${current.slice(7)}`);
    const inMonth = dates.filter((d) => d.startsWith(m));
    go(sameDay ?? inMonth[inMonth.length - 1]);
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      {prev ? (
        <Button variant="secondary" href={`${action}?date=${prev}`}>
          &larr; Previous
        </Button>
      ) : null}
      <label className="sr-only" htmlFor="month">
        Month
      </label>
      <select id="month" className={select} value={month} onChange={(e) => pickMonth(e.target.value)}>
        {months.map((m) => (
          <option key={m} value={m}>
            {monthLabel(m)}
          </option>
        ))}
      </select>
      <label className="sr-only" htmlFor="day">
        Day
      </label>
      <select id="day" className={select} value={current} onChange={(e) => go(e.target.value)}>
        {days.map((d) => (
          <option key={d} value={d}>
            {d.slice(8)}
          </option>
        ))}
      </select>
      {next ? (
        <Button variant="secondary" href={`${action}?date=${next}`}>
          Next &rarr;
        </Button>
      ) : null}
    </div>
  );
}
