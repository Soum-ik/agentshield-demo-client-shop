import assert from "node:assert/strict";
import { test } from "node:test";
import { basketTotal } from "../src/basket.js";
import { loadRates } from "../src/rates.js";

const rates = { freeDeliveryFrom: 5000, delivery: 450, vat: 0.2 };

test("adds delivery to a small basket", () => {
  assert.deepEqual(basketTotal([{ price: 1200, quantity: 2 }], rates), { goods: 2400, delivery: 450, total: 2850, vat: 475 });
});

test("delivers a large basket for free", () => {
  assert.equal(basketTotal([{ price: 2500, quantity: 2 }], rates).delivery, 0);
});

test("the current rates are complete", () => {
  const current = loadRates();
  for (const name of ["freeDeliveryFrom", "delivery", "vat"]) assert.equal(typeof current[name], "number", name);
});
