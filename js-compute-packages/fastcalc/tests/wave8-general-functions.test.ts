import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeDomain,
  computeInverse,
  computeRange,
  computeSymmetry,
  createComposite,
  createFunction,
  createIntervalSet,
  createPiecewise,
  createTransform,
  isFastCalcError,
} from '../src/index.js';

test('Wave 8 STT 25 computeDomain: exact real-line domains, poles, radicals, logs, trig & backward compat', () => {
  const poly = computeDomain('x^3 - 3*x + 1');
  assert.equal(poly.kind, 'domain-analysis');
  assert.equal(poly.isExact, true);
  assert.equal(poly.isAllReal, true);
  assert.equal(poly.notation, 'ℝ');
  assert.equal(poly.conditions.length, 0);
  assert.equal(poly.contains(1e5), true);
  assert.equal(poly.isAllRealInRange, true);
  assert.deepEqual(poly.intervals, [[-10, 10]]);
  assert.deepEqual(poly.excludedPoints, []);

  const rat = computeDomain('(2*x + 1) / (x^2 - 4)');
  assert.equal(rat.isExact, true);
  assert.equal(rat.isAllReal, false);
  assert.equal(rat.notation, '(-∞, -2) ∪ (-2, 2) ∪ (2, +∞)');
  assert.deepEqual(
    rat.exactExcludedPoints.map((p) => p.exact),
    ['-2', '2'],
  );
  assert.equal(rat.contains(2), false);
  assert.equal(rat.contains(-2), false);
  assert.equal(rat.contains(3), true);
  assert.ok(rat.conditions.some((c) => c.kind === 'denominator'));

  // Off-grid pole is still caught accurately inside intervals & excludedPoints
  const offGrid = computeDomain('1 / (x - 0.12345)', { range: [-2, 2], samples: 20 });
  assert.equal(offGrid.isExact, true);
  assert.equal(offGrid.isAllRealInRange, false);
  assert.equal(offGrid.intervals.length, 2);
  assert.ok(offGrid.excludedPoints.some((x) => Math.abs(x - 0.12345) < 1e-5));

  // Backward compatible invSqrt domain test + exact interval
  const invSqrt = computeDomain('1 / sqrt(9 - x^2)', { range: [-5, 5], samples: 200 });
  assert.equal(invSqrt.isExact, true);
  assert.equal(invSqrt.notation, '(-3, 3)');
  assert.equal(invSqrt.contains(0), true);
  assert.equal(invSqrt.contains(3), false);
  assert.equal(invSqrt.contains(-3), false);
  assert.ok(invSqrt.excludedPoints.length > 0);

  // Combined even root + denominator
  const mixed = computeDomain('sqrt(x - 2) + 1 / (x - 5)');
  assert.equal(mixed.isExact, true);
  assert.equal(mixed.contains(1.9), false);
  assert.equal(mixed.contains(2), true);
  assert.equal(mixed.contains(5), false);
  assert.equal(mixed.contains(6), true);

  // Logarithm & inverse trig
  const logDom = computeDomain('ln(x - 1) + log2(4 - x)');
  assert.equal(logDom.isExact, true);
  assert.equal(logDom.notation, '(1, 4)');
  assert.equal(logDom.contains(1), false);
  assert.equal(logDom.contains(2), true);
  assert.equal(logDom.contains(4), false);

  const asinDom = computeDomain('asin((x - 1) / 2)');
  assert.equal(asinDom.isExact, true);
  assert.equal(asinDom.notation, '[-1, 3]');
  assert.equal(asinDom.contains(-1), true);
  assert.equal(asinDom.contains(3), true);
  assert.equal(asinDom.contains(3.1), false);

  // Trig asymptote condition
  const tanDom = computeDomain('tan(x)');
  assert.ok(tanDom.conditions.some((c) => c.kind === 'trig-asymptote'));
  assert.equal(tanDom.contains(0), true);
  assert.equal(tanDom.contains(Math.PI / 2), false);

  // Odd root vs negative fractional exponent
  const oddRoot = computeDomain('x^(1/3)');
  assert.equal(oddRoot.isExact, true);
  assert.equal(oddRoot.isAllReal, true);

  const negHalf = computeDomain('(x - 1)^(-1/2)');
  assert.equal(negHalf.isExact, true);
  assert.equal(negHalf.notation, '(1, +∞)');

  // Piecewise domain union
  const pw = createPiecewise([
    { range: [-3, 0], expr: 'sqrt(-x)' },
    { range: [1, 4], expr: '1 / (x - 2)' },
  ]);
  const pwDom = computeDomain(pw);
  assert.equal(pwDom.isExact, true);
  assert.equal(pwDom.contains(-1), true);
  assert.equal(pwDom.contains(0.5), false);
  assert.equal(pwDom.contains(2), false);
  assert.equal(pwDom.contains(3), true);

  // Numeric callback fallback
  const cbDom = computeDomain((x) => (x >= 1 ? Math.sqrt(x - 1) : Number.NaN), { range: [0, 3], samples: 60 });
  assert.equal(cbDom.isExact, false);
  assert.equal(cbDom.domainSet, null);
  assert.equal(cbDom.contains(0), false);
  assert.equal(cbDom.contains(2), true);

  // Validation
  assert.throws(
    () => computeDomain('x', { unknownFlag: true } as never),
    (err) => isFastCalcError(err) && err.code === 'INVALID_OPTION',
  );
  const controller = new AbortController();
  controller.abort();
  assert.throws(
    () => computeDomain('x^2', { signal: controller.signal }),
    (err) => isFastCalcError(err) && err.code === 'ABORTED',
  );
});

test('Wave 8 STT 26 computeRange: exact constant, linear, quadratic, homographic, rational-quadratic, trig & piecewise', () => {
  const c = computeRange('5');
  assert.equal(c.kind, 'range-analysis');
  assert.equal(c.isExact, true);
  assert.equal(c.method, 'constant');
  assert.equal(c.notation, '{5}');
  assert.equal(c.min?.exact, '5');
  assert.equal(c.max?.exact, '5');

  const linR = computeRange('2*x - 3');
  assert.equal(linR.isExact, true);
  assert.equal(linR.method, 'linear');
  assert.equal(linR.notation, 'ℝ');
  assert.equal(linR.min, null);
  assert.equal(linR.max, null);

  const linSeg = computeRange('2*x - 3', { domain: [1, 4] });
  assert.equal(linSeg.notation, '[-1, 5]');
  assert.equal(linSeg.min?.exact, '-1');
  assert.equal(linSeg.max?.exact, '5');

  const quadR = computeRange('x^2 - 4*x + 7');
  assert.equal(quadR.isExact, true);
  assert.equal(quadR.method, 'quadratic');
  assert.equal(quadR.notation, '[3, +∞)');
  assert.equal(quadR.min?.exact, '3');
  assert.equal(quadR.max, null);

  const quadSeg = computeRange('x^2 - 4*x + 7', { domain: [0, 3] });
  assert.equal(quadSeg.min?.exact, '3');
  assert.equal(quadSeg.max?.exact, '7');

  const homo = computeRange('(2*x + 1) / (x - 1)');
  assert.equal(homo.isExact, true);
  assert.equal(homo.method, 'homographic');
  assert.equal(homo.notation, '(-∞, 2) ∪ (2, +∞)');
  assert.equal(homo.contains(2), false);
  assert.equal(homo.contains(5), true);

  // Rational degree 2: (x^2 + x + 1)/(x^2 + 1) -> [1/2, 3/2]
  const ratQuad1 = computeRange('(x^2 + x + 1) / (x^2 + 1)');
  assert.equal(ratQuad1.isExact, true);
  assert.equal(ratQuad1.method, 'rational-quadratic');
  assert.equal(ratQuad1.min?.exact, '1/2');
  assert.equal(ratQuad1.max?.exact, '3/2');
  assert.equal(ratQuad1.contains(1), true);
  assert.equal(ratQuad1.contains(2), false);

  // x + 1/x -> (-inf, -2] U [2, +inf)
  const ratQuad2 = computeRange('x + 1/x');
  assert.equal(ratQuad2.isExact, true);
  assert.equal(ratQuad2.contains(-2), true);
  assert.equal(ratQuad2.contains(2), true);
  assert.equal(ratQuad2.contains(0), false);
  assert.equal(ratQuad2.contains(1.5), false);

  // Removable hole (x^2 - 1)/(x - 1) -> (-∞, 2) ∪ (2, +∞)
  const hole = computeRange('(x^2 - 1) / (x - 1)');
  assert.equal(hole.isExact, true);
  assert.equal(hole.notation, '(-∞, 2) ∪ (2, +∞)');

  // Algebraic/transcendental compositions
  const semi = computeRange('sqrt(9 - x^2)');
  assert.equal(semi.isExact, true);
  assert.equal(semi.notation, '[0, 3]');
  assert.equal(semi.min?.exact, '0');
  assert.equal(semi.max?.exact, '3');

  const absFn = computeRange('2*abs(x - 1) - 3');
  assert.equal(absFn.isExact, true);
  assert.equal(absFn.notation, '[-3, +∞)');

  const expFn = computeRange('exp(x) + 1');
  assert.equal(expFn.isExact, true);
  assert.equal(expFn.notation, '(1, +∞)');
  assert.equal(expFn.min, null);

  const lnQuad = computeRange('ln(x^2 + 1)');
  assert.equal(lnQuad.isExact, true);
  assert.equal(lnQuad.min?.exact, '0');
  assert.equal(lnQuad.contains(0), true);
  assert.equal(lnQuad.contains(-0.1), false);

  // Classic trig combination a*sin + b*cos + c
  const trig = computeRange('3*sin(2*x) - 4*cos(2*x) + 1');
  assert.equal(trig.isExact, true);
  assert.equal(trig.method, 'trigonometric');
  assert.equal(trig.notation, '[-4, 6]');
  assert.equal(trig.min?.exact, '-4');
  assert.equal(trig.max?.exact, '6');

  // Piecewise range
  const pw = createPiecewise([
    { range: [-2, 0], expr: '-x + 1' },
    { range: [0, 2], expr: 'x^2 + 1' },
  ]);
  const pwRange = computeRange(pw);
  assert.equal(pwRange.isExact, true);
  assert.equal(pwRange.method, 'piecewise');
  assert.equal(pwRange.notation, '[1, 5]');

  // IntervalSetEntity domain restriction
  const restricted = computeRange('x^2', { domain: createIntervalSet('(-2, 3]') });
  assert.equal(restricted.isExact, true);
  assert.equal(restricted.notation, '[0, 9]');

  // Numeric callback fallback
  const numRange = computeRange((x) => Math.sin(x) * Math.exp(-0.1 * x), {
    domain: [0, 6],
    samples: 200,
  });
  assert.equal(numRange.isExact, false);
  assert.equal(numRange.method, 'numeric-limits');
  assert.equal(numRange.contains(0), true);

  assert.throws(
    () => computeRange('x^2', { bogus: 1 } as never),
    (err) => isFastCalcError(err) && err.code === 'INVALID_OPTION',
  );
  const controller = new AbortController();
  controller.abort();
  assert.throws(
    () => computeRange((x) => Math.sin(x) + 0.1 * x, { domain: [0, 5], signal: controller.signal }),
    (err) => isFastCalcError(err) && err.code === 'ABORTED',
  );
});

test('Wave 8 STT 27 computeSymmetry: fixes asymmetric domains and handles odd/even checks cleanly', () => {
  assert.equal(computeSymmetry('sqrt(x)').symmetry, 'neither');
  assert.equal(computeSymmetry('ln(x)').symmetry, 'neither');
  assert.equal(computeSymmetry('1 / (x - 1)').symmetry, 'neither');
  assert.equal(computeSymmetry('sin(x) + 1').symmetry, 'neither');

  assert.equal(computeSymmetry('sqrt(4 - x^2)', { range: [0.1, 1.9] }).symmetry, 'even');
  assert.equal(computeSymmetry('x / (x^2 + 1)').symmetry, 'odd');
  assert.equal(computeSymmetry('x^3 - 5*x').symmetry, 'odd');
  assert.equal(computeSymmetry(() => Number.NaN).symmetry, 'neither');
});

test('Wave 8 STT 28 & 29 createComposite & computeInverse: symbolic propagation, optional range, poles & odd roots', () => {
  // Composite symbolic propagation
  const comp = createComposite('sin(x)', 'x^2 + 1');
  assert.ok(typeof comp.expr === 'string' && comp.expr.includes('sin'));
  assert.ok(Math.abs(comp.evaluate(0) - Math.sin(1)) < 1e-12);
  const compRange = computeRange(comp);
  assert.equal(compRange.contains(Math.sin(1)), true);

  const nonSymComp = createComposite((x) => x * 2, 'x + 1');
  assert.equal(nonSymComp.expr, undefined);
  assert.equal(nonSymComp.evaluate(3), 8);

  // Linear inverse WITHOUT options.range
  const linInv = computeInverse('2*x - 6');
  assert.equal(linInv.isExact, true);
  assert.equal(linInv.isOneToOne, true);
  assert.equal(linInv.isMonotonic, true);
  assert.equal(linInv.direction, 'increasing');
  assert.ok(linInv.inverseExpr !== null);
  assert.ok(linInv.inverseLatex !== null);
  assert.equal(linInv.evaluateInverse(4), 5);
  assert.equal(linInv.inverseFunction?.evaluate(4), 5);

  // Homographic inverse with excluded horizontal asymptote
  const homoInv = computeInverse('(2*x + 1) / (x - 1)');
  assert.equal(homoInv.isExact, true);
  assert.equal(homoInv.isOneToOne, true);
  assert.equal(homoInv.inverseDomain?.contains(2), false);
  assert.equal(homoInv.evaluateInverse(2), null);
  assert.ok(Math.abs((homoInv.evaluateInverse(5) ?? NaN) - 2) < 1e-9);

  // Quadratic non-1-to-1 on R vs 1-to-1 on monotonic branches
  assert.equal(computeInverse('x^2 - 4*x + 5').isOneToOne, false);
  const qInc = computeInverse('x^2 - 4*x + 5', { domain: '[2, +inf)' });
  assert.equal(qInc.isOneToOne, true);
  assert.equal(qInc.direction, 'increasing');
  assert.equal(qInc.evaluateInverse(5), 4);
  assert.ok(Math.abs((qInc.evaluateInverse(9) ?? NaN) - (2 + Math.sqrt(8))) < 1e-9);
  assert.equal(qInc.evaluateInverse(0), null);

  const qDec = computeInverse('x^2 - 4*x + 5', { range: [-4, 2] });
  assert.equal(qDec.isOneToOne, true);
  assert.equal(qDec.direction, 'decreasing');
  assert.equal(qDec.evaluateInverse(5), 0);

  // Odd powers including negative domain for x^5!
  const c3 = computeInverse('x^3', { range: [-2, 2] });
  assert.equal(c3.isMonotonic, true);
  assert.ok(Math.abs((c3.evaluateInverse(-8) ?? NaN) + 2) < 1e-9);

  const c5 = computeInverse('x^5');
  assert.equal(c5.isExact, true);
  assert.equal(c5.isOneToOne, true);
  assert.ok(Math.abs((c5.evaluateInverse(-32) ?? NaN) + 2) < 1e-9);
  assert.ok(Math.abs((c5.evaluateInverse(32) ?? NaN) - 2) < 1e-9);

  // Radical onion function
  const radInv = computeInverse('2*sqrt(x - 1) + 3');
  assert.equal(radInv.isExact, true);
  assert.equal(radInv.isOneToOne, true);
  assert.equal(radInv.inverseDomain?.notation, '[3, +∞)');
  assert.equal(radInv.evaluateInverse(2), null);
  assert.equal(radInv.evaluateInverse(7), 5);

  // Constant & pole-crossing numeric callback rejected
  const constInv = computeInverse(createFunction('5'));
  assert.equal(constInv.isOneToOne, false);
  assert.equal(constInv.isMonotonic, false);
  assert.equal(constInv.direction, 'non-monotonic');

  const poleCb = computeInverse((x) => 1 / x, { range: [-1, 1] });
  assert.equal(poleCb.isOneToOne, false);
  assert.equal(poleCb.isMonotonic, false);
});

test('Wave 8 STT 31 & 32 createTransform: reflections, translations, scaling, affine & pipelines', () => {
  const base = createFunction('x^2', { id: 'w8BaseParab', domain: [-1, 3] });

  const translated = createTransform(base, { kind: 'translate', dx: 2, dy: -3 });
  assert.ok(translated.expr?.includes('-'));
  assert.deepEqual(translated.domain, [1, 5]);
  assert.equal(translated.evaluate(2), -3);
  assert.equal(translated.evaluate(4), 1);

  const refX = createTransform(base, 'reflectX');
  assert.equal(refX.evaluate(2), -4);
  assert.deepEqual(refX.domain, [-1, 3]);

  const refY = createTransform(base, 'reflectY');
  assert.deepEqual(refY.domain, [-3, 1]);

  const refO = createTransform('2*x + 1', 'reflectOrigin');
  // -f(-x) = -(2(-x) + 1) = 2x - 1
  assert.equal(refO.evaluate(3), 5);

  const scaled = createTransform('sqrt(x)', { kind: 'scale', kx: 2, ky: 3 });
  assert.ok(Math.abs(scaled.evaluate(2) - 6) < 1e-12);
  const scaledWithDom = createTransform(createFunction('sqrt(x)', { domain: [0, 4] }), {
    kind: 'scale',
    kx: 2,
    ky: 3,
  });
  assert.deepEqual(scaledWithDom.domain, [0, 2]);

  const affine = createTransform('x^2', {
    kind: 'affine',
    xScale: 2,
    xShift: -1,
    yScale: -1,
    yShift: 4,
    wrapAbs: 'absY',
  });
  // |( -(2*2 - 1)^2 ) + 4| = | -9 + 4 | = 5
  assert.equal(affine.evaluate(2), 5);

  const pipeline = createTransform('x^2', [{ kind: 'translate', dx: 1, dy: -4 }, 'absY']);
  assert.equal(pipeline.evaluate(1), 4);
  assert.equal(pipeline.evaluate(3), 0);
  const pipeRange = computeRange(pipeline);
  assert.equal(pipeRange.min?.exact, '0');
  assert.equal(pipeRange.notation, '[0, +∞)');

  // Validation errors
  assert.throws(
    () => createTransform('x^2', []),
    (err) => isFastCalcError(err) && err.code === 'INVALID_INPUT',
  );
  assert.throws(
    () => createTransform('x^2', { kind: 'scale', kx: 0 }),
    (err) => isFastCalcError(err) && err.code === 'INVALID_INPUT',
  );
  assert.throws(
    () => createTransform('x^2', { kind: 'affine', xScale: 0 }),
    (err) => isFastCalcError(err) && err.code === 'INVALID_INPUT',
  );
  assert.throws(
    () => createTransform('x^2', 'absY', { unknownOpt: true } as never),
    (err) => isFastCalcError(err) && err.code === 'INVALID_OPTION',
  );
});
