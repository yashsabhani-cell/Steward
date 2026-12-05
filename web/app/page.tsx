import { ActionTitle } from "@/components/ActionTitle";
import { Button } from "@/components/Button";
import { DatePicker } from "@/components/DatePicker";
import { FindingCard } from "@/components/FindingCard";
import { KpiTile } from "@/components/KpiTile";
import { SourceNote } from "@/components/SourceNote";
import { StatusBadge } from "@/components/StatusBadge";
import { TakeawayBox } from "@/components/TakeawayBox";
import { index1, longDate, money, money2, pct1, signedMoney, signedMoney2 } from "@/lib/format";
import { headline } from "@/lib/headline";
import { numParam, strParam } from "@/lib/params";
import { getDates, getSnapshot } from "@/lib/steward";

export default async function DailyFlash({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { dates, default: latest } = await getDates();
  const params = await searchParams;
  const asked = strParam(params.date);
  const threshold = numParam(params.threshold, 0, 1e9);
  const date = asked && dates.includes(asked) ? asked : latest;
  const { snapshot: s, assumptions, source, flash_saved } = await getSnapshot(date, { threshold });

  const tone = s.day_value_impact >= 0 ? "favourable" : "unfavourable";
  // The snapshot's driver rule decides this, not the UI.
  const belowSet = s.driver !== "on plan";

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <ActionTitle eyebrow={`Daily Flash \u00b7 ${longDate(s.date)}`}>{headline(s)}</ActionTitle>
        <DatePicker
          action="/"
          dates={dates}
          current={date}
          keep={threshold === undefined ? "" : `&threshold=${threshold}`}
        />
      </div>

      <TakeawayBox
        label="Steward's read"
        footer={
          flash_saved
            ? "Written by the Steward agent. Figures quoted from steward_core."
            : "Standard summary. The Steward agent has not written a flash for this day yet."
        }
      >
        {s.flash}
      </TakeawayBox>

      <section className="grid gap-6 md:grid-cols-5">
        <div className="border-2 border-foreground p-6 md:col-span-3">
          <div className="flex items-start justify-between gap-4">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted">
              Value impact of the day
            </p>
            {s.escalated ? (
              <StatusBadge tone="attention">Escalated</StatusBadge>
            ) : (
              <StatusBadge>Within threshold</StatusBadge>
            )}
          </div>
          <p
            className={`num mt-4 font-serif text-6xl font-light ${
              tone === "unfavourable" ? "text-unfavourable" : "text-favourable"
            }`}
          >
            {signedMoney(s.day_value_impact)}
          </p>
          <p className="mt-2 text-sm text-muted">
            Change in estimated value since the previous day. Escalated when a day moves value by{" "}
            {money(s.threshold)} or more.
          </p>
          <dl className="num mt-6 grid grid-cols-3 gap-4 border-t border-rule pt-4 text-sm">
            <div>
              <dt className="text-xs uppercase tracking-wider text-muted">Month to date</dt>
              <dd className="mt-1 text-lg">{signedMoney(s.bridge.value_impact)}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-muted">Base value</dt>
              <dd className="mt-1 text-lg">{money(s.bridge.base_value)}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-muted">Implied value today</dt>
              <dd className="mt-1 text-lg font-semibold">{money(s.bridge.implied_value)}</dd>
            </div>
          </dl>
          <p className="mt-4 text-xs text-muted">
            At a {pct1(s.bridge.cap_rate)} cap rate and {s.bridge.flow_through.toFixed(2)} flow-through.
          </p>
        </div>

        <div className="md:col-span-2">
          <FindingCard
            label="The one driver"
            title={s.driver.charAt(0).toUpperCase() + s.driver.slice(1)}
            badge={
              <StatusBadge tone={belowSet ? "unfavourable" : "favourable"}>
                {belowSet ? "Off plan" : "On plan"}
              </StatusBadge>
            }
          >
            <p>
              RevPAR was {money2(s.kpis.revpar)} against a competitive set at {money2(s.kpis.comp_revpar)},
              an RGI of {index1(s.kpis.rgi)}. RevPAR variance to budget was {signedMoney2(s.kpis.revpar_var_vs_budget)}.
            </p>
          </FindingCard>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xs font-medium uppercase tracking-[0.14em] text-muted">
          Key performance indicators
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <KpiTile label="Occupancy" value={pct1(s.kpis.occupancy)} sub={`${assumptions.hotel.keys} keys`} />
          <KpiTile label="ADR" value={money2(s.kpis.adr)} />
          <KpiTile
            label="RevPAR"
            value={money2(s.kpis.revpar)}
            sub={`vs budget ${signedMoney2(s.kpis.revpar_var_vs_budget)}`}
            tone={s.kpis.revpar_var_vs_budget >= 0 ? "favourable" : "unfavourable"}
          />
          <KpiTile
            label="RGI"
            value={index1(s.kpis.rgi)}
            sub={`Comp set RevPAR ${money2(s.kpis.comp_revpar)}`}
            tone={belowSet ? "unfavourable" : "favourable"}
          />
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <KpiTile
            label="Rooms revenue, day"
            value={money(s.kpis.rooms_revenue)}
            sub={`Budget ${money(s.kpis.budget_rooms_revenue)}`}
          />
          <KpiTile
            label="Rooms revenue vs budget, month to date"
            value={signedMoney(s.mtd.rooms_revenue_variance)}
            sub={`${money(s.mtd.rooms_revenue_actual)} actual, ${money(s.mtd.rooms_revenue_budget)} budget`}
            tone={s.mtd.rooms_revenue_variance >= 0 ? "favourable" : "unfavourable"}
          />
        </div>
      </section>

      <form
        action="/"
        method="get"
        className="flex flex-wrap items-end gap-3 border border-foreground p-5"
      >
        <input type="hidden" name="date" value={date} />
        <label className="text-xs font-medium uppercase tracking-[0.12em] text-muted">
          Escalation threshold ($)
          <input
            name="threshold"
            type="number"
            min={0}
            step={1000}
            defaultValue={s.threshold}
            className="num mt-1 block w-40 border border-xl-input bg-xl-assumption px-2 py-2 text-right text-sm text-xl-input"
          />
        </label>
        <Button type="submit" variant="secondary">
          Apply
        </Button>
        {threshold !== undefined && (
          <Button href={`/?date=${date}`} variant="secondary">
            Reset to {money(assumptions.escalation_threshold)}
          </Button>
        )}
        <p className="max-w-md text-xs text-muted">
          A day is escalated to the owner when it moves estimated value by at least this amount.
          Default {money(assumptions.escalation_threshold)}.
        </p>
      </form>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-6">
        <SourceNote source={source} />
        <div className="flex gap-2">
          <Button href={`/bridge?date=${date}`}>See how it becomes value</Button>
          <Button variant="secondary" href="/value">
            Value over time
          </Button>
        </div>
      </div>
    </div>
  );
}
