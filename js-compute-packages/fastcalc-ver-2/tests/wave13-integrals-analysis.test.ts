import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeAntiderivative,
  deriveAntiderivative,
  computeCrossSectionVolume,
  computeSolid,
  solveIntegralEquation,
  createContext,
  isFastCalcError,
} from '../src/index.js';

function assertClose(actual: number, expected: number, eps = 1e-4, msg?: string): void {
  assert.ok(
    Number.isFinite(actual) && Math.abs(actual - expected) <= eps,
    msg ?? `Expected ${actual} to be within ${eps} of ${expected}`,
  );
}

test('Wave 13 STT 74 computeAntiderivative: polynomials, powers, radicals & elementary affine', () => {
  const p = computeAntiderivative('3*x^2 - 4*x + 5');
  assert.equal(p.isSymbolic, true);
  assert.equal(p.verifiedByDerivative, true);
  assert.ok(p.generalExpr?.includes('+ C'));
  assert.ok(p.generalLatex?.includes('+ C'));
  assertClose(p.evaluate(2) - p.evaluate(1), 6);

  const linPow = computeAntiderivative('(2*x + 1)^3');
  assert.equal(linPow.isSymbolic, true);
  assertClose(linPow.evaluate(1) - linPow.evaluate(0), (81 - 1) / 8); // 10

  const radLin = computeAntiderivative('x * sqrt(x + 1)');
  assert.equal(radLin.isSymbolic, true);
  assertClose(radLin.evaluate(3) - radLin.evaluate(0), (2 / 5) * 32 - (2 / 3) * 8 - ((2 / 5) - (2 / 3)));

  const splitRad = computeAntiderivative('(x + 1) / sqrt(x)');
  assert.equal(splitRad.isSymbolic, true);
  assertClose(splitRad.evaluate(4) - splitRad.evaluate(1), ((2 / 3) * 8 + 4) - ((2 / 3) + 2));

  const trigAff = computeAntiderivative('sin(2*x + 1) + 1/cos(x)^2');
  assert.equal(trigAff.isSymbolic, true);
  assertClose(
    trigAff.evaluate(0.8) - trigAff.evaluate(0.2),
    (-0.5 * Math.cos(2.6) + Math.tan(0.8)) - (-0.5 * Math.cos(1.4) + Math.tan(0.2)),
  );

  const expPow = computeAntiderivative('exp(3*x - 1) + 2^x');
  assert.equal(expPow.isSymbolic, true);
  assertClose(
    expPow.evaluate(1) - expPow.evaluate(0),
    (Math.exp(2) - Math.exp(-1)) / 3 + (2 - 1) / Math.LN2,
  );
});

test('Wave 13 STT 74 computeAntiderivative: rational partial fractions (linear, repeated, quadratic)', () => {
  const ratDistinct = computeAntiderivative('(2*x + 3) / (x^2 - 3*x + 2)');
  assert.equal(ratDistinct.isSymbolic, true);
  // On (3, 5): 7*ln|x-2| - 5*ln|x-1|
  assertClose(
    ratDistinct.evaluate(5) - ratDistinct.evaluate(3),
    7 * Math.log(3 / 1) - 5 * Math.log(4 / 2),
  );

  const ratRepeated = computeAntiderivative('(x + 2) / ((x - 1)^2 * (x + 1))');
  assert.equal(ratRepeated.isSymbolic, true);
  assert.equal(ratRepeated.verifiedByDerivative, true);

  const irredQuad = computeAntiderivative('(x + 1) / (x^2 + 2*x + 5)');
  assert.equal(irredQuad.isSymbolic, true);
  assertClose(
    irredQuad.evaluate(2) - irredQuad.evaluate(0),
    0.5 * Math.log(13 / 5),
  );

  const repQuad = computeAntiderivative('1 / (x^2 + 1)^2');
  assert.equal(repQuad.isSymbolic, true);
  // ∫_0^1 dx / (x^2 + 1)^2 = (1/4) + (pi/8)
  assertClose(repQuad.evaluate(1) - repQuad.evaluate(0), 0.25 + Math.PI / 8);

  const mixed = computeAntiderivative('1 / (x * (x^2 + 1))');
  assert.equal(mixed.isSymbolic, true);
  assertClose(mixed.evaluate(2) - mixed.evaluate(1), Math.log(2) - 0.5 * Math.log(5 / 2));
});

test('Wave 13 STT 74 computeAntiderivative: u-substitution, integration by parts & trig reduction', () => {
  const uSub1 = computeAntiderivative('x * exp(x^2)');
  assert.equal(uSub1.isSymbolic, true);
  assertClose(uSub1.evaluate(1) - uSub1.evaluate(0), 0.5 * (Math.E - 1));

  const uSub2 = computeAntiderivative('(x + 1) * exp(x^2 + 2*x)');
  assert.equal(uSub2.isSymbolic, true);
  assertClose(uSub2.evaluate(1) - uSub2.evaluate(0), 0.5 * (Math.exp(3) - 1));

  const uSub3 = computeAntiderivative('sin(x)^3 * cos(x)');
  assert.equal(uSub3.isSymbolic, true);
  assertClose(uSub3.evaluate(Math.PI / 2) - uSub3.evaluate(0), 0.25);

  const uSub4 = computeAntiderivative('ln(x)^2 / x');
  assert.equal(uSub4.isSymbolic, true);
  assertClose(uSub4.evaluate(Math.E) - uSub4.evaluate(1), 1 / 3);

  const ibpExp = computeAntiderivative('x^2 * cos(x)');
  assert.equal(ibpExp.isSymbolic, true);
  assertClose(ibpExp.evaluate(1) - ibpExp.evaluate(0), 2 * Math.cos(1) - Math.sin(1));

  const ibpLog = computeAntiderivative('x * ln(x)');
  assert.equal(ibpLog.isSymbolic, true);
  assertClose(ibpLog.evaluate(Math.E) - ibpLog.evaluate(1), (Math.E * Math.E + 1) / 4);

  const ibpCyclic = computeAntiderivative('exp(x) * sin(x)');
  assert.equal(ibpCyclic.isSymbolic, true);
  assertClose(ibpCyclic.evaluate(Math.PI) - ibpCyclic.evaluate(0), 0.5 * (Math.exp(Math.PI) + 1));

  const trigRed = computeAntiderivative('sin(x)^2 + cos(2*x)*sin(x)');
  assert.equal(trigRed.isSymbolic, true);
  assert.equal(trigRed.verifiedByDerivative, true);
});

test('Wave 13 STT 74 initial conditions, deriveAntiderivative & numeric accumulation fallback', () => {
  const ctx = createContext();
  const particular = computeAntiderivative('3*x^2 - 2', { at: { x: 1, y: 5 }, id: 'F1', context: ctx });
  assert.equal(particular.isSymbolic, true);
  assert.equal(particular.constantValue, 6);
  assert.equal(particular.exactConstant?.exact, '6');
  assertClose(particular.evaluate(1), 5);
  assertClose(particular.evaluate(2), 8 - 4 + 6); // 10
  assert.equal(ctx.get('F1')?.id, 'F1');

  const derived = deriveAntiderivative('cos(x)', { at: { x: 0, y: 2 } });
  assertClose(derived.evaluate(0), 2);
  assertClose(derived.evaluate(Math.PI / 2), 3);

  const nonElem = computeAntiderivative('exp(-x^2)', { at: { x: 0, y: 1 }, steps: 300 });
  assert.equal(nonElem.isSymbolic, false);
  assert.equal(nonElem.expr, null);
  assertClose(nonElem.evaluate(0), 1);
  assertClose(nonElem.evaluate(1), 1 + 0.74682413, 1e-4);
});

test('Wave 13 STT 78 & 79 computeCrossSectionVolume & computeSolid with second curve', () => {
  const raw = computeCrossSectionVolume('4 - x^2', { range: [-2, 2] });
  assert.equal(raw.shape, 'raw');
  assertClose(raw.volume, 32 / 3);
  assertClose(raw.minSectionArea, 0, 1e-4);
  assertClose(raw.maxSectionArea, 4, 1e-4);

  const sq = computeCrossSectionVolume('sqrt(1 - x^2)', { range: [-1, 1], shape: 'square' });
  assertClose(sq.volume, 4 / 3);

  const tri = computeCrossSectionVolume('2', { range: [0, 3], shape: 'equilateral-triangle' });
  assertClose(tri.volume, 3 * Math.sqrt(3));

  const semi = computeCrossSectionVolume('2', { range: [0, 1], shape: 'semicircle' });
  assertClose(semi.volume, Math.PI / 2);

  const washer = computeSolid('x', { second: 'x^2', range: [0, 1], axis: 'x' });
  assertClose(washer.volume, (2 * Math.PI) / 15);

  const shell = computeSolid('x', { second: 'x^2', range: [0, 1], axis: 'y' });
  assertClose(shell.volume, Math.PI / 6);

  assert.throws(
    () => computeCrossSectionVolume('x - 5', { range: [0, 2] }),
    (err) => isFastCalcError(err) && err.code === 'COMPUTATION_FAILED',
  );
});

test('Wave 13 STT 80 solveIntegralEquation: IVP, linear/separable ODE, Fredholm, Volterra & symmetry', () => {
  // 1) IVP
  const ivp = solveIntegralEquation("f'(x) = 3*x^2 - 2*x", {
    at: { x: 1, y: 2 },
    evaluateAt: 2,
    integralRange: [0, 2],
  });
  assert.equal(ivp.mode, 'ivp');
  assert.equal(ivp.isSymbolic, true);
  // f(x) = x^3 - x^2 + 2 -> f(2) = 6, ∫_0^2 (x^3 - x^2 + 2) dx = 4 - 8/3 + 4 = 16/3
  assertClose(ivp.evaluatedAt![1], 6);
  assertClose(ivp.integralValue!, 16 / 3);

  // 2) Exact product-rule linear ODE: x*f'(x) + f(x) = 3*x^2, f(1) = 2 -> f(x) = (x^3 + 1)/x
  const lin1 = solveIntegralEquation("x*f'(x) + f(x) = 3*x^2", {
    at: [1, 2],
    evaluateAt: 2,
  });
  assert.equal(lin1.mode, 'linear-ode');
  assert.equal(lin1.isSymbolic, true);
  assertClose(lin1.evaluatedAt![1], 4.5);

  // 3) Standard linear ODE: f'(x) + f(x) = exp(x), f(0) = 1 -> f(x) = 0.5*(e^x + e^-x)
  const lin2 = solveIntegralEquation("f'(x) + f(x) = exp(x)", {
    at: { x: 0, y: 1 },
    evaluateAt: 1,
  });
  assert.equal(lin2.mode, 'linear-ode');
  assert.equal(lin2.isSymbolic, true);
  assertClose(lin2.evaluatedAt![1], Math.cosh(1));

  // 4) Separable ODE: f'(x) = 2*x*(f(x))^2, f(0) = -1 -> f(x) = -1/(x^2 + 1)
  const sep = solveIntegralEquation("f'(x) = 2*x*(f(x))^2", {
    at: [0, -1],
    evaluateAt: 1,
  });
  assert.equal(sep.mode, 'separable-ode');
  assert.equal(sep.isSymbolic, true);
  assertClose(sep.evaluatedAt![1], -0.5);

  // 5) Fredholm definite-integral parameter: f(x) = x + integral(t*f(t), t, 0, 1) -> f(x) = x + 2/3
  const fred = solveIntegralEquation('f(x) = x + integral(t*f(t), t, 0, 1)', {
    evaluateAt: 3,
    integralRange: [0, 3],
  });
  assert.equal(fred.mode, 'definite-integral-param');
  assert.equal(fred.isSymbolic, true);
  assertClose(fred.constantValue!, 2 / 3);
  assertClose(fred.evaluatedAt![1], 11 / 3);
  assertClose(fred.integralValue!, 4.5 + 2); // 6.5

  // 6) Volterra: integral(f(t), t, 0, x) = x^3 + 2*x -> f(x) = 3*x^2 + 2
  const volt = solveIntegralEquation('integral(f(t), t, 0, x) = x^3 + 2*x', {
    evaluateAt: 2,
    integralRange: [0, 2],
  });
  assert.equal(volt.mode, 'volterra-derivative');
  assert.equal(volt.isSymbolic, true);
  assertClose(volt.evaluatedAt![1], 14);
  assertClose(volt.integralValue!, 12);

  // 7) Functional symmetry: f(x) + 2*f(-x) = 3*x^2 + x -> f(x) = x^2 - x
  const sym = solveIntegralEquation('f(x) + 2*f(-x) = 3*x^2 + x', {
    evaluateAt: 3,
    integralRange: [0, 3],
  });
  assert.equal(sym.mode, 'functional-symmetry');
  assert.equal(sym.isSymbolic, true);
  assertClose(sym.evaluatedAt![1], 6);
  assertClose(sym.integralValue!, 9 - 4.5);

  // 8) Immutability check
  assert.equal(Object.isFrozen(fred), true);
  assert.equal(Object.isFrozen(ivp), true);
});

test('Wave 13 error validation on invalid inputs', () => {
  assert.throws(
    () => computeAntiderivative('x^2', { constant: 1, at: { x: 0, y: 1 } }),
    (err) => isFastCalcError(err) && err.code === 'INVALID_OPTION',
  );
  assert.throws(
    () => computeCrossSectionVolume('x^2', { range: [0, 1], shape: 'hexagon' as never }),
    (err) => isFastCalcError(err) && err.code === 'INVALID_OPTION',
  );
  assert.throws(
    () => solveIntegralEquation('f(x) + f(-x) = x^2'),
    (err) => isFastCalcError(err) && err.code === 'COMPUTATION_FAILED',
  );
});
