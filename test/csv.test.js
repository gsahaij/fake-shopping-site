import test from "node:test";
import assert from "node:assert/strict";
import { csvField, csvRow, cartToCsv } from "../src/csv.js";

const products = [
  { id: 1, name: "Rubber Duck", price: 4.99 },
  { id: 2, name: 'Mug, "Mystery"', price: 12.5 },
];

test("csvField leaves plain text alone", () => {
  assert.equal(csvField("duck"), "duck");
  assert.equal(csvField(3), "3");
  assert.equal(csvField(null), "");
});

test("csvField quotes commas, quotes and newlines", () => {
  assert.equal(csvField("a,b"), '"a,b"');
  assert.equal(csvField('say "hi"'), '"say ""hi"""');
  assert.equal(csvField("a\nb"), '"a\nb"');
});

test("csvField neutralises spreadsheet formulas", () => {
  assert.equal(csvField("=SUM(A1)"), "'=SUM(A1)");
  assert.equal(csvField("@cmd"), "'@cmd");
});

test("csvRow joins fields", () => {
  assert.equal(csvRow(["a", "b,c"]), 'a,"b,c"');
});

test("cartToCsv builds header, lines and total", () => {
  const csv = cartToCsv({ 1: 2, 2: 1 }, products);
  assert.equal(
    csv,
    'id,name,unit_price,quantity,line_total\r\n' +
      '1,Rubber Duck,$4.99,2,$9.98\r\n' +
      '2,"Mug, ""Mystery""",$12.50,1,$12.50\r\n' +
      ',Total,,,$22.48\r\n'
  );
});

test("cartToCsv skips unknown products and empty quantities", () => {
  const csv = cartToCsv({ 99: 1, 1: 0 }, products);
  assert.equal(csv, "id,name,unit_price,quantity,line_total\r\n,Total,,,$0.00\r\n");
});

test("cartToCsv handles an empty cart", () => {
  assert.equal(cartToCsv({}, products), "id,name,unit_price,quantity,line_total\r\n,Total,,,$0.00\r\n");
});
