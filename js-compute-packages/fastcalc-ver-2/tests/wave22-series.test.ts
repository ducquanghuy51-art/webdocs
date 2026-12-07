import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeFourierSeries,
  computeInfiniteProduct,
  computeInfiniteSeries,
  computePowerSeries,
} from '../src/index.js';

function assertClose(actual: number, expected: number, eps = 1e-3): void {
  assert.ok(Math.abs(actual - expected) <= eps, `Expected ${actual} ≈ ${expected}`);
}

test('Wave 22: computeInfiniteSeries & convergence tests (ratio, root, Leibniz)', () => {
  // Σ 1/2^n from n=1 -> 1
  const geom = computeInfiniteSeries('1 / 2^n', { startIndex: 1, partialTerms: 60 });
  assert.equal(geom.convergence, 'convergent');
  assert.equal(geom.tests.dAlembertVerdict, 'convergent');
  assertClose(geom.partialSum, 1, 1e-6);

  // Harmonic series Σ 1/n diverges
  const harm = computeInfiniteSeries('1 / n', { startIndex: 1, partialTerms: 200 });
  assert.equal(harm.tests.raabeVerdict, 'inconclusive');

  // Alternating (-1)^(n-1)/n converges to ln(2)
  const alt = computeInfiniteSeries('(-1)^(n - 1) / n', { startIndex: 1, partialTerms: 200 });
  assert.equal(alt.tests.leibnizAlternating, true);
  assertClose(alt.acceleratedEstimate!, Math.LN2, 1e-3);
});

test('Wave 22: computePowerSeries (radius & interval of convergence)', () => {
  // Σ x^n / n! -> R = Infinity
  const expSeries = computePowerSeries((n) => {
    let f = 1;
    for (let k = 2; k <= n; k += 1) f *= k;
    return 1 / f;
  });
  assert.equal(expSeries.radius, Infinity);
  assert.equal(expSeries.intervalNotation, '(-inf, +inf)');

  // Σ x^n / n (from n=1) -> R = 1, [-1, 1)
  const lnSeries = computePowerSeries('1 / n', { startIndex: 1 });
  assertClose(lnSeries.radius, 1, 1e-2);
  assert.equal(lnSeries.intervalNotation, '[-1, 1)');
});

test('Wave 22: computeFourierSeries & computeInfiniteProduct', () => {
  // f(x) = x on [-pi, pi] -> a_n = 0, b_n = 2*(-1)^(n+1)/n
  const f = computeFourierSeries('x', { harmonics: 4 });
  assertClose(f.a0, 0, 1e-6);
  assertClose(f.bn[0]!, 2, 1e-3);
  assertClose(f.bn[1]!, -1, 1e-3);
  assertClose(f.evaluate(0), 0, 1e-6);

  // Vieta / Wallis-like product: Π_{n=2}^∞ (1 - 1/n^2) = 1/2
  const prod = computeInfiniteProduct('-1 / n^2', { startIndex: 2, partialTerms: 500 });
  assert.equal(prod.converges, true);
  assertClose(prod.partialProduct, 0.5, 2e-3);
});
