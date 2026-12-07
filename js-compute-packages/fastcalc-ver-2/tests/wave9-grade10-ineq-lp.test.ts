import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeQuadraticSignCondition,
  computeLinearFeasibleRegion,
  solveLinearProgram2D,
  isFastCalcError,
} from '../src/index.js';

test('Wave 9 STT 34 computeQuadraticSignCondition: parametric quadratic sign with a(m)=0 degenerate handling', () => {
  // Textbook example 1: (m - 1)*x^2 + 2*(m - 1)*x + 3 > 0 for all x in R
  // Quadratic branch: a = m - 1 > 0 and Delta' = (m - 1)^2 - 3(m - 1) = (m - 1)(m - 4) < 0 => 1 < m < 4
  // Degenerate branch: m = 1 => 3 > 0 holds for all x! So solution is [1, 4)
  const ex1 = computeQuadraticSignCondition('(m - 1)*x^2 + 2*(m - 1)*x + 3 > 0');
  assert.equal(ex1.kind, 'quadratic-sign-condition');
  assert.equal(ex1.variable, 'x');
  assert.equal(ex1.param, 'm');
  assert.equal(ex1.isParametric, true);
  assert.equal(ex1.condition, '> 0');
  assert.equal(ex1.satisfied, true);
  assert.equal(ex1.quadraticCase.notation, '(1, 4)');
  assert.equal(ex1.solutionSet.notation, '[1, 4)');
  assert.equal(ex1.contains(1), true);
  assert.equal(ex1.contains(2.5), true);
  assert.equal(ex1.contains(4), false);
  assert.equal(ex1.degenerateCases.length, 1);
  assert.equal(ex1.degenerateCases[0]!.paramValue.value, 1);
  assert.equal(ex1.degenerateCases[0]!.holdsForAllReal, true);

  // Textbook example 2: m*x^2 - 2*(m - 1)*x + m - 3 > 0
  // a(m) = m > 0, Delta' = (m-1)^2 - m(m-3) = m + 1 < 0 => m < -1 -> impossible!
  // Degenerate m = 0 => 2x - 3 > 0 fails on R -> empty!
  const ex2 = computeQuadraticSignCondition('m*x^2 - 2*(m - 1)*x + m - 3 > 0');
  assert.equal(ex2.satisfied, false);
  assert.equal(ex2.solutionSet.isEmpty, true);
  assert.equal(ex2.degenerateCases[0]!.holdsForAllReal, false);

  // Strict vs non-strict sign conditions: (m - 1)*x^2 + 2*(m - 1)*x + 3 >= 0 => [1, 4]
  const ex3 = computeQuadraticSignCondition('(m - 1)*x^2 + 2*(m - 1)*x + 3 >= 0');
  assert.equal(ex3.solutionSet.notation, '[1, 4]');
  assert.equal(ex3.contains(4), true);

  // Negative sign condition: -x^2 + 2*m*x - 4 <= 0 => a = -1 < 0, Delta' = m^2 - 4 <= 0 => [-2, 2]
  const neg = computeQuadraticSignCondition('-x^2 + 2*m*x - 4 <= 0');
  assert.equal(neg.solutionSet.notation, '[-2, 2]');
  assert.equal(neg.contains(-2), true);
  assert.equal(neg.contains(2), true);
  assert.equal(neg.contains(3), false);

  // Structured { a, b, c } target with custom variable & parameter names
  const structured = computeQuadraticSignCondition(
    { a: 'k', b: '-2*k', c: 'k + 5' },
    { variable: 't', param: 'k', condition: '< 0' },
  );
  // k < 0, Delta' = k^2 - k(k+5) = -5k < 0 => k > 0 -> impossible; degenerate k=0 gives 5 < 0 false
  assert.equal(structured.variable, 't');
  assert.equal(structured.param, 'k');
  assert.equal(structured.satisfied, false);

  const structuredHold = computeQuadraticSignCondition(
    { a: '-k', b: '2*k', c: '-k - 2' },
    { variable: 't', param: 'k', condition: '< 0' },
  );
  // a = -k < 0 => k > 0; Delta' = k^2 - (-k)(-k - 2) = -2k < 0 => k > 0; deg k = 0 gives -2 < 0 true => [0, +inf)
  assert.equal(structuredHold.satisfied, true);
  assert.equal(structuredHold.contains(0), true);
  assert.equal(structuredHold.contains(5), true);
  assert.equal(structuredHold.contains(-1), false);
});

test('Wave 9 STT 34 computeQuadraticSignCondition: non-parametric, constant a(m), & input validation', () => {
  const posAll = computeQuadraticSignCondition('x^2 + x + 1 > 0');
  assert.equal(posAll.isParametric, false);
  assert.equal(posAll.param, null);
  assert.equal(posAll.satisfied, true);
  assert.equal(posAll.notation, 'ℝ');

  const notAll = computeQuadraticSignCondition('x^2 - 4*x + 3 >= 0');
  assert.equal(notAll.isParametric, false);
  assert.equal(notAll.satisfied, false);
  assert.equal(notAll.solutionSet.isEmpty, true);

  // Constant non-zero a(m) = 1 with b depending on m
  const constA = computeQuadraticSignCondition('x^2 + m*x + 1 > 0');
  assert.equal(constA.isParametric, true);
  assert.equal(constA.solutionSet.notation, '(-2, 2)');
  assert.deepEqual(constA.degenerateCases, []);

  // Identically zero a(m) = 0: 0*x^2 + (m - 2)*x + 1 > 0 => holds only when m = 2 (1 > 0)
  const zeroA = computeQuadraticSignCondition('(m - 2)*x + 1 > 0', { variable: 'x', param: 'm' });
  assert.equal(zeroA.satisfied, true);
  assert.equal(zeroA.contains(2), true);
  assert.equal(zeroA.contains(1), false);

  // Error checks
  assert.throws(
    () => computeQuadraticSignCondition('x^2 - 1 = 0'),
    (e: unknown) => isFastCalcError(e) && e.code === 'INVALID_INPUT',
  );
  assert.throws(
    () => computeQuadraticSignCondition('0 <= x^2 <= 4'),
    (e: unknown) => isFastCalcError(e) && e.code === 'INVALID_INPUT',
  );
  const ac = new AbortController();
  ac.abort();
  assert.throws(
    () => computeQuadraticSignCondition('x^2 + 1 > 0', { signal: ac.signal }),
    (e: unknown) => isFastCalcError(e) && e.code === 'ABORTED',
  );
});

test('Wave 9 STT 36 computeLinearFeasibleRegion: bounded polygon, exact area, unbounded & degenerate cases', () => {
  // Classic bounded quadrilateral:
  // x + 2y <= 8, 2x + y <= 10, x >= 0, y >= 0
  // Vertices CCW: (0,0), (5,0), (4,2), (0,4)
  // Area via shoelace = 0.5 * |(0 - 0) + (10 - 0) + (16 - 0) + (0 - 0)|? Wait:
  // (0,0)->(5,0): 0; (5,0)->(4,2): 10; (4,2)->(0,4): 16; (0,4)->(0,0): 0 => sum=26 => area=13
  const poly = computeLinearFeasibleRegion(['x + 2*y <= 8', '2*x + y <= 10', 'x >= 0', 'y >= 0']);
  assert.equal(poly.kind, 'linear-feasible-region');
  assert.equal(poly.status, 'bounded-polygon');
  assert.equal(poly.isFeasible, true);
  assert.equal(poly.isBounded, true);
  assert.equal(poly.hasStrictBoundaries, false);
  assert.equal(poly.vertices.length, 4);
  assert.equal(poly.edges.length, 4);
  assert.equal(poly.area?.exact, '13');
  assert.deepEqual(
    poly.vertices.map((v) => v.coords),
    [
      [0, 0],
      [5, 0],
      [4, 2],
      [0, 4],
    ],
  );
  assert.equal(poly.xBounds[0]?.exact, '0');
  assert.equal(poly.xBounds[1]?.exact, '5');
  assert.equal(poly.yBounds[0]?.exact, '0');
  assert.equal(poly.yBounds[1]?.exact, '4');
  assert.equal(poly.contains(2, 2), true);
  assert.equal(poly.contains(4, 2), true);
  assert.equal(poly.contains(5, 1), false);

  // Unbounded feasible wedge: x >= 0, y >= 0, x + y >= 2 -> vertices (2,0), (0,2), rays (1,0), (0,1)
  const wedge = computeLinearFeasibleRegion(['x >= 0', 'y >= 0', 'x + y >= 2']);
  assert.equal(wedge.status, 'unbounded');
  assert.equal(wedge.isFeasible, true);
  assert.equal(wedge.isBounded, false);
  assert.equal(wedge.area, null);
  assert.equal(wedge.vertices.length, 2);
  assert.equal(wedge.recessionRays.length, 2);
  assert.equal(wedge.xBounds[0]?.exact, '0');
  assert.equal(wedge.xBounds[1], null);
  assert.equal(wedge.contains(3, 1), true);
  assert.equal(wedge.contains(0.5, 0.5), false);

  // Parallel strip via chained inequality + custom variables
  const strip = computeLinearFeasibleRegion(['1 <= u <= 3'], { variables: ['u', 'v'] });
  assert.deepEqual(strip.variables, ['u', 'v']);
  assert.equal(strip.status, 'unbounded');
  assert.equal(strip.isFeasible, true);
  assert.equal(strip.xBounds[0]?.exact, '1');
  assert.equal(strip.xBounds[1]?.exact, '3');
  assert.equal(strip.yBounds[0], null);
  assert.equal(strip.yBounds[1], null);
  assert.equal(strip.contains(2, 100), true);
  assert.equal(strip.contains(0, 0), false);

  // Strict open region & infeasible systems
  const openTri = computeLinearFeasibleRegion([
    { a: 1, b: 0, op: '>', c: 0 },
    { a: 0, b: 1, op: '>', c: 0 },
    { a: 1, b: 1, op: '<', c: 2 },
  ]);
  assert.equal(openTri.isFeasible, true);
  assert.equal(openTri.hasStrictBoundaries, true);
  assert.equal(openTri.edges.every((e) => e.strict), true);
  assert.equal(openTri.contains(0.5, 0.5), true);
  assert.equal(openTri.contains(0, 0.5), false);

  const emptyStrict = computeLinearFeasibleRegion(['x >= 1', 'x <= 1', 'x > 1']);
  assert.equal(emptyStrict.status, 'infeasible');
  assert.equal(emptyStrict.isFeasible, false);

  const emptyDisjoint = computeLinearFeasibleRegion(['x + y <= 1', 'x + y >= 4']);
  assert.equal(emptyDisjoint.status, 'infeasible');
  assert.equal(emptyDisjoint.isFeasible, false);

  assert.throws(
    () => computeLinearFeasibleRegion([]),
    (e: unknown) => isFastCalcError(e) && e.code === 'INVALID_INPUT',
  );
  assert.throws(
    () => computeLinearFeasibleRegion(['x*y <= 4']),
    (e: unknown) => isFastCalcError(e) && e.code === 'INVALID_INPUT',
  );
});

test('Wave 9 STT 37 solveLinearProgram2D: exact max/min, multiple optima, unbounded & strict boundaries', () => {
  // Textbook LP: Maximize & Minimize F = 3x + 2y subject to x + 2y <= 8, 2x + y <= 10, x >= 0, y >= 0
  // Values at (0,0)=0, (5,0)=15, (4,2)=16, (0,4)=8 => max=16 at (4,2), min=0 at (0,0)
  const lp1 = solveLinearProgram2D({
    objective: 'F = 3*x + 2*y',
    constraints: ['x + 2*y <= 8', '2*x + y <= 10', 'x >= 0', 'y >= 0'],
  });
  assert.equal(lp1.kind, 'linear-program-2d');
  assert.equal(lp1.status, 'optimal');
  assert.equal(lp1.vertexEvaluations.length, 4);
  assert.equal(lp1.max?.value.exact, '16');
  assert.equal(lp1.max?.attained, true);
  assert.equal(lp1.max?.hasMultipleOptimalSolutions, false);
  assert.deepEqual(lp1.max?.optimalVertices[0]?.coords, [4, 2]);
  assert.equal(lp1.min?.value.exact, '0');
  assert.deepEqual(lp1.min?.optimalVertices[0]?.coords, [0, 0]);
  assert.equal(lp1.unboundedAbove, false);
  assert.equal(lp1.unboundedBelow, false);

  // Multiple optimal vertices along edge x + y = 4
  const multi = solveLinearProgram2D(
    {
      objective: { a: 1, b: 1, c: 2 },
      constraints: ['x >= 0', 'y >= 0', 'x <= 3', 'y <= 3', 'x + y <= 4'],
    },
    { goal: 'max' },
  );
  assert.equal(multi.status, 'optimal');
  assert.equal(multi.max?.value.exact, '6');
  assert.equal(multi.max?.hasMultipleOptimalSolutions, true);
  assert.equal(multi.max?.optimalVertices.length, 2);
  assert.equal(multi.min, null);

  // Unbounded feasible wedge with finite minimum!
  // Minimize F = 2x + 3y subject to x >= 0, y >= 0, x + y >= 2 => min = 4 at (2, 0), unboundedAbove = true
  const wedgeLp = solveLinearProgram2D({
    objective: '2*x + 3*y',
    constraints: ['x >= 0', 'y >= 0', 'x + y >= 2'],
    goal: 'both',
  });
  assert.equal(wedgeLp.status, 'optimal');
  assert.equal(wedgeLp.unboundedAbove, true);
  assert.equal(wedgeLp.unboundedBelow, false);
  assert.equal(wedgeLp.max, null);
  assert.equal(wedgeLp.min?.value.exact, '4');
  assert.deepEqual(wedgeLp.min?.optimalVertices[0]?.coords, [2, 0]);

  // If goal is 'max' on unboundedAbove region => status 'unbounded'
  const wedgeMaxOnly = solveLinearProgram2D({
    objective: '2*x + 3*y',
    constraints: ['x >= 0', 'y >= 0', 'x + y >= 2'],
    goal: 'max',
  });
  assert.equal(wedgeMaxOnly.status, 'unbounded');
  assert.equal(wedgeMaxOnly.max, null);

  // Parallel strip bounded along x: F = 2*x + 1 on 1 <= x <= 3 => min=3, max=7
  const stripLp = solveLinearProgram2D({
    objective: '2*x + 1',
    constraints: ['1 <= x <= 3'],
  });
  assert.equal(stripLp.status, 'optimal');
  assert.equal(stripLp.min?.value.exact, '3');
  assert.equal(stripLp.max?.value.exact, '7');

  // Strict open region: sup = 2, inf = 0, attained = false
  const strictLp = solveLinearProgram2D({
    objective: 'x + y',
    constraints: ['x > 0', 'y > 0', 'x + y < 2'],
  });
  assert.equal(strictLp.max?.value.exact, '2');
  assert.equal(strictLp.max?.attained, false);
  assert.equal(strictLp.min?.value.exact, '0');
  assert.equal(strictLp.min?.attained, false);

  // Infeasible LP
  const infeasLp = solveLinearProgram2D({
    objective: 'x + y',
    constraints: ['x + y <= 1', 'x + y >= 3'],
  });
  assert.equal(infeasLp.status, 'infeasible');
  assert.equal(infeasLp.max, null);
  assert.equal(infeasLp.min, null);
});
