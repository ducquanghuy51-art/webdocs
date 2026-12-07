import { createFunction, } from '../core/factories.js';
import { FastCalcError, FASTCALC_ERROR_CODES } from '../errors/index.js';
import { kahanSum } from '../internal/math/index.js';
import { compileExpression, evaluateAst } from '../internal/parser/index.js';
import { computeRationalEndAsymptote, computeRationalLimitAtInfExact, evalAstInQuadField, extractRationalPolynomials, formatQuadSurdLatex, parseQuadSurdFromExact, snapNiceNumber, } from './symbolic-helpers.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertPlainObject, checkAborted, enforceLimit, rejectUnknownKeys, validateFinite, validateRange, } from '../internal/validation/index.js';
import { formatAstExpr } from './algebra.js';
import { analyzeGeneralSymmetry, computeDerivative, computeDifferential, deriveDerivative, solveParametricCalculus, solveTangentLines, trySymbolicDerivativeAst, } from './calculus-analysis.js';
import { solveEquation } from './equations.js';
import { analyzeConicFull, extractMarchingSquares, polarTangentAtLineEquation, sampleConicCurvePath, } from './geometry-analysis.js';
import { analyzeExactDomain, analyzeSymbolicInverse, computeRange, isIntervalSetSymmetricAboutZero, resolveTargetInfo, } from './general-functions.js';
import { buildIntervalEntity, intersectIntervals } from './intervals.js';
import { computeContinuity, computeIntervalContinuity, computeLimit, computeSequenceLimit, verifyIntermediateValue, } from './limits-continuity.js';
export { computeRange, computeDerivative, deriveDerivative, computeDifferential, solveTangentLines, solveParametricCalculus, computeLimit, computeContinuity, computeSequenceLimit, computeIntervalContinuity, verifyIntermediateValue, };
const MAX_STEPS = 100_000;
function toScalarFn(target, operation) {
    if (typeof target === 'function')
        return target;
    if (typeof target === 'string') {
        const compiled = compileExpression(target);
        return (x, params) => compiled(params ? { ...params, x } : { x });
    }
    if (target && typeof target === 'object' && 'evaluate' in target && typeof target.evaluate === 'function') {
        return target.evaluate;
    }
    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, 'Expected a math expression string, callback, FunctionEntity, or PiecewiseEntity.');
}
function deriv1(fn, x, h = 1e-5) {
    const f1 = fn(x + h);
    const f2 = fn(x - h);
    const f3 = fn(x + 2 * h);
    const f4 = fn(x - 2 * h);
    // 4th-order central difference: (-f(x+2h) + 8f(x+h) - 8f(x-h) + f(x-2h)) / (12h)
    if (Number.isFinite(f3) && Number.isFinite(f4) && Number.isFinite(f1) && Number.isFinite(f2)) {
        return (-f3 + 8 * f1 - 8 * f2 + f4) / (12 * h);
    }
    return (f1 - f2) / (2 * h);
}
function deriv2(fn, x, h = 1e-4) {
    const f0 = fn(x);
    const fp = fn(x + h);
    const fm = fn(x - h);
    return (fp - 2 * f0 + fm) / (h * h);
}
function simpsonComposite(fn, a, b, steps, signal, operation = 'computeIntegral') {
    if (a === b)
        return 0;
    const sign = a > b ? -1 : 1;
    const lo = Math.min(a, b);
    const hi = Math.max(a, b);
    const n = steps % 2 === 0 ? steps : steps + 1;
    const h = (hi - lo) / n;
    const terms = [fn(lo), fn(hi)];
    for (let i = 1; i < n; i += 1) {
        if (i % 500 === 0)
            checkAborted(signal, operation);
        const x = lo + i * h;
        const y = fn(x);
        if (!Number.isFinite(y)) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, operation, `Integrand is non-finite at x = ${x}.`, { x, y });
        }
        terms.push((i % 2 === 0 ? 2 : 4) * y);
    }
    return sign * (kahanSum(terms) * h) / 3;
}
function bisectRoot(fn, a, b, tol = 1e-10, maxIter = 80) {
    let lo = a;
    let hi = b;
    let flo = fn(lo);
    let fhi = fn(hi);
    if (!Number.isFinite(flo) || !Number.isFinite(fhi))
        return null;
    if (Math.abs(flo) <= tol)
        return lo;
    if (Math.abs(fhi) <= tol)
        return hi;
    if (flo * fhi > 0)
        return null;
    for (let i = 0; i < maxIter; i += 1) {
        const mid = 0.5 * (lo + hi);
        const fmid = fn(mid);
        if (!Number.isFinite(fmid))
            return null;
        if (Math.abs(fmid) <= tol || Math.abs(hi - lo) * 0.5 <= tol) {
            return mid;
        }
        if (flo * fmid <= 0) {
            hi = mid;
            fhi = fmid;
        }
        else {
            lo = mid;
            flo = fmid;
        }
    }
    return 0.5 * (lo + hi);
}
function findRootsInRange(fn, min, max, samples = 400, tol = 1e-9, signal, operation = 'findRoots') {
    const roots = [];
    const step = (max - min) / samples;
    let prevX = min;
    let prevY = fn(prevX);
    const pushUnique = (r) => {
        const clean = Math.abs(r) < 1e-12 ? 0 : r;
        if (roots.every((existing) => Math.abs(existing - clean) > 1e-6)) {
            roots.push(clean);
        }
    };
    if (Number.isFinite(prevY) && Math.abs(prevY) <= tol) {
        pushUnique(prevX);
    }
    for (let i = 1; i <= samples; i += 1) {
        if (i % 200 === 0)
            checkAborted(signal, operation);
        const x = i === samples ? max : min + i * step;
        const y = fn(x);
        if (Number.isFinite(prevY) && Number.isFinite(y)) {
            if (Math.abs(y) <= tol) {
                pushUnique(x);
            }
            else if (prevY * y < 0) {
                const root = bisectRoot(fn, prevX, x, tol);
                if (root !== null)
                    pushUnique(root);
            }
        }
        prevX = x;
        prevY = y;
    }
    return roots.sort((a, b) => a - b);
}
export function computeArea(target, options) {
    assertPlainObject(options, 'computeArea');
    rejectUnknownKeys(options, ['range', 'second', 'signed', 'steps', 'signal'], 'computeArea');
    checkAborted(options.signal, 'computeArea');
    const steps = options.steps !== undefined ? Math.max(10, Math.round(validateFinite(options.steps, 'computeArea', 'steps'))) : 400;
    enforceLimit(steps, MAX_STEPS, 'computeArea', 'steps');
    const signed = options.signed ?? false;
    if (typeof target === 'object' && target !== null && 'kind' in target && target.kind === 'polar') {
        const polar = target;
        const [a, b] = options.range ? validateRange(options.range, 'computeArea') : polar.thetaRange;
        const secondPolar = options.second !== undefined &&
            typeof options.second === 'object' &&
            options.second !== null &&
            'kind' in options.second &&
            options.second.kind === 'polar'
            ? options.second
            : null;
        const area = simpsonComposite((th) => {
            const r1 = polar.evaluateRadius(th);
            if (!secondPolar)
                return 0.5 * r1 * r1;
            const r2 = secondPolar.evaluateRadius(th);
            const diff = 0.5 * (r1 * r1 - r2 * r2);
            return signed ? diff : Math.abs(diff);
        }, a, b, steps, options.signal, 'computeArea');
        return deepFreeze({ area, range: [a, b], signed });
    }
    const [a, b] = validateRange(options.range, 'computeArea');
    const f = toScalarFn(target, 'computeArea');
    const g = options.second !== undefined ? toScalarFn(options.second, 'computeArea') : null;
    const integrand = (x) => {
        const diff = g ? f(x) - g(x) : f(x);
        return signed ? diff : Math.abs(diff);
    };
    const area = simpsonComposite(integrand, a, b, steps, options.signal, 'computeArea');
    return deepFreeze({ area, range: [a, b], signed });
}
export function computeDomain(target, options = {}) {
    assertPlainObject(options, 'computeDomain');
    rejectUnknownKeys(options, ['range', 'variable', 'samples', 'signal'], 'computeDomain');
    checkAborted(options.signal, 'computeDomain');
    const [min, max] = options.range ? validateRange(options.range, 'computeDomain') : [-10, 10];
    const samples = options.samples !== undefined
        ? Math.max(20, Math.round(validateFinite(options.samples, 'computeDomain', 'samples')))
        : 400;
    enforceLimit(samples, MAX_STEPS, 'computeDomain', 'samples');
    const resolved = resolveTargetInfo(target, options.variable, 'computeDomain');
    const fn = resolved.fn;
    const exact = analyzeExactDomain(target, { variable: resolved.variable, operation: 'computeDomain' });
    if (exact.domainSet) {
        const clipped = intersectIntervals(exact.domainSet.intervals, [
            { start: min, end: max, startOpen: false, endOpen: false },
        ]);
        const intervals = clipped.map((iv) => [iv.start, iv.end]);
        const excludedPoints = [];
        const pushExcluded = (val) => {
            const clean = Math.abs(val) < 1e-12 ? 0 : Number(val.toFixed(6));
            if (excludedPoints.every((e) => Math.abs(e - clean) > 1e-6)) {
                excludedPoints.push(clean);
            }
        };
        const step = (max - min) / samples;
        for (let i = 0; i <= samples; i += 1) {
            if (i % 200 === 0)
                checkAborted(options.signal, 'computeDomain');
            const x = i === samples ? max : min + i * step;
            if (!exact.domainSet.contains(x)) {
                pushExcluded(x);
            }
        }
        for (const ex of exact.exactExcludedPoints) {
            if (ex.value >= min - 1e-12 && ex.value <= max + 1e-12) {
                pushExcluded(ex.value);
            }
        }
        excludedPoints.sort((a, b) => a - b);
        const isAllRealInRange = clipped.length === 1 &&
            Math.abs(clipped[0].start - min) <= 1e-12 &&
            Math.abs(clipped[0].end - max) <= 1e-12 &&
            !clipped[0].startOpen &&
            !clipped[0].endOpen;
        return deepFreeze({
            kind: 'domain-analysis',
            isExact: exact.isExact,
            domainSet: exact.domainSet,
            notation: exact.notation,
            latex: exact.latex,
            isAllReal: exact.isAllReal,
            exactExcludedPoints: exact.exactExcludedPoints,
            conditions: exact.conditions,
            contains: exact.domainSet.contains,
            intervals,
            excludedPoints,
            isAllRealInRange,
        });
    }
    const asymChecks = [];
    for (const cond of exact.conditions) {
        if (cond.kind === 'trig-asymptote') {
            const lhsExpr = cond.conditionExpr.replace(/\s*!=\s*0$/, '').trim();
            try {
                const compiled = compileExpression(lhsExpr);
                const activeVar = resolved.variable;
                asymChecks.push((x) => Math.abs(compiled({ [activeVar]: x })) > 1e-12);
            }
            catch {
                // ignore unparseable condition
            }
        }
    }
    const isValidAt = (x) => typeof x === 'number' &&
        Number.isFinite(x) &&
        Number.isFinite(fn(x)) &&
        asymChecks.every((chk) => chk(x));
    const intervals = [];
    const excludedPoints = [];
    const step = (max - min) / samples;
    let start = null;
    let prevX = min;
    for (let i = 0; i <= samples; i += 1) {
        if (i % 200 === 0)
            checkAborted(options.signal, 'computeDomain');
        const x = i === samples ? max : min + i * step;
        const valid = isValidAt(x);
        if (valid) {
            if (start === null)
                start = x;
            prevX = x;
        }
        else {
            excludedPoints.push(Number(x.toFixed(6)));
            if (start !== null) {
                intervals.push([start, prevX]);
                start = null;
            }
        }
    }
    if (start !== null) {
        intervals.push([start, max]);
    }
    const sampledSet = buildIntervalEntity(intervals.map(([a, b]) => ({ start: a, end: b, startOpen: false, endOpen: false })), {}, 'computeDomain');
    const containsFn = (x) => isValidAt(x);
    return deepFreeze({
        kind: 'domain-analysis',
        isExact: false,
        domainSet: null,
        notation: exact.notation || sampledSet.notation,
        latex: exact.latex || sampledSet.latex,
        isAllReal: false,
        exactExcludedPoints: [],
        conditions: exact.conditions,
        contains: containsFn,
        intervals,
        excludedPoints,
        isAllRealInRange: excludedPoints.length === 0,
    });
}
export function computeLineRelation(target, options) {
    assertPlainObject(options, 'computeLineRelation');
    rejectUnknownKeys(options, ['line', 'range', 'otherLine'], 'computeLineRelation');
    assertPlainObject(options.line, 'computeLineRelation');
    const m1 = validateFinite(options.line.slope, 'computeLineRelation', 'line.slope');
    const b1 = validateFinite(options.line.intercept, 'computeLineRelation', 'line.intercept');
    if (options.otherLine || (typeof target === 'object' && target !== null && 'slope' in target && 'intercept' in target)) {
        const l2 = options.otherLine ?? target;
        const m2 = validateFinite(l2.slope, 'computeLineRelation', 'otherLine.slope');
        const b2 = validateFinite(l2.intercept, 'computeLineRelation', 'otherLine.intercept');
        if (Math.abs(m1 - m2) < 1e-9) {
            return deepFreeze({
                relation: Math.abs(b1 - b2) < 1e-9 ? 'coincident' : 'parallel',
                intersections: [],
                angleDeg: 0,
            });
        }
        const x = (b2 - b1) / (m1 - m2);
        const y = m1 * x + b1;
        const isPerp = Math.abs(m1 * m2 + 1) < 1e-9;
        const angleRad = Math.atan(Math.abs((m2 - m1) / (1 + m1 * m2)));
        return deepFreeze({
            relation: isPerp ? 'perpendicular' : 'intersecting',
            intersections: [[x, y]],
            angleDeg: isPerp ? 90 : (angleRad * 180) / Math.PI,
        });
    }
    const fn = toScalarFn(target, 'computeLineRelation');
    const [min, max] = options.range ? validateRange(options.range, 'computeLineRelation') : [-10, 10];
    const diffFn = (x) => fn(x) - (m1 * x + b1);
    const xs = findRootsInRange(diffFn, min, max, 400, 1e-7);
    const intersections = xs.map((x) => [x, m1 * x + b1]);
    if (intersections.length === 0) {
        return deepFreeze({ relation: 'disjoint', intersections: [] });
    }
    const hasTangent = xs.some((x) => Math.abs(deriv1(fn, x) - m1) < 1e-4);
    return deepFreeze({
        relation: hasTangent && intersections.length === 1 ? 'tangent' : 'intersecting',
        intersections,
    });
}
export function computeValueTable(target, options = {}) {
    assertPlainObject(options, 'computeValueTable');
    rejectUnknownKeys(options, ['range', 'steps', 'xValues', 'signal'], 'computeValueTable');
    checkAborted(options.signal, 'computeValueTable');
    const fn = toScalarFn(target, 'computeValueTable');
    const xs = [];
    if (options.xValues) {
        if (!Array.isArray(options.xValues)) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'computeValueTable', 'xValues must be an array.');
        }
        enforceLimit(options.xValues.length, MAX_STEPS, 'computeValueTable', 'xValues.length');
        for (let i = 0; i < options.xValues.length; i += 1) {
            xs.push(validateFinite(options.xValues[i], 'computeValueTable', `xValues[${i}]`));
        }
    }
    else {
        const [min, max] = options.range ? validateRange(options.range, 'computeValueTable') : [-5, 5];
        const steps = options.steps !== undefined ? Math.max(1, Math.round(validateFinite(options.steps, 'computeValueTable', 'steps'))) : 10;
        enforceLimit(steps, MAX_STEPS, 'computeValueTable', 'steps');
        const h = (max - min) / steps;
        for (let i = 0; i <= steps; i += 1) {
            xs.push(i === steps ? max : min + i * h);
        }
    }
    const rows = xs.map((x, idx) => {
        if (idx % 500 === 0)
            checkAborted(options.signal, 'computeValueTable');
        const y = fn(x);
        return { x, y: Number.isFinite(y) ? y : null };
    });
    return deepFreeze({ rows });
}
export function computeSymmetry(target, options = {}) {
    assertPlainObject(options, 'computeSymmetry');
    rejectUnknownKeys(options, ['range', 'variable', 'samples', 'tolerance', 'axis', 'center'], 'computeSymmetry');
    const [min, max] = options.range ? validateRange(options.range, 'computeSymmetry') : [0.1, 5];
    const samples = options.samples !== undefined
        ? Math.max(5, Math.round(validateFinite(options.samples, 'computeSymmetry', 'samples')))
        : 25;
    const tol = options.tolerance !== undefined ? validateFinite(options.tolerance, 'computeSymmetry', 'tolerance') : 1e-6;
    const resolved = resolveTargetInfo(target, options.variable, 'computeSymmetry');
    const fn = resolved.fn;
    const exactDomain = analyzeExactDomain(target, { variable: resolved.variable, operation: 'computeSymmetry' });
    let even = true;
    let odd = true;
    if (exactDomain.isExact && exactDomain.domainSet && !isIntervalSetSymmetricAboutZero(exactDomain.domainSet)) {
        even = false;
        odd = false;
    }
    else {
        let validPairs = 0;
        const step = (max - min) / samples;
        for (let i = 0; i <= samples; i += 1) {
            const x = min + i * step;
            const fp = fn(x);
            const fm = fn(-x);
            const pFin = Number.isFinite(fp);
            const mFin = Number.isFinite(fm);
            if (pFin !== mFin) {
                even = false;
                odd = false;
                break;
            }
            if (!pFin && !mFin)
                continue;
            validPairs += 1;
            if (Math.abs(fp - fm) > tol)
                even = false;
            if (Math.abs(fp + fm) > tol)
                odd = false;
            if (!even && !odd)
                break;
        }
        if (validPairs === 0) {
            even = false;
            odd = false;
        }
        else if (odd) {
            const y0 = fn(0);
            if (Number.isFinite(y0) && Math.abs(y0) > tol) {
                odd = false;
            }
        }
    }
    const symmetry = even ? 'even' : odd ? 'odd' : 'neither';
    const general = analyzeGeneralSymmetry(target, {
        range: options.range,
        variable: resolved.variable,
        tolerance: tol,
        isEven: even,
        isOdd: odd,
        axis: options.axis,
        center: options.center,
    });
    return deepFreeze({
        symmetry,
        isEven: even,
        isOdd: odd,
        hasSymmetryAxis: general.hasSymmetryAxis,
        symmetryAxis: general.symmetryAxis,
        hasSymmetryCenter: general.hasSymmetryCenter,
        symmetryCenter: general.symmetryCenter,
    });
}
export function computeSummary(target, options = {}) {
    assertPlainObject(options, 'computeSummary');
    rejectUnknownKeys(options, ['range', 'signal'], 'computeSummary');
    checkAborted(options.signal, 'computeSummary');
    const [a, b] = options.range ? validateRange(options.range, 'computeSummary') : [-5, 5];
    const fn = toScalarFn(target, 'computeSummary');
    const sym = computeSymmetry(fn, { range: [0.1, Math.max(1, Math.min(5, Math.abs(b)))] });
    const roots = findRootsInRange(fn, a, b, 300, 1e-8, options.signal, 'computeSummary');
    const y0 = fn(0);
    const yIntercept = Number.isFinite(y0) ? y0 : null;
    const opt = computeOptimum(fn, { range: [a, b], signal: options.signal });
    let area = null;
    try {
        area = computeArea(fn, { range: [a, b], signed: true, steps: 200, signal: options.signal }).area;
    }
    catch {
        area = null;
    }
    return deepFreeze({
        range: [a, b],
        symmetry: sym.symmetry,
        roots,
        yIntercept,
        min: opt.min,
        max: opt.max,
        area,
    });
}
export function computeIntegral(target, options) {
    assertPlainObject(options, 'computeIntegral');
    rejectUnknownKeys(options, ['range', 'steps', 'signal'], 'computeIntegral');
    checkAborted(options.signal, 'computeIntegral');
    const [a, b] = validateRange(options.range, 'computeIntegral');
    const steps = options.steps !== undefined ? Math.max(10, Math.round(validateFinite(options.steps, 'computeIntegral', 'steps'))) : 400;
    enforceLimit(steps, MAX_STEPS, 'computeIntegral', 'steps');
    const fn = toScalarFn(target, 'computeIntegral');
    const value = simpsonComposite(fn, a, b, steps, options.signal, 'computeIntegral');
    return deepFreeze({ value, range: [a, b], steps });
}
export function computeRiemann(target, options) {
    const op = 'computeRiemann';
    assertPlainObject(options, op);
    rejectUnknownKeys(options, ['range', 'steps', 'method', 'signal'], op);
    checkAborted(options.signal, op);
    const [a, b] = validateRange(options.range, op);
    const steps = options.steps !== undefined ? Math.max(1, Math.round(validateFinite(options.steps, op, 'steps'))) : 10;
    enforceLimit(steps, MAX_STEPS, op, 'steps');
    const method = options.method ?? 'midpoint';
    if (method !== 'left' && method !== 'right' && method !== 'midpoint' && method !== 'trapezoid') {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, op, `Unsupported Riemann method "${String(method)}".`);
    }
    const fn = toScalarFn(target, op);
    const dx = (b - a) / steps;
    const leftTerms = [];
    const rightTerms = [];
    const midTerms = [];
    const trapTerms = [];
    const intervals = [];
    for (let i = 0; i < steps; i += 1) {
        if (i % 500 === 0)
            checkAborted(options.signal, op);
        const x0 = a + i * dx;
        const x1 = i === steps - 1 ? b : a + (i + 1) * dx;
        const xm = 0.5 * (x0 + x1);
        const y0 = fn(x0);
        const y1 = fn(x1);
        const ym = fn(xm);
        if (!Number.isFinite(y0) || !Number.isFinite(y1) || !Number.isFinite(ym)) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, op, `Non-finite value encountered on [${x0}, ${x1}].`);
        }
        leftTerms.push(y0 * dx);
        rightTerms.push(y1 * dx);
        midTerms.push(ym * dx);
        const trapH = 0.5 * (y0 + y1);
        trapTerms.push(trapH * dx);
        const sampleX = method === 'left' ? x0 : method === 'right' ? x1 : xm;
        const height = method === 'left' ? y0 : method === 'right' ? y1 : method === 'midpoint' ? ym : trapH;
        intervals.push({ index: i, x0, x1, sampleX, height, area: height * dx });
    }
    const left = kahanSum(leftTerms);
    const right = kahanSum(rightTerms);
    const midpoint = kahanSum(midTerms);
    const trapezoid = kahanSum(trapTerms);
    const sum = method === 'left' ? left : method === 'right' ? right : method === 'midpoint' ? midpoint : trapezoid;
    const exactSteps = Math.min(MAX_STEPS, Math.max(400, steps * 10));
    const exactIntegral = simpsonComposite(fn, a, b, exactSteps, options.signal, op);
    return deepFreeze({
        range: [a, b],
        steps,
        method,
        dx,
        sum,
        left,
        right,
        midpoint,
        trapezoid,
        exactIntegral,
        error: Math.abs(sum - exactIntegral),
        intervals,
    });
}
export function computeArcLength(target, options = {}) {
    assertPlainObject(options, 'computeArcLength');
    rejectUnknownKeys(options, ['range', 'steps', 'signal'], 'computeArcLength');
    checkAborted(options.signal, 'computeArcLength');
    const steps = options.steps !== undefined ? Math.max(10, Math.round(validateFinite(options.steps, 'computeArcLength', 'steps'))) : 400;
    enforceLimit(steps, MAX_STEPS, 'computeArcLength', 'steps');
    if (typeof target === 'object' && target !== null && 'kind' in target && target.kind === 'parametric') {
        const param = target;
        const [a, b] = options.range ? validateRange(options.range, 'computeArcLength') : param.tRange;
        const fx = (t) => param.evaluate(t)[0];
        const fy = (t) => param.evaluate(t)[1];
        const length = simpsonComposite((t) => Math.hypot(deriv1(fx, t), deriv1(fy, t)), a, b, steps, options.signal, 'computeArcLength');
        return deepFreeze({ length, range: [a, b] });
    }
    if (typeof target === 'object' && target !== null && 'kind' in target && target.kind === 'polar') {
        const polar = target;
        const [a, b] = options.range ? validateRange(options.range, 'computeArcLength') : polar.thetaRange;
        const rFn = (th) => polar.evaluateRadius(th);
        const length = simpsonComposite((th) => Math.hypot(rFn(th), deriv1(rFn, th)), a, b, steps, options.signal, 'computeArcLength');
        return deepFreeze({ length, range: [a, b] });
    }
    const [a, b] = validateRange(options.range, 'computeArcLength');
    const fn = toScalarFn(target, 'computeArcLength');
    const length = simpsonComposite((x) => Math.hypot(1, deriv1(fn, x)), a, b, steps, options.signal, 'computeArcLength');
    return deepFreeze({ length, range: [a, b] });
}
export function computeAsymptotes(target, options = {}) {
    assertPlainObject(options, 'computeAsymptotes');
    rejectUnknownKeys(options, ['range', 'samples', 'signal'], 'computeAsymptotes');
    checkAborted(options.signal, 'computeAsymptotes');
    const [min, max] = options.range ? validateRange(options.range, 'computeAsymptotes') : [-10, 10];
    const samples = options.samples !== undefined ? Math.max(50, Math.round(validateFinite(options.samples, 'computeAsymptotes', 'samples'))) : 500;
    enforceLimit(samples, MAX_STEPS, 'computeAsymptotes', 'samples');
    const fn = toScalarFn(target, 'computeAsymptotes');
    const vertical = [];
    const step = (max - min) / samples;
    const invFn = (x) => 1 / fn(x);
    const pushVertical = (x) => {
        const clean = Math.abs(x) < 1e-8 ? 0 : Number(x.toFixed(6));
        if (vertical.every((v) => Math.abs(v - clean) > 1e-4)) {
            // Verify blowup near clean
            const l = Math.abs(fn(clean - 1e-4));
            const r = Math.abs(fn(clean + 1e-4));
            if (!Number.isFinite(fn(clean)) || l > 100 || r > 100) {
                vertical.push(clean);
            }
        }
    };
    let prevX = min;
    let prevInv = invFn(prevX);
    for (let i = 1; i <= samples; i += 1) {
        if (i % 250 === 0)
            checkAborted(options.signal, 'computeAsymptotes');
        const x = min + i * step;
        const inv = invFn(x);
        if (!Number.isFinite(fn(x))) {
            pushVertical(x);
        }
        else if (Number.isFinite(prevInv) && Number.isFinite(inv) && prevInv * inv < 0) {
            const pole = bisectRoot(invFn, prevX, x, 1e-8);
            if (pole !== null)
                pushVertical(pole);
        }
        prevX = x;
        prevInv = inv;
    }
    const horizontal = [];
    const oblique = [];
    // Prefer exact symbolic polynomial division for rational functions P(x)/Q(x)
    let solvedEndSymbolic = false;
    try {
        const resolved = resolveTargetInfo(target, undefined, 'computeAsymptotes');
        if (resolved.ast) {
            const rat = extractRationalPolynomials(resolved.ast, resolved.variable);
            if (rat) {
                const endAsym = computeRationalEndAsymptote(rat.num, rat.den);
                if (endAsym.horizontal !== undefined) {
                    horizontal.push(endAsym.horizontal);
                }
                if (endAsym.oblique !== undefined) {
                    oblique.push(endAsym.oblique);
                }
                solvedEndSymbolic = true;
            }
        }
    }
    catch {
        solvedEndSymbolic = false;
    }
    if (!solvedEndSymbolic) {
        for (const inf of [Infinity, -Infinity]) {
            const lim = computeLimit(fn, { at: inf });
            if (lim.exists && lim.value !== null && Number.isFinite(lim.value)) {
                const val = snapNiceNumber(Number(lim.value.toFixed(8)));
                if (horizontal.every((h) => Math.abs(h - val) > 1e-3)) {
                    horizontal.push(val);
                }
            }
            else {
                const s = inf === Infinity ? 1 : -1;
                const r1 = s * 1e4;
                const r2 = s * 2e4;
                const r3 = s * 4e4;
                const y1 = fn(r1);
                const y2 = fn(r2);
                const y3 = fn(r3);
                if (Number.isFinite(y1) && Number.isFinite(y2) && Number.isFinite(y3)) {
                    const m1 = (y2 - y1) / (r2 - r1);
                    const m2 = (y3 - y2) / (r3 - r2);
                    if (Math.abs(m2 - m1) < 1e-4 && Math.abs(m2) > 1e-6) {
                        const m = m2;
                        const b1 = y2 - m * r2;
                        const b2 = y3 - m * r3;
                        if (Math.abs(b2 - b1) < 1e-2) {
                            const b = Math.abs(b2) < 1e-6 ? 0 : b2;
                            const mClean = snapNiceNumber(Number(m.toFixed(6)));
                            const bClean = snapNiceNumber(Number(b.toFixed(5)));
                            const existingIdx = oblique.findIndex((o) => Math.abs(o.slope - mClean) < 1e-3 && Math.abs(o.intercept - bClean) < 1e-2);
                            if (existingIdx === -1) {
                                oblique.push({ slope: mClean, intercept: bClean });
                            }
                            else {
                                const prev = oblique[existingIdx];
                                oblique[existingIdx] = {
                                    slope: snapNiceNumber((prev.slope + mClean) / 2),
                                    intercept: snapNiceNumber((prev.intercept + bClean) / 2),
                                };
                            }
                        }
                    }
                }
            }
        }
    }
    return deepFreeze({
        vertical: vertical.sort((a, b) => a - b),
        horizontal,
        oblique,
    });
}
export function computeCentroid(target, options) {
    assertPlainObject(options, 'computeCentroid');
    rejectUnknownKeys(options, ['range', 'steps', 'signal'], 'computeCentroid');
    checkAborted(options.signal, 'computeCentroid');
    const [a, b] = validateRange(options.range, 'computeCentroid');
    const steps = options.steps !== undefined ? Math.max(10, Math.round(validateFinite(options.steps, 'computeCentroid', 'steps'))) : 400;
    enforceLimit(steps, MAX_STEPS, 'computeCentroid', 'steps');
    const fn = toScalarFn(target, 'computeCentroid');
    const area = simpsonComposite(fn, a, b, steps, options.signal, 'computeCentroid');
    if (Math.abs(area) < 1e-12) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, 'computeCentroid', 'Area is zero; centroid is undefined.');
    }
    const mx = simpsonComposite((x) => x * fn(x), a, b, steps, options.signal, 'computeCentroid');
    const my = simpsonComposite((x) => 0.5 * fn(x) * fn(x), a, b, steps, options.signal, 'computeCentroid');
    return deepFreeze({
        centroid: [mx / area, my / area],
        area,
    });
}
export function computeConcavity(target, options) {
    assertPlainObject(options, 'computeConcavity');
    rejectUnknownKeys(options, ['range', 'samples', 'signal'], 'computeConcavity');
    checkAborted(options.signal, 'computeConcavity');
    const [a, b] = validateRange(options.range, 'computeConcavity');
    const samples = options.samples !== undefined ? Math.max(20, Math.round(validateFinite(options.samples, 'computeConcavity', 'samples'))) : 300;
    enforceLimit(samples, MAX_STEPS, 'computeConcavity', 'samples');
    const fn = toScalarFn(target, 'computeConcavity');
    const d2 = (x) => deriv2(fn, x);
    const candidates = findRootsInRange(d2, a, b, samples, 1e-5, options.signal, 'computeConcavity');
    const inflections = [];
    for (const r of candidates) {
        const left = d2(r - 1e-3);
        const right = d2(r + 1e-3);
        if (Number.isFinite(left) && Number.isFinite(right) && left * right < 0) {
            inflections.push(r);
        }
    }
    const pts = [a, ...inflections.filter((x) => x > a + 1e-6 && x < b - 1e-6), b];
    const intervals = [];
    for (let i = 0; i < pts.length - 1; i += 1) {
        const p0 = pts[i];
        const p1 = pts[i + 1];
        const mid = 0.5 * (p0 + p1);
        const v = d2(mid);
        const concavity = Math.abs(v) < 1e-6 ? 'linear' : v > 0 ? 'up' : 'down';
        intervals.push({ range: [p0, p1], concavity });
    }
    return deepFreeze({
        intervals,
        inflectionPoints: inflections.map((x) => [x, fn(x)]),
    });
}
export function computeConic(conic, options = {}) {
    return analyzeConicFull(conic, options);
}
export function computeCurveIntersections(fTarget, gTarget, options) {
    assertPlainObject(options, 'computeCurveIntersections');
    rejectUnknownKeys(options, ['range', 'samples', 'tolerance', 'signal'], 'computeCurveIntersections');
    checkAborted(options.signal, 'computeCurveIntersections');
    const [a, b] = validateRange(options.range, 'computeCurveIntersections');
    const samples = options.samples !== undefined ? Math.max(20, Math.round(validateFinite(options.samples, 'computeCurveIntersections', 'samples'))) : 400;
    const tol = options.tolerance !== undefined ? validateFinite(options.tolerance, 'computeCurveIntersections', 'tolerance') : 1e-8;
    const f = toScalarFn(fTarget, 'computeCurveIntersections');
    const g = toScalarFn(gTarget, 'computeCurveIntersections');
    const xs = findRootsInRange((x) => f(x) - g(x), a, b, samples, tol, options.signal, 'computeCurveIntersections');
    return deepFreeze(xs.map((x) => [x, f(x)]));
}
export function computeCurvePath(target, options = {}) {
    assertPlainObject(options, 'computeCurvePath');
    rejectUnknownKeys(options, ['range', 'samples', 'bounds', 'resolution', 'level', 'signal'], 'computeCurvePath');
    checkAborted(options.signal, 'computeCurvePath');
    const samples = options.samples !== undefined ? Math.max(2, Math.round(validateFinite(options.samples, 'computeCurvePath', 'samples'))) : 120;
    enforceLimit(samples, MAX_STEPS, 'computeCurvePath', 'samples');
    const pts = [];
    if (typeof target === 'object' && target !== null && 'kind' in target) {
        if (target.kind === 'parametric') {
            const p = target;
            const [t0, t1] = options.range ? validateRange(options.range, 'computeCurvePath') : p.tRange;
            for (let i = 0; i <= samples; i += 1) {
                if (i % 500 === 0)
                    checkAborted(options.signal, 'computeCurvePath');
                const t = i === samples ? t1 : t0 + ((t1 - t0) * i) / samples;
                const pt = p.evaluate(t);
                if (Number.isFinite(pt[0]) && Number.isFinite(pt[1]))
                    pts.push(pt);
            }
            return deepFreeze(pts);
        }
        if (target.kind === 'polar') {
            const p = target;
            const [t0, t1] = options.range ? validateRange(options.range, 'computeCurvePath') : p.thetaRange;
            for (let i = 0; i <= samples; i += 1) {
                if (i % 500 === 0)
                    checkAborted(options.signal, 'computeCurvePath');
                const th = i === samples ? t1 : t0 + ((t1 - t0) * i) / samples;
                const pt = p.evaluate(th);
                if (Number.isFinite(pt[0]) && Number.isFinite(pt[1]))
                    pts.push(pt);
            }
            return deepFreeze(pts);
        }
        if (target.kind === 'spline') {
            const sp = target;
            for (let i = 0; i <= samples; i += 1) {
                if (i % 500 === 0)
                    checkAborted(options.signal, 'computeCurvePath');
                pts.push(sp.evaluate(i / samples));
            }
            return deepFreeze(pts);
        }
        if (target.kind === 'implicit') {
            const imp = target;
            const resolution = options.resolution !== undefined
                ? Math.max(8, Math.round(validateFinite(options.resolution, 'computeCurvePath', 'resolution')))
                : Math.min(120, Math.max(24, Math.round(samples * 0.5)));
            const level = options.level !== undefined ? validateFinite(options.level, 'computeCurvePath', 'level') : 0;
            const ms = extractMarchingSquares((x, y) => imp.evaluate(x, y), options.bounds ?? imp.bounds, resolution, level, options.signal, 'computeCurvePath');
            return deepFreeze(ms.contours.flat());
        }
        if (target.kind === 'conic') {
            return sampleConicCurvePath(target, {
                bounds: options.bounds,
                samples,
            });
        }
    }
    const fn = toScalarFn(target, 'computeCurvePath');
    const [x0, x1] = options.range ? validateRange(options.range, 'computeCurvePath') : [-5, 5];
    for (let i = 0; i <= samples; i += 1) {
        if (i % 500 === 0)
            checkAborted(options.signal, 'computeCurvePath');
        const x = i === samples ? x1 : x0 + ((x1 - x0) * i) / samples;
        const y = fn(x);
        if (Number.isFinite(y))
            pts.push([x, y]);
    }
    return deepFreeze(pts);
}
export function computeDifferentiability(target, options) {
    assertPlainObject(options, 'computeDifferentiability');
    rejectUnknownKeys(options, ['at', 'tolerance'], 'computeDifferentiability');
    const at = validateFinite(options.at, 'computeDifferentiability', 'at');
    const tol = options.tolerance !== undefined ? validateFinite(options.tolerance, 'computeDifferentiability', 'tolerance') : 1e-3;
    const fn = toScalarFn(target, 'computeDifferentiability');
    const cont = computeContinuity(fn, { at });
    if (!cont.continuous) {
        return deepFreeze({
            differentiable: false,
            at,
            derivative: null,
            leftDerivative: null,
            rightDerivative: null,
        });
    }
    const h = 1e-5;
    const y0 = fn(at);
    const dl = (y0 - fn(at - h)) / h;
    const dr = (fn(at + h) - y0) / h;
    const leftD = Number.isFinite(dl) ? dl : null;
    const rightD = Number.isFinite(dr) ? dr : null;
    const diffOk = leftD !== null && rightD !== null && Math.abs(leftD - rightD) <= tol;
    return deepFreeze({
        differentiable: diffOk,
        at,
        derivative: diffOk ? 0.5 * (leftD + rightD) : null,
        leftDerivative: leftD,
        rightDerivative: rightD,
    });
}
export function computeInverse(target, options = {}) {
    assertPlainObject(options, 'computeInverse');
    rejectUnknownKeys(options, ['range', 'domain', 'variable', 'samples'], 'computeInverse');
    const samples = options.samples !== undefined
        ? Math.max(10, Math.round(validateFinite(options.samples, 'computeInverse', 'samples')))
        : 100;
    const resolved = resolveTargetInfo(target, options.variable, 'computeInverse');
    const fn = resolved.fn;
    const explicitRange = options.range ? validateRange(options.range, 'computeInverse') : undefined;
    const symbolic = analyzeSymbolicInverse(target, {
        range: explicitRange,
        domain: options.domain,
        variable: resolved.variable,
    });
    const sampleBounds = explicitRange ??
        (symbolic?.inverseRange &&
            symbolic.inverseRange.intervals.length > 0 &&
            Number.isFinite(symbolic.inverseRange.intervals[0].start) &&
            Number.isFinite(symbolic.inverseRange.intervals[symbolic.inverseRange.intervals.length - 1].end)
            ? [
                symbolic.inverseRange.intervals[0].start,
                symbolic.inverseRange.intervals[symbolic.inverseRange.intervals.length - 1].end,
            ]
            : [-5, 5]);
    const [a, b] = sampleBounds;
    const points = [];
    for (let i = 0; i <= samples; i += 1) {
        const x = a + ((b - a) * i) / samples;
        const y = fn(x);
        if (Number.isFinite(y))
            points.push([y, x]);
    }
    if (symbolic !== null) {
        const evaluateInverse = (yTarget) => {
            if (!symbolic.isOneToOne || !symbolic.inverseFunction || !Number.isFinite(yTarget))
                return null;
            if (symbolic.inverseDomain && !symbolic.inverseDomain.contains(yTarget))
                return null;
            const val = symbolic.inverseFunction.evaluate(yTarget);
            if (!Number.isFinite(val))
                return null;
            return Math.abs(val) < 1e-12 ? 0 : val;
        };
        return deepFreeze({
            isMonotonic: symbolic.isMonotonic,
            isOneToOne: symbolic.isOneToOne,
            direction: symbolic.direction,
            isExact: symbolic.isExact,
            inverseExpr: symbolic.inverseExpr,
            inverseLatex: symbolic.inverseLatex,
            inverseFunction: symbolic.inverseFunction,
            inverseDomain: symbolic.inverseDomain,
            inverseRange: symbolic.inverseRange,
            points,
            evaluateInverse,
        });
    }
    let inc = true;
    let dec = true;
    let changed = false;
    let hasInvalid = false;
    let prevY = fn(a);
    if (!Number.isFinite(prevY))
        hasInvalid = true;
    for (let i = 1; i <= samples; i += 1) {
        const x = a + ((b - a) * i) / samples;
        const y = fn(x);
        if (!Number.isFinite(y)) {
            hasInvalid = true;
            break;
        }
        if (y < prevY - 1e-12)
            inc = false;
        if (y > prevY + 1e-12)
            dec = false;
        if (Math.abs(y - prevY) > 1e-10)
            changed = true;
        prevY = y;
    }
    if (hasInvalid || !changed) {
        inc = false;
        dec = false;
    }
    const isMonotonic = inc || dec;
    const direction = inc ? 'increasing' : dec ? 'decreasing' : 'non-monotonic';
    const evaluateInverse = (yTarget) => {
        if (!isMonotonic || !Number.isFinite(yTarget))
            return null;
        return bisectRoot((x) => fn(x) - yTarget, a, b, 1e-9);
    };
    const inverseRange = buildIntervalEntity([{ start: a, end: b, startOpen: false, endOpen: false }], {}, 'computeInverse');
    return deepFreeze({
        isMonotonic,
        isOneToOne: isMonotonic,
        direction,
        isExact: false,
        inverseExpr: null,
        inverseLatex: null,
        inverseFunction: null,
        inverseDomain: null,
        inverseRange,
        points,
        evaluateInverse,
    });
}
export function computeKinematics(target, options) {
    assertPlainObject(options, 'computeKinematics');
    rejectUnknownKeys(options, ['at'], 'computeKinematics');
    const t = validateFinite(options.at, 'computeKinematics', 'at');
    if (typeof target === 'object' && target !== null && 'kind' in target && target.kind === 'parametric') {
        const p = target;
        const fx = (u) => p.evaluate(u)[0];
        const fy = (u) => p.evaluate(u)[1];
        const pos = p.evaluate(t);
        const vx = deriv1(fx, t);
        const vy = deriv1(fy, t);
        const ax = deriv2(fx, t);
        const ay = deriv2(fy, t);
        const speed = Math.hypot(vx, vy);
        const curvature = speed > 1e-12 ? Math.abs(vx * ay - vy * ax) / Math.pow(speed, 3) : 0;
        return deepFreeze({
            t,
            position: pos,
            velocity: [vx, vy],
            acceleration: [ax, ay],
            speed,
            curvature,
        });
    }
    const fn = toScalarFn(target, 'computeKinematics');
    const s = fn(t);
    const v = deriv1(fn, t);
    const a = deriv2(fn, t);
    return deepFreeze({
        t,
        position: [t, s],
        velocity: [1, v],
        acceleration: [0, a],
        speed: Math.abs(v),
        curvature: Math.abs(a) / Math.pow(1 + v * v, 1.5),
    });
}
export function computeNormal(target, options) {
    assertPlainObject(options, 'computeNormal');
    rejectUnknownKeys(options, ['at'], 'computeNormal');
    const x0 = validateFinite(options.at, 'computeNormal', 'at');
    const fn = toScalarFn(target, 'computeNormal');
    const y0 = fn(x0);
    const m = deriv1(fn, x0);
    if (Math.abs(m) < 1e-12) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, 'computeNormal', `Normal line at x = ${x0} is vertical (f'(x) = 0).`);
    }
    const slope = -1 / m;
    const intercept = y0 - slope * x0;
    return deepFreeze({
        point: [x0, y0],
        slope,
        intercept,
        equation: `y = ${slope.toFixed(6)}*x + ${intercept.toFixed(6)}`,
        evaluate: (x) => slope * x + intercept,
    });
}
function goldenMin(fn, a, b, tol = 1e-9) {
    const phi = (Math.sqrt(5) - 1) / 2;
    let lo = a;
    let hi = b;
    let c = hi - phi * (hi - lo);
    let d = lo + phi * (hi - lo);
    let fc = fn(c);
    let fd = fn(d);
    for (let i = 0; i < 60 && Math.abs(hi - lo) > tol; i += 1) {
        if (fc < fd) {
            hi = d;
            d = c;
            fd = fc;
            c = hi - phi * (hi - lo);
            fc = fn(c);
        }
        else {
            lo = c;
            c = d;
            fc = fd;
            d = lo + phi * (hi - lo);
            fd = fn(d);
        }
    }
    const x = 0.5 * (lo + hi);
    return [x, fn(x)];
}
export function computeOptimum(target, options) {
    assertPlainObject(options, 'computeOptimum');
    rejectUnknownKeys(options, ['range', 'samples', 'signal'], 'computeOptimum');
    checkAborted(options.signal, 'computeOptimum');
    const [a, b] = validateRange(options.range, 'computeOptimum');
    const samples = options.samples !== undefined ? Math.max(20, Math.round(validateFinite(options.samples, 'computeOptimum', 'samples'))) : 200;
    enforceLimit(samples, MAX_STEPS, 'computeOptimum', 'samples');
    const fn = toScalarFn(target, 'computeOptimum');
    const localMinima = [];
    const localMaxima = [];
    const step = (b - a) / samples;
    let minPt = null;
    let maxPt = null;
    const xs = [];
    const ys = [];
    for (let i = 0; i <= samples; i += 1) {
        if (i % 250 === 0)
            checkAborted(options.signal, 'computeOptimum');
        const x = i === samples ? b : a + i * step;
        const y = fn(x);
        xs.push(x);
        ys.push(y);
        if (Number.isFinite(y)) {
            if (!minPt || y < minPt[1])
                minPt = [x, y];
            if (!maxPt || y > maxPt[1])
                maxPt = [x, y];
        }
    }
    for (let i = 1; i < samples; i += 1) {
        const yPrev = ys[i - 1];
        const yCurr = ys[i];
        const yNext = ys[i + 1];
        if (!Number.isFinite(yPrev) || !Number.isFinite(yCurr) || !Number.isFinite(yNext))
            continue;
        if (yCurr < yPrev && yCurr < yNext) {
            const refined = goldenMin(fn, xs[i - 1], xs[i + 1]);
            localMinima.push(refined);
            if (!minPt || refined[1] < minPt[1])
                minPt = refined;
        }
        else if (yCurr > yPrev && yCurr > yNext) {
            const refinedNeg = goldenMin((x) => -fn(x), xs[i - 1], xs[i + 1]);
            const refined = [refinedNeg[0], -refinedNeg[1]];
            localMaxima.push(refined);
            if (!maxPt || refined[1] > maxPt[1])
                maxPt = refined;
        }
    }
    return deepFreeze({
        min: minPt,
        max: maxPt,
        localMinima,
        localMaxima,
    });
}
export function computeParamCondition(exprOrFn, options) {
    assertPlainObject(options, 'computeParamCondition');
    rejectUnknownKeys(options, ['paramName', 'paramRange', 'xRange', 'predicate', 'paramSteps', 'signal'], 'computeParamCondition');
    checkAborted(options.signal, 'computeParamCondition');
    const [pMin, pMax] = validateRange(options.paramRange, 'computeParamCondition');
    const [xMin, xMax] = validateRange(options.xRange, 'computeParamCondition');
    const steps = options.paramSteps !== undefined ? Math.max(5, Math.round(validateFinite(options.paramSteps, 'computeParamCondition', 'paramSteps'))) : 50;
    enforceLimit(steps, MAX_STEPS, 'computeParamCondition', 'paramSteps');
    const fn = toScalarFn(exprOrFn, 'computeParamCondition');
    const matchingValues = [];
    for (let i = 0; i <= steps; i += 1) {
        if (i % 20 === 0)
            checkAborted(options.signal, 'computeParamCondition');
        const pVal = i === steps ? pMax : pMin + ((pMax - pMin) * i) / steps;
        const boundFn = (x) => fn(x, { [options.paramName]: pVal });
        const roots = findRootsInRange(boundFn, xMin, xMax, 100, 1e-6);
        const sampleVals = [boundFn(xMin), boundFn(0.5 * (xMin + xMax)), boundFn(xMax)];
        if (options.predicate(roots.length, sampleVals)) {
            matchingValues.push(Number(pVal.toFixed(6)));
        }
    }
    return deepFreeze({
        paramName: options.paramName,
        matchingValues,
        totalTested: steps + 1,
    });
}
export function computeParametricAnalysis(entity, options = {}) {
    if (!entity || entity.kind !== 'parametric') {
        throw new FastCalcError(FASTCALC_ERROR_CODES.WRONG_KIND, 'computeParametricAnalysis', 'Expected a ParametricEntity.');
    }
    assertPlainObject(options, 'computeParametricAnalysis');
    rejectUnknownKeys(options, ['range', 'steps', 'signal'], 'computeParametricAnalysis');
    checkAborted(options.signal, 'computeParametricAnalysis');
    const tRange = options.range ? validateRange(options.range, 'computeParametricAnalysis') : entity.tRange;
    const steps = options.steps !== undefined ? Math.max(10, Math.round(validateFinite(options.steps, 'computeParametricAnalysis', 'steps'))) : 200;
    const arc = computeArcLength(entity, { range: tRange, steps, signal: options.signal });
    const pts = computeCurvePath(entity, { range: tRange, samples: steps, signal: options.signal });
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    for (const [x, y] of pts) {
        if (x < minX)
            minX = x;
        if (x > maxX)
            maxX = x;
        if (y < minY)
            minY = y;
        if (y > maxY)
            maxY = y;
    }
    return deepFreeze({
        tRange,
        arcLength: arc.length,
        bounds: { x: [minX, maxX], y: [minY, maxY] },
        startPoint: entity.evaluate(tRange[0]),
        endPoint: entity.evaluate(tRange[1]),
    });
}
export function computeSolid(target, options) {
    assertPlainObject(options, 'computeSolid');
    rejectUnknownKeys(options, ['range', 'second', 'axis', 'steps', 'signal'], 'computeSolid');
    checkAborted(options.signal, 'computeSolid');
    const [a, b] = validateRange(options.range, 'computeSolid');
    const axis = options.axis ?? 'x';
    if (axis !== 'x' && axis !== 'y') {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, 'computeSolid', `Axis must be "x" or "y".`);
    }
    const steps = options.steps !== undefined ? Math.max(10, Math.round(validateFinite(options.steps, 'computeSolid', 'steps'))) : 400;
    enforceLimit(steps, MAX_STEPS, 'computeSolid', 'steps');
    const fn = toScalarFn(target, 'computeSolid');
    const g = options.second !== undefined ? toScalarFn(options.second, 'computeSolid') : null;
    const volume = axis === 'x'
        ? Math.PI *
            simpsonComposite((x) => {
                const y1 = fn(x);
                if (!g)
                    return y1 * y1;
                const y2 = g(x);
                return Math.abs(y1 * y1 - y2 * y2);
            }, a, b, steps, options.signal, 'computeSolid')
        : 2 *
            Math.PI *
            simpsonComposite((x) => {
                const y1 = fn(x);
                const diff = g ? y1 - g(x) : y1;
                return Math.abs(x * diff);
            }, a, b, steps, options.signal, 'computeSolid');
    return deepFreeze({ volume, axis, range: [a, b] });
}
export function computeSolutionsAt(target, options) {
    assertPlainObject(options, 'computeSolutionsAt');
    rejectUnknownKeys(options, ['range', 'y', 'samples', 'tolerance', 'signal'], 'computeSolutionsAt');
    checkAborted(options.signal, 'computeSolutionsAt');
    const [a, b] = validateRange(options.range, 'computeSolutionsAt');
    const targetY = options.y !== undefined ? validateFinite(options.y, 'computeSolutionsAt', 'y') : 0;
    const samples = options.samples !== undefined ? Math.max(20, Math.round(validateFinite(options.samples, 'computeSolutionsAt', 'samples'))) : 400;
    const tol = options.tolerance !== undefined ? validateFinite(options.tolerance, 'computeSolutionsAt', 'tolerance') : 1e-9;
    const fn = toScalarFn(target, 'computeSolutionsAt');
    return deepFreeze(findRootsInRange((x) => fn(x) - targetY, a, b, samples, tol, options.signal, 'computeSolutionsAt'));
}
export function computeSpecialPoints(target, options) {
    assertPlainObject(options, 'computeSpecialPoints');
    rejectUnknownKeys(options, ['range', 'signal'], 'computeSpecialPoints');
    checkAborted(options.signal, 'computeSpecialPoints');
    const [a, b] = validateRange(options.range, 'computeSpecialPoints');
    const fn = toScalarFn(target, 'computeSpecialPoints');
    const roots = findRootsInRange(fn, a, b, 300, 1e-8, options.signal, 'computeSpecialPoints');
    const xIntercepts = roots.map((x) => [x, 0]);
    const y0 = fn(0);
    const yIntercept = a <= 0 && b >= 0 && Number.isFinite(y0) ? [0, y0] : null;
    const opt = computeOptimum(fn, { range: [a, b], signal: options.signal });
    const conc = computeConcavity(fn, { range: [a, b], signal: options.signal });
    return deepFreeze({
        xIntercepts,
        yIntercept,
        extrema: [...opt.localMinima, ...opt.localMaxima],
        inflectionPoints: conc.inflectionPoints,
    });
}
export function computeSurfaceArea(target, options) {
    assertPlainObject(options, 'computeSurfaceArea');
    rejectUnknownKeys(options, ['range', 'steps', 'signal'], 'computeSurfaceArea');
    checkAborted(options.signal, 'computeSurfaceArea');
    const [a, b] = validateRange(options.range, 'computeSurfaceArea');
    const steps = options.steps !== undefined ? Math.max(10, Math.round(validateFinite(options.steps, 'computeSurfaceArea', 'steps'))) : 400;
    const fn = toScalarFn(target, 'computeSurfaceArea');
    const surfaceArea = 2 *
        Math.PI *
        simpsonComposite((x) => Math.abs(fn(x)) * Math.hypot(1, deriv1(fn, x)), a, b, steps, options.signal, 'computeSurfaceArea');
    return deepFreeze({ surfaceArea, range: [a, b] });
}
export function computeTangents(target, options) {
    assertPlainObject(options, 'computeTangents');
    rejectUnknownKeys(options, ['at'], 'computeTangents');
    const x0 = validateFinite(options.at, 'computeTangents', 'at');
    if (typeof target === 'object' && target !== null && 'kind' in target && target.kind === 'polar') {
        return polarTangentAtLineEquation(target, x0, 'computeTangents');
    }
    const fn = toScalarFn(target, 'computeTangents');
    const y0 = fn(x0);
    if (!Number.isFinite(y0)) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, 'computeTangents', `Function is not finite at x = ${x0}.`);
    }
    const slope = deriv1(fn, x0);
    const intercept = y0 - slope * x0;
    return deepFreeze({
        point: [x0, y0],
        slope,
        intercept,
        equation: `y = ${slope.toFixed(6)}*x + ${intercept.toFixed(6)}`,
        evaluate: (x) => slope * x + intercept,
    });
}
export function computeTaylor(target, options = {}) {
    assertPlainObject(options, 'computeTaylor');
    rejectUnknownKeys(options, ['at', 'degree'], 'computeTaylor');
    const x0 = options.at !== undefined ? validateFinite(options.at, 'computeTaylor', 'at') : 0;
    const degree = options.degree !== undefined ? Math.max(0, Math.min(8, Math.round(validateFinite(options.degree, 'computeTaylor', 'degree')))) : 4;
    const resolved = resolveTargetInfo(target, undefined, 'computeTaylor');
    const fn = resolved.fn;
    // Use exact symbolic derivatives when AST is available, falling back to finite differences
    const coeffs = [];
    let fact = 1;
    let curAst = resolved.ast;
    let symOk = curAst !== null;
    for (let k = 0; k <= degree; k += 1) {
        if (k > 0)
            fact *= k;
        let dk = Number.NaN;
        if (symOk && curAst !== null) {
            if (k > 0) {
                curAst = trySymbolicDerivativeAst(curAst, resolved.variable, 1);
                if (curAst === null)
                    symOk = false;
            }
            if (symOk && curAst !== null) {
                try {
                    const val = evaluateAst(curAst, { [resolved.variable]: x0 });
                    if (Number.isFinite(val)) {
                        dk = Math.abs(val) < 1e-13 ? 0 : val;
                    }
                }
                catch {
                    symOk = false;
                }
            }
        }
        if (!Number.isFinite(dk)) {
            if (k === 0) {
                dk = fn(x0);
            }
            else if (k === 1) {
                dk = deriv1(fn, x0, 1e-5);
            }
            else if (k === 2) {
                dk = deriv2(fn, x0, 1e-4);
            }
            else {
                const h = Math.pow(10, -4.5 / k);
                let sum = 0;
                let binom = 1;
                for (let j = 0; j <= k; j += 1) {
                    if (j > 0)
                        binom = (binom * (k - j + 1)) / j;
                    const sign = j % 2 === 0 ? 1 : -1;
                    sum += sign * binom * fn(x0 + (k / 2 - j) * h);
                }
                dk = sum / Math.pow(h, k);
            }
        }
        coeffs.push(dk / fact);
    }
    const evaluate = (x) => {
        const dx = x - x0;
        let acc = 0;
        for (let k = coeffs.length - 1; k >= 0; k -= 1) {
            acc = acc * dx + (coeffs[k] ?? 0);
        }
        return acc;
    };
    const polynomial = createFunction(evaluate);
    return deepFreeze({
        at: x0,
        degree,
        coefficients: coeffs,
        polynomial,
        evaluate,
    });
}
function validateVariationRange(range, operation) {
    if (range === undefined)
        return [-Infinity, Infinity];
    if (!Array.isArray(range) || range.length !== 2 || typeof range[0] !== 'number' || typeof range[1] !== 'number') {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, 'Field "range" must be a [min, max] numeric tuple (may include ±Infinity).');
    }
    const [a, b] = range;
    if (Number.isNaN(a) || Number.isNaN(b) || a >= b) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, 'Range requires min < max.');
    }
    return [Object.is(a, -0) ? 0 : a, Object.is(b, -0) ? 0 : b];
}
export function computeVariationTable(target, options = {}) {
    assertPlainObject(options, 'computeVariationTable');
    rejectUnknownKeys(options, ['range', 'variable', 'samples', 'signal'], 'computeVariationTable');
    checkAborted(options.signal, 'computeVariationTable');
    const [a, b] = validateVariationRange(options.range, 'computeVariationTable');
    const samples = options.samples !== undefined
        ? Math.max(40, Math.round(validateFinite(options.samples, 'computeVariationTable', 'samples')))
        : 300;
    const resolved = resolveTargetInfo(target, options.variable, 'computeVariationTable');
    const fn = resolved.fn;
    const exactDom = analyzeExactDomain(target, {
        variable: resolved.variable,
        operation: 'computeVariationTable',
    });
    const symD1Ast = resolved.ast ? trySymbolicDerivativeAst(resolved.ast, resolved.variable, 1) : null;
    const derivativeExpr = symD1Ast ? formatAstExpr(symD1Ast) : null;
    const symD1Compiled = derivativeExpr ? compileExpression(derivativeExpr) : null;
    const d1 = symD1Compiled
        ? (x) => {
            const v = symD1Compiled({ [resolved.variable]: x });
            return Number.isFinite(v) ? v : deriv1(fn, x);
        }
        : (x) => deriv1(fn, x);
    const inDomainFn = (x) => {
        if (!Number.isFinite(x))
            return false;
        if (exactDom.isExact && exactDom.domainSet) {
            return exactDom.domainSet.contains(x);
        }
        return Number.isFinite(fn(x));
    };
    // Clip domain intervals to [a, b]
    const rangeInterval = [
        { start: a, end: b, startOpen: !Number.isFinite(a), endOpen: !Number.isFinite(b) },
    ];
    const activeIvs = exactDom.isExact && exactDom.domainSet
        ? intersectIntervals(exactDom.domainSet.intervals, rangeInterval)
        : rangeInterval;
    // Collect breakpoints: a, b, domain boundary points inside (a, b), excluded poles inside (a, b), critical points inside active intervals
    const rawXs = [a, b];
    const excludedInRange = [];
    for (const ex of exactDom.exactExcludedPoints) {
        if (ex.value > a + 1e-8 && ex.value < b - 1e-8) {
            rawXs.push(ex.value);
            excludedInRange.push(ex.value);
        }
    }
    for (const iv of activeIvs) {
        if (Number.isFinite(iv.start) && iv.start > a + 1e-8 && iv.start < b - 1e-8) {
            rawXs.push(iv.start);
        }
        if (Number.isFinite(iv.end) && iv.end > a + 1e-8 && iv.end < b - 1e-8) {
            rawXs.push(iv.end);
        }
    }
    let solvedSymbolicCrits = false;
    const exactCritList = [];
    if (derivativeExpr) {
        try {
            const eqRes = solveEquation(`${derivativeExpr} = 0`, {
                variable: resolved.variable,
                signal: options.signal,
            });
            if (eqRes.equationType !== 'general' && eqRes.status !== 'infinite') {
                solvedSymbolicCrits = true;
                for (const sol of eqRes.solutions) {
                    if (sol.value > a + 1e-7 && sol.value < b - 1e-7 && inDomainFn(sol.value)) {
                        rawXs.push(sol.value);
                        if (sol.isExact && sol.latex && sol.exact) {
                            exactCritList.push({ value: sol.value, exact: sol.exact, latex: sol.latex });
                        }
                    }
                }
            }
        }
        catch {
            solvedSymbolicCrits = false;
        }
    }
    if (!solvedSymbolicCrits) {
        for (const iv of activeIvs) {
            const scanLo = Number.isFinite(iv.start) ? iv.start : Math.max(-50, Number.isFinite(iv.end) ? iv.end - 40 : -50);
            const scanHi = Number.isFinite(iv.end) ? iv.end : Math.min(50, Number.isFinite(iv.start) ? iv.start + 40 : 50);
            if (scanHi - scanLo > 1e-6) {
                const crits = findRootsInRange(d1, scanLo, scanHi, samples, 1e-6, options.signal, 'computeVariationTable');
                for (const c of crits) {
                    if (c > a + 1e-7 && c < b - 1e-7 && inDomainFn(c))
                        rawXs.push(c);
                }
            }
        }
    }
    rawXs.sort((u, v) => u - v);
    const allXs = [];
    for (const x of rawXs) {
        const clean = x === -Infinity || x === Infinity ? x : Math.abs(x) < 1e-11 ? 0 : x;
        if (allXs.every((prev) => prev !== clean && (!Number.isFinite(prev) || !Number.isFinite(clean) || Math.abs(prev - clean) > 1e-6))) {
            allXs.push(clean);
        }
    }
    const ratPolyForTable = resolved.ast
        ? extractRationalPolynomials(resolved.ast, resolved.variable)
        : null;
    const infRatLimitLatex = ratPolyForTable
        ? computeRationalLimitAtInfExact(ratPolyForTable.num, ratPolyForTable.den)
        : null;
    const points = allXs.map((x, idx) => {
        if (x === -Infinity || x === Infinity) {
            const lim = computeLimit(fn, { at: x });
            const y = lim.value;
            const yLatex = y !== null && Number.isFinite(y) && infRatLimitLatex ? infRatLimitLatex : undefined;
            return {
                x,
                y,
                ...(yLatex !== undefined ? { yLatex } : {}),
                leftLimit: x === Infinity ? y : null,
                ...(x === Infinity && yLatex !== undefined ? { leftLimitLatex: yLatex } : {}),
                rightLimit: x === -Infinity ? y : null,
                ...(x === -Infinity && yLatex !== undefined ? { rightLimitLatex: yLatex } : {}),
                derivative: null,
                kind: 'boundary',
                doubleBar: false,
            };
        }
        const inDom = inDomainFn(x);
        const yRaw = inDom ? fn(x) : Number.NaN;
        const y = Number.isFinite(yRaw) ? (Math.abs(yRaw) < 1e-12 ? 0 : yRaw) : null;
        const dRaw = inDom ? d1(x) : Number.NaN;
        const hCheck = 1e-5;
        const dlRaw = (fn(x) - fn(x - hCheck)) / hCheck;
        const drRaw = (fn(x + hCheck) - fn(x)) / hCheck;
        const hasCorner = inDom &&
            y !== null &&
            Number.isFinite(dlRaw) &&
            Number.isFinite(drRaw) &&
            Math.abs(dlRaw - drRaw) > 1e-2;
        const derivative = !inDom || hasCorner || !Number.isFinite(dRaw) ? null : Math.abs(dRaw) < 1e-6 ? 0 : dRaw;
        const isPole = excludedInRange.some((ex) => Math.abs(ex - x) <= 1e-6) || (!inDom && idx > 0 && idx < allXs.length - 1);
        const leftLim = isPole || y === null || (idx > 0 && !inDomainFn(x - 1e-3))
            ? computeLimit(fn, { at: x, direction: 'left', tolerance: 1e-6 }).left
            : null;
        const rightLim = isPole || y === null || (idx < allXs.length - 1 && !inDomainFn(x + 1e-3))
            ? computeLimit(fn, { at: x, direction: 'right', tolerance: 1e-6 }).right
            : null;
        const doubleBar = y === null || isPole;
        let kind = idx === 0 || idx === allXs.length - 1 ? 'boundary' : 'stationary';
        if (doubleBar) {
            kind = 'discontinuity';
        }
        else if (kind === 'stationary') {
            const dl = d1(x - 1e-3);
            const dr = d1(x + 1e-3);
            if (Number.isFinite(dl) && Number.isFinite(dr) && dl * dr < 0) {
                kind = 'extremum';
            }
        }
        const matchedCrit = exactCritList.find((c) => Math.abs(c.value - x) <= 1e-6);
        const matchedExcl = exactDom.exactExcludedPoints.find((ex) => Math.abs(ex.value - x) <= 1e-6);
        const xSurd = matchedCrit
            ? parseQuadSurdFromExact(matchedCrit.exact)
            : matchedExcl?.exact
                ? parseQuadSurdFromExact(matchedExcl.exact)
                : Number.isFinite(x)
                    ? parseQuadSurdFromExact(String(x))
                    : null;
        const xLatex = matchedCrit && matchedCrit.latex && xSurd && (xSurd.d !== 0n || !Number.isInteger(x))
            ? matchedCrit.latex
            : matchedExcl?.latex && xSurd && (xSurd.d !== 0n || !Number.isInteger(x))
                ? matchedExcl.latex
                : xSurd && xSurd.d === 0n && xSurd.a.d > 1n
                    ? formatQuadSurdLatex(xSurd) ?? undefined
                    : undefined;
        let yLatex;
        if (!doubleBar && y !== null && resolved.ast && xSurd) {
            const ySurd = evalAstInQuadField(resolved.ast, resolved.variable, xSurd);
            if (ySurd) {
                const formatted = formatQuadSurdLatex(ySurd);
                if (formatted) {
                    yLatex = formatted;
                }
            }
        }
        return {
            x,
            ...(xLatex !== undefined ? { xLatex } : {}),
            y,
            ...(yLatex !== undefined ? { yLatex } : {}),
            ...(leftLim !== null ? { leftLimit: leftLim } : {}),
            ...(rightLim !== null ? { rightLimit: rightLim } : {}),
            derivative,
            kind,
            doubleBar,
        };
    });
    const intervals = [];
    for (let i = 0; i < allXs.length - 1; i += 1) {
        const x0 = allXs[i];
        const x1 = allXs[i + 1];
        const mid = x0 === -Infinity && x1 === Infinity
            ? 0
            : x0 === -Infinity
                ? x1 - 1
                : x1 === Infinity
                    ? x0 + 1
                    : 0.5 * (x0 + x1);
        const intervalInDom = inDomainFn(mid);
        if (!intervalInDom) {
            intervals.push({
                range: [x0, x1],
                derivativeSign: 'undef',
                trend: 'undefined',
                inDomain: false,
            });
            continue;
        }
        const d = d1(mid);
        const derivativeSign = !Number.isFinite(d) ? 'undef' : Math.abs(d) < 1e-7 ? '0' : d > 0 ? '+' : '-';
        const trend = derivativeSign === '+'
            ? 'increasing'
            : derivativeSign === '-'
                ? 'decreasing'
                : derivativeSign === '0'
                    ? 'constant'
                    : 'undefined';
        intervals.push({ range: [x0, x1], derivativeSign, trend, inDomain: true });
    }
    return deepFreeze({
        range: [a, b],
        points,
        intervals,
        derivativeExpr,
        ...(exactDom.domainSet ? { domain: exactDom.domainSet } : {}),
        excludedPoints: excludedInRange,
    });
}
function buildSlopeField(f, points, x0, xEnd, opt, operation) {
    if (!opt)
        return undefined;
    const cfg = typeof opt === 'object' ? opt : {};
    const xSteps = cfg.xSteps !== undefined ? Math.max(2, Math.round(validateFinite(cfg.xSteps, operation, 'slopeField.xSteps'))) : 12;
    const ySteps = cfg.ySteps !== undefined ? Math.max(2, Math.round(validateFinite(cfg.ySteps, operation, 'slopeField.ySteps'))) : 9;
    const [xMin, xMax] = cfg.xRange !== undefined ? validateRange(cfg.xRange, operation) : [Math.min(x0, xEnd), Math.max(x0, xEnd)];
    let yMin;
    let yMax;
    if (cfg.yRange !== undefined) {
        [yMin, yMax] = validateRange(cfg.yRange, operation);
    }
    else {
        const ys = points.map((p) => p[1]);
        const lo = Math.min(...ys);
        const hi = Math.max(...ys);
        const pad = Math.max(0.5, (hi - lo) * 0.15);
        yMin = lo - pad;
        yMax = hi + pad;
    }
    const out = [];
    for (let ix = 0; ix < xSteps; ix += 1) {
        const x = xSteps === 1 ? xMin : xMin + ((xMax - xMin) * ix) / (xSteps - 1);
        for (let iy = 0; iy < ySteps; iy += 1) {
            const y = ySteps === 1 ? yMin : yMin + ((yMax - yMin) * iy) / (ySteps - 1);
            const slope = f(x, y);
            if (Number.isFinite(slope)) {
                out.push({ x, y, slope, angle: Math.atan(slope) });
            }
        }
    }
    return out;
}
function toOdeFn(rhs, operation) {
    if (typeof rhs === 'function')
        return rhs;
    if (typeof rhs === 'string') {
        const compiled = compileExpression(rhs);
        return (x, y) => compiled({ x, y, t: x });
    }
    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, 'Expected ODE rhs string or (x, y) => number.');
}
export function solveOdeRk4(rhs, options) {
    assertPlainObject(options, 'solveOdeRk4');
    rejectUnknownKeys(options, ['x0', 'y0', 'xEnd', 'steps', 'slopeField', 'signal'], 'solveOdeRk4');
    checkAborted(options.signal, 'solveOdeRk4');
    const x0 = validateFinite(options.x0, 'solveOdeRk4', 'x0');
    const y0 = validateFinite(options.y0, 'solveOdeRk4', 'y0');
    const xEnd = validateFinite(options.xEnd, 'solveOdeRk4', 'xEnd');
    const steps = options.steps !== undefined ? Math.max(1, Math.round(validateFinite(options.steps, 'solveOdeRk4', 'steps'))) : 100;
    enforceLimit(steps, MAX_STEPS, 'solveOdeRk4', 'steps');
    const f = toOdeFn(rhs, 'solveOdeRk4');
    const h = (xEnd - x0) / steps;
    const points = [[x0, y0]];
    let x = x0;
    let y = y0;
    for (let i = 0; i < steps; i += 1) {
        if (i % 500 === 0)
            checkAborted(options.signal, 'solveOdeRk4');
        const k1 = f(x, y);
        const k2 = f(x + 0.5 * h, y + 0.5 * h * k1);
        const k3 = f(x + 0.5 * h, y + 0.5 * h * k2);
        const k4 = f(x + h, y + h * k3);
        y += (h / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
        x = i === steps - 1 ? xEnd : x0 + (i + 1) * h;
        if (!Number.isFinite(y)) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, 'solveOdeRk4', `ODE solution diverged at step ${i + 1} (x = ${x}).`);
        }
        points.push([x, y]);
    }
    const slopeField = buildSlopeField(f, points, x0, xEnd, options.slopeField, 'solveOdeRk4');
    return deepFreeze({
        method: 'rk4',
        points,
        finalPoint: points[points.length - 1],
        steps,
        ...(slopeField !== undefined ? { slopeField } : {}),
    });
}
export function solveOde(rhs, options) {
    assertPlainObject(options, 'solveOde');
    rejectUnknownKeys(options, ['x0', 'y0', 'xEnd', 'steps', 'method', 'slopeField', 'signal'], 'solveOde');
    const method = options.method ?? 'rk4';
    if (method === 'rk4') {
        const { method: _m, ...rest } = options;
        return solveOdeRk4(rhs, rest);
    }
    if (method !== 'euler') {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, 'solveOde', `Unsupported ODE method "${String(method)}".`);
    }
    checkAborted(options.signal, 'solveOde');
    const x0 = validateFinite(options.x0, 'solveOde', 'x0');
    const y0 = validateFinite(options.y0, 'solveOde', 'y0');
    const xEnd = validateFinite(options.xEnd, 'solveOde', 'xEnd');
    const steps = options.steps !== undefined ? Math.max(1, Math.round(validateFinite(options.steps, 'solveOde', 'steps'))) : 100;
    enforceLimit(steps, MAX_STEPS, 'solveOde', 'steps');
    const f = toOdeFn(rhs, 'solveOde');
    const h = (xEnd - x0) / steps;
    const points = [[x0, y0]];
    let x = x0;
    let y = y0;
    for (let i = 0; i < steps; i += 1) {
        if (i % 500 === 0)
            checkAborted(options.signal, 'solveOde');
        y += h * f(x, y);
        x = i === steps - 1 ? xEnd : x0 + (i + 1) * h;
        points.push([x, y]);
    }
    const slopeField = buildSlopeField(f, points, x0, xEnd, options.slopeField, 'solveOde');
    return deepFreeze({
        method: 'euler',
        points,
        finalPoint: points[points.length - 1],
        steps,
        ...(slopeField !== undefined ? { slopeField } : {}),
    });
}
export { computeAntiderivative, deriveAntiderivative, computeCrossSectionVolume, solveIntegralEquation, } from './integral-analysis.js';
export { computePolarAnalysis, computeImplicitAnalysis, } from './geometry-analysis.js';
