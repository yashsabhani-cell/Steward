import { Button } from "./Button";

export function DatePicker({
  action,
  dates,
  current,
}: {
  action: string;
  dates: string[];
  current: string;
}) {
  const i = dates.indexOf(current);
  const prev = i > 0 ? dates[i - 1] : undefined;
  const next = i >= 0 && i < dates.length - 1 ? dates[i + 1] : undefined;
  return (
    <div className="flex flex-wrap items-center gap-2">
      {prev ? (
        <Button variant="secondary" href={`${action}?date=${prev}`}>
          &larr; Previous
        </Button>
      ) : null}
      <form action={action} method="get" className="flex items-center gap-2">
        <label htmlFor="date" className="sr-only">
          Report date
        </label>
        <select
          id="date"
          name="date"
          defaultValue={current}
          className="border border-foreground bg-background px-3 py-2.5 text-sm"
        >
          {dates.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
        <Button type="submit" variant="secondary">
          Go
        </Button>
      </form>
      {next ? (
        <Button variant="secondary" href={`${action}?date=${next}`}>
          Next &rarr;
        </Button>
      ) : null}
    </div>
  );
}
