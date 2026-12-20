// Tests for calculateGrowth. Each test feeds in inputs where we already
// know the right answer, and fails loudly if the function disagrees.
const test = require("node:test");
const assert = require("node:assert");
const { calculateGrowth } = require("./calculator.js");

test("with a 0% return, you get back exactly what you put in", () => {
  const answer = calculateGrowth(1000, 100, 0, 1);
  assert.strictEqual(answer.balance, 2200); // 1000 + 12 x 100
  assert.strictEqual(answer.growth, 0);
});

test("contributed adds the starting amount and every monthly payment", () => {
  const answer = calculateGrowth(10000, 500, 7, 20);
  assert.strictEqual(answer.contributed, 130000); // 10000 + 240 x 500
});

test("a lump sum compounds monthly", () => {
  // 12% a year is 1% a month, so 1000 grows to 1000 x 1.01^12
  const answer = calculateGrowth(1000, 0, 12, 1);
  assert.strictEqual(answer.balance.toFixed(2), "1126.83");
});

test("the default inputs give $300,851", () => {
  const answer = calculateGrowth(10000, 500, 7, 20);
  assert.strictEqual(Math.round(answer.balance), 300851);
});
