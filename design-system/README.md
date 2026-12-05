# Steward — design system

> **Scope note (read this first).** Steward's current scope is **read-only daily
> performance reporting and its effect on valuation** — see `steward.md` at the repo
> root. Build only these components: **ActionTitle, TakeawayBox, FindingCard, KpiTile,
> FinancialTable, StatusBadge, Button, Cover.** The authority-matrix, receipt, approval
> and tier components below are from an earlier scope; ignore them. The palette,
> typography, Excel colour code and Bain insight rules all still apply.

Steward is an AI asset manager for small hotel owners. The brand below was written for an
earlier, broader scope; its visual foundations (colour, type, layout, insight style) are
current, but treat the day-to-day-operations and authority-matrix wording as historical.

The design system joins three traditions:

1. **Luxury hospitality restraint**, drawn from the public identities of Four Seasons (strict black on white, a light serif for headlines, spaced capital-letter labels, square geometry), Mandarin Oriental (black, white and gold, with celadon green added in its 2025 identity), and Oberoi (warmth used sparingly). Principles only — no marks, proprietary typefaces or exact brand values are used.
2. **Financial modelling convention**: every financial table uses the standard Excel colour code bankers read instinctively — blue inputs, black formulas, green links, red external links, yellow assumption cells.
3. **MBB storytelling, built the Bain way**: every insight leads with the answer, states the result in dollars, and earns its place with one exhibit and a clear so-what.

## Principles

- **The owner first.** Every screen answers two questions: what do I need to know, and what will Steward do about it?
- **The rules decide, not the model.** A deterministic policy engine checks every action against the authority matrix before execution. The model proposes; the rules dispose. The design must always make the governing tier visible.
- **Answer first, evidence second.** Findings and actions come before charts.
- **One accent, used sparingly.** `gold` marks the single most important thing on a screen. `celadon` is the calm secondary signal.
- **Borders, not shadows.** Surfaces are separated by `line` hairlines on pure white. No drop shadows, gradients or rounded corners.
- **Every action has a receipt.** What Steward did, the rule that allowed it, the evidence, and whether it can be reversed.

## The authority matrix

Steward classifies every action into one of four tiers, shown with the `AuthorityBadge` component:

| Tier | Token | Meaning |
| --- | --- | --- |
| Autonomous | `celadon` | Steward executes, then logs it |
| Act & notify | `gold` | Steward executes, then tells the owner |
| Needs approval | `watch` | Steward prepares everything; the owner approves in one tap |
| Blocked | `negative` | Steward refuses and escalates |

## Voice

Formal, plain and precise, in the register of a senior asset manager writing to an owner.

- Do: full sentences, full forms (never contractions), quantified claims, one idea per sentence.
- Do: explain an industry term on first use (RevPAR, RGI, GOP, FF&E reserve).
- Do not: exclamation marks, emoji, superlatives, hedging.

## Colour

**Brand (luxury layer).** `canvas` and `paper` are pure white; `stone` is the one neutral tint for table headers; `ink`, `ink-soft` and `ink-muted` carry all text; `line` draws every rule; `gold` with `gold-soft` is the metallic accent; `celadon` with `celadon-soft` is the calm secondary hue.

**Financial convention (modelling layer).** Inside financial tables only: `fin-input` (blue), `fin-formula` (black), `fin-link` (green), `fin-external` (red), `fin-assumption` (yellow fill).

**Status and tier.** `celadon` (On track / Autonomous), `gold` (Act & notify), `watch` (Watch / Needs approval), `negative` (Act now / Blocked). Colour is never used alone: every badge carries its word, every variance its sign.

## Typography

- **Serif** (Cormorant Garamond, weight 300–500, from Google Fonts): `display`, `action-title`, `kpi` and headline figures only. Light weights, in the Four Seasons manner.
- **Sans** (Helvetica Neue, falling back to Inter): everything else. Figures use tabular numerals and right alignment in tables. `label` is capitals with 0.1em letter spacing.

## Layout

- Page margins `space-12`; card padding `space-6`; gaps between cards `space-8`; between report sections `space-16`.
- **Square geometry.** `radius-none` everywhere; `radius-dot` only for the status dot. Corners are not rounded.

## Writing insights: the Bain standard

Answer first. Each finding and exhibit carries one full-sentence action title that quantifies the so-what. One governing thought, at most three MECE findings, each proven by one exhibit that makes one point. Every recommendation states its estimated annual NOI impact. Each exhibit closes with a `TakeawayBox` giving the owner's next step. A tracker marks where the owner is in the story; a source note names the data and period.

## Components

Storytelling: `ActionTitle`, `TakeawayBox`. Briefing: `FindingCard`, `KpiTile`. Financials: `FinancialTable`. Trust: `AuthorityMatrix`, `AuthorityBadge`, `ActionReceipt`, `ApprovalRequest`, `StatusBadge`. Controls: `Button`. Each has guidelines and a live preview.

## Iconography and logo

No logo yet: the name is set in the serif at display weight. Icons, if needed, are single-weight line icons at 1.5px stroke in `ink-muted`; never filled, coloured or decorative.

## Accessibility

All text tokens meet 4.5:1 on `canvas`, `paper` and `stone` in both themes. Status, tier and variance are always carried by word or sign as well as colour. Focus is a 2px `gold` outline with a 2px offset.
