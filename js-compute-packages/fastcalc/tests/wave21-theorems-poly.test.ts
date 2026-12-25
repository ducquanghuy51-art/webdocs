import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeLhopitalSteps,
  computePolynomialInterpolation,
  computeSturmRootsCount,
  computeTaylorRemainder,
  verifyDarbouxProperty,
  verifyGaussLucasTheorem,
  verifyMeanValueTheorem,
} from '../src/index.js';

function assertClose(actual: number, expected: number, eps = 1e-4): void {
  assert.ok(Math.abs(actual - expected) <= eps, `Expected ${actual} ≈ ${expected}`);
}

test('Wave 21: verifyMeanValueTheorem (Rolle, Lagrange, Cauchy) & verifyDarbouxProperty', () => {
  const rolle = verifyMeanValueTheorem('x^2 - 4*x + 3', { range: [1, 3], type: 'rolle' });
  assert.equal(rolle.satisfied, true);
  assertClose(rolle.pointsC[0]!, 2, 1e-4);

  const lagrange = verifyMeanValueTheorem('x^2', { range: [0, 2], type: 'lagrange' });
  assertClose(lagrange.targetSlope, 2, 1e-6);
  assertClose(lagrange.pointsC[0]!, 1, 1e-4);

  const cauchy = verifyMeanValueTheorem('x^2', { range: [1, 2], type: 'cauchy', secondFn: 'x' });
  assertClose(cauchy.pointsC[0]!, 1.5, 1e-4);

  const darboux = verifyDarbouxProperty('x^2', { range: [0, 3], targetSlope: 4 });
  assert.equal(darboux.inInterval, true);
  assertClose(darboux.pointsC[0]!, 2, 1e-4);
});

test('Wave 21: computeTaylorRemainder & computeLhopitalSteps', () => {
  const rem = computeTaylorRemainder('exp(x)', { at: 0, x: 0.5, degree: 3 });
  assert.ok(rem.polynomialExpr.includes('x^3'));
  assertClose(rem.approximation, 1 + 0.5 + 0.125 + 0.125 / 6, 1e-6);
  assert.ok(rem.actualError <= rem.lagrangeBound + 1e-9);
  assertClose(rem.integralRemainder, rem.actualError, 1e-5);

  const lhop = computeLhopitalSteps('sin(x)', 'x', { at: 0 });
  assertClose(lhop.limitValue!, 1, 1e-6);
  assert.equal(lhop.steps[0]!.indeterminateForm, '0/0');
});

test('Wave 21: computePolynomialInterpolation (Lagrange, Chebyshev, Legendre), Sturm & Gauss-Lucas', () => {
  // Interpolate y = x^2 at (-1,1), (0,0), (2,4)
  const lag = computePolynomialInterpolation({ points: [[-1, 1], [0, 0], [2, 4]] });
  assertClose(lag.evaluate(3), 9, 1e-6);

  // T_2(x) = 2x^2 - 1
  const cheb = computePolynomialInterpolation({ family: 'chebyshev-t', degree: 2 });
  assert.deepEqual(cheb.coefficients, [-1, 0, 2]);

  // P_2(x) = 1.5 x^2 - 0.5
  const leg = computePolynomialInterpolation({ family: 'legendre', degree: 2 });
  assertClose(leg.evaluate(1), 1, 1e-9);
  assertClose(leg.evaluate(0), -0.5, 1e-9);

  // Sturm: (x - 1)^2 * (x - 2) = x^3 - 4x^2 + 5x - 2 => 2 distinct roots on (0, 3]
  const sturm = computeSturmRootsCount([-2, 5, -4, 1], [0, 3]);
  assert.equal(sturm.rootCount, 2);

  // Gauss-Lucas: P(z) = z^3 - 1 => P'(z) = 3z^2 (root 0 inside equilateral triangle)
  const gl = verifyGaussLucasTheorem([-1, 0, 0, 1]);
  assert.equal(gl.allInsideConvexHull, true);
});
