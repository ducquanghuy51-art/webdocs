import test from 'node:test';
import assert from 'node:assert/strict';

import {
  BigRatMath,
  classifyNumber,
  compileExpression,
  computeIntervalOp,
  computePolynomial,
  computePolynomialOp,
  createContext,
  createIntervalSet,
  createPolynomial,
  evaluateExact,
  expandExpression,
  FASTCALC_ERROR_CODES,
  formatLatex,
  isFastCalcError,
  isInNumberSet,
  simplifyExpression,
  simplifyRadical,
} from '../src/index.js';

test('Wave 5 parser elementary extensions (cot, sec, csc, cbrt, log2, round, trunc, frac)', () => {
  const fn = compileExpression('cbrt(-8) + log2(8) + round(2.6) + trunc(-2.9) + frac(3.25)');
  assert.ok(Math.abs(fn() - (-2 + 3 + 3 - 2 + 0.25)) < 1e-12);

  const trig = compileExpression('cot(pi/4) + sec(0) + csc(pi/2)');
  assert.ok(Math.abs(trig() - 3) < 1e-12);
});

test('Wave 5 BigRatMath exact rational arithmetic & compensated helpers', () => {
  const a = BigRatMath.parse('1/3');
  const b = BigRatMath.parse('1/6');
  const sum = BigRatMath.add(a, b);
  assert.equal(BigRatMath.toString(sum), '1/2');
  assert.equal(BigRatMath.toMixed(BigRatMath.parse('7/3')), '2 1/3');
  assert.equal(BigRatMath.toString(BigRatMath.pow(BigRatMath.parse('2/3'), -2)), '9/4');
  assert.equal(BigRatMath.toString(BigRatMath.parse('1e-4')), '1/10000');
  assert.equal(BigRatMath.gcd(24n, 36n), 12n);
  assert.equal(BigRatMath.lcm(12n, 18n), 36n);
  assert.ok(Math.abs(BigRatMath.kahanSum([1e16, 1, -1e16]) - 1) < 1e-9);
  assert.equal(BigRatMath.welfordStats([2, 4, 6]).varSample, 4);
  assert.ok(Object.isFrozen(BigRatMath));

  assert.throws(
    () => BigRatMath.pow(BigRatMath.parse(0), -1),
    (err) => isFastCalcError(err) && err.code === FASTCALC_ERROR_CODES.COMPUTATION_FAILED,
  );
});

test('Wave 5 classifyNumber, isInNumberSet & simplifyRadical', () => {
  const p = classifyNumber(7);
  assert.equal(p.inN, true);
  assert.equal(p.inNStar, true);
  assert.equal(p.inZ, true);
  assert.equal(p.inQ, true);
  assert.equal(p.isPrime, true);
  assert.equal(p.isOdd, true);
  assert.equal(p.isPerfectSquare, false);
  assert.ok(Object.isFrozen(p));

  assert.equal(isInNumberSet(0, 'N'), true);
  assert.equal(isInNumberSet(0, 'N*'), false);
  assert.equal(isInNumberSet('-3/4', 'Q'), true);
  assert.equal(isInNumberSet('-3/4', 'Z'), false);
  assert.equal(isInNumberSet('sqrt(2)', 'I'), true);
  assert.equal(isInNumberSet('sqrt(2)', 'Q'), false);
  assert.equal(isInNumberSet('sqrt(9/4)', 'Q'), true);
  assert.equal(isInNumberSet('pi', 'R'), true);

  const r1 = simplifyRadical(72);
  assert.equal(r1.exact, '6*sqrt(2)');
  assert.equal(r1.latex, '6\\sqrt{2}');
  assert.equal(r1.isRational, false);

  const r2 = simplifyRadical('1/2');
  assert.equal(r2.exact, '(1/2)*sqrt(2)');
  assert.equal(r2.latex, '\\frac{\\sqrt{2}}{2}');

  const r3 = simplifyRadical(-54, { index: 3 });
  assert.equal(r3.exact, '-3*cbrt(2)');
  assert.equal(r3.latex, '-3\\sqrt[3]{2}');

  const r4 = simplifyRadical('16/25');
  assert.equal(r4.isRational, true);
  assert.equal(r4.exact, '4/5');

  assert.throws(
    () => simplifyRadical(-4),
    (err) => isFastCalcError(err) && err.code === FASTCALC_ERROR_CODES.COMPUTATION_FAILED,
  );
});

test('Wave 5 createIntervalSet & computeIntervalOp', () => {
  const ctx = createContext();
  const s1 = createIntervalSet('[-2, 1) U [1, 3]', { id: 'iv1', context: ctx });
  assert.equal(ctx.has('iv1'), true);
  assert.equal(s1.notation, '[-2, 3]');
  assert.equal(s1.contains(1), true);
  assert.equal(s1.contains(3.1), false);

  const s2 = createIntervalSet('R \\ {0, 2}');
  assert.equal(s2.intervals.length, 3);
  assert.equal(s2.contains(0), false);
  assert.equal(s2.contains(2), false);
  assert.equal(s2.contains(1), true);

  const inter = computeIntervalOp(s1, 'intersection', '(0, 5)');
  assert.equal(inter.notation, '(0, 3]');

  const diff = computeIntervalOp('[0, 4]', 'difference', '[1, 2)');
  assert.equal(diff.notation, '[0, 1) ∪ [2, 4]');

  const comp = computeIntervalOp('(-oo, 0)', 'complement');
  assert.equal(comp.notation, '[0, +∞)');
  assert.ok(Object.isFrozen(comp));
});

test('Wave 5 evaluateExact, simplifyExpression, expandExpression & formatLatex', () => {
  const ex1 = evaluateExact('1/3 + 1/6 + (9/4)^(1/2) + cbrt(-8)');
  assert.equal(ex1.isExact, true);
  assert.equal(ex1.exact, '0');
  assert.equal(ex1.value, 0);

  const ex2 = evaluateExact('a/b + frac(7/4)', { a: '1/2', b: 2 });
  assert.equal(ex2.isExact, true);
  assert.equal(ex2.exact, '1');

  const ex3 = evaluateExact('sin(0) + sqrt(2)');
  assert.equal(ex3.isExact, false);
  assert.ok(ex3.value !== null && Math.abs(ex3.value - Math.SQRT2) < 1e-12);

  assert.throws(
    () => evaluateExact('1 / (x - x)', { x: 3 }),
    (err) => isFastCalcError(err) && err.code === FASTCALC_ERROR_CODES.COMPUTATION_FAILED,
  );

  const simp = simplifyExpression('1/3*x + 1/6*x + 2*sin(x) + 3*sin(x) - 0*y');
  assert.equal(simp.expr, '1/2*x + 5*sin(x)');
  assert.equal(simp.latex, '\\frac{1}{2}x + 5\\sin(x)');

  const exp = expandExpression('(x + y)^2 - (x - y)^2');
  assert.equal(exp.expr, '4*x*y');
  assert.equal(formatLatex('(x + 1)/sqrt(x)'), '\\frac{x + 1}{\\sqrt{x}}');

  assert.throws(
    () => expandExpression('(x + 1)^25'),
    (err) => isFastCalcError(err) && err.code === FASTCALC_ERROR_CODES.LIMIT_EXCEEDED,
  );
});

test('Wave 5 createPolynomial, computePolynomial & computePolynomialOp', () => {
  const ctx = createContext();
  // (x - 1)(x - 2)(2x - 1) = 2x^3 - 7x^2 + 7x - 2
  const p = createPolynomial('(x - 1)*(x - 2)*(2*x - 1)', { id: 'p_demo', context: ctx });
  assert.equal(ctx.has('p_demo'), true);
  assert.equal(p.degree, 3);
  assert.equal(p.expr, '2*x^3 - 7*x^2 + 7*x - 2');
  assert.equal(BigRatMath.toString(p.evaluateExact('1/2')), '0');

  const analysis = computePolynomial(p, { at: 3 });
  assert.deepEqual(analysis.rationalRoots, ['1/2', '1', '2']);
  assert.equal(analysis.derivative.expr, '6*x^2 - 14*x + 7');
  assert.equal(analysis.antiderivative.expr, '(1/2)*x^4 - (7/3)*x^3 + (7/2)*x^2 - 2*x');
  assert.equal(analysis.vieta?.sumOfRoots, '7/2');
  assert.equal(analysis.vieta?.productOfRoots, '1');
  assert.equal(analysis.valueAt?.exact, '10');
  assert.equal(analysis.rationalFactors.length, 3);
  assert.equal(analysis.remainderFactor, null);

  // Division & GCD
  const a = createPolynomial('x^3 - 1');
  const b = createPolynomial('x^2 - 1');
  const div = computePolynomialOp(a, 'div', b);
  assert.equal(div.quotient?.expr, 'x');
  assert.equal(div.remainder?.expr, 'x - 1');

  const g = computePolynomialOp(a, 'gcd', b);
  assert.equal(g.result?.expr, 'x - 1');

  const prod = computePolynomialOp(createPolynomial('x - 1'), 'mul', createPolynomial('x + 1'));
  assert.equal(prod.result?.expr, 'x^2 - 1');
});
