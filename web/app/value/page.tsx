import { ActionTitle } from "@/components/ActionTitle";
import { Button } from "@/components/Button";
import { FindingCard } from "@/components/FindingCard";
import { LineChart } from "@/components/LineChart";
import { SourceNote } from "@/components/SourceNote";
import { TakeawayBox } from "@/components/TakeawayBox";
import { index1, millions, money, monthLabel, pct2 } from "@/lib/format";
import { numParam } from "@/lib/params";
import { getSeries } from "@/lib/steward";

export default async function ValueOverTime({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const cap = numParam((await searchParams).cap, 0.01, 0.5);
  const series = await getSeries(cap);
  const { months, daily } = series;

  const byValue = [...months].sort((a, b) => a.implied_value - b.implied_value);
  const low = byValue[0];
  const high = byValue[byValue.length - 1];
  const latest = months[months.length - 1];
  const dayStart = daily[0];
  const dayEnd = daily[daily.length - 1];

  return (
    <div className="space-y-12">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <ActionTitle
          eyebrow="Value Over Time"
          sub={`Trailing-twelve-month NOI capitalised at ${pct2(series.cap_rate)}. The line moves with the Revenue Generation Index.`}
        >
          Estimated value ranged from {millions(low.implied_value)} in {monthLabel(low.month)} to{" "}
          {millions(high.implied_value)} in {monthLabel(high.month)}.
        </ActionTitle>
        <form action="/value" method="get" className="flex items-end gap-2">
          <label className="text-xs uppercase tracking-wider text-muted">
            Cap rate
            <input
              name="cap"
              type="number"
              step="0.0025"
              min="0.01"
              max="0.5"
              defaultValue={series.cap_rate}
              className="num mt-1 block w-28 border border-xl-input bg-xl-assumption px-2 py-2 text-right text-sm text-xl-input"
            />
          </label>
          <Button type="submit" variant="secondary">
            Apply
          </Button>
          {cap !== undefined && (
            <Button href="/value" variant="secondary">
              Reset
            </Button>
          )}
        </form>
      </div>

      <TakeawayBox label="Where value stands">
        <span className="num">{money(latest.implied_value)}</span> at {monthLabel(latest.month)}, with a
        Revenue Generation Index of {index1(latest.rgi)} for the month.
      </TakeawayBox>

      <section>
        <h2 className="mb-3 text-xs font-medium uppercase tracking-[0.14em] text-muted">
          Trailing-twelve-month implied value, by month
        </h2>
        <LineChart
          title="Trailing twelve month implied value by month"
          points={months.map((m) => ({ label: monthLabel(m.month), value: m.implied_value }))}
        />
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <FindingCard label="Low point" title={`${money(low.implied_value)} in ${monthLabel(low.month)}`}>
          Revenue Generation Index of {index1(low.rgi)}: pricing below the competitive set pulls trailing NOI down.
        </FindingCard>
        <FindingCard label="High point" title={`${money(high.implied_value)} in ${monthLabel(high.month)}`}>
          Revenue Generation Index of {index1(high.rgi)}: pricing in line with the set lifts trailing NOI.
        </FindingCard>
      </section>

      <section>
        <h2 className="mb-1 text-xs font-medium uppercase tracking-[0.14em] text-muted">
          The reporting month, day by day
        </h2>
        <p className="mb-3 text-sm text-muted">
          Running implied value from {dayStart.date} to {dayEnd.date}, as each day&apos;s revenue variance is added to the bridge.
        </p>
        <LineChart
          title="Running implied value by day for the reporting month"
          points={daily.map((d) => ({ label: d.date.slice(5), value: d.implied_value }))}
        />
      </section>

      <section>
        <h2 className="mb-3 text-xs font-medium uppercase tracking-[0.14em] text-muted">Monthly detail</h2>
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b-2 border-foreground text-xs uppercase tracking-wider text-muted">
              <th className="py-2 text-left font-medium">Month</th>
              <th className="py-2 text-right font-medium">RGI</th>
              <th className="py-2 text-right font-medium">Monthly NOI</th>
              <th className="py-2 text-right font-medium">TTM NOI</th>
              <th className="py-2 text-right font-medium">Implied value</th>
            </tr>
          </thead>
          <tbody>
            {months.map((m) => (
              <tr key={m.month} className="border-b border-rule">
                <td className="py-2">{monthLabel(m.month)}</td>
                <td className="num py-2 text-right text-xl-link">{index1(m.rgi)}</td>
                <td className="num py-2 text-right text-xl-link">{money(m.monthly_noi)}</td>
                <td className="num py-2 text-right text-xl-link">{money(m.ttm_noi)}</td>
                <td className="num py-2 text-right font-medium">{money(m.implied_value)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-6">
        <SourceNote source={series.source} />
        <div className="flex gap-2">
          <Button variant="secondary" href="/">
            Daily Flash
          </Button>
          <Button href="/bridge">Valuation Bridge</Button>
        </div>
      </div>
    </div>
  );
}
