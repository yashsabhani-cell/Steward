import { money } from "./format";
import type { Snapshot } from "./types";

/**
 * Answer-first headline. Wording only: the dollar figure is the snapshot's
 * day_value_impact, produced by steward_core.
 */
export function headline(s: Snapshot): string {
  const amount = money(Math.abs(s.day_value_impact));
  const up = s.day_value_impact >= 0;
  if (s.day_value_impact === 0) return "Today left estimated value unchanged.";
  if (s.driver === "on plan") {
    return up
      ? `Trading ahead of the budget run-rate added ${amount} to estimated value today.`
      : `Trading behind the budget run-rate took ${amount} off estimated value today.`;
  }
  const driver = s.driver.charAt(0).toUpperCase() + s.driver.slice(1);
  return `${driver} ${up ? "added" : "took"} ${amount} ${up ? "to" : "off"} estimated value today.`;
}
