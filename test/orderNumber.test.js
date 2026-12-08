import test from 'node:test';
import assert from 'node:assert/strict';
import { makeOrderNumber, parseOrderNumber, formatDateStamp } from '../src/orderNumber.js';

const day = new Date(Date.UTC(2026, 11, 8));

test('formatDateStamp pads month and day', () => {
  assert.equal(formatDateStamp(new Date(Date.UTC(2026, 0, 5))), '20260105');
});

test('makeOrderNumber builds padded id', () => {
  assert.equal(makeOrderNumber(day, 42), 'DUCK-20261208-0042');
});

test('makeOrderNumber rejects bad sequence', () => {
  assert.throws(() => makeOrderNumber(day, -1), RangeError);
  assert.throws(() => makeOrderNumber(day, 10000), RangeError);
  assert.throws(() => makeOrderNumber(day, 1.5), RangeError);
});

test('parseOrderNumber round-trips', () => {
  const p = parseOrderNumber(makeOrderNumber(day, 7));
  assert.equal(p.sequence, 7);
  assert.equal(p.date.toISOString().slice(0, 10), '2026-12-08');
});

test('parseOrderNumber is case-insensitive and rejects invalid input', () => {
  assert.ok(parseOrderNumber(' duck-20261208-0001 '));
  assert.equal(parseOrderNumber('DUCK-20261308-0001'), null);
  assert.equal(parseOrderNumber('DUCK-20260230-0001'), null);
  assert.equal(parseOrderNumber('nope'), null);
});
