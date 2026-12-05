"use client";

import { useRouter } from "next/navigation";
import { monthLabel } from "@/lib/format";

/** Pick any day: a month list and the days of that month. */
export function DatePicker({
  action,
  dates,
  current,
  keep = "",
}: {
  action: string;
  dates: string[];
  current: string;
  /** Extra query string to carry across dates, e.g. "&threshold=50000". */
  keep?: string;
}) {
  const router = useRouter();
  const go = (date: string) => router.push(`${action}?date=${date}${keep}`);

  const month = current.slice(0, 7);
  const months = [...new Set(dates.map((d) => d.slice(0, 7)))];
  const days = dates.filter((d) => d.startsWith(month));

  const select = "border border-foreground bg-background px-3 py-2.5 text-sm";

  const pickMonth = (m: string) => {
    // keep the same day of the month where it exists, else the month's last day
    const sameDay = dates.find((d) => d === `${m}${current.slice(7)}`);
    const inMonth = dates.filter((d) => d.startsWith(m));
    go(sameDay ?? inMonth[inMonth.length - 1]);
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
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
    </div>
  );
}
