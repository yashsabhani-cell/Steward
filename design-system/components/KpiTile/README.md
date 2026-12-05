# KpiTile

A headline metric with its period comparison: label, value in the serif, and a signed delta.

- Four tiles at most in a row: typically RevPAR, RGI, GOP margin and NOI.
- The delta always carries a sign and its comparison ("vs. prior year", "vs. budget"); colour (`positive` or `negative`) only reinforces the sign.
- Values use tabular numerals.
- The consumer provides label, value, delta and comparison. Markup: `.st-kpi` with `.st-label`, `.st-kpi-value`, `.st-kpi-delta`.
