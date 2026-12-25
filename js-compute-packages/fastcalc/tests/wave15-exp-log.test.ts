import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeAntiderivative,
  computeAsymptotes,
  computeDerivative,
  computeDomain,
  computeInverse,
  computeLimit,
  computeRange,
  computeVariationTable,
  createFunction,
  evaluateAst,
  evaluateExact,
  extractVariables,
  formatLatex,
  isFastCalcError,
  parseExpression,
  solveEquation,
  solveExpLogEquation,
  solveExpLogInequality,
  solveInequality,
} from '../src/index.js';

function approxEqual(actual: number | null | undefined, expected: number, eps = 1e-6): void {
  assert.ok(typeof actual === 'number' && Number.isFinite(actual), `Expected finite number, got ${actual}`);
  assert.ok(Math.abs(actual - expected) <= eps, `Expected ${actual} ≈ ${expected} (±${eps})`);
}

function assertSolutionValues(
  solutions: readonly { readonly value: number }[],
  expected: readonly number[],
  eps = 1e-6,
): void {
  const got = [...solutions].map((s) => s.value).sort((a, b) => a - b);
  const exp = [...expected].sort((a, b) => a - b);
  assert.equal(got.length, exp.length, `Expected ${exp.length} roots [${exp.join(', ')}], got [${got.join(', ')}]`);
  for (let i = 0; i < exp.length; i++) {
    approxEqual(got[i], exp[i]!, eps);
  }
}

test('Wave 15 STT 55–56 logBase(a, x): parser, exact eval, latex, domain, range, inverse, calculus & limits', () => {
  const ast = parseExpression('logBase(2, x + 1)');
  assert.deepEqual(extractVariables(ast), ['x']);
  assert.equal(evaluateAst(ast, { x: 7 }), 3);
  assert.equal(formatLatex('logBase(2, x + 1)'), '\\log_{2}(x + 1)');

  const exact1 = evaluateExact('logBase(4, 8)');
  assert.equal(exact1.isExact, true);
  assert.equal(exact1.exact, '3/2');
  approxEqual(exact1.value, 1.5);

  const exact2 = evaluateExact('logBase(1/2, 8) + log2(16) + log(1000) + ln(1) + exp(0)');
  assert.equal(exact2.isExact, true);
  assert.equal(exact2.exact, '5');

  // Domain with variable base & variable argument
  const varBaseDom = computeDomain('logBase(x - 1, 4 - x)');
  assert.equal(varBaseDom.isExact, true);
  assert.equal(varBaseDom.notation, '(1, 2) ∪ (2, 4)');
  assert.equal(varBaseDom.contains(1.5), true);
  assert.equal(varBaseDom.contains(2), false);
  assert.equal(varBaseDom.contains(3), true);
  assert.equal(varBaseDom.contains(4), false);

  // Nested exp/log domain
  const nestedLogDom = computeDomain('ln(ln(x))');
  assert.equal(nestedLogDom.isExact, true);
  assert.equal(nestedLogDom.notation, '(1, +∞)');
  assert.equal(nestedLogDom.contains(1), false);
  assert.equal(nestedLogDom.contains(0.9), false);
  assert.equal(nestedLogDom.contains(1.5), true);

  const expPoleDom = computeDomain('1 / (2^x - 4)');
  assert.equal(expPoleDom.isExact, true);
  assert.equal(expPoleDom.notation, '(-∞, 2) ∪ (2, +∞)');
  assert.equal(expPoleDom.contains(2), false);
  assert.equal(expPoleDom.contains(3), true);

  const expRadDom = computeDomain('sqrt(2^x - 4)');
  assert.equal(expRadDom.isExact, true);
  assert.equal(expRadDom.notation, '[2, +∞)');

  // Range for logBase & exp
  const logRange = computeRange('logBase(2, x)');
  assert.equal(logRange.isExact, true);
  assert.equal(logRange.notation, 'ℝ');

  const decLogRange = computeRange('logBase(0.5, x^2 + 1)');
  assert.equal(decLogRange.isExact, true);
  assert.equal(decLogRange.notation, '(-∞, 0]');

  const expRange = computeRange('2^x - 3');
  assert.equal(expRange.isExact, true);
  assert.equal(expRange.notation, '(-3, +∞)');

  // Inverse of exp & logBase
  const invLog = computeInverse('logBase(2, x - 1)');
  assert.equal(invLog.isOneToOne, true);
  assert.ok(invLog.inverseExpr !== null);
  approxEqual(invLog.evaluateInverse(3), 9);

  const invExp = computeInverse('2^(x - 1) + 3');
  assert.equal(invExp.isOneToOne, true);
  approxEqual(invExp.evaluateInverse(7), 3);

  // Derivative (constant base & variable base)
  const dConstBase = computeDerivative('logBase(2, x^2 + 1)', { at: 1 });
  assert.equal(dConstBase.isSymbolic, true);
  approxEqual(dConstBase.value, 1 / Math.LN2);

  const dVarBase = computeDerivative('logBase(x, 2)', { at: 4 });
  assert.equal(dVarBase.isSymbolic, true);
  approxEqual(dVarBase.value, -Math.LN2 / (4 * Math.LN2 * Math.LN2 * 4));

  // Variation table & asymptotes
  const fnLog = createFunction('logBase(0.5, x)');
  const vt = computeVariationTable(fnLog, { range: [0.1, 8] });
  assert.ok(vt.intervals.every((iv) => iv.trend === 'decreasing'));
  const asymp = computeAsymptotes('2^x');
  assert.ok(asymp.horizontal.some((h) => Math.abs(h - 0) < 1e-6));

  // Limits
  const limRight = computeLimit('logBase(2, x)', { at: 0, direction: 'right' });
  assert.equal(limRight.exists, true);
  assert.equal(limRight.value, -Infinity);

  const limInf = computeLimit('logBase(0.5, x)', { at: Infinity });
  assert.equal(limInf.status, 'infinite');
  assert.equal(limInf.value, -Infinity);

  const limStd = computeLimit('logBase(2, 1 + x) / x', { at: 0 });
  assert.equal(limStd.exists, true);
  approxEqual(limStd.value, 1 / Math.LN2);

  // Antiderivatives with logBase
  const antiU = computeAntiderivative('logBase(2, x) / x');
  assert.equal(antiU.isSymbolic, true);
  assert.equal(antiU.verifiedByDerivative, true);
  approxEqual(antiU.evaluate(4) - antiU.evaluate(1), (Math.log(4) ** 2) / (2 * Math.LN2));

  const antiLin = computeAntiderivative('logBase(3, x)');
  assert.equal(antiLin.isSymbolic, true);
  assert.equal(antiLin.verifiedByDerivative, true);
  approxEqual(antiLin.evaluate(9) - antiLin.evaluate(1), 9 * 2 - (8 / Math.log(3)));
});

test('Wave 15 STT 57 solveExpLogEquation: exponential families & integration with solveEquation', () => {
  // Basic exponential
  const b1 = solveExpLogEquation('2^x = 8');
  assert.equal(b1.kind, 'exp-log-equation-solution');
  assert.equal(b1.equationType, 'basic-exp');
  assert.equal(b1.status, 'finite');
  assert.deepEqual(b1.solutions.map((s) => s.exact), ['3']);

  const b2 = solveExpLogEquation('2^(2*x - 1) = 5');
  assert.equal(b2.equationType, 'basic-exp');
  assertSolutionValues(b2.solutions, [(Math.log2(5) + 1) / 2]);

  const b3 = solveExpLogEquation('e^(x^2 - 1) = 1');
  assert.deepEqual(b3.solutions.map((s) => s.exact), ['-1', '1']);

  const bNo = solveExpLogEquation('2^x = -3');
  assert.equal(bNo.status, 'none');
  assert.equal(bNo.solutions.length, 0);

  // Same-base exponential
  const sb1 = solveExpLogEquation('4^x = 8^(x - 1)');
  assert.equal(sb1.equationType, 'same-base-exp');
  assert.deepEqual(sb1.solutions.map((s) => s.exact), ['3']);

  const sb2 = solveExpLogEquation('0.2^(x - 1) = 25^x');
  assertSolutionValues(sb2.solutions, [1 / 3]);

  // Logarithmization
  const lm1 = solveExpLogEquation('2^x = 3^(x - 1)');
  assert.equal(lm1.equationType, 'logarithmic-method');
  assertSolutionValues(lm1.solutions, [Math.log(3) / Math.log(3 / 2)]);

  const lm2 = solveExpLogEquation('2^(x^2 - 1) = 3^(x + 1)');
  assert.equal(lm2.equationType, 'logarithmic-method');
  assertSolutionValues(lm2.solutions, [-1, 1 + Math.log(3) / Math.LN2]);

  const lm3 = solveExpLogEquation('2^x * 3^(x + 1) = 18');
  assertSolutionValues(lm3.solutions, [1]);

  // Exponential substitution
  const sub1 = solveExpLogEquation('4^x - 5*2^x + 4 = 0');
  assert.equal(sub1.equationType, 'substitution-exp');
  assert.deepEqual(sub1.solutions.map((s) => s.exact), ['0', '2']);

  const sub2 = solveExpLogEquation('3^(x + 1) + 3^(1 - x) = 10');
  assert.equal(sub2.equationType, 'substitution-exp');
  assert.deepEqual(sub2.solutions.map((s) => s.exact), ['-1', '1']);

  const sub3 = solveExpLogEquation('exp(2*x) - 3*exp(x) - 4 = 0');
  assert.equal(sub3.equationType, 'substitution-exp');
  assertSolutionValues(sub3.solutions, [Math.log(4)]);

  // Homogeneous exponential
  const homo = solveExpLogEquation('4^x + 6^x = 2*9^x');
  assert.equal(homo.equationType, 'homogeneous-exp');
  assert.deepEqual(homo.solutions.map((s) => s.exact), ['0']);

  // Conjugate exponential
  const conj = solveExpLogEquation('(2 + sqrt(3))^x + (2 - sqrt(3))^x = 4');
  assert.equal(conj.equationType, 'conjugate-exp');
  assert.deepEqual(conj.solutions.map((s) => s.exact), ['-1', '1']);

  // Hooked into solveEquation
  const viaSolveEq = solveEquation('4^x - 5*2^x + 4 = 0');
  assert.equal(viaSolveEq.status, 'finite');
  assert.deepEqual(viaSolveEq.solutions.map((s) => s.exact), ['0', '2']);
});

test('Wave 15 STT 57 solveExpLogEquation: logarithmic families, extraneous roots & monotonicity', () => {
  // Basic log
  const bl1 = solveExpLogEquation('logBase(2, x - 1) = 3');
  assert.equal(bl1.equationType, 'basic-log');
  assert.deepEqual(bl1.solutions.map((s) => s.exact), ['9']);

  const bl2 = solveExpLogEquation('logBase(0.5, x + 1) = -2');
  assert.deepEqual(bl2.solutions.map((s) => s.exact), ['3']);

  // Same-base log + extraneous root filtering
  const sbLog = solveExpLogEquation('ln(x^2 - 3) = ln(2*x)');
  assert.equal(sbLog.equationType, 'same-base-log');
  assert.deepEqual(sbLog.solutions.map((s) => s.exact), ['3']);
  assert.deepEqual(sbLog.extraneousRoots.map((s) => s.exact), ['-1']);

  // Change of base log
  const cb1 = solveExpLogEquation('logBase(2, x) + logBase(4, x) = 3');
  assert.equal(cb1.equationType, 'change-base-log');
  assert.deepEqual(cb1.solutions.map((s) => s.exact), ['4']);

  const cb2 = solveExpLogEquation('logBase(2, x) + logBase(x, 2) = 5/2');
  assert.equal(cb2.equationType, 'change-base-log');
  assertSolutionValues(cb2.solutions, [Math.SQRT2, 4]);

  // Substitution log
  const sl = solveExpLogEquation('log2(x)^2 - 3*log2(x) + 2 = 0');
  assert.equal(sl.equationType, 'substitution-log');
  assert.deepEqual(sl.solutions.map((s) => s.exact), ['2', '4']);

  // Variable base log equation
  const vb = solveExpLogEquation('logBase(x, x + 2) = 2');
  assert.deepEqual(vb.solutions.map((s) => s.exact), ['2']);
  assert.ok(vb.extraneousRoots.some((s) => s.exact === '-1'));

  // Monotonicity uniqueness
  const mono1 = solveExpLogEquation('2^x + 3^x = 5');
  assert.equal(mono1.equationType, 'monotonicity');
  assert.deepEqual(mono1.solutions.map((s) => s.exact), ['1']);

  const mono2 = solveExpLogEquation('3^x + 4^x = 5^x');
  assert.equal(mono2.equationType, 'monotonicity');
  assert.deepEqual(mono2.solutions.map((s) => s.exact), ['2']);

  const mono3 = solveExpLogEquation('exp(x) + x = 1');
  assert.equal(mono3.equationType, 'monotonicity');
  assert.deepEqual(mono3.solutions.map((s) => s.exact), ['0']);

  const mono4 = solveExpLogEquation('ln(x) + x = 1');
  assert.equal(mono4.equationType, 'monotonicity');
  assert.deepEqual(mono4.solutions.map((s) => s.exact), ['1']);

  // Hooked into solveEquation
  const viaSolveEqLog = solveEquation('logBase(2, x) + logBase(4, x) = 3');
  assert.equal(viaSolveEqLog.status, 'finite');
  assert.deepEqual(viaSolveEqLog.solutions.map((s) => s.exact), ['4']);
});

test('Wave 15 STT 57 solveExpLogInequality & solveInequality: exp/log inequalities, domain & variable base', () => {
  // Exponential inequalities
  const e1 = solveExpLogInequality('2^(x - 1) > 8');
  assert.equal(e1.kind, 'exp-log-inequality-solution');
  assert.equal(e1.notation, '(4, +∞)');
  assert.equal(e1.contains(4), false);
  assert.equal(e1.contains(4.5), true);

  const e2 = solveExpLogInequality('(1/2)^x >= 4');
  assert.equal(e2.notation, '(-∞, -2]');
  assert.equal(e2.contains(-2), true);
  assert.equal(e2.contains(-1), false);

  const eSub = solveExpLogInequality('4^x - 5*2^x + 4 < 0');
  assert.equal(eSub.notation, '(0, 2)');
  assert.equal(eSub.contains(0), false);
  assert.equal(eSub.contains(1), true);
  assert.equal(eSub.contains(2), false);

  const eConj = solveExpLogInequality('(2 + sqrt(3))^x + (2 - sqrt(3))^x <= 4');
  assert.equal(eConj.notation, '[-1, 1]');

  // Log inequalities (base 0 < a < 1 and a > 1)
  const lDec = solveExpLogInequality('logBase(0.5, x - 1) >= -2');
  assert.equal(lDec.domain.notation, '(1, +∞)');
  assert.equal(lDec.notation, '(1, 5]');
  assert.equal(lDec.contains(1), false);
  assert.equal(lDec.contains(5), true);
  assert.equal(lDec.contains(6), false);

  const lSame = solveExpLogInequality('ln(2*x - 1) > ln(x + 3)');
  assert.equal(lSame.notation, '(4, +∞)');

  const lSub = solveExpLogInequality('logBase(2, x)^2 - 3*logBase(2, x) + 2 > 0');
  assert.equal(lSub.notation, '(0, 2) ∪ (4, +∞)');

  // Variable-base log inequality
  const lVar1 = solveExpLogInequality('logBase(x, 2) > 1');
  assert.equal(lVar1.notation, '(1, 2)');
  assert.equal(lVar1.contains(0.5), false);
  assert.equal(lVar1.contains(1), false);
  assert.equal(lVar1.contains(1.5), true);
  assert.equal(lVar1.contains(2), false);

  const lVar2 = solveExpLogInequality('logBase(x, x + 2) > 1');
  assert.equal(lVar2.notation, '(1, +∞)');
  assert.equal(lVar2.contains(0.5), false);
  assert.equal(lVar2.contains(2), true);

  // Chained & system exp-log inequalities
  const chained = solveExpLogInequality('1 < log2(x) <= 3');
  assert.equal(chained.notation, '(2, 8]');

  const sys = solveExpLogInequality(['log2(x) >= 1', '3^x < 27']);
  assert.equal(sys.isSystem, true);
  assert.equal(sys.notation, '[2, 3)');

  // Identity exp inequality
  const ident = solveExpLogInequality('2^(x + 1) - 2*2^x >= 0');
  assert.equal(ident.notation, 'ℝ');

  // Hooked into solveInequality
  const viaSolveIneq = solveInequality('logBase(0.5, x - 1) >= -2');
  assert.equal(viaSolveIneq.notation, '(1, 5]');
  assert.equal(viaSolveIneq.contains(5), true);
  assert.equal(viaSolveIneq.contains(1), false);
});

test('Wave 15 validation, error codes, AbortSignal & deepFreeze immutability', () => {
  const resEq = solveExpLogEquation('4^x - 5*2^x + 4 = 0');
  assert.equal(Object.isFrozen(resEq), true);
  assert.equal(Object.isFrozen(resEq.solutions), true);

  const resIneq = solveExpLogInequality('2^x > 4');
  assert.equal(Object.isFrozen(resIneq), true);
  assert.equal(Object.isFrozen(resIneq.criticalPoints), true);

  assert.throws(
    () => solveExpLogEquation('2^x = 8', { badOpt: true } as never),
    (err) => isFastCalcError(err) && err.code === 'INVALID_OPTION',
  );
  assert.throws(
    () => solveExpLogInequality('2^x > 8', { badOpt: true } as never),
    (err) => isFastCalcError(err) && err.code === 'INVALID_OPTION',
  );
  assert.throws(
    () => solveExpLogEquation(''),
    (err) => isFastCalcError(err) && err.code === 'INVALID_INPUT',
  );
  assert.throws(
    () => solveExpLogEquation('2^x = = 1'),
    (err) => isFastCalcError(err) && err.code === 'PARSE_ERROR',
  );
  const invalidBase = evaluateExact('logBase(1, 5)');
  assert.equal(invalidBase.isExact, false);
  assert.equal(invalidBase.value, null);

  assert.throws(
    () => parseExpression('logBase(2)'),
    (err) => isFastCalcError(err) && err.code === 'PARSE_ERROR',
  );

  const ctrl = new AbortController();
  ctrl.abort();
  assert.throws(
    () => solveExpLogEquation('2^x = 8', { signal: ctrl.signal }),
    (err) => isFastCalcError(err) && err.code === 'ABORTED',
  );
  assert.throws(
    () => solveExpLogInequality('2^x > 8', { signal: ctrl.signal }),
    (err) => isFastCalcError(err) && err.code === 'ABORTED',
  );
});
