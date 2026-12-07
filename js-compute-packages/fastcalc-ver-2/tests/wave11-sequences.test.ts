import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createContext,
  createSequence,
  computeSequenceAnalysis,
  computeProgression,
  evaluateAst,
  parseExpression,
  isFastCalcError,
} from '../src/index.js';

const approx = (a: number, b: number, eps = 1e-7, msg?: string) => {
  assert.ok(Math.abs(a - b) <= eps, msg ?? `Expected ${a} ≈ ${b} (eps=${eps})`);
};

test('Wave 11 STT 44: createSequence explicit expressions, exact BigRat, callbacks, custom index & context registration', () => {
  // Rational explicit sequence
  const ratSeq = createSequence('(2*n + 1)/(n + 1)');
  assert.equal(ratSeq.kind, 'sequence');
  assert.equal(ratSeq.mode, 'explicit');
  assert.equal(ratSeq.startIndex, 1);
  assert.equal(ratSeq.termExact(1).exact, '3/2');
  assert.equal(ratSeq.termExact(2).exact, '5/3');
  assert.equal(ratSeq.termExact(3).exact, '7/4');
  assert.deepEqual(
    ratSeq.termsExact(4).map((t) => t.exact),
    ['3/2', '5/3', '7/4', '9/5'],
  );
  // S3 = 3/2 + 5/3 + 7/4 = (18 + 20 + 21)/12 = 59/12
  assert.equal(ratSeq.partialSumExact(3).exact, '59/12');
  approx(ratSeq.partialSum(3), 59 / 12, 1e-10);

  // Sliced terms & startIndex: 0 & custom variable k
  const customSeq = createSequence('k^2 + 1', { startIndex: 0, variable: 'k' });
  assert.equal(customSeq.variable, 'k');
  assert.deepEqual(customSeq.terms(4), [1, 2, 5, 10]);
  assert.deepEqual(customSeq.terms(3, 2), [5, 10, 17]);
  assert.equal(customSeq.partialSum(3, 1), 2 + 5 + 10);

  // Callback sequence + context registration
  const ctx = createContext();
  const cbSeq = createSequence((n) => n * n, { id: 'squares', context: ctx });
  assert.equal(ctx.has('squares'), true);
  assert.deepEqual(cbSeq.terms(5), [1, 4, 9, 16, 25]);
  assert.equal(cbSeq.partialSum(4), 30);

  // Shorthand AP & GP specs inside createSequence
  const apSeq = createSequence({ kind: 'arithmetic', firstTerm: '1/2', diff: '3/2' });
  assert.deepEqual(
    apSeq.termsExact(4).map((t) => t.exact),
    ['1/2', '2', '7/2', '5'],
  );
  const gpSeq = createSequence({ kind: 'geometric', firstTerm: 3, ratio: '-1/2' });
  assert.deepEqual(
    gpSeq.termsExact(4).map((t) => t.exact),
    ['3', '-3/2', '3/4', '-3/8'],
  );
});

test('Wave 11 STT 45: order-1..k recurrences, index conventions, BigInt safety, and closed-form Binet extraction', () => {
  // Order-1 affine recurrence: u1 = 1, u_{n+1} = 2*u_n + 3 => 1, 5, 13, 29, 61
  const affine = createSequence({ recurrence: '2*u + 3', initial: [1] });
  assert.equal(affine.mode, 'recurrence');
  assert.equal(affine.order, 1);
  assert.deepEqual(
    affine.termsExact(5).map((t) => t.exact),
    ['1', '5', '13', '29', '61'],
  );
  assert.ok(affine.generalTermExpr !== null);
  const affineAst = parseExpression(affine.generalTermExpr!);
  for (let n = 1; n <= 6; n += 1) {
    approx(evaluateAst(affineAst, { n }), affine.term(n), 1e-8);
  }

  // Non-autonomous recurrence with 'prev' vs 'target' index conventions
  const recPrev = createSequence({ recurrence: 'u + 2*n', initial: [1], indexConvention: 'prev' });
  // u1=1; u2 = u1 + 2*1 = 3; u3 = u2 + 2*2 = 7; u4 = u3 + 2*3 = 13
  assert.deepEqual(recPrev.terms(4), [1, 3, 7, 13]);

  const recTarget = createSequence({ recurrence: 'u + 2*n', initial: [1], indexConvention: 'target' });
  // u1=1; u2 = u1 + 2*2 = 5; u3 = u2 + 2*3 = 11; u4 = u3 + 2*4 = 19
  assert.deepEqual(recTarget.terms(4), [1, 5, 11, 19]);

  // Order-2 Fibonacci + quadratic surd Binet closed form
  const fib = createSequence({ recurrence: 'u1 + u2', initial: [1, 1] });
  assert.equal(fib.order, 2);
  assert.deepEqual(fib.terms(8), [1, 1, 2, 3, 5, 8, 13, 21]);
  assert.ok(fib.generalTermExpr !== null);
  const fibAst = parseExpression(fib.generalTermExpr!);
  for (let n = 1; n <= 10; n += 1) {
    approx(evaluateAst(fibAst, { n }), fib.term(n), 1e-6);
  }

  // Order-2 rational roots recurrence: u_{n+2} = 5*u_{n+1} - 6*u_n, u1 = 1, u2 = 5 -> u_n = 3^n - 2^n (shifted)
  const ratRec = createSequence({ recurrence: '5*u1 - 6*u2', initial: [1, 5] });
  // n=1:1, n=2:5, n=3:19, n=4:65, n=5:211
  assert.deepEqual(ratRec.terms(5), [1, 5, 19, 65, 211]);
  assert.ok(ratRec.generalTermExpr !== null);
  const ratRecAst = parseExpression(ratRec.generalTermExpr!);
  for (let n = 1; n <= 6; n += 1) {
    approx(evaluateAst(ratRecAst, { n }), ratRec.term(n), 1e-7);
  }

  // Quadratic growth recurrence stays within finite IEEE double up to n=10 and throws COMPUTATION_FAILED on overflow
  const quadRec = createSequence({ recurrence: 'u^2 + 1', initial: [1] });
  assert.deepEqual(quadRec.terms(5), [1, 2, 5, 26, 677]);
  assert.ok(Number.isFinite(quadRec.term(10)));
  assert.throws(
    () => quadRec.term(12),
    (e: unknown) => isFastCalcError(e) && e.code === 'COMPUTATION_FAILED',
  );

  // Bounded rational recurrence converging to sqrt(2): u1 = 1, u_{n+1} = (u_n + 2)/(u_n + 1)
  const cfRec = createSequence({ recurrence: '(u + 2)/(u + 1)', initial: [1] });
  assert.deepEqual(
    cfRec.termsExact(4).map((t) => t.exact),
    ['1', '3/2', '7/5', '17/12'],
  );
  approx(cfRec.term(25), Math.SQRT2, 1e-10);
});

test('Wave 11 STT 46: computeSequenceAnalysis monotonicity, boundedness, symbolic proof, and AP/GP detection', () => {
  // Bounded rational strictly increasing sequence (2n+1)/(n+1)
  const rat = computeSequenceAnalysis('(2*n + 1)/(n + 1)');
  assert.equal(rat.monotonicity, 'strictly-increasing');
  assert.equal(rat.isStrictlyIncreasing, true);
  assert.equal(rat.isMonotonic, true);
  assert.equal(rat.monotonicityProof, 'symbolic');
  assert.equal(rat.isBounded, true);
  assert.equal(rat.boundedBelow, true);
  assert.equal(rat.boundedAbove, true);
  assert.equal(rat.boundednessProof, 'symbolic');
  assert.equal(rat.lowerBound?.exact, '3/2');
  assert.equal(rat.upperBound?.exact, '2');
  assert.equal(rat.convergenceHint, 'convergent');

  // Arithmetic sequence 3*n - 2
  const ap = computeSequenceAnalysis('3*n - 2');
  assert.equal(ap.isArithmetic, true);
  assert.equal(ap.arithmeticDiff?.exact, '3');
  assert.equal(ap.isGeometric, false);
  assert.equal(ap.monotonicity, 'strictly-increasing');
  assert.equal(ap.boundedBelow, true);
  assert.equal(ap.boundedAbove, false);
  assert.equal(ap.isBounded, false);
  assert.equal(ap.lowerBound?.exact, '1');
  assert.equal(ap.convergenceHint, 'divergent-pos-inf');

  // Geometric sequence 2*(1/3)^(n-1)
  const gp = computeSequenceAnalysis('2*(1/3)^(n - 1)');
  assert.equal(gp.isGeometric, true);
  assert.equal(gp.geometricRatio?.exact, '1/3');
  assert.equal(gp.monotonicity, 'strictly-decreasing');
  assert.equal(gp.isStrictlyDecreasing, true);
  assert.equal(gp.isBounded, true);
  assert.equal(gp.upperBound?.exact, '2');
  assert.equal(gp.lowerBound?.exact, '0');
  assert.equal(gp.convergenceHint, 'convergent');

  // Oscillating (-1)^n vs convergent alternating (-1)^n / n
  const osc = computeSequenceAnalysis('(-1)^n');
  assert.equal(osc.monotonicity, 'alternating');
  assert.equal(osc.isBounded, true);
  assert.equal(osc.convergenceHint, 'oscillating');

  const altConv = computeSequenceAnalysis('(-1)^n / n');
  assert.equal(altConv.monotonicity, 'alternating');
  assert.equal(altConv.isBounded, true);
  assert.equal(altConv.convergenceHint, 'convergent');

  // Non-monotonic quadratic n^2 - 5*n + 6
  const quad = computeSequenceAnalysis('n^2 - 5*n + 6');
  assert.equal(quad.monotonicity, 'non-monotonic');
  assert.equal(quad.isMonotonic, false);
  assert.equal(quad.boundedBelow, true);
  assert.equal(quad.boundedAbove, false);

  // Recurrence passed directly to computeSequenceAnalysis
  const fromRec = computeSequenceAnalysis({ recurrence: 'u + 4', initial: [2] });
  assert.equal(fromRec.isArithmetic, true);
  assert.equal(fromRec.arithmeticDiff?.exact, '4');
  assert.equal(fromRec.monotonicity, 'strictly-increasing');
});

test('Wave 11 STT 47 & 48: computeProgression forward & inverse solving for AP, GP, surds, and infinite series', () => {
  // Forward AP: u1 = 3, d = 4, n = 10 => u10 = 39, S10 = 210
  const apFwd = computeProgression({ type: 'arithmetic', u1: 3, d: 4, n: 10 });
  assert.equal(apFwd.kind, 'progression-solution');
  assert.equal(apFwd.type, 'arithmetic');
  assert.equal(apFwd.u1.exact, '3');
  assert.equal(apFwd.step.exact, '4');
  assert.equal(apFwd.termAtN?.exact, '39');
  assert.equal(apFwd.sumAtN?.exact, '210');

  // Inverse AP from two terms: u3 = 7, u7 = 19 => d = 3, u1 = 1
  const apTwoTerms = computeProgression({ type: 'arithmetic', terms: [[3, 7], [7, 19]] });
  assert.equal(apTwoTerms.u1.exact, '1');
  assert.equal(apTwoTerms.step.exact, '3');

  // Inverse AP from u1 = 1/2, S4 = 8 => 4*(1/2) + 6*d = 8 => d = 1
  const apSumClue = computeProgression({ type: 'arithmetic', u1: '1/2', sumAt: [4, 8] });
  assert.equal(apSumClue.u1.exact, '1/2');
  assert.equal(apSumClue.step.exact, '1');

  // Forward GP: u1 = 2, q = 3, n = 5 => u5 = 162, S5 = 242
  const gpFwd = computeProgression({ type: 'geometric', u1: 2, q: 3, n: 5 });
  assert.equal(gpFwd.termAtN?.exact, '162');
  assert.equal(gpFwd.sumAtN?.exact, '242');
  assert.equal(gpFwd.isInfiniteConvergent, false);
  assert.equal(gpFwd.infiniteSum, null);

  // Inverse GP from u2 = 6, u4 = 54 => 2 branches: q = 3 (u1 = 2) and q = -3 (u1 = -2)
  const gpTwoBranches = computeProgression({ type: 'geometric', terms: [[2, 6], [4, 54]], n: 5 });
  assert.equal(gpTwoBranches.branchCount, 2);
  assert.equal(gpTwoBranches.branches[0]!.step.exact, '3');
  assert.equal(gpTwoBranches.branches[0]!.u1.exact, '2');
  assert.equal(gpTwoBranches.branches[1]!.step.exact, '-3');
  assert.equal(gpTwoBranches.branches[1]!.u1.exact, '-2');

  // positiveRatioOnly filter keeps only q > 0
  const gpPos = computeProgression({
    type: 'geometric',
    terms: [[2, 6], [4, 54]],
    positiveRatioOnly: true,
  });
  assert.equal(gpPos.branchCount, 1);
  assert.equal(gpPos.step.exact, '3');

  // Exact quadratic surd GP: u1 = 3, u3 = 6 => q = +-sqrt(2)
  const gpSurd = computeProgression({ type: 'geometric', terms: [[1, 3], [3, 6]] });
  assert.equal(gpSurd.branchCount, 2);
  approx(gpSurd.branches[0]!.step.value, Math.SQRT2, 1e-8);
  assert.ok(gpSurd.branches[0]!.step.isExact);
  approx(gpSurd.branches[0]!.term(4), 6 * Math.SQRT2, 1e-8);

  // Inverse GP from u1 = 2, S4 = 30 => 2(1 + q + q^2 + q^3) = 30 => q = 2
  const gpFromSum = computeProgression({ type: 'geometric', u1: 2, Sn: 30, n: 4 });
  assert.ok(gpFromSum.branches.some((b) => b.step.exact === '2'));

  // Infinite convergent GP (CSN lùi vô hạn)
  const infPos = computeProgression({ type: 'geometric', u1: '3/2', q: '1/3' });
  assert.equal(infPos.isInfiniteConvergent, true);
  assert.equal(infPos.infiniteSum?.exact, '9/4');

  const infAlt = computeProgression({ type: 'geometric', u1: 4, q: '-1/2' });
  assert.equal(infAlt.isInfiniteConvergent, true);
  assert.equal(infAlt.infiniteSum?.exact, '8/3');
});

test('Wave 11 error validation and AbortSignal handling', () => {
  assert.throws(
    () => createSequence(''),
    (e: unknown) => isFastCalcError(e) && e.code === 'PARSE_ERROR',
  );
  assert.throws(
    () => createSequence({ recurrence: '2*u + 1', initial: [] }),
    (e: unknown) => isFastCalcError(e) && e.code === 'INVALID_INPUT',
  );
  assert.throws(
    () => computeProgression({ type: 'arithmetic', u1: 2 }),
    (e: unknown) => isFastCalcError(e) && e.code === 'MISSING_FIELD',
  );
  assert.throws(
    () => computeProgression({ type: 'arithmetic', terms: [[1, 2], [2, 5], [3, 99]] }),
    (e: unknown) => isFastCalcError(e) && e.code === 'COMPUTATION_FAILED',
  );
  assert.throws(
    () => computeProgression({ type: 'geometric', terms: [[1, 0], [3, 5]] }),
    (e: unknown) => isFastCalcError(e) && e.code === 'COMPUTATION_FAILED',
  );

  const ac = new AbortController();
  ac.abort();
  assert.throws(
    () => computeSequenceAnalysis('n + 1', { signal: ac.signal }),
    (e: unknown) => isFastCalcError(e) && e.code === 'ABORTED',
  );
  assert.throws(
    () => computeProgression({ type: 'arithmetic', u1: 1, d: 2 }, { signal: ac.signal }),
    (e: unknown) => isFastCalcError(e) && e.code === 'ABORTED',
  );
});
