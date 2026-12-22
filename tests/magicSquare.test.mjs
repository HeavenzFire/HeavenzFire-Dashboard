import test from 'node:test';
import assert from 'node:assert/strict';
import { generateOddMagicSquare, inspectMagicSquare, runMagicSquareExperiment } from '../lib/magicSquare.ts';

test('generates the canonical 3x3 Lo Shu square', () => {
  assert.deepEqual(generateOddMagicSquare(3), [
    [8, 1, 6],
    [3, 5, 7],
    [4, 9, 2]
  ]);
});

test('odd orders 3 through 15 satisfy every row, column, and diagonal', () => {
  for (const order of [3, 5, 7, 9, 11, 13, 15]) {
    const result = runMagicSquareExperiment(order);
    assert.equal(result.valid, true);
    assert.equal(result.magicConstant, order * (order * order + 1) / 2);
    assert.ok(result.rowSums.every(sum => sum === result.magicConstant));
    assert.ok(result.columnSums.every(sum => sum === result.magicConstant));
    assert.ok(result.diagonalSums.every(sum => sum === result.magicConstant));
    assert.equal(new Set(result.cells.flat()).size, order * order);
  }
});

test('rejects even, out-of-range, and non-integer orders', () => {
  for (const order of [0, 2, 4, 16, 3.5, NaN]) {
    assert.throws(() => generateOddMagicSquare(order), RangeError);
  }
});

test('rejects malformed and non-normal square matrices', () => {
  assert.throws(() => inspectMagicSquare([]), TypeError);
  assert.throws(() => inspectMagicSquare([[1, 2], [3]]), TypeError);
  assert.throws(() => inspectMagicSquare([[1, 1], [3, 4]]), TypeError);
  assert.throws(() => inspectMagicSquare([[1, 2], [3, 5]]), TypeError);
});

test('detects a valid set of values arranged without magic sums', () => {
  const result = inspectMagicSquare([[1, 2, 3], [4, 5, 6], [8, 7, 9]]);
  assert.equal(result.valid, false);
});
