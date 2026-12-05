# AuthorityMatrix

The delegated authority the owner grants Steward: for each kind of action, which tier applies and the dollar limit. This is the heart of the product — the design must make it legible at a glance.

- Four tiers, each shown with its `AuthorityBadge`: Autonomous (`celadon`), Act & notify (`gold`), Needs approval (`watch`), Blocked (`negative`).
- Rows are kinds of action (base fee, FF&E reserve draw, new vendor payment, and so on); the right column is the limit, in tabular numerals.
- The owner sets this once. The policy engine, not the model, enforces it.
- Markup: `.st-matrix` table; tier cells carry an `.st-tier` badge.
