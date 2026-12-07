import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeAlgebraicExtremum,
  computeCoord2D,
  computeLineParabola,
  isFastCalcErrorCode,
  verifyInequality,
} from '../src/index.js';

test('Wave 7 computeCoord2D: distance, midpoint, bisector, triangle & vectors', () => {
  const seg = computeCoord2D({ A: [1, 2], B: [5, 8], ratio: 2 });
  assert.equal(seg.distanceSquared?.exact, '52');
  assert.equal(seg.distance?.exact, '2*sqrt(13)');
  assert.equal(seg.midpoint?.x.exact, '3');
  assert.equal(seg.midpoint?.y.exact, '5');
  assert.equal(seg.divisionPoint?.x.exact, '11/3');
  assert.equal(seg.divisionPoint?.y.exact, '6');
  assert.equal(seg.lineThroughAB?.slope?.exact, '3/2');
  assert.equal(seg.perpendicularBisector?.slope?.exact, '-2/3');
  assert.ok(Object.isFrozen(seg));

  const tri = computeCoord2D({ A: [0, 0], B: [3, 0], C: [0, 4] });
  assert.equal(tri.collinear, false);
  assert.equal(tri.triangleKind, 'right');
  assert.equal(tri.triangleArea?.exact, '6');
  assert.equal(tri.centroid?.x.exact, '1');
  assert.equal(tri.centroid?.y.exact, '4/3');
  assert.equal(tri.distanceCToLineAB?.exact, '4');

  const isoRight = computeCoord2D({ points: [[0, 0], [2, 0], [0, 2]] });
  assert.equal(isoRight.triangleKind, 'right-isosceles');

  const vec = computeCoord2D({ u: [2, 3], v: [-3, 2] });
  assert.equal(vec.dotProduct?.exact, '0');
  assert.equal(vec.isPerpendicular, true);
  assert.equal(vec.isParallel, false);
  assert.equal(vec.angleDeg, 90);
});

test('Wave 7 computeLineParabola: exact intersection, tangency & symbolic parameter analysis', () => {
  // Non-parametric two intersections
  const two = computeLineParabola({ parabola: 'y = x^2', line: 'y = 2*x + 3' });
  assert.equal(two.isParametric, false);
  assert.equal(two.relation, 'two-intersections');
  assert.deepEqual(
    two.intersections.map((p) => [p.x.exact, p.y.exact]),
    [
      ['-1', '1'],
      ['3', '9'],
    ],
  );
  assert.equal(two.vieta?.sumOfRoots.exact, '2');
  assert.equal(two.vieta?.productOfRoots.exact, '-3');

  // Non-parametric tangent
  const tang = computeLineParabola({ parabola: 'x^2', line: '4*x - 4' });
  assert.equal(tang.relation, 'tangent');
  assert.equal(tang.tangentPoint?.x.exact, '2');
  assert.equal(tang.tangentPoint?.y.exact, '4');

  // Parametric: (P): y = x^2 and (d): y = 2*x + m
  // x^2 - 2*x - m = 0 => Delta = 4 + 4*m
  const param1 = computeLineParabola(
    { parabola: 'y = x^2', line: 'y = 2*x + m' },
    { vietaCondition: 'x1^2 + x2^2 = 10' },
  );
  assert.equal(param1.isParametric, true);
  assert.equal(param1.parametricAnalysis?.twoIntersections.notation, '(-1, +∞)');
  assert.deepEqual(
    param1.parametricAnalysis?.tangentValues.map((v) => v.exact),
    ['-1'],
  );
  assert.equal(param1.parametricAnalysis?.tangentPoints[0]?.point.x.exact, '1');
  assert.equal(param1.parametricAnalysis?.tangentPoints[0]?.point.y.exact, '1');
  assert.equal(param1.parametricAnalysis?.disjoint.notation, '(-∞, -1)');
  // x1^2 + x2^2 = S^2 - 2P = 4 + 2m = 10 => m = 3
  assert.ok(Array.isArray(param1.parametricAnalysis?.conditionSatisfied));
  assert.deepEqual(
    (param1.parametricAnalysis?.conditionSatisfied as readonly { exact: string }[]).map((v) => v.exact),
    ['3'],
  );

  // Rational Vieta condition & sign condition
  const paramRat = computeLineParabola(
    { parabola: 'x^2', line: '4*x - m' },
    { vietaCondition: '1/x1 + 1/x2 = 2' },
  );
  // x^2 - 4x + m = 0 => S = 4, P = m => 4/m = 2 => m = 2 (Delta = 16 - 4*2 = 8 > 0)
  assert.deepEqual(
    (paramRat.parametricAnalysis?.conditionSatisfied as readonly { exact: string }[]).map((v) => v.exact),
    ['2'],
  );

  const paramSign = computeLineParabola(
    { parabola: 'x^2', line: '2*x + m' },
    { vietaCondition: 'distinct-positive' },
  );
  // x^2 - 2x - m = 0: S = 2 > 0, P = -m > 0 => m < 0, Delta = 4 + 4m > 0 => m > -1 => (-1, 0)
  const signSet = paramSign.parametricAnalysis?.conditionSatisfied as { notation: string };
  assert.equal(signSet.notation, '(-1, 0)');
});

test('Wave 7 computeAlgebraicExtremum: completing square, multivariable SOS, rational Delta, AM-GM & abs', () => {
  // Univariate quadratic
  const q1 = computeAlgebraicExtremum('2*x^2 - 8*x + 11');
  assert.equal(q1.method, 'completing-square');
  assert.equal(q1.min?.value.exact, '3');
  assert.equal(q1.min?.attainedAt[0]?.x?.exact, '2');
  assert.equal(q1.max, null);
  assert.equal(q1.unboundedAbove, true);

  // Multivariable quadratic SOS: x^2 + 2*y^2 - 2*x*y - 2*x - 4*y + 15
  // = (x - y - 1)^2 + (y - 3)^2 + 5 -> min = 5 at (x = 4, y = 3)
  const mv = computeAlgebraicExtremum('x^2 + 2*y^2 - 2*x*y - 2*x - 4*y + 15');
  assert.equal(mv.method, 'sos-quadratic');
  assert.equal(mv.min?.value.exact, '5');
  assert.equal(mv.min?.attainedAt[0]?.x?.exact, '4');
  assert.equal(mv.min?.attainedAt[0]?.y?.exact, '3');

  // Linear equality constraint elimination: min x^2 + y^2 given x + y = 6 -> 18 at (3, 3)
  const eqConst = computeAlgebraicExtremum('x^2 + y^2', { constraints: ['x + y = 6'] });
  assert.equal(eqConst.min?.value.exact, '18');
  assert.equal(eqConst.min?.attainedAt[0]?.x?.exact, '3');
  assert.equal(eqConst.min?.attainedAt[0]?.y?.exact, '3');

  // Rational Delta_x(y) >= 0: (x^2 + x + 1)/(x^2 + 1) -> min 1/2 at x=-1, max 3/2 at x=1
  const rat = computeAlgebraicExtremum('(x^2 + x + 1)/(x^2 + 1)');
  assert.equal(rat.method, 'rational-delta');
  assert.equal(rat.min?.value.exact, '1/2');
  assert.equal(rat.max?.value.exact, '3/2');
  assert.equal(rat.min?.attainedAt[0]?.x?.exact, '-1');
  assert.equal(rat.max?.attainedAt[0]?.x?.exact, '1');

  // AM-GM constrained rational: x + 4/x for x > 0 -> min 4 at x = 2
  const amgm = computeAlgebraicExtremum('x + 4/x', { constraints: ['x > 0'] });
  assert.equal(amgm.method, 'am-gm');
  assert.equal(amgm.min?.value.exact, '4');
  assert.equal(amgm.min?.attainedAt[0]?.x?.exact, '2');

  // Piecewise abs: abs(x - 1) + abs(x - 3) -> min 2 for 1 <= x <= 3
  const absExt = computeAlgebraicExtremum('abs(x - 1) + abs(x - 3)');
  assert.equal(absExt.method, 'abs-piecewise');
  assert.equal(absExt.min?.value.exact, '2');
});

test('Wave 7 verifyInequality: AM-GM, Cauchy-Schwarz, Engel, algebraic SOS & counterexamples', () => {
  // Template: AM-GM
  const am = verifyInequality({ theorem: 'am-gm', terms: [2, 8] });
  assert.equal(am.holds, true);
  assert.equal(am.method, 'am-gm');
  assert.equal(am.evaluatedBounds?.lhs.exact, '5');
  assert.equal(am.evaluatedBounds?.rhs.exact, '4');

  // Template: Cauchy-Schwarz
  const cs = verifyInequality({ theorem: 'cauchy-schwarz', a: [1, 2], b: [3, 4] });
  assert.equal(cs.holds, true);
  assert.equal(cs.method, 'cauchy-schwarz');
  assert.equal(cs.evaluatedBounds?.lhs.exact, '125');
  assert.equal(cs.evaluatedBounds?.rhs.exact, '121');

  // Template: Engel (Schwarz fraction form)
  const eng = verifyInequality({ theorem: 'engel', numerators: [1, 2], denominators: [2, 3] });
  assert.equal(eng.holds, true);
  assert.equal(eng.method, 'engel');

  // Algebraic quadratic SOS: a^2 + b^2 + c^2 >= a*b + b*c + c*a
  const sos2 = verifyInequality('a^2 + b^2 + c^2 >= a*b + b*c + c*a');
  assert.equal(sos2.holds, true);
  assert.equal(sos2.method, 'sos');
  assert.ok((sos2.sosDecomposition?.length ?? 0) > 0);

  // Degree-4 Gram SOS: Cauchy-Schwarz 2D (a^2 + b^2)*(c^2 + d^2) >= (a*c + b*d)^2
  const sos4 = verifyInequality('(a^2 + b^2)*(c^2 + d^2) >= (a*c + b*d)^2');
  assert.equal(sos4.holds, true);
  assert.equal(sos4.method, 'sos');

  // Nesbitt's inequality: a/(b+c) + b/(c+a) + c/(a+b) >= 3/2 for a, b, c > 0
  const nesbitt = verifyInequality('a/(b + c) + b/(c + a) + c/(a + b) >= 3/2', {
    constraints: ['a > 0', 'b > 0', 'c > 0'],
  });
  assert.equal(nesbitt.holds, true);
  assert.equal(nesbitt.method, 'sos');

  // False inequality with concrete counterexample
  const bad = verifyInequality('a^2 + b^2 >= 3*a*b', { constraints: ['a > 0', 'b > 0'] });
  assert.equal(bad.holds, false);
  assert.equal(bad.method, 'counterexample');
  assert.ok(bad.counterexample !== undefined);
  assert.ok((bad.counterexampleDiff ?? 0) < 0);
});

test('Wave 7 fail-fast error validation', () => {
  assert.throws(
    () => computeCoord2D({ A: [0, 0] }),
    (err) => isFastCalcErrorCode(err instanceof Error && 'code' in err ? err.code : ''),
  );
  assert.throws(
    () => computeLineParabola({ parabola: 'x^3', line: 'x' }),
    (err) => isFastCalcErrorCode(err instanceof Error && 'code' in err ? err.code : ''),
  );
  assert.throws(
    () => verifyInequality({ theorem: 'am-gm', terms: [-1, 4] }),
    (err) => isFastCalcErrorCode(err instanceof Error && 'code' in err ? err.code : ''),
  );
  assert.throws(
    () => computeAlgebraicExtremum('sin(x)'),
    (err) => isFastCalcErrorCode(err instanceof Error && 'code' in err ? err.code : ''),
  );
});
