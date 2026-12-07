import test from 'node:test';
import assert from 'node:assert/strict';
import {
  checkProgression,
  computeFiniteDifferences,
  computeProgression,
  computeSequenceLimit,
  computeSequenceSum,
  convertRepeatingDecimal,
  createSequence,
  findSequenceIndex,
  transformSequence,
  verifyInduction,
} from '../src/index.js';

function assertClose(actual: number, expected: number, eps = 1e-6): void {
  assert.ok(Math.abs(actual - expected) <= eps, `Expected ${actual} ≈ ${expected}`);
}

test('Wave 18: computeProgression insertBetween & bouncing distance', () => {
  const apIns = computeProgression({ type: 'arithmetic', insertBetween: { from: 2, to: 14, count: 3 } } as never) as unknown as {
    insertedTerms: number[];
  };
  assert.deepEqual(apIns.insertedTerms, [5, 8, 11]);

  const gpBounce = computeProgression({ type: 'geometric', bouncing: { height: 10, ratio: 0.5, bounces: 3 } } as never) as unknown as {
    bouncingDistance: { finite: number; infinite: number };
  };
  assertClose(gpBounce.bouncingDistance.infinite, 30, 1e-10);
  assertClose(gpBounce.bouncingDistance.finite, 25, 1e-10);
});

test('Wave 18: computeSequenceLimit returns convergenceIndex N0(epsilon)', () => {
  const lim = computeSequenceLimit('1/n', { epsilon: 0.05, maxSteps: 100 });
  assert.equal(lim.exists, true);
  assertClose(lim.value!, 0, 1e-6);
  assert.equal(lim.convergenceIndex, 21);
});

test('Wave 18: computeFiniteDifferences & Newton interpolation', () => {
  // u_n = n^2 for n = 1, 2, 3, 4, 5
  const diff = computeFiniteDifferences([1, 4, 9, 16, 25], { startIndex: 1 });
  assert.equal(diff.polynomialDegree, 2);
  assertClose(diff.evaluate(6), 36, 1e-9);
  assertClose(diff.evaluate(10), 100, 1e-9);
});

test('Wave 18: transformSequence & convertRepeatingDecimal & findSequenceIndex', () => {
  const seq = createSequence('2*n');
  const even = transformSequence(seq, { mode: 'even' });
  assert.equal(even.term(3), 12);
  const shifted = transformSequence(seq, { mode: 'shift', offset: 2 });
  assert.equal(shifted.term(1), 6);

  const dec = convertRepeatingDecimal('0.(36)');
  assert.equal(dec.exact, '4/11');

  const idx = findSequenceIndex(seq, { op: '>', value: 15 });
  assert.equal(idx, 8);
});

test('Wave 18: checkProgression (numeric + parametric), computeSequenceSum & verifyInduction', () => {
  const chk = checkProgression(['m + 1', '2*m + 3', '5*m - 1']);
  assert.deepEqual(chk.arithmeticParams, [3]);

  const s2 = computeSequenceSum({ kind: 'faulhaber', power: 2, n: 10 });
  assert.equal(s2.exact, '385');

  const agp = computeSequenceSum({ kind: 'agp', u1: 1, d: 1, q: 2, n: 3 });
  // 1*1 + 2*2 + 3*4 = 17
  assert.equal(agp.exact, '17');

  const ind = verifyInduction({
    kind: 'sum',
    term: (n) => 2 * n - 1,
    formula: (n) => n * n,
    checkUpTo: 20,
  });
  assert.equal(ind.valid, true);
  assert.equal(ind.basePassed, true);
});
