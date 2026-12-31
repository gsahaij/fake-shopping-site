import test from "node:test";
import assert from "node:assert/strict";
import { deliveryCents, deliveryOptions, cheapestDelivery } from "../src/delivery.js";
import { shippingCents } from "../src/shipping.js";

test("standard matches flat-rate shipping rules", () => {
  assert.equal(deliveryCents("standard", 1000), shippingCents(1000));
  assert.equal(deliveryCents("standard", 10000), 0);
});

test("express adds a surcharge, even when standard is free", () => {
  assert.equal(deliveryCents("express", 1000), shippingCents(1000) + 799);
  assert.equal(deliveryCents("express", 10000), 799);
});

test("pickup is always free and an empty cart costs nothing", () => {
  assert.equal(deliveryCents("pickup", 100), 0);
  assert.equal(deliveryCents("express", 0), 0);
});

test("unknown method throws", () => {
  assert.throws(() => deliveryCents("drone", 1000), /Unknown delivery method/);
});

test("options list every method and cheapest picks the lowest cost", () => {
  const opts = deliveryOptions(1000);
  assert.deepEqual(opts.map((o) => o.id), ["standard", "express", "pickup"]);
  assert.equal(cheapestDelivery(1000).id, "pickup");
  assert.equal(cheapestDelivery(10000).id, "standard");
});
