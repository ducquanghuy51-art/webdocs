import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildVariationModel,
  computeDerivative,
  computeDifferential,
  computeSymmetry,
  computeTaylor,
  computeVariationTable,
  createContext,
  deriveDerivative,
  FASTCALC_ERROR_CODES,
  isFastCalcError,
  solveParametricCalculus,
  solveTangentLines,
} from '../src/index.js';

const approx = (a: number, b: number, eps = 1e-6, msg?: string) => {
  assert.ok(Math.abs(a - b) <= eps, msg ?? `Expected ${a} ≈ ${b} (eps=${eps})`);
};

test('Wave 12 STT 59: computeDerivative & deriveDerivative symbolic differentiation', () => {
  // Polynomial & rational with GCD simplification
  const dPoly = computeDerivative('x^3 - 3*x^2 + 5*x - 7', { at: 2 });
  assert.equal(dPoly.kind, 'derivative-analysis');
  assert.equal(dPoly.isSymbolic, true);
  assert.equal(dPoly.order, 1);
  assert.equal(dPoly.value, 5); // 3(4) - 6(2) + 5 = 5
  assert.equal(dPoly.exactValue?.exact, '5');
  assert.ok(Object.isFrozen(dPoly));

  // Rational: d/dx ((2x+1)/(x-1)) = -3/(x-1)^2; at x=3 => -3/4
  const dRat = computeDerivative('(2*x + 1)/(x - 1)', { at: 3 });
  assert.equal(dRat.isSymbolic, true);
  approx(dRat.value!, -0.75, 1e-12);
  assert.equal(dRat.exactValue?.exact, '-3/4');

  // Transcendental rules & chain rule
  const dSin = computeDerivative('sin(2*x)', { at: 0 });
  assert.equal(dSin.isSymbolic, true);
  approx(dSin.value!, 2, 1e-12);
  approx(dSin.evaluate(Math.PI / 6), 1, 1e-12);

  const dExp = computeDerivative('exp(-x^2)', { at: 1 });
  assert.equal(dExp.isSymbolic, true);
  approx(dExp.value!, -2 * Math.exp(-1), 1e-12);

  const dLn = computeDerivative('ln(x^2 + 1)', { at: 1 });
  assert.equal(dLn.isSymbolic, true);
  approx(dLn.value!, 1, 1e-12);

  const dLog2 = computeDerivative('log2(x)', { at: 2 });
  assert.equal(dLog2.isSymbolic, true);
  approx(dLog2.value!, 1 / (2 * Math.LN2), 1e-10);

  const dSqrt = computeDerivative('sqrt(x^2 + 9)', { at: 4 });
  assert.equal(dSqrt.isSymbolic, true);
  approx(dSqrt.value!, 4 / 5, 1e-12);

  const dPowExp = computeDerivative('x^x', { at: 2 });
  assert.equal(dPowExp.isSymbolic, true);
  approx(dPowExp.value!, 4 * (Math.log(2) + 1), 1e-10);

  const dAtan = computeDerivative('atan(x)', { at: 1 });
  assert.equal(dAtan.isSymbolic, true);
  approx(dAtan.value!, 0.5, 1e-12);

  // deriveDerivative registers FunctionEntity into context
  const ctx = createContext();
  const fPrime = deriveDerivative('x^3 - 3*x', { id: 'df_cubic', context: ctx, meta: { tag: 'v1' } });
  assert.equal(fPrime.kind, 'function');
  assert.equal(ctx.get('df_cubic'), fPrime);
  assert.equal(fPrime.meta?.['tag'], 'v1');
  approx(fPrime.evaluate(2), 9, 1e-12);

  // Numeric fallback for raw JS callbacks
  const dNum = computeDerivative((x) => Math.sin(x) + x * x, { at: 0 });
  assert.equal(dNum.isSymbolic, false);
  assert.equal(dNum.expr, null);
  approx(dNum.value!, 1, 1e-7);
});

test('Wave 12 STT 60: higher-order derivatives & symbolic-powered computeTaylor', () => {
  // Exact symbolic high-order derivatives up to order 20
  const d3 = computeDerivative('x^5 - 2*x^3 + x', { order: 3, at: 2 });
  assert.equal(d3.isSymbolic, true);
  // 60*x^2 - 12 at x=2 => 228
  assert.equal(d3.value, 228);
  assert.equal(d3.exactValue?.exact, '228');

  const d6 = computeDerivative('x^5 - 2*x^3 + x', { order: 6, at: 5 });
  assert.equal(d6.isSymbolic, true);
  assert.equal(d6.value, 0);

  const d10 = computeDerivative('exp(2*x)', { order: 10, at: 0 });
  assert.equal(d10.isSymbolic, true);
  assert.equal(d10.value, 1024);

  const d4Sin = computeDerivative('sin(x)', { order: 4, at: Math.PI / 6 });
  assert.equal(d4Sin.isSymbolic, true);
  approx(d4Sin.value!, 0.5, 1e-12);

  // Taylor expansion now uses exact symbolic derivatives for AST expressions
  const taylor = computeTaylor('exp(x)', { at: 0, degree: 6 });
  approx(taylor.coefficients[5]!, 1 / 120, 1e-12);
  approx(taylor.coefficients[6]!, 1 / 720, 1e-12);
  approx(taylor.evaluate(0.5), Math.exp(0.5), 5e-6);
});

test('Wave 12 STT 61: computeDifferential dy = f\'(x)dx & linear approximation', () => {
  // Formula mode without "at"
  const symDiff = computeDifferential('x^3 + 2*x');
  assert.equal(symDiff.kind, 'differential-analysis');
  assert.equal(symDiff.isSymbolic, true);
  assert.ok(symDiff.differentialExpr !== null && symDiff.differentialExpr.includes('dx'));
  assert.equal(symDiff.at, null);

  // Numeric & exact differential + linear approximation sqrt(4.1)
  const linSqrt = computeDifferential('sqrt(x)', { at: 4, dx: 0.1 });
  assert.equal(linSqrt.exactSlope?.exact, '1/4');
  assert.equal(linSqrt.exactDifferential?.exact, '1/40');
  approx(linSqrt.valueAt!, 2, 1e-12);
  approx(linSqrt.slopeAt!, 0.25, 1e-12);
  approx(linSqrt.differential!, 0.025, 1e-12);
  approx(linSqrt.linearApproximation!, 2.025, 1e-12);
  approx(linSqrt.actualValue!, Math.sqrt(4.1), 1e-12);
  approx(linSqrt.linearize!(4.2), 2.05, 1e-12);

  // Target x mode
  const linSquare = computeDifferential('x^2', { at: 3, x: 3.02 });
  approx(linSquare.dx!, 0.02, 1e-12);
  approx(linSquare.differential!, 0.12, 1e-12);
  approx(linSquare.linearApproximation!, 9.12, 1e-12);
  approx(linSquare.approximationError!, 0.0004, 1e-10);
});

test('Wave 12 STT 63: solveTangentLines (through, slope, parallel, perpendicular, atY, at)', () => {
  // Through external point A(0, -4) to parabola y = x^2 => x0 = ±2
  const fromOriginBelow = solveTangentLines('x^2', { through: [0, -4] });
  assert.equal(fromOriginBelow.mode, 'through');
  assert.equal(fromOriginBelow.isExact, true);
  assert.equal(fromOriginBelow.count, 2);
  approx(fromOriginBelow.tangents[0]!.contactPoint[0], -2, 1e-10);
  approx(fromOriginBelow.tangents[1]!.contactPoint[0], 2, 1e-10);
  assert.equal(fromOriginBelow.tangents[0]!.equation, 'y = -4*x - 4');
  assert.equal(fromOriginBelow.tangents[1]!.equation, 'y = 4*x - 4');

  // Parallel to line d (including coincident line exclusion!):
  // y = x^3 has tangent y = 3x - 2 at x = 1, and y = 3x + 2 at x = -1.
  const par = solveTangentLines('x^3', { parallelTo: 'y = 3*x - 2' });
  assert.equal(par.excludedCoincidentCount, 1);
  assert.equal(par.count, 1);
  approx(par.tangents[0]!.contactPoint[0], -1, 1e-10);
  assert.equal(par.tangents[0]!.equation, 'y = 3*x + 2');

  // Perpendicular to x + 3*y - 5 = 0 (slope = -1/3 => target slope = 3)
  const perp = solveTangentLines('x^3', { perpendicularTo: 'x + 3*y - 5 = 0' });
  assert.equal(perp.count, 2);
  approx(perp.targetSlope!, 3, 1e-12);

  // Given slope k on cubic y = x^3 - 3x^2 + 2 with k = 9 => x0 = -1, x0 = 3
  const bySlope = solveTangentLines('x^3 - 3*x^2 + 2', { slope: 9 });
  assert.equal(bySlope.count, 2);
  approx(bySlope.tangents[0]!.contactPoint[0], -1, 1e-10);
  approx(bySlope.tangents[1]!.contactPoint[0], 3, 1e-10);

  // At given ordinate y0 = 2 for y = x^3 - 3x => x0 = -1, x0 = 2
  const byY = solveTangentLines('x^3 - 3*x', { atY: 2 });
  assert.equal(byY.count, 2);
  approx(byY.tangents[0]!.contactPoint[0], -1, 1e-9);
  approx(byY.tangents[1]!.contactPoint[0], 2, 1e-9);

  // Numeric transcendental through origin: y = exp(x) from (0, 0) => x0 = 1, y = e*x
  const transThrough = solveTangentLines('exp(x)', { through: [0, 0], range: [-5, 5] });
  assert.equal(transThrough.count, 1);
  approx(transThrough.tangents[0]!.contactPoint[0], 1, 1e-5);
  approx(transThrough.tangents[0]!.slope, Math.E, 1e-4);
});

test('Wave 12 STT 67: full variation table on R with ±Infinity bounds, poles (||), and domain gaps', () => {
  // Cubic on (-Infinity, +Infinity)
  const vtCubic = computeVariationTable('x^3 - 3*x + 1');
  assert.deepEqual(vtCubic.range, [-Infinity, Infinity]);
  assert.equal(vtCubic.points[0]!.x, -Infinity);
  assert.equal(vtCubic.points[0]!.y, -Infinity);
  assert.equal(vtCubic.points[1]!.x, -1);
  assert.equal(vtCubic.points[1]!.y, 3);
  assert.equal(vtCubic.points[1]!.kind, 'extremum');
  assert.equal(vtCubic.points[2]!.x, 1);
  assert.equal(vtCubic.points[2]!.y, -1);
  assert.equal(vtCubic.points[3]!.x, Infinity);
  assert.equal(vtCubic.points[3]!.y, Infinity);

  const modelCubic = buildVariationModel(vtCubic);
  assert.equal(modelCubic.xValues[0], '-∞');
  assert.equal(modelCubic.xValues[modelCubic.xValues.length - 1], '+∞');
  assert.ok(modelCubic.markdown.includes('↗'));
  assert.ok(modelCubic.markdown.includes('↘'));

  // Homographic (2x + 1)/(x - 1) on R: vertical asymptote double-bar at x = 1, horizontal y = 2
  const vtHomo = computeVariationTable('(2*x + 1)/(x - 1)');
  assert.equal(vtHomo.points.length, 3);
  assert.equal(vtHomo.points[0]!.x, -Infinity);
  approx(vtHomo.points[0]!.y!, 2, 1e-4);
  const polePt = vtHomo.points[1]!;
  assert.equal(polePt.x, 1);
  assert.equal(polePt.y, null);
  assert.equal(polePt.doubleBar, true);
  assert.equal(polePt.leftLimit, -Infinity);
  assert.equal(polePt.rightLimit, Infinity);
  assert.equal(vtHomo.intervals[0]!.derivativeSign, '-');
  assert.equal(vtHomo.intervals[1]!.derivativeSign, '-');

  const modelHomo = buildVariationModel('(2*x + 1)/(x - 1)');
  assert.deepEqual(modelHomo.doubleBarIndices, [1]);
  assert.equal(modelHomo.columns[1]!.doubleBar, true);
  assert.ok(modelHomo.yValues[1]!.includes('||'));
  assert.ok(modelHomo.latex.includes('\\parallel'));

  // Rational quadratic/linear (x^2 + 3)/(x + 1): extrema at -3 and 1, vertical asymptote at -1
  const vtOblique = computeVariationTable('(x^2 + 3)/(x + 1)');
  assert.equal(vtOblique.points[0]!.x, -Infinity);
  assert.equal(vtOblique.points[0]!.y, -Infinity);
  const poleOblique = vtOblique.points.find((p) => p.doubleBar);
  assert.ok(poleOblique !== undefined);
  assert.equal(poleOblique!.x, -1);
  assert.equal(poleOblique!.leftLimit, -Infinity);
  assert.equal(poleOblique!.rightLimit, Infinity);
  assert.ok(vtOblique.points.some((p) => p.kind === 'extremum' && Math.abs(p.x - -3) < 1e-6));
  assert.ok(vtOblique.points.some((p) => p.kind === 'extremum' && Math.abs(p.x - 1) < 1e-6));

  // Non-domain gap: sqrt(x^2 - 1)
  const vtGap = computeVariationTable('sqrt(x^2 - 1)');
  const gapIv = vtGap.intervals.find((iv) => iv.inDomain === false);
  assert.ok(gapIv !== undefined);
  assert.equal(gapIv!.derivativeSign, 'undef');
  assert.equal(gapIv!.trend, 'undefined');
});

test('Wave 12 STT 71: computeSymmetry general axis x = x0 and symmetry center I(x0, y0)', () => {
  // Parabola symmetry axis x = 2
  const para = computeSymmetry('x^2 - 4*x + 5');
  assert.equal(para.symmetry, 'neither');
  assert.equal(para.hasSymmetryAxis, true);
  assert.equal(para.symmetryAxis?.x0, 2);
  assert.equal(para.symmetryAxis?.equation, 'x = 2');
  assert.equal(para.hasSymmetryCenter, false);

  // Cubic inflection / symmetry center I(1, 0)
  const cubic = computeSymmetry('x^3 - 3*x^2 + 2');
  assert.equal(cubic.hasSymmetryCenter, true);
  assert.deepEqual(cubic.symmetryCenter?.point, [1, 0]);
  assert.equal(cubic.symmetryCenter?.notation, 'I(1, 0)');
  assert.equal(cubic.hasSymmetryAxis, false);

  // Homographic asymptote intersection center I(1, 2)
  const homo = computeSymmetry('(2*x + 1)/(x - 1)');
  assert.equal(homo.symmetry, 'neither');
  assert.equal(homo.hasSymmetryCenter, true);
  assert.deepEqual(homo.symmetryCenter?.point, [1, 2]);
  assert.equal(homo.symmetryCenter?.notation, 'I(1, 2)');

  // Quadratic / linear rational center (-1, 0)
  const quadLin = computeSymmetry('(x^2 + 2*x + 5)/(x + 1)');
  assert.equal(quadLin.hasSymmetryCenter, true);
  assert.deepEqual(quadLin.symmetryCenter?.point, [-1, 0]);

  // Bounded symmetric radical sqrt(4 - (x - 1)^2) => axis x = 1
  const semi = computeSymmetry('sqrt(4 - (x - 1)^2)');
  assert.equal(semi.hasSymmetryAxis, true);
  approx(semi.symmetryAxis!.x0, 1, 1e-6);

  // Absolute value vertex axis |x - 3| + 1 => x = 3
  const absSym = computeSymmetry('abs(x - 3) + 1');
  assert.equal(absSym.hasSymmetryAxis, true);
  approx(absSym.symmetryAxis!.x0, 3, 1e-6);

  // Explicit verification options
  const explicitAxis = computeSymmetry('cos(x - 1)', { axis: 1 });
  assert.equal(explicitAxis.hasSymmetryAxis, true);
  assert.equal(explicitAxis.symmetryAxis?.x0, 1);

  const wrongAxis = computeSymmetry('x^2 - 4*x + 5', { axis: 1 });
  assert.equal(wrongAxis.hasSymmetryAxis, false);
});

test('Wave 12 STT 73: solveParametricCalculus exact continuous parameter intervals', () => {
  // 1a. Cubic increasing on R: y = (1/3)*x^3 - m*x^2 + (m + 2)*x => m in [-1, 2]
  const monoR = solveParametricCalculus('(1/3)*x^3 - m*x^2 + (m + 2)*x', {
    mode: 'monotonicity',
    direction: 'increasing',
  });
  assert.equal(monoR.isExact, true);
  assert.equal(monoR.contains(-1), true);
  assert.equal(monoR.contains(2), true);
  assert.equal(monoR.contains(0), true);
  assert.equal(monoR.contains(-2), false);
  assert.equal(monoR.contains(3), false);

  // 1b. Degenerate cubic leading coeff: (m - 1)*x^3 + 3*(m - 1)*x^2 + 3*x + 2 increasing on R => m = 1 valid!
  // y' = 3(m-1)x^2 + 6(m-1)x + 3; Delta' = 9(m-1)^2 - 9(m-1) = 9(m-1)(m-2) <= 0 => 1 <= m <= 2 (and m=1 => y'=3 > 0)
  const monoDegen = solveParametricCalculus('(m - 1)*x^3 + 3*(m - 1)*x^2 + 3*x + 2', {
    mode: 'monotonicity',
    direction: 'increasing',
  });
  assert.equal(monoDegen.contains(1), true);
  assert.equal(monoDegen.contains(2), true);
  assert.equal(monoDegen.contains(1.5), true);
  assert.equal(monoDegen.contains(0.5), false);
  assert.equal(monoDegen.contains(2.5), false);

  // 1c. Cubic increasing on [1, +Infinity): x^3 - 3*m*x => y' = 3x^2 - 3m >= 0 on [1, +oo) => m <= 1
  const monoHalf = solveParametricCalculus('x^3 - 3*m*x', {
    mode: 'monotonicity',
    direction: 'increasing',
    interval: '[1, +inf)',
  });
  assert.equal(monoHalf.contains(1), true);
  assert.equal(monoHalf.contains(-5), true);
  assert.equal(monoHalf.contains(1.5), false);

  // 1d. Homographic increasing on (2, +Infinity): (m*x - 4)/(x - m)
  // det = -m^2 + 4 > 0 => -2 < m < 2, AND pole m <= 2 => (-2, 2)
  const monoHomo = solveParametricCalculus('(m*x - 4)/(x - m)', {
    mode: 'monotonicity',
    direction: 'increasing',
    interval: '(2, +inf)',
  });
  assert.equal(monoHomo.contains(0), true);
  assert.equal(monoHomo.contains(-2), false);
  assert.equal(monoHomo.contains(2), false);

  // 2a. Cubic extrema Vieta & root location:
  // y = x^3 - 3*m*x^2 + 3*(m^2 - 1)*x => y' = 3*(x^2 - 2mx + m^2 - 1), roots x = m-1, m+1
  // Condition x1 > 0, x2 > 0 => m > 1
  const vietaPos = solveParametricCalculus('x^3 - 3*m*x^2 + 3*(m^2 - 1)*x', {
    mode: 'extremum',
    extremumCondition: 'x1 > 0, x2 > 0',
  });
  assert.equal(vietaPos.contains(1.5), true);
  assert.equal(vietaPos.contains(1), false);
  assert.equal(vietaPos.contains(0), false);

  // 2b. Biquadratic y = x^4 - 2*m*x^2 + 1 with 1 max and 2 min => m > 0
  const biq = solveParametricCalculus('x^4 - 2*m*x^2 + 1', {
    mode: 'extremum',
    extremumCount: 3,
    extremumKind: '1-max-2-min',
  });
  assert.equal(biq.contains(1), true);
  assert.equal(biq.contains(0), false);
  assert.equal(biq.contains(-1), false);

  // 2c. Quadratic extremum at x = 1: y = m*x^2 - 2*x + 5 => m = 1
  const quadExt = solveParametricCalculus('m*x^2 - 2*x + 5', {
    mode: 'extremum',
    extremumAt: 1,
    extremumKind: 'min',
  });
  assert.equal(quadExt.contains(1), true);
  assert.equal(quadExt.contains(-1), false);

  // 3a. Root count isolation f(x) = g(m): x^3 - 3*x = m has 3 distinct roots iff -2 < m < 2
  const rc3 = solveParametricCalculus('x^3 - 3*x = m', {
    mode: 'root-count',
    rootCount: 3,
  });
  assert.equal(rc3.contains(0), true);
  assert.equal(rc3.contains(1.9), true);
  assert.equal(rc3.contains(2), false);
  assert.equal(rc3.contains(-2), false);

  const rc2 = solveParametricCalculus('x^3 - 3*x = m', {
    mode: 'root-count',
    rootCount: 2,
  });
  assert.equal(rc2.contains(2), true);
  assert.equal(rc2.contains(-2), true);
  assert.equal(rc2.contains(0), false);

  // 3b. Rational pole exclusion in root count: (2*x + 1)/(x - 1) = m has 1 root iff m != 2
  const rcRat = solveParametricCalculus('(2*x + 1)/(x - 1) = m', {
    mode: 'root-count',
    rootCount: 1,
  });
  assert.equal(rcRat.contains(0), true);
  assert.equal(rcRat.contains(3), true);
  assert.equal(rcRat.contains(2), false);

  // 3c. Cubic Vieta |x1 - x2| = 2 for y = x^3 - 3*m*x^2 + 3*(m^2 - 1)*x (dist is always 2!)
  const vietaDist = solveParametricCalculus('x^3 - 3*m*x^2 + 3*(m^2 - 1)*x', {
    mode: 'extremum',
    extremumCondition: 'abs(x1 - x2) = 2',
  });
  assert.equal(vietaDist.contains(0), true);
  assert.equal(vietaDist.contains(5), true);

  // 3d. Quadratic parametric root count with degenerate m = 0 (m*x^2 - 2*x + 1 = 0 has 1 root at m=0 and m=1)
  const rcQuad = solveParametricCalculus('m*x^2 - 2*x + 1 = 0', {
    mode: 'root-count',
    rootCount: 1,
  });
  assert.equal(rcQuad.contains(0), true);
  assert.equal(rcQuad.contains(1), true);
  assert.equal(rcQuad.contains(0.5), false);
});

test('Wave 12 error validation and AbortSignal enforcement', () => {
  assert.throws(
    () => computeDerivative('x^2', { order: 0 }),
    (err) => isFastCalcError(err) && err.code === FASTCALC_ERROR_CODES.INVALID_INPUT,
  );
  assert.throws(
    () => computeDerivative('x^2', { order: 25 }),
    (err) => isFastCalcError(err) && err.code === FASTCALC_ERROR_CODES.LIMIT_EXCEEDED,
  );
  assert.throws(
    () => computeDifferential('x^2', { dx: 0.1, x: 1.1 }),
    (err) => isFastCalcError(err) && err.code === FASTCALC_ERROR_CODES.INVALID_OPTION,
  );
  assert.throws(
    () => computeDifferential('x^2', { x: 1.1 }),
    (err) => isFastCalcError(err) && err.code === FASTCALC_ERROR_CODES.MISSING_FIELD,
  );
  assert.throws(
    () => solveTangentLines('x^2', {} as never),
    (err) => isFastCalcError(err) && err.code === FASTCALC_ERROR_CODES.MISSING_FIELD,
  );
  assert.throws(
    () => solveTangentLines('x^2', { at: 1, slope: 2 }),
    (err) => isFastCalcError(err) && err.code === FASTCALC_ERROR_CODES.INVALID_OPTION,
  );
  assert.throws(
    () => solveTangentLines('x^2', { slope: 1, signal: { aborted: true } }),
    (err) => isFastCalcError(err) && err.code === FASTCALC_ERROR_CODES.ABORTED,
  );
  assert.throws(
    () => solveParametricCalculus('x^3 - m*x', {} as never),
    (err) => isFastCalcError(err) && err.code === FASTCALC_ERROR_CODES.MISSING_FIELD,
  );
});
