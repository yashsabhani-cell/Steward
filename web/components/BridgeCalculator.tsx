"use client";

import { useEffect, useRef, useState } from "react";
import { ActionTitle } from "./ActionTitle";
import { Button } from "./Button";
import { ColourLegend, FinancialTable, type FinancialRow } from "./FinancialTable";
import { StatusBadge } from "./StatusBadge";
import { TakeawayBox } from "./TakeawayBox";
import { accounting, index1, longDate, money, money2, pct2, ratio2, signedMoney } from "@/lib/format";
import type { SnapshotResult } from "@/lib/types";

const INPUT =
  "num w-24 border border-xl-input bg-xl-assumption px-2 py-1 text-right text-xl-input";

export function BridgeCalculator({ initial }: { initial: SnapshotResult }) {
  const defaults = initial.assumptions;
  const date = initial.snapshot.date;
  const [data, setData] = useState(initial);
  const [capPct, setCapPct] = useState(String(Number((defaults.cap_rate * 100).toFixed(4))));
  const [flow, setFlow] = useState(String(defaults.flow_through));
  const [annual, setAnnual] = useState(String(defaults.annualize));
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const first = useRef(true);

  const cap = Number(capPct) / 100;
  const f = Number(flow);
  const n = Number(annual);
  const invalid =
    capPct === "" ||
    flow === "" ||
    annual === "" ||
    !(cap >= 0.01 && cap <= 0.5) ||
    !(f >= 0 && f <= 1) ||
    !(n > 0 && n <= 365);
  const error = invalid
    ? "Cap rate must be 1% to 50%, flow-through 0 to 1, and the annualisation factor above 0 up to 365."
    : fetchError;

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (invalid) return;
    const ctl = new AbortController();
    const timer = setTimeout(async () => {
      setPending(true);
      try {
        const res = await fetch(`/api/snapshot?date=${date}&cap=${cap}&flow=${f}&annualize=${n}`, {
          signal: ctl.signal,
        });
        const body = await res.json();
        if (!res.ok) throw new Error(body.error ?? "Request failed");
        setData(body);
        setFetchError(null);
      } catch (e) {
        if ((e as Error).name !== "AbortError") setFetchError((e as Error).message);
      } finally {
        setPending(false);
      }
    }, 250);
    return () => {
      clearTimeout(timer);
      ctl.abort();
    };
  }, [cap, f, n, invalid, date]);

  const reset = () => {
    setCapPct(String(Number((defaults.cap_rate * 100).toFixed(4))));
    setFlow(String(defaults.flow_through));
    setAnnual(String(defaults.annualize));
  };

  const { snapshot: s, assumptions: a } = data;
  const { applied } = data;
  const changed =
    applied.cap_rate !== defaults.cap_rate ||
    applied.flow_through !== defaults.flow_through ||
    applied.annualize !== defaults.annualize;

  const rows: FinancialRow[] = [
    { label: "Rooms revenue, month to date: actual", value: money(s.mtd.rooms_revenue_actual), kind: "link", source: "Daily Flash, daily_performance" },
    { label: "Rooms revenue, month to date: budget", value: money(s.mtd.rooms_revenue_budget), kind: "input", source: "budget.json" },
    { label: "Revenue variance to budget, month to date", value: accounting(s.mtd.rooms_revenue_variance), kind: "formula", weight: "subtotal", source: "actual less budget" },
    {
      label: "Annualisation factor",
      value: (
        <span className="inline-flex items-center gap-1">
          <span aria-hidden>{"\u00d7"}</span>
          <input
            aria-label="Annualisation factor"
            className={INPUT}
            type="number"
            min={1}
            max={365}
            step={1}
            value={annual}
            onChange={(e) => setAnnual(e.target.value)}
          />
        </span>
      ),
      kind: "assumption",
      source: "periods per year; 12 turns one month into a year (editable)",
    },
    { label: "Annualised revenue variance", value: accounting(s.bridge.annualized_revenue_variance), kind: "formula", weight: "subtotal", source: "variance \u00d7 annualisation factor" },
    {
      label: "Flow-through to NOI",
      value: (
        <input
          aria-label="Flow-through"
          className={INPUT}
          type="number"
          min={0}
          max={1}
          step={0.05}
          value={flow}
          onChange={(e) => setFlow(e.target.value)}
        />
      ),
      kind: "assumption",
      source: "share of revenue that reaches NOI (editable)",
    },
    { label: "NOI impact", value: accounting(s.bridge.noi_impact), kind: "formula", weight: "subtotal", source: "annualised variance \u00d7 flow-through" },
    {
      label: "Cap rate (%)",
      value: (
        <input
          aria-label="Cap rate, percent"
          className={INPUT}
          type="number"
          min={1}
          max={50}
          step={0.25}
          value={capPct}
          onChange={(e) => setCapPct(e.target.value)}
        />
      ),
      kind: "assumption",
      source: "market cap rate (editable)",
    },
    { label: "Value impact", value: accounting(s.bridge.value_impact), kind: "formula", weight: "subtotal", source: "NOI impact \u00f7 cap rate" },
    { label: "Base NOI, stabilised budget", value: money(a.base_noi), kind: "link", source: "budget_pnl.json" },
    { label: "Base value", value: money(s.bridge.base_value), kind: "formula", weight: "subtotal", source: "base NOI \u00f7 cap rate" },
    { label: "Implied value today", value: money(s.bridge.implied_value), kind: "formula", weight: "total", source: "base value + value impact" },
  ];

  const direction = s.bridge.value_impact < 0 ? "reduces" : "adds to";

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <ActionTitle
          eyebrow={`Valuation Bridge \u00b7 ${longDate(s.date)}`}
          sub={`At a ${pct2(s.bridge.cap_rate)} cap rate and ${ratio2(s.bridge.flow_through)} flow-through, month-to-date revenue variance ${direction} estimated value.`}
        >
          A {money(Math.abs(s.mtd.rooms_revenue_variance))} rooms-revenue {s.mtd.rooms_revenue_variance < 0 ? "shortfall" : "surplus"} is worth {money(Math.abs(s.bridge.value_impact))} of value.
        </ActionTitle>
        <div className="flex items-center gap-2">
          {pending && <StatusBadge>Recalculating</StatusBadge>}
          {changed && <StatusBadge tone="attention">Assumptions changed</StatusBadge>}
          <Button variant="secondary" onClick={reset} disabled={!changed && !pending}>
            Reset assumptions
          </Button>
        </div>
      </div>

      {error && (
        <p role="alert" className="border border-unfavourable px-4 py-3 text-sm text-unfavourable">
          {error}
        </p>
      )}

      <TakeawayBox label="Implied value today" footer="Change the yellow cells to see value move. Each figure is recomputed by steward_core.run_bridge.">
        <span className="num">{money(s.bridge.implied_value)}</span>{" "}
        <span className="num text-base text-muted">({signedMoney(s.bridge.value_impact)} against a base of {money(s.bridge.base_value)})</span>
      </TakeawayBox>

      <section className={pending ? "opacity-60" : ""} aria-busy={pending}>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-muted">
            From revenue variance to NOI to value
          </h2>
          <ColourLegend />
        </div>
        <FinancialTable caption="Valuation bridge" rows={rows} />
      </section>

      <section className="max-w-xl">
        <h2 className="mb-3 text-xs font-medium uppercase tracking-[0.14em] text-muted">
          Market context for the day
        </h2>
        <FinancialTable
          caption="Market context"
          sourceHeading="Source"
          rows={[
            { label: "Competitive-set RevPAR", value: money2(s.kpis.comp_revpar), kind: "external", source: "competitive set (synthetic)" },
            { label: "Hotel RevPAR", value: money2(s.kpis.revpar), kind: "link", source: "Daily Flash" },
            { label: "Revenue Generation Index", value: index1(s.kpis.rgi), kind: "formula", weight: "subtotal", source: "hotel \u00f7 set \u00d7 100" },
          ]}
        />
      </section>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-6">
        <p className="text-xs text-muted">
          Data: {data.source === "mongodb" ? "MongoDB Atlas" : "local files in data/ (Atlas not connected)"}.
          Every figure is computed by steward_core.
        </p>
        <div className="flex gap-2">
          <Button variant="secondary" href={`/?date=${date}`}>
            Back to Daily Flash
          </Button>
          <Button href="/value">Value over time</Button>
        </div>
      </div>
    </div>
  );
}
