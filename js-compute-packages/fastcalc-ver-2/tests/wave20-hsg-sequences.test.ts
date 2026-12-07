import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeIterativeSequence,
  computeRiemannLimit,
  computeSequenceAsymptotic,
  computeStolzLimit,
  solveLinearFractionalSequence,
} from '../src/index.js';

function assertClose(actual: number, expected: number, eps = 1e-4): void {
  assert.ok(Math.abs(actual - expected) <= eps, `Expected ${actual} ≈ ${expected}`);
}

test('Wave 20: computeIterativeSequence (cobweb, fixed point, contraction)', () => {
  const res = computeIterativeSequence('cos(x)', { u0: 0.5, steps: 25 });
  assert.equal(res.isContraction, true);
  assert.equal(res.convergenceType, 'oscillating');
  assertClose(res.fixedPoint!, 0.739085, 1e-5);
  assert.equal(res.cobwebSegments.length, 50);
});

test('Wave 20: solveLinearFractionalSequence (distinct real roots & limit)', () => {
  // u_{n+1} = (u_n + 2) / (u_n + 1) -> fixed points ±sqrt(2), converges to sqrt(2) for u0 = 1
  const res = solveLinearFractionalSequence({ a: 1, b: 2, c: 1, d: 1, u0: 1 }, { count: 8 });
  assert.equal(res.caseType, 'distinct-real-roots');
  assertClose(res.limit!, Math.SQRT2, 1e-6);
  assertClose(res.terms[1]!, 1.5, 1e-9);
});

test('Wave 20: computeStolzLimit, computeRiemannLimit & computeSequenceAsymptotic', () => {
  // Stolz: lim (n^2 / (n*(n+1))) = 1
  const stolz = computeStolzLimit((n) => n * n, (n) => n * (n + 1));
  assert.equal(stolz.exists, true);
  assertClose(stolz.value!, 1, 1e-3);

  // Riemann limit: lim (1/n) * sum_{k=1}^n (k/n)^2 = int_0^1 x^2 dx = 1/3
  const riemann = computeRiemannLimit('x^2', { range: [0, 1] });
  assertClose(riemann.value, 1 / 3, 1e-6);

  // Asymptotic: (3*n^2 + 5*n) / (n + 1) ~ 3*n^1
  const asym = computeSequenceAsymptotic('(3*n^2 + 5*n)/(n + 1)');
  assert.equal(asym.growthClass, 'polynomial');
  assertClose(asym.alpha!, 1, 0.02);
  assertClose(asym.coefficient!, 3, 0.05);
});
