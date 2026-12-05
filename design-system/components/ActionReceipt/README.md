# ActionReceipt

The record Steward writes for every action it takes: what it did, the tier and rule that allowed it, the evidence, and whether it can be reversed. The audit trail is made of these.

- Header: a one-line description of the action and a timestamp.
- Body (`.st-receipt-grid`): Authority (an `AuthorityBadge`), Rule (the policy clause and limit), Evidence (the documents checked), Reversible (`celadon` yes / `negative` no, with the window).
- Square corners, hairline border, no shadow. Nothing persuasive — this is a ledger entry.
- Markup: `.st-receipt` with `.st-receipt-head` and a `.st-receipt-grid` definition list.
