# steward.md

Project instructions for Claude Code. Read this first, every session. Keep every decision consistent with it.

---

## 1. What we are building

**Steward** is an AI asset manager for small hotel owners. It turns a hotel's **daily performance into a live read on value**: each day it reports how the hotel performed against budget and the competitive set, and shows how that day moved the hotel's estimated value.

The owner of one hotel usually sees performance monthly, in arrears, and never connects it to what the asset is worth. Steward closes that gap daily.

**The trust thread (hackathon theme).** Steward acts on its own in one bounded way: it **publishes the daily flash report and updates the owner's live valuation automatically**, and **escalates to the owner only when a single day moves estimated value past a set threshold** (default: $250,000). Bold enough to run every day unattended; safe enough that a material move always surfaces.

**In scope (build this):**
- Ingest daily performance (occupancy, ADR, RevPAR) and comp-set RevPAR.
- Compute the daily scorecard: RevPAR, RGI, variance vs budget, month-to-date.
- Run the **valuation bridge**: daily rooms-revenue variance → annualized → flow-through → NOI impact → value impact at the market cap rate.
- Produce a daily flash (the headline, the one driver, the value impact) and a live valuation figure.
- Escalate when a day's value impact crosses the threshold.

**Out of scope (do NOT build):** payments, invoice or management-fee checks, fraud/anomaly detection, an authority matrix with payment tiers, CapEx approvals. Those belonged to an earlier scope and are dropped. No real STR/PMS/financial data, ever.

---

## 2. The valuation bridge (the core logic)

This is the heart of the product and the thing judges will probe. It must be deterministic Python, never model arithmetic.

```
daily rooms-revenue variance vs budget
  → month-to-date variance
  → annualized (× 12)
  → × flow-through (default 0.60)        = NOI impact
  → ÷ market cap rate (default 0.080)    = value impact
base value (stabilized NOI ÷ cap rate) + value impact = implied value today
```

Every figure is produced by a function we can show on screen. Assumptions (flow-through, cap rate) are explicit inputs the owner can see and change.

---

## 3. Architecture

```
Daily performance feed (synthetic CSV) + budget + valuation assumptions
  → Parser (pandas)            → normalized daily records
  → Scorecard tools (Python)   → RevPAR, RGI, variances, MTD
  → Valuation bridge (Python)  → NOI impact, value impact, implied value   ← rules/math in code
  → Claude agent (Agent SDK)   → writes the daily flash narrative + so-what, decides whether to escalate
  → MongoDB                    → daily snapshots + the value time series
  → Next.js + Tailwind UI      → the three screens, in the Steward design system
```

- **Agent layer:** Claude Agent SDK (Python). Tools are plain Python functions via the SDK's in-process MCP server. The model narrates and judges materiality; it never computes figures.
- **Front end:** Next.js + Tailwind + shadcn/ui, styled strictly to the Steward design system (section 5).

---

## 4. Sponsor tools (prize tracks — use where genuine)

- **MongoDB** — store each day's snapshot and the running value time series. Core.
- **You.com** — pull market context for the cap-rate assumption or comp-set color (optional; add only after the core runs).
- **Oasis** — the shared human-and-agent workspace where the team and Steward collaborate (team tool, and a track).
- **Coder** — identical cloud dev environments for both teammates.
- Not used: Archil. Cognee is optional (memory of performance trend) only if time allows.

---

## 5. Design system — Steward

Match the published design system exactly:
https://claude.ai/code/artifact/ac0e1af5-13c7-42c2-9669-438d26b4f936

Black on white, light serif headlines, spaced capital labels, square corners; Excel colour code in financial tables (blue inputs, black formulas, green links, red external, yellow assumptions); Bain-style insight (answer first, one quantified action-title per exhibit, a "so what" box, value impact in dollars).

Screens for this scope:
1. **Daily Flash** — today's headline, the one driver, KPI tiles (RevPAR, RGI, occupancy, ADR), and the value impact of the day.
2. **Valuation Bridge** — the `FinancialTable` walking performance variance → NOI → value, with the assumptions shown.
3. **Value Over Time** — the running implied-value line for the month, with escalations marked.

Use design-system components: `ActionTitle`, `KpiTile`, `FinancialTable`, `TakeawayBox`, `FindingCard`, `StatusBadge`, `Button`. (The authority/receipt/approval components are out of scope now; leave them unused.)

---

## 6. Data (synthetic only)

`scripts/generate_data.py` produces one illustrative 120-key hotel, one month (Nov 2026):
- `data/daily_performance.csv` — 30 days of occupancy, ADR, RevPAR, comp RevPAR, RGI, variance.
- `data/budget.json`, `data/hotel.json` — budget line and valuation assumptions (cap rate, flow-through, base NOI).
- `data/valuation_bridge.json` — the worked bridge for the month.

Planted story: strong weekend demand (high comp RevPAR) but the hotel underprices weekends (soft ADR), producing a low weekend RGI, a ~$12,700 monthly rooms-revenue shortfall, and a ~$1.14M hit to value at the 8% cap rate. Regenerate with `python3 scripts/generate_data.py`.

---

## 7. Hard rules

- **No model arithmetic.** Every figure comes from a tool.
- **Synthetic data only.** No real STR, PMS or financial data in the repo or demo.
- **Not open source.** Private repo, proprietary `LICENSE`, secrets in `.env` only (never committed), `.gitignore` covers `.env`.
- **Scope discipline.** If a feature is not in section 1, do not build it during the event.
- **The math lives in code**, in the valuation bridge, always shown with its assumptions.

---

## 8. How we work (two-person team)

- **GitHub private repo is the source of truth** and the submission. Branches + pull requests.
- **Oasis** for the shared human-and-agent workspace; **Coder** for identical dev environments.
- Split:
  - **Yash — the data and valuation path:** the scorecard tools and the valuation bridge (Yash's Oberoi P&L and underwriting background lives here).
  - **Kiki — the agent and screens:** wire the Claude agent and the daily-flash narrative + escalation, build the three screens, and store snapshots in MongoDB.
  - Agree the MongoDB daily-snapshot schema early; both sides read and write it.

---

## 9. The three-minute demo

1. **Problem (20s):** a small owner sees performance monthly and never ties it to value.
2. **Daily Flash (40s):** open on today — the headline, the weekend-pricing driver, the KPI tiles.
3. **The bridge (60s):** show the valuation bridge live — the weekend RGI gap becomes a ~$1.14M value impact. Change the cap rate and watch value move. **Let this land.**
4. **Value over time + escalation (40s):** the running value line for the month; the day that crossed the threshold and surfaced to the owner automatically.
5. **Close (20s):** "Every independent owner, with a daily, institutional read on what their hotel is worth — and an agent that flags the days that matter."

## 10. Submission checklist (deadline 4:30 PM ET)

- Private GitHub repo reviewers can access
- Short demo video with a shareable link
- Description of what we built and the tools used (name MongoDB, the Agent SDK, and any others)
- Team names and contact emails
- Working website link + screenshot (welcome, not required)
