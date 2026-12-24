import test from 'node:test';
import assert from 'node:assert/strict';

import {
  buildScene,
  buildPiecewiseTable,
  buildSignTable,
  buildVariationModel,
  compileExpression,
  computeArcLength,
  computeArea,
  computeAsymptotes,
  computeCentroid,
  computeConcavity,
  computeConic,
  computeContinuity,
  computeCurveIntersections,
  computeCurvePath,
  computeDifferentiability,
  computeDomain,
  computeIntegral,
  computeInverse,
  computeKinematics,
  computeLimit,
  computeLineRelation,
  computeNormal,
  computeOptimum,
  computeParamCondition,
  computeParametricAnalysis,
  computeSolid,
  computeSolutionsAt,
  computeSpecialPoints,
  computeSummary,
  computeSurfaceArea,
  computeSymmetry,
  computeTangents,
  computeTaylor,
  computeValueTable,
  computeVariationTable,
  createAccumulation,
  createComposite,
  createConic,
  createContext,
  createFunction,
  createImplicit,
  createParametric,
  createPiecewise,
  createPolar,
  createPolyline,
  createSpline,
  createTransform,
  defaultContext,
  deriveParams,
  derivePiecewiseBranch,
  FASTCALC_ERROR_CODES,
  formatNumber,
  isFastCalcError,
  MAX_AST_DEPTH,
  MAX_EXPRESSION_LENGTH,
  parseExpression,
  renderSvg,
  solveOde,
  solveOdeRk4,
} from '../src/index.js';

test('Wave 3 safe recursive-descent math parser & limits', () => {
  const fn = compileExpression('2*sin(x) + cos(pi*t) - ln(e) + sqrt(abs(y))');
  const val = fn({ x: Math.PI / 2, t: 0, y: -9 });
  assert.ok(Math.abs(val - (2 * 1 + 1 - 1 + 3)) < 1e-12);

  // Precedence, unary minus, right-associative power, implicit multiplication
  const poly = compileExpression('-x^2 + 3x + 2^(1+1)');
  assert.equal(poly({ x: 2 }), -4 + 6 + 4);

  // All built-in functions
  const funcs = compileExpression('tan(0) + asin(0) + acos(1) + atan(0) + exp(0) + log(100) + floor(2.9) + ceil(2.1) + sign(-5)');
  assert.ok(Math.abs(funcs() - (0 + 0 + 0 + 0 + 1 + 2 + 2 + 3 - 1)) < 1e-12);

  // Length limit
  const tooLong = 'x+'.repeat(MAX_EXPRESSION_LENGTH);
  assert.throws(
    () => parseExpression(tooLong),
    (err) => isFastCalcError(err) && err.code === FASTCALC_ERROR_CODES.LIMIT_EXCEEDED,
  );

  // Depth limit
  const tooDeep = '('.repeat(MAX_AST_DEPTH + 2) + '1' + ')'.repeat(MAX_AST_DEPTH + 2);
  assert.throws(
    () => parseExpression(tooDeep),
    (err) => isFastCalcError(err) && err.code === FASTCALC_ERROR_CODES.LIMIT_EXCEEDED,
  );

  // Syntax error
  assert.throws(
    () => parseExpression('2 * + * 3'),
    (err) => isFastCalcError(err) && err.code === FASTCALC_ERROR_CODES.PARSE_ERROR,
  );
});

test('Wave 3 2a/2b/2c factories, deepFreeze, context registration & formatNumber', () => {
  defaultContext.clear();
  const ctx = createContext();

  const f = createFunction('x^2 + a', { id: 'f_quad', params: { a: 1 }, context: ctx });
  assert.equal(f.kind, 'function');
  assert.equal(f.evaluate(2), 5);
  assert.ok(Object.isFrozen(f));
  assert.ok(Object.isFrozen(f.params));
  assert.equal(ctx.get('f_quad'), f);

  const pw = createPiecewise(
    [
      { range: [-10, 0], expr: '-x' },
      { condition: (x) => x > 0, expr: 'x^2' },
    ],
    { id: 'pw_abs', context: ctx },
  );
  assert.equal(pw.kind, 'piecewise');
  assert.equal(pw.evaluate(-3), 3);
  assert.equal(pw.evaluate(3), 9);

  const branch1 = derivePiecewiseBranch(pw, 1);
  assert.equal(branch1.kind, 'function');
  assert.equal(branch1.evaluate(4), 16);

  const param = createParametric('cos(t)', 'sin(t)', { id: 'circle_p', tRange: [0, 2 * Math.PI] });
  assert.equal(param.kind, 'parametric');
  assert.ok(Math.abs(param.evaluate(0)[0] - 1) < 1e-12);
  assert.ok(defaultContext.has('circle_p'));

  const polar = createPolar('1 + cos(t)', { id: 'cardioid' });
  assert.equal(polar.kind, 'polar');
  assert.ok(Math.abs(polar.evaluate(0)[0] - 2) < 1e-12);

  const imp = createImplicit('x^2 + y^2 - 4', { id: 'imp_c' });
  assert.equal(imp.kind, 'implicit');
  assert.equal(imp.evaluate(2, 0), 0);

  const conic = createConic({ type: 'ellipse', center: [0, 0], a: 3, b: 2 }, { id: 'el_1' });
  assert.equal(conic.kind, 'conic');
  assert.ok(Math.abs(conic.evaluate(3, 0)) < 1e-12);

  const poly = createPolyline([[0, 0], [1, 2], [3, 1]], { id: 'pl_1' });
  assert.equal(poly.kind, 'polyline');
  assert.equal(poly.points.length, 3);

  const spline = createSpline([[0, 0], [1, 1], [2, 0], [3, 1]], { id: 'sp_1' });
  assert.equal(spline.kind, 'spline');
  assert.ok(Math.abs(spline.evaluate(0)[0]) < 1e-12);

  // 2b derived factories
  const accum = createAccumulation('x^2', { lowerBound: 0, steps: 200 });
  assert.ok(Math.abs(accum.evaluate(1) - 1 / 3) < 1e-6);

  const comp = createComposite('x^2', 'x + 1');
  assert.equal(comp.evaluate(2), 9);

  const absY = createTransform('x - 2', 'absY');
  assert.equal(absY.evaluate(0), 2);
  const absX = createTransform('x - 2', 'absX');
  assert.equal(absX.evaluate(-3), 1);

  // 2c deriveParams & formatNumber
  const dp = deriveParams('m*x^2 + n*x + c', { m: 2 });
  assert.deepEqual(dp.names, ['m', 'n', 'c']);
  assert.deepEqual(dp.unbound, ['n', 'c']);
  assert.equal(dp.values['m'], 2);

  assert.equal(formatNumber(-0), '0');
  assert.equal(formatNumber(3.1415926, { decimals: 2 }), '3.14');
  assert.equal(formatNumber(Infinity), '∞');
  assert.equal(formatNumber(1.5, { locale: 'vi' }), '1,5');

  // Render SVG on created entity
  const svg = renderSvg(buildScene(f));
  assert.ok(svg.startsWith('<svg '));
  assert.ok(svg.includes('f_quad'));
});

test('Wave 3 calculus accuracy: integral, limit, RK4, Taylor, asymptotes, tangents, variation', () => {
  // ∫_0^1 x^2 dx = 1/3
  const integ = computeIntegral('x^2', { range: [0, 1] });
  assert.ok(Math.abs(integ.value - 1 / 3) < 1e-7);
  assert.ok(Object.isFrozen(integ));

  const area = computeArea('x^2', { range: [0, 1] });
  assert.ok(Math.abs(area.area - 1 / 3) < 1e-7);

  // lim_{x->0} sin(3x)/x = 3
  const lim = computeLimit('sin(3*x)/x', { at: 0 });
  assert.equal(lim.exists, true);
  assert.ok(lim.value !== null && Math.abs(lim.value - 3) < 1e-5);

  // RK4 y' = y, y(0) = 1 => y(1) = e
  const rk4 = solveOdeRk4('y', { x0: 0, y0: 1, xEnd: 1, steps: 100 });
  assert.ok(Math.abs(rk4.finalPoint[1] - Math.E) < 1e-7);
  const ode = solveOde('y', { x0: 0, y0: 1, xEnd: 1, steps: 100, method: 'rk4' });
  assert.ok(Math.abs(ode.finalPoint[1] - Math.E) < 1e-7);

  // Taylor exp(x) around 0: 1 + x + x^2/2 + x^3/6 + x^4/24
  const taylor = computeTaylor('exp(x)', { at: 0, degree: 4 });
  assert.ok(Math.abs((taylor.coefficients[0] ?? 0) - 1) < 1e-6);
  assert.ok(Math.abs((taylor.coefficients[1] ?? 0) - 1) < 1e-5);
  assert.ok(Math.abs((taylor.coefficients[2] ?? 0) - 0.5) < 1e-4);
  assert.ok(Math.abs(taylor.evaluate(0.5) - Math.exp(0.5)) < 1e-3);

  // Asymptotes of (x^2 + 1)/(x - 1): vertical x=1, oblique y = x + 1
  const asym = computeAsymptotes('(x^2 + 1)/(x - 1)', { range: [-5, 5] });
  assert.ok(asym.vertical.some((v) => Math.abs(v - 1) < 1e-3));
  assert.ok(asym.oblique.some((o) => Math.abs(o.slope - 1) < 1e-3 && Math.abs(o.intercept - 1) < 1e-3));

  // Tangents & Normal for x^2 at x = 2 => y = 4x - 4
  const tan = computeTangents('x^2', { at: 2 });
  assert.ok(Math.abs(tan.slope - 4) < 1e-6);
  assert.ok(Math.abs(tan.intercept - -4) < 1e-6);

  const norm = computeNormal('x^2', { at: 2 });
  assert.ok(Math.abs(norm.slope - -0.25) < 1e-6);

  // Variation table for x^2 - 4x + 3 on [0, 4] => extremum at x = 2
  const vt = computeVariationTable('x^2 - 4*x + 3', { range: [0, 4] });
  assert.ok(vt.points.some((p) => p.kind === 'extremum' && Math.abs(p.x - 2) < 1e-4));
  assert.equal(vt.intervals[0]?.trend, 'decreasing');
  assert.equal(vt.intervals[1]?.trend, 'increasing');

  const model = buildVariationModel(vt);
  assert.equal(model.kind, 'variation-model');
  assert.ok(Object.isFrozen(model));

  const signTbl = buildSignTable('x^2 - 1', [-2, 2]);
  assert.equal(signTbl.kind, 'table');
  assert.ok(signTbl.rows.length >= 3);

  const pw = createPiecewise([{ range: [-2, 0], expr: '-x' }, { range: [0, 2], expr: 'x' }]);
  const pwTbl = buildPiecewiseTable(pw);
  assert.equal(pwTbl.rows.length, 2);
});

test('Wave 3 remaining 3a/3b compute functions & fail-fast abort/validation', () => {
  // 3a
  const dom = computeDomain('sqrt(x)', { range: [-2, 2] });
  assert.equal(dom.isAllRealInRange, false);
  assert.ok(dom.intervals.length >= 1);

  const lr = computeLineRelation('x^2', { line: { slope: 0, intercept: 1 }, range: [-2, 2] });
  assert.equal(lr.relation, 'intersecting');
  assert.equal(lr.intersections.length, 2);

  const sym = computeSymmetry('x^2');
  assert.equal(sym.isEven, true);

  const vt = computeValueTable('x + 1', { xValues: [0, 1, 2] });
  assert.equal(vt.rows[2]?.y, 3);

  const sum = computeSummary('x^2 - 1', { range: [-2, 2] });
  assert.equal(sum.roots.length, 2);

  // 3b
  const arc = computeArcLength('2*x', { range: [0, 1] });
  assert.ok(Math.abs(arc.length - Math.sqrt(5)) < 1e-5);

  const cent = computeCentroid('1', { range: [0, 2] });
  assert.ok(Math.abs(cent.centroid[0] - 1) < 1e-6);
  assert.ok(Math.abs(cent.centroid[1] - 0.5) < 1e-6);

  const conc = computeConcavity('x^3', { range: [-2, 2] });
  assert.ok(conc.inflectionPoints.some((p) => Math.abs(p[0]) < 1e-3));

  const conic = createConic({ type: 'circle', center: [1, 2], radius: 3 });
  const conicInfo = computeConic(conic);
  assert.equal(conicInfo.eccentricity, 0);

  const cont = computeContinuity('abs(x)', { at: 0 });
  assert.equal(cont.continuous, true);

  const diff = computeDifferentiability('abs(x)', { at: 0 });
  assert.equal(diff.differentiable, false);

  const inter = computeCurveIntersections('x^2', 'x + 2', { range: [-3, 3] });
  assert.equal(inter.length, 2);

  const path = computeCurvePath('x^2', { range: [-1, 1], samples: 10 });
  assert.equal(path.length, 11);

  const inv = computeInverse('x^3', { range: [-2, 2] });
  assert.equal(inv.isMonotonic, true);
  const inv8 = inv.evaluateInverse(8);
  assert.ok(inv8 !== null && Math.abs(inv8 - 2) < 1e-6);

  const circleParam = createParametric('cos(t)', 'sin(t)', { tRange: [0, Math.PI] });
  const kin = computeKinematics(circleParam, { at: 0 });
  assert.ok(Math.abs(kin.speed - 1) < 1e-5);
  assert.ok(Math.abs(kin.curvature - 1) < 1e-4);

  const pAnalysis = computeParametricAnalysis(circleParam);
  assert.ok(Math.abs(pAnalysis.arcLength - Math.PI) < 1e-5);

  const opt = computeOptimum('x^2 - 2*x + 5', { range: [-2, 4] });
  assert.ok(opt.min !== null && Math.abs(opt.min[0] - 1) < 1e-5 && Math.abs(opt.min[1] - 4) < 1e-5);

  const pCond = computeParamCondition('x^2 - m', {
    paramName: 'm',
    paramRange: [-2, 2],
    xRange: [-3, 3],
    predicate: (rootsCount) => rootsCount === 2,
    paramSteps: 8,
  });
  assert.ok(pCond.matchingValues.every((m) => m > 0));

  const solid = computeSolid('1', { range: [0, 2], axis: 'x' });
  assert.ok(Math.abs(solid.volume - 2 * Math.PI) < 1e-5);

  const sols = computeSolutionsAt('x^2', { range: [-3, 3], y: 4 });
  assert.equal(sols.length, 2);

  const sp = computeSpecialPoints('x^2 - 4', { range: [-3, 3] });
  assert.equal(sp.xIntercepts.length, 2);
  assert.ok(sp.yIntercept !== null && sp.yIntercept[1] === -4);

  const surf = computeSurfaceArea('1', { range: [0, 2] });
  assert.ok(Math.abs(surf.surfaceArea - 4 * Math.PI) < 1e-5);

  // Fail-fast: unknown option, invalid id, aborted signal
  assert.throws(
    () => createFunction('x', { unknownKey: 1 } as never),
    (err) => isFastCalcError(err) && err.code === FASTCALC_ERROR_CODES.INVALID_OPTION,
  );
  assert.throws(
    () => createFunction('x', { id: '123bad' }),
    (err) => isFastCalcError(err) && err.code === FASTCALC_ERROR_CODES.INVALID_ID,
  );
  assert.throws(
    () => computeIntegral('x^2', { range: [0, 1], signal: { aborted: true } }),
    (err) => isFastCalcError(err) && err.code === FASTCALC_ERROR_CODES.ABORTED,
  );
});
