import { readFileSync } from "node:fs";

/** The rates the office set last: { freeDeliveryFrom, delivery, vat }. docs/SETUP.md says where to get them. */
export function loadRates() {
  return JSON.parse(readFileSync(new URL("../rates.json", import.meta.url), "utf8"));
}
