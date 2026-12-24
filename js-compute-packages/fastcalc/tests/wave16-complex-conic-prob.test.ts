import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeComplex,
  computeComplexLocus,
  computeConic,
  computePolarAnalysis,
  computeImplicitAnalysis,
  computeContinuousDistribution,
  computeArea,
  computeArcLength,
  computeTangents,
  computeCurvePath,
  createConic,
  createImplicit,
  createPolar,
  welfordStats,
  isFastCalcError,
} from '../src/index.js';

function assertClose(actual: number | null | undefined, expected: number, eps = 1e-4, msg?: string): void {
  assert.ok(
    actual !== null && actual !== undefined && Number.isFinite(actual) && Math.abs(actual - expected) <= eps,
    msg ?? `Expected ${actual} to be within ${eps} of ${expected}`,
  );
}

// ============================================================================
// STT 81: Complex Numbers — Arithmetic, Polar, De Moivre, Roots & Equations
// ============================================================================

test('Wave 16 STT 81 computeComplex: exact arithmetic, powers, polar form & De Moivre', () => {
  // (1 + 2i)/(3 - i) = (1 + 2i)(3 + i)/10 = (1 + 7i)/10; i^2025 = i => 1/10 + 17/10 i
  const arith = computeComplex('(1 + 2*i)/(3 - i) + i^2025');
  assert.equal(arith.operation, 'evaluate');
  assert.equal(arith.value.exactRe?.exact, '1/10');
  assert.equal(arith.value.exactIm?.exact, '17/10');
  assert.equal(arith.value.cartesian, '1/10 + 17/10i');
  assert.equal(arith.value.conjugate.re, 0.1);
  assert.equal(arith.value.conjugate.im, -1.7);
  assert.ok(Object.isFrozen(arith));
  assert.ok(Object.isFrozen(arith.value));

  // Binary ops
  const prod = computeComplex('3 + 4*i', { op: 'mul', other: '1 - 2*i' });
  assert.equal(prod.value.re, 11);
  assert.equal(prod.value.im, -2);
  assertClose(prod.value.modulus, Math.sqrt(125), 1e-10);

  // De Moivre: (1 + sqrt(3)*i)^6 = 64*(cos(2pi) + i sin(2pi)) = 64
  const demoivre = computeComplex('1 + sqrt(3)*i', { op: 'pow', power: 6 });
  assertClose(demoivre.value.re, 64, 1e-9);
  assertClose(demoivre.value.im, 0, 1e-9);

  // Absolute value bars inside expression
  const absExpr = computeComplex('|3 - 4*i| + (1 + i)^2');
  assert.equal(absExpr.value.re, 5);
  assert.equal(absExpr.value.im, 2);
});

test('Wave 16 STT 81 computeComplex: nth roots and complex equations', () => {
  const roots4 = computeComplex(-16, { op: 'roots', rootOrder: 4 });
  assert.equal(roots4.roots.length, 4);
  for (const r of roots4.roots) {
    assertClose(r.modulus, 2, 1e-9);
    // r^4 = -16
    const p4 = computeComplex([r.re, r.im], { op: 'pow', power: 4 });
    assertClose(p4.value.re, -16, 1e-7);
    assertClose(p4.value.im, 0, 1e-7);
  }

  // Conjugate linear equation: (1 + i)z + 2*conj(z) = 5 + 2i => 3x - y = 5, x + y = 2? Let's check:
  // (1+i)(x+iy) + 2(x-iy) = (3x - y) + i(x - y) = 5 + 2i => x = 7/2, y = 3/2? Wait: 3(3/2)? No:
  // Subtract: (3x-y)-(x-y) = 2x = 3 => x = 3/2, y = -1/2 -> 3*(3/2) - (-1/2) = 5, 3/2 - (-1/2) = 2!
  const conjEq = computeComplex('(1 + i)*z + 2*conj(z) = 5 + 2*i', { op: 'solve' });
  assert.equal(conjEq.solutions.length, 1);
  assertClose(conjEq.solutions[0]!.re, 1.5, 1e-9);
  assertClose(conjEq.solutions[0]!.im, -0.5, 1e-9);

  // Quadratic z^2 - 2z + 5 = 0 => 1 +- 2i
  const quad = computeComplex('z^2 - 2*z + 5 = 0', { op: 'solve' });
  assert.equal(quad.solutions.length, 2);
  assertClose(quad.discriminant!.re, -16, 1e-9);
  assertClose(quad.vieta!.sum.re, 2, 1e-9);
  assertClose(quad.vieta!.product.re, 5, 1e-9);
  const ims = quad.solutions.map((s) => s.im).sort((a, b) => a - b);
  assertClose(ims[0], -2, 1e-9);
  assertClose(ims[1], 2, 1e-9);

  // Cubic z^3 - 1 = 0
  const cubic = computeComplex('z^3 - 1 = 0', { op: 'solve' });
  assert.equal(cubic.solutions.length, 3);
  for (const s of cubic.solutions) {
    assertClose(s.modulus, 1, 1e-7);
  }
});

// ============================================================================
// STT 82: Complex Loci & Modulus Extremum
// ============================================================================

test('Wave 16 STT 82 computeComplexLocus: circle, bisector line, Apollonius, ellipse & extremum', () => {
  // Circle |z - (3 + 4i)| = 2 => max |z| = 5 + 2 = 7, min |z| = 5 - 2 = 3
  const circle = computeComplexLocus('|z - 3 - 4*i| = 2', { extremum: '|z|', kind: 'both' });
  assert.equal(circle.locusType, 'circle');
  assertClose(circle.center!.re, 3, 1e-8);
  assertClose(circle.center!.im, 4, 1e-8);
  assertClose(circle.radius!, 2, 1e-8);
  assertClose(circle.min!.value, 3, 1e-6);
  assertClose(circle.max!.value, 7, 1e-6);
  assertClose(circle.max!.z.re, 21 / 5, 1e-5);
  assertClose(circle.max!.z.im, 28 / 5, 1e-5);
  assert.ok(Object.isFrozen(circle));

  // Perpendicular bisector |z - 1| = |z + i| => x + y = 0 (y = -x), min dist to (2 + 2i) is 2*sqrt(2) at 0
  const line = computeComplexLocus('|z - 1| = |z + i|', { extremum: 'min:|z - 2 - 2*i|' });
  assert.equal(line.locusType, 'line');
  assertClose(line.min!.value, 2 * Math.SQRT2, 1e-6);
  assertClose(line.min!.z.re, 0, 1e-6);
  assertClose(line.min!.z.im, 0, 1e-6);

  // Apollonius circle |z - 1| = 2*|z + 2|
  const apollonius = computeComplexLocus('|z - 1| = 2*|z + 2|', { extremum: 'max:|z|' });
  assert.equal(apollonius.locusType, 'circle');
  // 3|z|^2 + 18x + 15 = 0 => |z + 3|^2 = 4 => center (-3, 0), r = 2 => max|z| = 5
  assertClose(apollonius.center!.re, -3, 1e-6);
  assertClose(apollonius.center!.im, 0, 1e-6);
  assertClose(apollonius.radius!, 2, 1e-6);
  assertClose(apollonius.max!.value, 5, 1e-6);

  // Ellipse |z - 3| + |z + 3| = 10 => a = 5, c = 3, b = 4, e = 0.6
  const ellipse = computeComplexLocus('|z - 3| + |z + 3| = 10', { extremum: '|z|', kind: 'both' });
  assert.equal(ellipse.locusType, 'ellipse');
  assertClose(ellipse.ellipse!.majorRadius, 5, 1e-6);
  assertClose(ellipse.ellipse!.minorRadius, 4, 1e-6);
  assertClose(ellipse.ellipse!.eccentricity, 0.6, 1e-6);
  assertClose(ellipse.min!.value, 4, 1e-3);
  assertClose(ellipse.max!.value, 5, 1e-3);
});

// ============================================================================
// STT 83: Full Conic Sections — General Ax^2 + Bxy + Cy^2 + Dx + Ey + F = 0
// ============================================================================

test('Wave 16 STT 83 computeConic: rotated conics (B != 0), directrices, asymptotes & tangents', () => {
  // Rotated ellipse 5x^2 - 6xy + 5y^2 - 8 = 0 => eigenvalues 2 and 8 => u^2/4 + v^2/1 = 1
  const rotEllipse = createConic({ coeffs: { A: 5, B: -6, C: 5, D: 0, E: 0, F: -8 } });
  const resE = computeConic(rotEllipse);
  assert.equal(resE.conicType, 'ellipse');
  assertClose(resE.semiMajor!, 2, 1e-6);
  assertClose(resE.semiMinor!, 1, 1e-6);
  assertClose(resE.eccentricity!, Math.sqrt(3) / 2, 1e-6);
  assertClose(Math.abs(resE.rotationAngleDeg), 45, 1e-6);
  assert.equal(resE.directrices.length, 2);
  assert.equal(resE.foci.length, 2);
  assert.ok(Object.isFrozen(resE));

  // Rectangular hyperbola xy = 1 => B = 1, F = -1 => center (0, 0), a = b = sqrt(2), e = sqrt(2)
  const rectHyp = createConic({ coeffs: { A: 0, B: 1, C: 0, D: 0, E: 0, F: -1 } });
  const resH = computeConic(rectHyp);
  assert.equal(resH.conicType, 'hyperbola');
  assertClose(resH.eccentricity!, Math.SQRT2, 1e-6);
  assert.equal(resH.asymptotes.length, 2);
  assert.equal(resH.directrices.length, 2);

  // Created rotated ellipse with center & rotation
  const createdRot = createConic({
    type: 'ellipse',
    center: [2, -1],
    a: 4,
    b: 2,
    rotation: Math.PI / 6,
  });
  const resCreated = computeConic(createdRot);
  assert.equal(resCreated.conicType, 'ellipse');
  assertClose(resCreated.center[0], 2, 1e-6);
  assertClose(resCreated.center[1], -1, 1e-6);
  assertClose(resCreated.semiMajor!, 4, 1e-6);
  assertClose(resCreated.semiMinor!, 2, 1e-6);

  // Horizontal parabola y^2 = 8x (p = 2)
  const hPara = createConic({ type: 'parabola', p: 2, orientation: 'horizontal' });
  const resHP = computeConic(hPara);
  assert.equal(resHP.conicType, 'parabola');
  assertClose(resHP.foci[0]![0], 2, 1e-6);
  assertClose(resHP.foci[0]![1], 0, 1e-6);
  assert.equal(resHP.directrices[0]!.equation, 'x = -2');

  // Conic tangents: circle x^2 + y^2 = 25 tangentAt (3,4), tangentSlope 0, external point (7,1)
  const circle = createConic({ type: 'circle', radius: 5 });
  const tAt = computeConic(circle, { tangentAt: [3, 4] });
  assert.equal(tAt.tangents.length, 1);
  // 3x + 4y - 25 = 0
  assertClose(tAt.tangents[0]!.slope!, -0.75, 1e-8);
  assertClose(tAt.tangents[0]!.intercept!, 6.25, 1e-8);

  const tSlope = computeConic(circle, { tangentSlope: 0 });
  assert.equal(tSlope.tangents.length, 2);

  const tExt = computeConic(circle, { tangentThrough: [5, 5] });
  // From (5, 5) to x^2+y^2=25 -> tangents are x = 5 and y = 5
  assert.equal(tExt.tangents.length, 2);
});

// ============================================================================
// STT 85: Polar Curves Calculus r = r(theta)
// ============================================================================

test('Wave 16 STT 85 computePolarAnalysis & computeArea/computeArcLength/computeTangents', () => {
  const cardioid = createPolar('2*(1 + cos(theta))', { thetaRange: [0, 2 * Math.PI] });
  const info = computePolarAnalysis(cardioid, { at: Math.PI / 2, steps: 400 });
  // Cardioid r = a(1 + cos theta) with a = 2 => arc length = 8a = 16, sector area = 3/2 pi a^2 = 6pi
  assertClose(info.arcLength, 16, 1e-2);
  assertClose(info.sectorArea, 6 * Math.PI, 1e-3);
  assert.equal(info.symmetry.xAxis, true);
  assert.equal(info.symmetry.yAxis, false);
  // At theta = pi/2: r = 2, dr = -2 => dx/dtheta = -2, dy/dtheta = -2 => slope = 1 through (0, 2)
  assertClose(info.tangent!.slope!, 1, 1e-4);
  assertClose(info.tangent!.line.intercept!, 2, 1e-4);
  assert.ok(info.horizontalTangents.length >= 2);
  assert.ok(info.verticalTangents.length >= 2);
  assert.ok(Object.isFrozen(info));

  // Polymorphic computeArea, computeArcLength, computeTangents on PolarEntity
  const rose = createPolar('cos(2*theta)', { thetaRange: [0, 2 * Math.PI] });
  const roseArea = computeArea(rose, { steps: 400 });
  // 1/2 \int_0^{2pi} cos^2(2theta) dtheta = pi / 2
  assertClose(roseArea.area, Math.PI / 2, 1e-4);

  const circlePolar = createPolar('3', { thetaRange: [0, 2 * Math.PI] });
  const arc = computeArcLength(circlePolar, { steps: 200 });
  assertClose(arc.length, 6 * Math.PI, 1e-5);

  const tan = computeTangents(cardioid, { at: Math.PI / 2 });
  assertClose(tan.slope, 1, 1e-4);
  assertClose(tan.intercept, 2, 1e-4);
});

// ============================================================================
// STT 86: Implicit Curves F(x, y) = 0 & Marching Squares
// ============================================================================

test('Wave 16 STT 86 computeImplicitAnalysis & computeCurvePath Marching Squares', () => {
  const circle = createImplicit('x^2 + y^2 - 25', { bounds: { x: [-6, 6], y: [-6, 6] } });
  const analysis = computeImplicitAnalysis(circle, { resolution: 60, at: [3, 4] });
  assert.equal(analysis.contours.length, 1);
  assertClose(analysis.totalArcLength, 10 * Math.PI, 0.25);
  for (const pt of analysis.contours[0]!) {
    assertClose(Math.hypot(pt[0], pt[1]), 5, 0.08);
  }
  assert.ok(analysis.tangent !== null);
  assertClose(analysis.tangent.fx, 6, 1e-5);
  assertClose(analysis.tangent.fy, 8, 1e-5);
  assertClose(analysis.tangent.tangentLine!.slope!, -0.75, 1e-5);
  assertClose(analysis.tangent.normalLine!.slope!, 4 / 3, 1e-5);
  assert.ok(Object.isFrozen(analysis));

  // Vertical and horizontal tangents
  const vert = computeImplicitAnalysis(circle, { resolution: 30, at: [5, 0] });
  assert.equal(vert.tangent!.isVerticalTangent, true);
  assert.equal(vert.tangent!.tangentLine!.equation, 'x = 5');

  const horiz = computeImplicitAnalysis(circle, { resolution: 30, at: [0, 5] });
  assert.equal(horiz.tangent!.isHorizontalTangent, true);
  assert.equal(horiz.tangent!.tangentLine!.equation, 'y = 5');

  // Singular point on cuspidal cubic y^2 - x^3 = 0 at (0, 0)
  const cusp = computeImplicitAnalysis('y^2 - x^3', {
    bounds: { x: [-1, 2], y: [-2, 2] },
    resolution: 40,
    at: [0, 0],
  });
  assert.equal(cusp.tangent!.isSingular, true);
  assert.equal(cusp.tangent!.tangentLine, null);

  // Saddle hyperbola contour extraction & computeCurvePath(implicit)
  const saddle = createImplicit('x^2 - y^2 - 1', { bounds: { x: [-3, 3], y: [-3, 3] } });
  const saddleInfo = computeImplicitAnalysis(saddle, { resolution: 40 });
  assert.ok(saddleInfo.contours.length >= 2);
  const pathPts = computeCurvePath(circle, { resolution: 40 });
  assert.ok(pathPts.length > 40);
});

// ============================================================================
// STT 90: Continuous Probability Distributions & welfordStats
// ============================================================================

test('Wave 16 STT 90 computeContinuousDistribution & welfordStats', () => {
  // Uniform(2, 6)
  const unif = computeContinuousDistribution(
    { family: 'uniform', a: 2, b: 6 },
    { interval: [3, 5], at: 5, quantile: 0.75 },
  );
  assertClose(unif.mean, 4, 1e-10);
  assertClose(unif.variance, 16 / 12, 1e-10);
  assertClose(unif.intervalProbability!, 0.5, 1e-10);
  assertClose(unif.cdfAt!, 0.75, 1e-10);
  assertClose(unif.quantileValue!, 5, 1e-10);
  assert.ok(Object.isFrozen(unif));

  // Exponential(lambda = 2)
  const expDist = computeContinuousDistribution({ family: 'exponential', lambda: 2 });
  assertClose(expDist.mean, 0.5, 1e-10);
  assertClose(expDist.variance, 0.25, 1e-10);
  assertClose(expDist.median, Math.LN2 / 2, 1e-10);
  assertClose(expDist.cdf(1), 1 - Math.exp(-2), 1e-10);
  assertClose(expDist.quantile(1 - Math.exp(-2)), 1, 1e-10);

  // Normal(10, 2)
  const norm = computeContinuousDistribution(
    { family: 'normal', mean: 10, stdDev: 2 },
    { interval: [8, 12], quantile: 0.975 },
  );
  assertClose(norm.mean, 10, 1e-10);
  assertClose(norm.stdDev, 2, 1e-10);
  assertClose(norm.intervalProbability!, 0.68268949, 1e-6);
  assertClose(norm.quantileValue!, 10 + 2 * 1.95996398, 1e-5);
  assertClose(norm.probability(6, 14), 0.9544997, 1e-6);

  // Custom PDF: f(x) = x on [0, 2] needs normalize: true => normalized f(x) = x / 2
  assert.throws(
    () => computeContinuousDistribution('x', { range: [0, 2] }),
    (err) => isFastCalcError(err) && err.code === 'INVALID_INPUT',
  );
  const custom = computeContinuousDistribution('x', {
    range: [0, 2],
    normalize: true,
    interval: [0, 1],
    quantile: 0.25,
  });
  assertClose(custom.rawIntegral, 2, 1e-6);
  assertClose(custom.normalizationFactor, 0.5, 1e-6);
  assertClose(custom.mean, 4 / 3, 1e-5);
  assertClose(custom.secondMoment, 2, 1e-5);
  assertClose(custom.variance, 2 / 9, 1e-5);
  assertClose(custom.median, Math.SQRT2, 1e-4);
  assertClose(custom.mode, 2, 1e-3);
  assertClose(custom.intervalProbability!, 0.25, 1e-5);
  assertClose(custom.quantileValue!, 1, 1e-4);

  // Negative PDF rejection
  assert.throws(
    () => computeContinuousDistribution('x - 1', { range: [0, 2], normalize: true }),
    (err) => isFastCalcError(err) && err.code === 'INVALID_INPUT',
  );

  // welfordStats numerical stability
  const ws = welfordStats([1e9 + 1, 1e9 + 2, 1e9 + 3]);
  assert.equal(ws.n, 3);
  assertClose(ws.mean, 1e9 + 2, 1e-6);
  assertClose(ws.varPop, 2 / 3, 1e-9);
  assertClose(ws.varSample, 1, 1e-9);
  assert.ok(Object.isFrozen(ws));
});

test('Wave 16 strict validation & error code contracts', () => {
  assert.throws(
    () => computeComplex('1 + i', { badOption: true } as never),
    (err) => isFastCalcError(err) && err.code === 'INVALID_OPTION',
  );
  assert.throws(
    () => computeComplexLocus('|z| = 1', { extremum: 'min:|z|', extra: 1 } as never),
    (err) => isFastCalcError(err) && err.code === 'INVALID_OPTION',
  );
  assert.throws(
    () => computePolarAnalysis({ kind: 'function' } as never),
    (err) => isFastCalcError(err) && err.code === 'WRONG_KIND',
  );
  assert.throws(
    () => computeConic(createConic({ type: 'circle', radius: 5 }), { tangentAt: [0, 0] }),
    (err) => isFastCalcError(err) && err.code === 'INVALID_INPUT',
  );
  assert.throws(
    () => computeContinuousDistribution({ family: 'normal', stdDev: 0 }),
    (err) => isFastCalcError(err) && err.code === 'INVALID_INPUT',
  );
});
