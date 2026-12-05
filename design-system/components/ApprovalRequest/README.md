# ApprovalRequest

An escalation to the owner: an action above Steward's limit, prepared in full, needing one tap to approve or hold. This is the owner's side of the "Needs approval" tier.

- A `watch` rule on top signals that a decision is required.
- Shows the amount (serif, light), a one-sentence action-title explanation, the dollar and value impact, and the two controls: an `ink` primary Approve and a `negative`-outline Hold.
- Never defaults to approved. The owner decides; Steward only prepares.
- Markup: `.st-approval` with `.st-approval-amount`, supporting text, and a `.st-finding-foot` of buttons.
