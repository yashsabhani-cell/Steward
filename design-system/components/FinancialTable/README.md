# FinancialTable

A USALI-style financial table that follows the standard Excel modelling colour code, so an owner, lender or analyst can tell at a glance which figures are inputs and which are calculated.

- `fin-input` (blue): hard-coded inputs. `fin-formula` (black): calculated figures. `fin-link` (green): figures linked from another statement. `fin-external` (red): figures from an external file. `fin-assumption` (yellow fill): key assumptions.
- Figures are right-aligned with tabular numerals; negatives in parentheses, not with a minus sign; units in the column header.
- Totals take a single rule above and a double rule below.
- Header row on `linen`, `label` style. Square corners. A legend sits beneath any table that mixes conventions.
- The consumer provides rows, columns and each cell's convention class.
