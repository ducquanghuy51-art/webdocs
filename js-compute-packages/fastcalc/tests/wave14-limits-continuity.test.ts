import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeLimit,
  computeContinuity,
  computeSequenceLimit,
  computeIntervalContinuity,
  verifyIntermediateValue,
  createFunction,
  createPiecewise,
  createSequence,
  isFastCalcError,
} from '../src/index.js';

function assertClose(actual: number | null, expected: number, eps = 1e-4, msg?: string): void {
  assert.ok(
    actual !== null && Number.isFinite(actual) && Math.abs(actual - expected) <= eps,
    msg ?? `Expected ${actual} to be within ${eps} of ${expected}`,
  );
}

test('Wave 14 STT 49 computeSequenceLimit: rational, radical, exponential, (1+a/n)^(bn) & AP/GP', () => {
  const r1 = computeSequenceLimit('(2*n^2 + 3*n - 1) / (5*n^2 + 4)');
  assert.equal(r1.status, 'finite');
  assert.equal(r1.exists, true);
  assert.equal(r1.method, 'symbolic');
  assertClose(r1.value, 2 / 5, 1e-10);
  assert.equal(r1.exactValue?.exact, '2/5');
  assert.ok(Object.isFrozen(r1));

  // Radical difference sqrt(n^2 + 3n) - n -> 3/2
  const r2 = computeSequenceLimit('sqrt(n^2 + 3*n) - n');
  assert.equal(r2.status, 'finite');
  assert.equal(r2.exists, true);
  assertClose(r2.value, 1.5, 1e-8);

  // Exponential dominant ratio (3^n + 2*4^n) / (4^(n+1) - 5*2^n) -> 2/4 = 1/2
  const r3 = computeSequenceLimit('(3^n + 2*4^n) / (4^(n+1) - 5*2^n)');
  assert.equal(r3.status, 'finite');
  assert.equal(r3.exists, true);
  assertClose(r3.value, 0.5, 1e-8);

  // Euler form (1 + 2/n)^(3*n) -> e^6
  const r4 = computeSequenceLimit('(1 + 2/n)^(3*n)');
  assert.equal(r4.status, 'finite');
  assert.equal(r4.exists, true);
  assertClose(r4.value, Math.exp(6), 1e-6);

  // AP and GP closed sequence entities
  const ap = createSequence({ kind: 'arithmetic', firstTerm: 2, diff: 3 });
  const rAp = computeSequenceLimit(ap);
  assert.equal(rAp.status, 'infinite');
  assert.equal(rAp.exists, false);
  assert.equal(rAp.value, Infinity);

  const apConst = createSequence({ kind: 'arithmetic', firstTerm: 5, diff: 0 });
  const rApConst = computeSequenceLimit(apConst);
  assert.equal(rApConst.status, 'finite');
  assertClose(rApConst.value, 5, 1e-12);

  const gpConv = createSequence({ kind: 'geometric', firstTerm: 4, ratio: -0.5 });
  const rGpConv = computeSequenceLimit(gpConv);
  assert.equal(rGpConv.status, 'finite');
  assertClose(rGpConv.value, 0, 1e-12);

  const gpOsc = createSequence({ kind: 'geometric', firstTerm: 1, ratio: -1 });
  const rGpOsc = computeSequenceLimit(gpOsc);
  assert.equal(rGpOsc.status, 'oscillating');
  assert.equal(rGpOsc.exists, false);
  assert.equal(rGpOsc.value, null);
});

test('Wave 14 STT 49 computeSequenceLimit: discrete alternation, squeeze, recurrence & callbacks', () => {
  // (-1)^n oscillates, (-1)^n / n -> 0, cos(pi*n) oscillates, sin(pi*n) -> 0
  const osc = computeSequenceLimit('(-1)^n');
  assert.equal(osc.status, 'oscillating');
  assert.equal(osc.exists, false);

  const altSqueeze = computeSequenceLimit('(-1)^n / n');
  assert.equal(altSqueeze.status, 'finite');
  assert.equal(altSqueeze.exists, true);
  assertClose(altSqueeze.value, 0, 1e-12);

  const cosPiN = computeSequenceLimit('cos(pi * n)');
  assert.equal(cosPiN.status, 'oscillating');

  const sinPiN = computeSequenceLimit('sin(pi * n)');
  assert.equal(sinPiN.status, 'finite');
  assertClose(sinPiN.value, 0, 1e-12);

  const sinOverN = computeSequenceLimit('sin(n) / n');
  assert.equal(sinOverN.status, 'finite');
  assertClose(sinOverN.value, 0, 1e-12);

  // Recurrence u_1 = 1, u_{n+1} = sqrt(2 + u_n) -> 2
  const rec = createSequence({
    recurrence: (prev) => Math.sqrt(2 + prev[prev.length - 1]!),
    initial: [1],
  });
  const rRec = computeSequenceLimit(rec);
  assert.equal(rRec.status, 'finite');
  assert.equal(rRec.exists, true);
  assertClose(rRec.value, 2, 1e-6);

  // Linear recurrence u_{n+1} = 0.5*u_n + 3, u_1 = 0 -> 6
  const linRec = createSequence({ recurrence: '0.5*u + 3', initial: [0] });
  const rLinRec = computeSequenceLimit(linRec);
  assert.equal(rLinRec.status, 'finite');
  assertClose(rLinRec.value, 6, 1e-7);

  // Callback sequence
  const cbOsc = computeSequenceLimit((n) => (n % 2 === 0 ? 1 : -1));
  assert.equal(cbOsc.status, 'oscillating');

  const cbConv = computeSequenceLimit((n) => (3 * n + 1) / (n + 2));
  assert.equal(cbConv.status, 'finite');
  assertClose(cbConv.value, 3, 1e-4);

  // 0*inf and radical quotient normalization at n -> +Infinity
  const nRadDiff = computeSequenceLimit('n * (sqrt(n^2 + 1) - n)');
  assert.equal(nRadDiff.status, 'finite');
  assert.equal(nRadDiff.method, 'symbolic');
  assert.equal(nRadDiff.exactValue?.exact, '1/2');
  assertClose(nRadDiff.value, 0.5, 1e-10);

  const nSinInv = computeSequenceLimit('n * sin(1/n)');
  assert.equal(nSinInv.status, 'finite');
  assert.equal(nSinInv.method, 'symbolic');
  assertClose(nSinInv.value, 1, 1e-10);

  const radQuot = computeSequenceLimit('(sqrt(4*n^2 + 1) - n) / (2*n + 1)');
  assert.equal(radQuot.status, 'finite');
  assert.equal(radQuot.method, 'symbolic');
  assert.equal(radQuot.exactValue?.exact, '1/2');
  assertClose(radQuot.value, 0.5, 1e-10);
});

test('Wave 14 STT 50 & 52 computeLimit: point limits, 0/0 radicals, trig, oscillation & squeeze', () => {
  // Rational cancellation (x^2 - 4)/(x - 2) -> 4
  const c1 = computeLimit('(x^2 - 4)/(x - 2)', { at: 2 });
  assert.equal(c1.exists, true);
  assert.equal(c1.status, 'finite');
  assert.equal(c1.method, 'symbolic');
  assertClose(c1.value, 4, 1e-10);
  assert.equal(c1.exactValue?.exact, '4');

  // Sqrt 0/0 without cancellation: (sqrt(x+3) - 2)/(x - 1) at 1 -> 1/4
  const c2 = computeLimit('(sqrt(x + 3) - 2)/(x - 1)', { at: 1 });
  assert.equal(c2.exists, true);
  assertClose(c2.value, 0.25, 1e-9);
  assert.equal(c2.indeterminateForm, '0/0');

  // Cbrt 0/0: (cbrt(x + 7) - 2)/(x - 1) at 1 -> 1/12
  const c3 = computeLimit('(cbrt(x + 7) - 2)/(x - 1)', { at: 1 });
  assert.equal(c3.exists, true);
  assertClose(c3.value, 1 / 12, 1e-8);

  // Higher-order L'Hopital: (x - sin(x))/x^3 at 0 -> 1/6
  const c4 = computeLimit('(x - sin(x)) / x^3', { at: 0 });
  assert.equal(c4.exists, true);
  assertClose(c4.value, 1 / 6, 1e-8);

  // (1 - cos(x))/x^2 at 0 -> 1/2
  const c5 = computeLimit('(1 - cos(x)) / x^2', { at: 0 });
  assert.equal(c5.exists, true);
  assertClose(c5.value, 0.5, 1e-8);

  // One-sided poles and radical domains
  const invLeft = computeLimit('1/x', { at: 0, direction: 'left' });
  assert.equal(invLeft.status, 'infinite');
  assert.equal(invLeft.value, -Infinity);

  const invBoth = computeLimit('1/x', { at: 0 });
  assert.equal(invBoth.exists, false);
  assert.equal(invBoth.value, null);
  assert.equal(invBoth.left, -Infinity);
  assert.equal(invBoth.right, Infinity);

  const sqrtRight = computeLimit('sqrt(x - 2)', { at: 2, direction: 'right' });
  assert.equal(sqrtRight.exists, true);
  assertClose(sqrtRight.value, 0, 1e-10);

  const sqrtLeft = computeLimit('sqrt(x - 2)', { at: 2, direction: 'left' });
  assert.equal(sqrtLeft.exists, false);
  assert.equal(sqrtLeft.value, null);

  // Oscillation & Squeeze theorem
  const oscZero = computeLimit('sin(1/x)', { at: 0 });
  assert.equal(oscZero.exists, false);
  assert.equal(oscZero.status, 'oscillating');

  const squeezeZero = computeLimit('x * sin(1/x)', { at: 0 });
  assert.equal(squeezeZero.exists, true);
  assert.equal(squeezeZero.status, 'finite');
  assertClose(squeezeZero.value, 0, 1e-10);

  // Piecewise support
  const pw = createPiecewise([
    { condition: (x) => x < 1, expr: 'x^2 + 1' },
    { condition: (x) => x >= 1, expr: '3*x - 1' },
  ]);
  const cPw = computeLimit(pw, { at: 1 });
  assert.equal(cPw.exists, true);
  assertClose(cPw.value, 2, 1e-8);

  // Symbolic one-sided abs() resolution
  const absRight = computeLimit('abs(x - 2)/(x - 2)', { at: 2, direction: 'right' });
  assert.equal(absRight.exists, true);
  assert.equal(absRight.method, 'symbolic');
  assert.equal(absRight.exactValue?.exact, '1');
  const absLeft = computeLimit('abs(x - 2)/(x - 2)', { at: 2, direction: 'left' });
  assert.equal(absLeft.exists, true);
  assert.equal(absLeft.method, 'symbolic');
  assert.equal(absLeft.exactValue?.exact, '-1');
  const absBoth = computeLimit('abs(x - 2)/(x - 2)', { at: 2 });
  assert.equal(absBoth.exists, false);
  assert.equal(absBoth.status, 'does-not-exist');
  assert.equal(absBoth.left, -1);
  assert.equal(absBoth.right, 1);
});

test('Wave 14 STT 51 & 52 computeLimit: infinity, growth dominance & all 7 indeterminate forms', () => {
  // Exponential vs high power: exp(x) / x^100 at +Infinity -> +Infinity
  const infExp = computeLimit('exp(x) / x^100', { at: Infinity });
  assert.equal(infExp.status, 'infinite');
  assert.equal(infExp.value, Infinity);
  assert.equal(infExp.method, 'asymptotic');

  // Poly / Exp at +Infinity -> 0
  const zeroExp = computeLimit('x^50 / exp(x)', { at: Infinity });
  assert.equal(zeroExp.exists, true);
  assertClose(zeroExp.value, 0, 1e-12);

  // Log power vs linear: ln(x)^5 / x at +Infinity -> 0
  const logZero = computeLimit('ln(x)^5 / x', { at: Infinity });
  assert.equal(logZero.exists, true);
  assertClose(logZero.value, 0, 1e-12);

  // Slow diverging ln(ln(x)) -> +Infinity
  const slowLog = computeLimit('ln(ln(x))', { at: Infinity });
  assert.equal(slowLog.status, 'infinite');
  assert.equal(slowLog.value, Infinity);

  // atan at ±Infinity -> ±pi/2
  const atanInf = computeLimit('atan(x)', { at: Infinity });
  assertClose(atanInf.value, Math.PI / 2, 1e-10);
  const atanNegInf = computeLimit('atan(x)', { at: -Infinity });
  assertClose(atanNegInf.value, -Math.PI / 2, 1e-10);

  // Sign tracking for sqrt at -Infinity: sqrt(4*x^2 + 3*x) + 2*x at -Infinity -> -3/4
  const radNegInf = computeLimit('sqrt(4*x^2 + 3*x) + 2*x', { at: -Infinity });
  assert.equal(radNegInf.exists, true);
  assertClose(radNegInf.value, -0.75, 1e-8);

  const radQuotNegInf = computeLimit('(sqrt(x^2 + 1) - x)/(x + 1)', { at: -Infinity });
  assert.equal(radQuotNegInf.exists, true);
  assert.equal(radQuotNegInf.method, 'symbolic');
  assert.equal(radQuotNegInf.exactValue?.exact, '-2');
  assertClose(radQuotNegInf.value, -2, 1e-10);

  // 0 * inf: x * ln(x) as x -> 0+ -> 0
  const zeroTimesInf = computeLimit('x * ln(x)', { at: 0, direction: 'right' });
  assert.equal(zeroTimesInf.exists, true);
  assertClose(zeroTimesInf.value, 0, 1e-9);
  assert.equal(zeroTimesInf.indeterminateForm, '0*inf');

  // inf - inf: 1/sin(x) - 1/x at 0 -> 0
  const infMinusInf = computeLimit('1/sin(x) - 1/x', { at: 0 });
  assert.equal(infMinusInf.exists, true);
  assertClose(infMinusInf.value, 0, 1e-8);

  // 1^inf: (1 + 3/x)^(2*x) at +Infinity -> e^6 and cos(x)^(1/x^2) at 0 -> e^(-1/2)
  const oneInf1 = computeLimit('(1 + 3/x)^(2*x)', { at: Infinity });
  assert.equal(oneInf1.exists, true);
  assertClose(oneInf1.value, Math.exp(6), 1e-6);
  assert.equal(oneInf1.indeterminateForm, '1^inf');

  const oneInf2 = computeLimit('cos(x)^(1/x^2)', { at: 0 });
  assert.equal(oneInf2.exists, true);
  assertClose(oneInf2.value, Math.exp(-0.5), 1e-6);

  // 0^0: x^x as x -> 0+ -> 1, and undefined from left
  const zeroZeroR = computeLimit('x^x', { at: 0, direction: 'right' });
  assert.equal(zeroZeroR.exists, true);
  assertClose(zeroZeroR.value, 1, 1e-8);
  assert.equal(zeroZeroR.indeterminateForm, '0^0');

  const zeroZeroL = computeLimit('x^x', { at: 0, direction: 'left' });
  assert.equal(zeroZeroL.exists, false);

  // inf^0: x^(1/x) as x -> +Infinity -> 1
  const infZero = computeLimit('x^(1/x)', { at: Infinity });
  assert.equal(infZero.exists, true);
  assertClose(infZero.value, 1, 1e-8);
  assert.equal(infZero.indeterminateForm, 'inf^0');
});

test('Wave 14 STT 53 & 54 computeContinuity, computeIntervalContinuity & verifyIntermediateValue', () => {
  // Single point continuity
  const contPoly = computeContinuity(createFunction('x^2 - 1'), { at: 2 });
  assert.equal(contPoly.continuous, true);
  assert.equal(contPoly.discontinuityType, 'none');

  // Rational removable hole vs pole on interval [0, 2]
  const ivHole = computeIntervalContinuity('(x^2 - 1)/(x - 1)', { range: [0, 2] });
  assert.equal(ivHole.continuous, false);
  assert.equal(ivHole.discontinuities.length, 1);
  assertClose(ivHole.discontinuities[0]!.at, 1, 1e-8);
  assert.equal(ivHole.discontinuities[0]!.type, 'removable');
  assert.equal(ivHole.continuousIntervals.contains(0.5), true);
  assert.equal(ivHole.continuousIntervals.contains(1), false);
  assert.ok(Object.isFrozen(ivHole));

  // tan(x) on [0, pi] -> infinite discontinuity at pi/2
  const ivTan = computeIntervalContinuity('tan(x)', { range: [0, Math.PI] });
  assert.equal(ivTan.continuous, false);
  assert.ok(ivTan.discontinuities.some((d) => Math.abs(d.at - Math.PI / 2) < 1e-5 && d.type === 'infinite'));

  // floor(x) on [0.2, 2.5] -> jump discontinuities at 1 and 2
  const ivFloor = computeIntervalContinuity('floor(x)', { range: [0.2, 2.5] });
  assert.equal(ivFloor.continuous, false);
  assert.equal(ivFloor.discontinuities.length, 2);
  assert.equal(ivFloor.discontinuities[0]!.type, 'jump');

  // sqrt(x) continuous on [0, 4] via right-continuity at x=0, discontinuous on [-1, 4]
  const ivSqrtOk = computeIntervalContinuity('sqrt(x)', { range: [0, 4] });
  assert.equal(ivSqrtOk.continuous, true);
  assertClose(ivSqrtOk.leftEndpointRightLimit, 0, 1e-8);

  const ivSqrtBad = computeIntervalContinuity('sqrt(x)', { range: [-1, 4] });
  assert.equal(ivSqrtBad.continuous, false);
  assert.equal(ivSqrtBad.isDefinedOnInterval, false);

  // Piecewise gluing: continuous vs jump
  const pwContinuous = createPiecewise([
    { condition: (x) => x < 1, expr: '2*x' },
    { condition: (x) => x >= 1, expr: 'x + 1' },
  ]);
  assert.equal(computeIntervalContinuity(pwContinuous, { range: [0, 2] }).continuous, true);

  const pwJump = createPiecewise([
    { condition: (x) => x < 1, expr: '2*x' },
    { condition: (x) => x >= 1, expr: 'x + 5' },
  ]);
  const ivPwJump = computeIntervalContinuity(pwJump, { range: [0, 2] });
  assert.equal(ivPwJump.continuous, false);
  assert.equal(ivPwJump.discontinuities[0]!.type, 'jump');

  // Bolzano-Cauchy / Intermediate Value Theorem
  const ivt1 = verifyIntermediateValue('x^3 - 3*x + 1', { range: [0, 1] });
  assert.equal(ivt1.continuousOnClosedInterval, true);
  assert.equal(ivt1.signChangeGuaranteed, true);
  assert.equal(ivt1.holds, true);
  assert.equal(ivt1.hasSolution, true);
  assert.ok(ivt1.witnesses.length >= 1);
  assertClose(ivt1.witnesses[0]!, 0.34729635, 1e-5);
  assert.ok(Object.isFrozen(ivt1));

  // f(x) = g(x): cos(x) = x on [0, 1]
  const ivtCos = verifyIntermediateValue('cos(x)', { range: [0, 1], rhs: 'x' });
  assert.equal(ivtCos.holds, true);
  assertClose(ivtCos.witnesses[0]!, 0.73908513, 1e-5);

  // Discontinuous function should NOT claim IVT holds even when f(0)*f(2) < 0
  const ivtDiscont = verifyIntermediateValue('1/(x - 1)', { range: [0, 2] });
  assert.equal(ivtDiscont.continuousOnClosedInterval, false);
  assert.equal(ivtDiscont.holds, false);
});

test('Wave 14 validation & error codes', () => {
  assert.throws(
    () => computeSequenceLimit('1/n', { bogus: true } as never),
    (err) => isFastCalcError(err) && err.code === 'INVALID_OPTION',
  );
  assert.throws(
    () => computeIntervalContinuity('x', { range: [2, 2] }),
    (err) => isFastCalcError(err) && err.code === 'INVALID_INPUT',
  );
  assert.throws(
    () => verifyIntermediateValue('x', { range: [0, 1], targetValue: 0, rhs: 'x' }),
    (err) => isFastCalcError(err) && err.code === 'INVALID_OPTION',
  );
});
