import test from 'node:test';
import assert from 'node:assert/strict';
import {
  configureGlobal,
  getGlobalSetup,
  createContext,
  createFunction,
  evaluateExact,
  formatLatex,
  computeInverse,
  convertAngle,
  computePeriod,
  transformTrig,
  solveTrigEquation,
  isFastCalcError,
} from '../src/index.js';

const approx = (a: number, b: number, eps = 1e-7, msg?: string) => {
  assert.ok(Math.abs(a - b) <= eps, msg ?? `Expected ${a} ≈ ${b} (eps=${eps})`);
};

test('Wave 10 STT 38 & 39: arccot/acot parser, LaTeX, computeInverse, and angleUnit rad/deg mode', () => {
  // Parser & evaluateExact & formatLatex for arccot / acot
  approx(evaluateExact('arccot(0)').value!, Math.PI / 2);
  approx(evaluateExact('arccot(1)').value!, Math.PI / 4);
  approx(evaluateExact('acot(sqrt(3))').value!, Math.PI / 6);
  assert.ok(formatLatex('arccot(x)').includes('\\operatorname{arccot}'));

  // computeInverse for cot(x) on (0, pi)
  const cotInv = computeInverse('cot(x)', { range: [0.2, 2.8] });
  assert.equal(cotInv.isOneToOne, true);
  assert.equal(cotInv.direction, 'decreasing');
  assert.ok(cotInv.inverseExpr?.includes('arccot'));
  approx(cotInv.evaluateInverse(1)!, Math.PI / 4, 1e-6);

  // Per-function and per-context angleUnit: 'deg'
  const sinDeg = createFunction('sin(x)', { angleUnit: 'deg' });
  approx(sinDeg.evaluate(30), 0.5);
  approx(sinDeg.evaluate(90), 1);

  const asinDeg = createFunction('asin(x)', { angleUnit: 'deg' });
  approx(asinDeg.evaluate(0.5), 30);

  const arccotDeg = createFunction('arccot(x)', { angleUnit: 'deg' });
  approx(arccotDeg.evaluate(1), 45);

  const degCtx = createContext({ angleUnit: 'deg' });
  assert.equal(degCtx.getSettings().angleUnit, 'deg');
  const cosCtxFn = createFunction('cos(x)', { context: degCtx });
  approx(cosCtxFn.evaluate(60), 0.5);

  // Global angleUnit config with guaranteed restore
  const prevUnit = getGlobalSetup().angleUnit;
  try {
    configureGlobal({ angleUnit: 'deg' });
    assert.equal(getGlobalSetup().angleUnit, 'deg');
    const tanGlobal = createFunction('tan(x)');
    approx(tanGlobal.evaluate(45), 1);
  } finally {
    configureGlobal({ angleUnit: prevUnit });
  }
  assert.equal(getGlobalSetup().angleUnit, 'rad');
});

test('Wave 10 STT 39 convertAngle: deg/rad/grad, DMS, quadrant, normalization, and exact pi/12 values', () => {
  const a135 = convertAngle('135°');
  assert.equal(a135.kind, 'angle-conversion');
  assert.equal(a135.from, 'deg');
  assert.equal(a135.to, 'rad');
  assert.equal(a135.exact, '3*pi/4');
  assert.equal(a135.latex, '\\frac{3\\pi}{4}');
  assert.equal(a135.quadrant, 2);
  assert.equal(a135.trigValues.sin.exact, 'sqrt(2)/2');
  assert.equal(a135.trigValues.cos.exact, '-sqrt(2)/2');
  assert.equal(a135.trigValues.tan?.exact, '-1');
  assert.equal(a135.trigValues.cot?.exact, '-1');

  const toDeg = convertAngle('3*pi/4', { to: 'deg' });
  assert.equal(toDeg.from, 'rad');
  assert.equal(toDeg.to, 'deg');
  approx(toDeg.degrees, 135);
  approx(toDeg.gradians, 150);
  assert.equal(toDeg.dms.formatted, `135° 0' 0"`);

  // DMS negative parsing & gradians conversion
  const dmsNeg = convertAngle(`-30° 15' 36"`, { to: 'deg' });
  assert.equal(dmsNeg.dms.sign, -1);
  assert.equal(dmsNeg.dms.degrees, 30);
  assert.equal(dmsNeg.dms.minutes, 15);
  assert.equal(dmsNeg.dms.seconds, 36);
  approx(dmsNeg.degrees, -(30 + 15 / 60 + 36 / 3600));
  assert.equal(dmsNeg.quadrant, 4);

  const grad = convertAngle(100, { from: 'grad', to: 'deg' });
  approx(grad.degrees, 90);
  assert.equal(grad.quadrant, 'axis-positive-y');
  assert.equal(grad.trigValues.tan, null);
  assert.equal(grad.trigValues.cot?.exact, '0');

  // Principal-angle normalization & pi/12 exact table (15 deg)
  const norm = convertAngle('450°', { to: 'rad', normalize: true });
  approx(norm.normalizedDegrees, 90);
  assert.equal(norm.exact, 'pi/2');

  const a15 = convertAngle('15°');
  assert.equal(a15.exact, 'pi/12');
  assert.equal(a15.trigValues.sin.exact, '(sqrt(6) - sqrt(2))/4');
  assert.equal(a15.trigValues.cos.exact, '(sqrt(6) + sqrt(2))/4');
  assert.equal(a15.trigValues.tan?.exact, '2 - sqrt(3)');

  assert.throws(
    () => convertAngle('x + 1'),
    (e: unknown) => isFastCalcError(e) && e.code === 'INVALID_INPUT',
  );
  assert.throws(
    () => convertAngle(30, { from: 'turns' as unknown as 'deg' }),
    (e: unknown) => isFastCalcError(e) && e.code === 'INVALID_OPTION',
  );
});

test('Wave 10 STT 40 computePeriod: symbolic trig, rational LCM, harmonic reduction, constants, & callbacks', () => {
  const p1 = computePeriod('sin(3*x - pi/4)');
  assert.equal(p1.kind, 'period-analysis');
  assert.equal(p1.isPeriodic, true);
  assert.equal(p1.isExact, true);
  assert.equal(p1.exact, '2*pi/3');
  approx(p1.period!, (2 * Math.PI) / 3);

  const pTan = computePeriod('tan(2*x + 1)');
  assert.equal(pTan.exact, 'pi/2');

  const pEven = computePeriod('sin(2*x)^2');
  assert.equal(pEven.exact, 'pi/2');

  const pAbs = computePeriod('abs(cos(x))');
  assert.equal(pAbs.exact, 'pi');

  const pLcm = computePeriod('sin(2*x) + cos(3*x)');
  assert.equal(pLcm.exact, '2*pi');
  assert.equal(pLcm.componentPeriods.length, 2);

  const pPiFreq = computePeriod('sin(2*pi*x)');
  assert.equal(pPiFreq.exact, '1');
  approx(pPiFreq.period!, 1);

  // Harmonic cancellation: sin^4 x + cos^4 x = 1 - 1/2 sin^2(2x) => period pi/2
  const pHarm = computePeriod('sin(x)^4 + cos(x)^4');
  assert.equal(pHarm.isPeriodic, true);
  assert.equal(pHarm.exact, 'pi/2');

  // Constant identity => isConstant = true, isPeriodic = false
  const pConst = computePeriod('sin(x)^2 + cos(x)^2');
  assert.equal(pConst.isConstant, true);
  assert.equal(pConst.isPeriodic, false);
  assert.equal(pConst.period, null);

  // Non-periodic
  const pNon = computePeriod('x + sin(x)');
  assert.equal(pNon.isPeriodic, false);
  assert.equal(pNon.isConstant, false);

  // Numeric callback fallback
  const pCb = computePeriod((x) => Math.sin(2 * x) + Math.cos(4 * x), {
    range: [0, 4 * Math.PI],
    samples: 360,
  });
  assert.equal(pCb.isPeriodic, true);
  assert.equal(pCb.isExact, false);
  approx(pCb.period!, Math.PI, 1e-3);
});

test('Wave 10 STT 41 transformTrig: simplify, evaluate-exact, expand, reduce-power, product/sum, to-sin-cos', () => {
  const s1 = transformTrig('(sin(x) + cos(x))^2 - sin(2*x)');
  assert.equal(s1.kind, 'trig-transform');
  assert.equal(s1.isConstant, true);
  assert.equal(s1.exactValue?.exact, '1');
  assert.equal(s1.verifiedEquivalence, true);

  const s2 = transformTrig('cos(x)^4 - sin(x)^4');
  assert.equal(s2.expr, 'cos(2*x)');
  assert.equal(s2.verifiedEquivalence, true);

  const s3 = transformTrig('cos(x + pi/3) + cos(x - pi/3)');
  assert.equal(s3.expr, 'cos(x)');
  assert.equal(s3.verifiedEquivalence, true);

  const s4 = transformTrig('sin(pi/2 - x)');
  assert.equal(s4.expr, 'cos(x)');

  const s5 = transformTrig('sin(x)^2 + cos(x)^2 + sin(y)^2 + cos(y)^2');
  assert.equal(s5.isConstant, true);
  assert.equal(s5.exactValue?.exact, '2');

  const ev = transformTrig('sin(pi/6) + cos(pi/3) - tan(pi/4)', { mode: 'evaluate-exact' });
  assert.equal(ev.isConstant, true);
  assert.equal(ev.exactValue?.exact, '0');

  const expAdd = transformTrig('sin(a + b)', { mode: 'expand' });
  assert.equal(expAdd.verifiedEquivalence, true);
  assert.ok(expAdd.expr.includes('sin(a)') && expAdd.expr.includes('cos(b)'));

  const expTriple = transformTrig('cos(3*x)', { mode: 'expand' });
  assert.equal(expTriple.verifiedEquivalence, true);
  assert.ok(expTriple.appliedRules.includes('triple-angle-cos'));

  const red = transformTrig('sin(x)^2', { mode: 'reduce-power' });
  assert.equal(red.verifiedEquivalence, true);
  assert.ok(red.expr.includes('cos(2*x)'));

  const p2s = transformTrig('sin(3*x)*cos(x)', { mode: 'product-to-sum' });
  assert.equal(p2s.verifiedEquivalence, true);
  assert.ok(p2s.appliedRules.includes('product-to-sum-sin-cos'));

  const s2p = transformTrig('sin(3*x) + sin(x)', { mode: 'sum-to-product' });
  assert.equal(s2p.verifiedEquivalence, true);
  assert.ok(s2p.appliedRules.includes('sum-to-product-sin-add'));

  const s2pMixed = transformTrig('sin(x) + cos(x)', { mode: 'sum-to-product' });
  assert.equal(s2pMixed.verifiedEquivalence, true);

  const sc = transformTrig('tan(x) + cot(x)', { mode: 'to-sin-cos' });
  assert.equal(sc.verifiedEquivalence, true);
  assert.ok(sc.expr.includes('sin(x)') && sc.expr.includes('cos(x)'));
});

test('Wave 10 STT 42 & 43 solveTrigEquation: basic, matching, linear, poly, homogeneous, symmetric, domain filtering', () => {
  // Basic sin with linear argument and range sampling
  const b1 = solveTrigEquation('sin(2*x - pi/6) = sqrt(3)/2', { range: [0, Math.PI] });
  assert.equal(b1.kind, 'trig-equation-solution');
  assert.equal(b1.status, 'solved');
  assert.equal(b1.families.length, 2);
  // 2x - pi/6 = pi/3 + 2kpi => x = pi/4 + kpi; or 2x - pi/6 = 2pi/3 + 2kpi => x = 5pi/12 + kpi
  assert.deepEqual(
    b1.rangeSolutions.map((s) => s.exact),
    ['pi/4', '5*pi/12'],
  );

  // sin(x) = 1 => single family pi/2 + k*2*pi
  const bOne = solveTrigEquation('sin(x) = 1');
  assert.equal(bOne.families.length, 1);
  assert.equal(bOne.families[0]!.baseExpr, 'pi/2');

  // sin(x) = 2 => no-solution
  const bNo = solveTrigEquation('sin(x) = 2');
  assert.equal(bNo.status, 'no-solution');
  assert.equal(bNo.families.length, 0);

  // Non-special arcsin symbolic family
  const bArc = solveTrigEquation('sin(x) = 0.4');
  assert.equal(bArc.status, 'solved');
  assert.equal(bArc.families.length, 2);
  assert.ok(bArc.families[0]!.expr.includes('asin'));
  approx(Math.sin(bArc.families[0]!.sampleAt(0)), 0.4);
  approx(Math.sin(bArc.families[1]!.sampleAt(0)), 0.4);

  // Degree mode output
  const degEq = solveTrigEquation('sin(x) = 1/2', { angleUnit: 'deg', range: [0, 360] });
  assert.equal(degEq.angleUnit, 'deg');
  assert.deepEqual(
    degEq.rangeSolutions.map((s) => s.value),
    [30, 150],
  );

  // Matching trig pair: sin(2*x) = cos(x)
  const m1 = solveTrigEquation('sin(2*x) = cos(x)', { range: [0, 2 * Math.PI] });
  assert.equal(m1.equationType, 'matching-trig');
  assert.equal(m1.status, 'solved');
  for (const r of m1.rangeSolutions) {
    approx(Math.sin(2 * r.value) - Math.cos(r.value), 0, 1e-6);
  }

  // Linear a*sin(u) + b*cos(u) = c
  const lin = solveTrigEquation('sin(x) + sqrt(3)*cos(x) = 1', { range: [0, 2 * Math.PI] });
  assert.equal(lin.equationType, 'linear-sin-cos');
  assert.equal(lin.status, 'solved');
  assert.ok(lin.rangeSolutions.length >= 2);
  for (const r of lin.rangeSolutions) {
    approx(Math.sin(r.value) + Math.sqrt(3) * Math.cos(r.value), 1, 1e-6);
  }

  const linNo = solveTrigEquation('sin(x) + cos(x) = 3');
  assert.equal(linNo.status, 'no-solution');

  // Quadratic convertible cos^2 -> 1 - sin^2
  const quad = solveTrigEquation('2*cos(x)^2 - 3*sin(x) - 3 = 0', { range: [0, 2 * Math.PI] });
  assert.equal(quad.status, 'solved');
  for (const r of quad.rangeSolutions) {
    approx(2 * Math.cos(r.value) ** 2 - 3 * Math.sin(r.value) - 3, 0, 1e-6);
  }

  // Double-angle reduction cos(2x) + 3*sin(x) - 2 = 0
  const dbl = solveTrigEquation('cos(2*x) + 3*sin(x) - 2 = 0', { range: [0, 2 * Math.PI] });
  assert.equal(dbl.status, 'solved');
  for (const r of dbl.rangeSolutions) {
    approx(Math.cos(2 * r.value) + 3 * Math.sin(r.value) - 2, 0, 1e-6);
  }

  // Homogeneous deg 2: sin^2(x) - 3*sin(x)*cos(x) + 2*cos^2(x) = 0 (tan x = 1 or tan x = 2)
  const hom = solveTrigEquation('sin(x)^2 - 3*sin(x)*cos(x) + 2*cos(x)^2 = 0', {
    range: [0, Math.PI],
  });
  assert.equal(hom.equationType, 'homogeneous-deg2');
  assert.equal(hom.families.length, 2);
  for (const r of hom.rangeSolutions) {
    approx(Math.sin(r.value) ** 2 - 3 * Math.sin(r.value) * Math.cos(r.value) + 2 * Math.cos(r.value) ** 2, 0, 1e-6);
  }

  // Symmetric sin(x) + cos(x) + sin(x)*cos(x) = 1 => roots pi/2 + k*2*pi and 0 + k*2*pi
  const sym = solveTrigEquation('sin(x) + cos(x) + sin(x)*cos(x) = 1', { range: [0, 2 * Math.PI] });
  assert.equal(sym.equationType, 'symmetric-sin-cos');
  assert.equal(sym.status, 'solved');
  for (const r of sym.rangeSolutions) {
    approx(Math.sin(r.value) + Math.cos(r.value) + Math.sin(r.value) * Math.cos(r.value), 1, 1e-6);
  }

  // Domain filtering (sin(2*x)/cos(x) = 0 -> roots where cos(x) = 0 must be excluded!)
  const ratDom = solveTrigEquation('sin(2*x) / cos(x) = 0', { range: [0, 2 * Math.PI] });
  assert.equal(ratDom.status, 'solved');
  assert.ok(ratDom.domainConditions.length > 0);
  // sin(2x) = 0 gives k*pi/2, excluding odd multiples (pi/2, 3pi/2) leaves only 0, pi, 2pi
  assert.deepEqual(
    ratDom.rangeSolutions.map((s) => s.exact),
    ['0', 'pi', '2*pi'],
  );

  // tan domain exclusion in product (2*sin(x) - 1)*tan(x) = 0
  const prodDom = solveTrigEquation('(2*sin(x) - 1) * tan(x) = 0');
  assert.ok(prodDom.domainConditions.includes('cos(x) != 0'));
  assert.equal(prodDom.evaluateInRange([0, Math.PI]).map((s) => s.exact).join(','), '0,pi/6,5*pi/6,pi');

  // Abort signal check
  const ac = new AbortController();
  ac.abort();
  assert.throws(
    () => solveTrigEquation('sin(x) = 0', { signal: ac.signal }),
    (e: unknown) => isFastCalcError(e) && e.code === 'ABORTED',
  );
});
