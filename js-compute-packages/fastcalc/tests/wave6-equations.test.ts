import test from 'node:test';
import assert from 'node:assert/strict';
import {
  solveEquation,
  solveInequality,
  solveSystem,
  isFastCalcErrorCode,
} from '../src/index.js';

test('Wave 6 solveEquation: linear, quadratic + Vieta, biquadratic, product', () => {
  // Linear
  const lin = solveEquation('2*x + 3 = 5*x - 6');
  assert.equal(lin.equationType, 'linear');
  assert.equal(lin.status, 'finite');
  assert.equal(lin.solutions.length, 1);
  assert.equal(lin.solutions[0]?.exact, '3');
  assert.equal(Object.isFrozen(lin), true);

  // Constant none / infinite
  const none = solveEquation('2*x + 1 = 2*x + 5');
  assert.equal(none.status, 'none');
  assert.equal(none.solutions.length, 0);

  const inf = solveEquation('3*(x - 1) = 3*x - 3');
  assert.equal(inf.status, 'infinite');
  assert.equal(inf.solutionSet.isAllReal, true);

  // Quadratic with exact radicals & Vieta
  const quad = solveEquation('x^2 - 2*x - 1 = 0');
  assert.equal(quad.equationType, 'quadratic');
  assert.equal(quad.status, 'finite');
  assert.equal(quad.discriminant?.exact, '8');
  assert.equal(quad.solutions[0]?.exact, '1 - sqrt(2)');
  assert.equal(quad.solutions[1]?.exact, '1 + sqrt(2)');
  assert.equal(quad.solutions[0]?.latex, '1 - \\sqrt{2}');
  assert.equal(quad.vieta?.sumOfRoots.exact, '2');
  assert.equal(quad.vieta?.productOfRoots.exact, '-1');
  assert.equal(quad.vieta?.signAnalysis, 'opposite-signs');

  // Quadratic from spec object
  const qSpec = solveEquation({ a: 2, b: -5, c: 2 });
  assert.deepEqual(
    qSpec.solutions.map((s) => s.exact),
    ['1/2', '2'],
  );
  assert.equal(qSpec.vieta?.signAnalysis, 'both-positive');

  // Biquadratic
  const biq = solveEquation('x^4 - 5*x^2 + 4 = 0');
  assert.equal(biq.equationType, 'biquadratic');
  assert.deepEqual(
    biq.solutions.map((s) => s.exact),
    ['-2', '-1', '1', '2'],
  );

  // Biquadratic with radical roots
  const biqRad = solveEquation({ a: 1, b: -1, c: -2, degree: 4 }); // (x^2 - 2)(x^2 + 1) = 0
  assert.deepEqual(
    biqRad.solutions.map((s) => s.exact),
    ['-sqrt(2)', 'sqrt(2)'],
  );

  // Product equation
  const prod = solveEquation('(x - 1)*(x^2 - 2) = 0');
  assert.equal(prod.equationType, 'product');
  assert.deepEqual(
    prod.solutions.map((s) => s.exact),
    ['-sqrt(2)', '1', 'sqrt(2)'],
  );
});

test('Wave 6 solveEquation: rational with excluded & extraneous roots, abs, and radicals', () => {
  // Rational equation with extraneous root x = 1 and x = -1
  const rat1 = solveEquation('1/(x - 1) + 2/(x + 1) = 3/(x^2 - 1)');
  assert.equal(rat1.equationType, 'rational');
  assert.deepEqual(
    rat1.excludedValues.map((e) => e.exact),
    ['-1', '1'],
  );
  assert.deepEqual(
    rat1.solutions.map((s) => s.exact),
    ['4/3'],
  );

  // Rational where all roots are extraneous -> no solution
  const ratNone = solveEquation('x/(x - 2) = 2/(x - 2)');
  assert.equal(ratNone.status, 'none');
  assert.deepEqual(
    ratNone.excludedValues.map((e) => e.exact),
    ['2'],
  );
  assert.deepEqual(
    ratNone.extraneousRoots.map((e) => e.exact),
    ['2'],
  );

  // Absolute value: single & double abs
  const abs1 = solveEquation('abs(2*x - 1) = x + 3');
  assert.equal(abs1.equationType, 'absolute');
  assert.deepEqual(
    abs1.solutions.map((s) => s.exact),
    ['-2/3', '4'],
  );

  const abs2 = solveEquation('abs(x - 1) + abs(x - 3) = 4');
  assert.equal(abs2.equationType, 'absolute');
  assert.deepEqual(
    abs2.solutions.map((s) => s.exact),
    ['0', '4'],
  );

  const absInf = solveEquation('abs(x - 1) = x - 1');
  assert.equal(absInf.status, 'infinite');
  assert.equal(absInf.solutionSet.notation, '[1, +∞)');

  // Radical: sqrt(x + 2) = x -> x = 2 valid, x = -1 extraneous!
  const rad1 = solveEquation('sqrt(x + 2) = x');
  assert.equal(rad1.equationType, 'radical');
  assert.deepEqual(
    rad1.solutions.map((s) => s.exact),
    ['2'],
  );
  assert.deepEqual(
    rad1.extraneousRoots.map((s) => s.exact),
    ['-1'],
  );

  // Two square roots: sqrt(x + 1) + sqrt(x - 2) = 3 -> x = 3
  const rad2 = solveEquation('sqrt(x + 1) + sqrt(x - 2) = 3');
  assert.equal(rad2.equationType, 'radical');
  assert.deepEqual(
    rad2.solutions.map((s) => s.exact),
    ['3'],
  );

  // Cube root
  const rad3 = solveEquation('cbrt(2*x + 1) = -3');
  assert.deepEqual(
    rad3.solutions.map((s) => s.exact),
    ['-14'],
  );
});

test('Wave 6 solveInequality: linear, quadratic, rational, abs, radical & systems', () => {
  const linIneq = solveInequality('-3*x + 6 <= 0');
  assert.equal(linIneq.notation, '[2, +∞)');
  assert.equal(linIneq.contains(2), true);
  assert.equal(linIneq.contains(1), false);

  const quadIneq = solveInequality('x^2 - 5*x + 6 <= 0');
  assert.equal(quadIneq.notation, '[2, 3]');

  const singletonIneq = solveInequality('(x - 1)^2 * (x - 2) >= 0');
  assert.equal(singletonIneq.notation, '{1} ∪ [2, +∞)');
  assert.equal(singletonIneq.contains(1), true);
  assert.equal(singletonIneq.contains(1.5), false);
  assert.equal(singletonIneq.contains(2), true);

  const ratIneq = solveInequality('(x + 1)/(x - 2) >= 0');
  assert.equal(ratIneq.notation, '(-∞, -1] ∪ (2, +∞)');
  assert.equal(ratIneq.contains(-1), true);
  assert.equal(ratIneq.contains(2), false);

  const absIneq = solveInequality('abs(2*x - 1) <= 3');
  assert.equal(absIneq.notation, '[-1, 2]');

  const radIneq = solveInequality('sqrt(x + 2) >= x');
  assert.equal(radIneq.domain.notation, '[-2, +∞)');
  assert.equal(radIneq.notation, '[-2, 2]');

  // Compound & System of 1-variable inequalities
  const compound = solveInequality('1 <= 2*x - 3 < 7');
  assert.equal(compound.isSystem, true);
  assert.equal(compound.notation, '[2, 5)');

  const sysIneq = solveInequality(['2*x - 1 > 0', 'x^2 - 9 <= 0']);
  assert.equal(sysIneq.isSystem, true);
  assert.equal(sysIneq.notation, '(0.5, 3]');
});

test('Wave 6 solveSystem: 2x2 Cramer, nxn, substitution, linear-quad, symmetric I & II, homogeneous', () => {
  // 2x2 unique
  const s2 = solveSystem(['2*x + y = 5', 'x - y = 1']);
  assert.equal(s2.systemType, 'linear-2x2');
  assert.equal(s2.status, 'finite');
  assert.equal(s2.solutions[0]?.x?.exact, '2');
  assert.equal(s2.solutions[0]?.y?.exact, '1');
  assert.equal(s2.determinants?.D.exact, '-3');

  // 2x2 infinite & none
  const sInf = solveSystem(['x - 2*y = 3', '2*x - 4*y = 6']);
  assert.equal(sInf.status, 'infinite');
  assert.ok((sInf.parametricForm?.length ?? 0) >= 1);

  const sNone = solveSystem(['x + y = 1', 'x + y = 2']);
  assert.equal(sNone.status, 'none');

  // 3x3 matrix spec
  const s3 = solveSystem({
    A: [
      [1, 1, 1],
      [2, -1, 1],
      [1, 2, -1],
    ],
    b: [6, 3, 2],
    variables: ['x', 'y', 'z'],
  });
  assert.equal(s3.systemType, 'linear-nxn');
  assert.deepEqual(s3.tupleValues[0], [1, 2, 3]);

  // Substitution system
  const sub1 = solveSystem(['2/(x - 1) + 1/(y + 2) = 2', '4/(x - 1) - 3/(y + 2) = -1']);
  assert.equal(sub1.systemType, 'substitution');
  assert.equal(sub1.solutions[0]?.x?.exact, '3');
  assert.equal(sub1.solutions[0]?.y?.exact, '-1');

  // Substitution with radical & coupled variables
  const sub2 = solveSystem(['2*(x + y) + 1/(x - y) = 7', '(x + y) - 2/(x - y) = 1']);
  assert.equal(sub2.systemType, 'substitution');
  assert.equal(sub2.solutions[0]?.x?.exact, '2');
  assert.equal(sub2.solutions[0]?.y?.exact, '1');

  // Linear + Quadratic
  const lq = solveSystem(['2*x - y = 1', 'x^2 + y^2 = 13']);
  assert.equal(lq.systemType, 'linear-quadratic');
  assert.equal(lq.solutions.length, 2);
  assert.deepEqual(
    lq.solutions.map((s) => [s.x?.exact, s.y?.exact]),
    [
      ['-6/5', '-17/5'],
      ['2', '3'],
    ],
  );

  // Symmetric Type I: x^2 + y^2 = 13, x + y = 5
  const sym1 = solveSystem(['x + y = 5', 'x^2 + y^2 = 13']);
  assert.equal(sym1.solutions.length, 2);
  assert.deepEqual(
    sym1.solutions.map((s) => [s.x?.exact, s.y?.exact]),
    [
      ['2', '3'],
      ['3', '2'],
    ],
  );

  const sym1Cubic = solveSystem(['x^3 + y^3 = 35', 'x + y = 5']);
  assert.deepEqual(
    sym1Cubic.solutions.map((s) => [s.x?.exact, s.y?.exact]),
    [
      ['2', '3'],
      ['3', '2'],
    ],
  );

  // Symmetric Type II: x^2 = 2*x + y, y^2 = 2*y + x
  const sym2 = solveSystem(['x^2 = 2*x + y', 'y^2 = 2*y + x']);
  assert.equal(sym2.systemType, 'symmetric-type-2');
  assert.equal(sym2.solutions.length, 4);

  // Homogeneous degree 2: x^2 + x*y + y^2 = 7, 2*x^2 - x*y + y^2 = 8
  const homog = solveSystem(['x^2 + x*y + y^2 = 7', '2*x^2 - x*y + y^2 = 8']);
  assert.equal(homog.systemType, 'homogeneous-deg2');
  assert.equal(homog.solutions.length, 4);
  for (const [xv, yv] of homog.tupleValues) {
    assert.ok(Math.abs(xv! * xv! + xv! * yv! + yv! * yv! - 7) < 1e-8);
    assert.ok(Math.abs(2 * xv! * xv! - xv! * yv! + yv! * yv! - 8) < 1e-8);
  }
});

test('Wave 6 fail-fast error validation for equation/inequality/system solvers', () => {
  assert.throws(
    () => solveEquation('x + 1 = 2', { badOpt: true } as never),
    (err) => isFastCalcErrorCode(err instanceof Error && 'code' in err ? err.code : ''),
  );
  assert.throws(
    () => solveEquation('x = 1 = 2'),
    (err) => isFastCalcErrorCode(err instanceof Error && 'code' in err ? err.code : ''),
  );
  assert.throws(
    () => solveInequality('x + 1'),
    (err) => isFastCalcErrorCode(err instanceof Error && 'code' in err ? err.code : ''),
  );
  assert.throws(
    () => solveSystem([]),
    (err) => isFastCalcErrorCode(err instanceof Error && 'code' in err ? err.code : ''),
  );
});
