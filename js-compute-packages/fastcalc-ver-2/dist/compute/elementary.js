import { FastCalcError, FASTCALC_ERROR_CODES } from '../errors/index.js';
import { gcdBigInt, lcmBigInt, ratAbs, ratAdd, ratCompare, ratDiv, ratMul, ratNeg, ratNormalize, ratParse, ratSub, ratToNumber, ratToString, } from '../internal/math/index.js';
import { compileExpression, evaluateAst, extractVariables, getCallArgs, makeCallNode, parseExpression, } from '../internal/parser/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertPlainObject, checkAborted, enforceLimit, rejectUnknownKeys, validateFinite, validateId, } from '../internal/validation/index.js';
import { buildPolynomialEntity, combineLikeAdditiveTerms, expandToPolyMap, formatAstExpr, formatAstLatex, polyCoeffsAdd, polyCoeffsMul, polyMapToAst, simplifyAstNode, trimPolyCoeffs, } from './algebra.js';
import { algCompare, algEvalPoly, algFromNumber, algFromQuad, algFromRat, algMul, algSign, algSub, algToExactScalar, algValue, dedupeSortAlgScalars, parseInequalityString, ratToLatex, solveEquation, solveInequality, solvePolyCoeffsExact, solveQuadraticRatCoeffs, splitEquationSides, } from './equations.js';
import { evaluateExact, simplifyRadical } from './exact.js';
import { buildIntervalEntity, intersectIntervals } from './intervals.js';
const RAT_ZERO = Object.freeze({ num: 0n, den: 1n });
const RAT_ONE = Object.freeze({ num: 1n, den: 1n });
const RAT_TWO = Object.freeze({ num: 2n, den: 1n });
const MAX_SAMPLES = 20_000;
export function parseExactRatInput(input, operation, field) {
    if (typeof input === 'string') {
        const trimmed = input.trim();
        if (!trimmed) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, `${field} cannot be empty.`);
        }
        try {
            return ratParse(trimmed);
        }
        catch {
            const ev = evaluateExact(trimmed);
            if (ev.isExact && ev.rat !== null)
                return ev.rat;
            if (ev.value !== null && Number.isFinite(ev.value)) {
                return ratParse(ev.value);
            }
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, `${field} could not be evaluated as a finite scalar.`);
        }
    }
    try {
        return ratParse(input);
    }
    catch (err) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, err instanceof Error ? err.message : `Invalid numeric input for ${field}.`);
    }
}
function makeExactPoint(x, y) {
    return deepFreeze({
        coords: [algValue(x), algValue(y)],
        x: algToExactScalar(x),
        y: algToExactScalar(y),
    });
}
export function makeExactPointFromRats(x, y) {
    return makeExactPoint(algFromRat(x), algFromRat(y));
}
function exactDistanceFromSq(sq) {
    const norm = ratNormalize(sq.num, sq.den);
    if (norm.num === 0n)
        return algToExactScalar(algFromRat(RAT_ZERO));
    const rad = simplifyRadical(norm, { index: 2 });
    return algToExactScalar(algFromQuad(RAT_ZERO, rad.coeff, rad.radicand));
}
function formatLineSummary(aIn, bIn, cIn) {
    const d1 = lcmBigInt(aIn.den, bIn.den);
    const den = lcmBigInt(d1, cIn.den);
    let ia = (aIn.num * den) / aIn.den;
    let ib = (bIn.num * den) / bIn.den;
    let ic = (cIn.num * den) / cIn.den;
    let g = gcdBigInt(ia < 0n ? -ia : ia, ib < 0n ? -ib : ib);
    g = gcdBigInt(g, ic < 0n ? -ic : ic);
    if (g > 1n) {
        ia /= g;
        ib /= g;
        ic /= g;
    }
    if (ia < 0n || (ia === 0n && ib < 0n)) {
        ia = -ia;
        ib = -ib;
        ic = -ic;
    }
    const aRat = ratNormalize(ia, 1n);
    const bRat = ratNormalize(ib, 1n);
    const cRat = ratNormalize(ic, 1n);
    const terms = [];
    const latexTerms = [];
    const pushTerm = (coef, sym) => {
        if (coef === 0n)
            return;
        const abs = coef < 0n ? -coef : coef;
        const sign = coef < 0n ? '-' : '+';
        const body = sym ? (abs === 1n ? sym : `${abs.toString()}*${sym}`) : abs.toString();
        const latexBody = sym ? (abs === 1n ? sym : `${abs.toString()}${sym}`) : abs.toString();
        if (terms.length === 0) {
            terms.push(coef < 0n ? `-${body}` : body);
            latexTerms.push(coef < 0n ? `-${latexBody}` : latexBody);
        }
        else {
            terms.push(` ${sign} ${body}`);
            latexTerms.push(` ${sign} ${latexBody}`);
        }
    };
    pushTerm(ia, 'x');
    pushTerm(ib, 'y');
    pushTerm(ic, '');
    const eq = `${terms.join('')} = 0`;
    const latex = `${latexTerms.join('')} = 0`;
    const isVertical = ib === 0n;
    const isHorizontal = ia === 0n;
    const slope = isVertical ? null : algToExactScalar(algFromRat(ratNeg(ratDiv(aRat, bRat))));
    const intercept = isVertical ? null : algToExactScalar(algFromRat(ratNeg(ratDiv(cRat, bRat))));
    return deepFreeze({
        a: algToExactScalar(algFromRat(aRat)),
        b: algToExactScalar(algFromRat(bRat)),
        c: algToExactScalar(algFromRat(cRat)),
        slope,
        intercept,
        isVertical,
        isHorizontal,
        equation: eq,
        latex,
    });
}
// ============================================================================
// 1. THCS Oxy Coordinate Geometry (computeCoord2D)
// ============================================================================
function parsePointTuple(pt, operation, label) {
    if (!Array.isArray(pt) || pt.length !== 2) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, `${label} must be a 2D point tuple [x, y].`);
    }
    return [
        parseExactRatInput(pt[0], operation, `${label}[0]`),
        parseExactRatInput(pt[1], operation, `${label}[1]`),
    ];
}
export function computeCoord2D(input, options = {}) {
    const op = 'computeCoord2D';
    assertPlainObject(input, op);
    rejectUnknownKeys(input, ['points', 'A', 'B', 'C', 'u', 'v', 'ratio'], op);
    assertPlainObject(options, op);
    rejectUnknownKeys(options, ['tolerance', 'signal'], op);
    checkAborted(options.signal, op);
    if (options.tolerance !== undefined) {
        validateFinite(options.tolerance, op, 'tolerance');
    }
    let ptA = input.A ? parsePointTuple(input.A, op, 'A') : null;
    let ptB = input.B ? parsePointTuple(input.B, op, 'B') : null;
    let ptC = input.C ? parsePointTuple(input.C, op, 'C') : null;
    if (input.points !== undefined) {
        if (!Array.isArray(input.points) || input.points.length < 2 || input.points.length > 3) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'points must be an array of 2 or 3 2D points.');
        }
        ptA = parsePointTuple(input.points[0], op, 'points[0]');
        ptB = parsePointTuple(input.points[1], op, 'points[1]');
        if (input.points.length === 3) {
            ptC = parsePointTuple(input.points[2], op, 'points[2]');
        }
    }
    const vecU = input.u ? parsePointTuple(input.u, op, 'u') : null;
    const vecV = input.v ? parsePointTuple(input.v, op, 'v') : null;
    if (!((ptA && ptB) || (vecU && vecV))) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Provide either points A and B (or points: [A, B, ...]), or vectors u and v.');
    }
    let vectorAB;
    let distance;
    let distanceSquared;
    let midpoint;
    let divisionPoint;
    let lineThroughAB;
    let perpendicularBisector;
    let centroid;
    let collinear;
    let triangleArea;
    let trianglePerimeter;
    let distanceCToLineAB;
    let triangleKind;
    if (ptA && ptB) {
        const [ax, ay] = ptA;
        const [bx, by] = ptB;
        const dx = ratSub(bx, ax);
        const dy = ratSub(by, ay);
        const distSq = ratAdd(ratMul(dx, dx), ratMul(dy, dy));
        vectorAB = deepFreeze({
            x: algToExactScalar(algFromRat(dx)),
            y: algToExactScalar(algFromRat(dy)),
            coords: [ratToNumber(dx), ratToNumber(dy)],
        });
        distanceSquared = algToExactScalar(algFromRat(distSq));
        distance = exactDistanceFromSq(distSq);
        const mx = ratDiv(ratAdd(ax, bx), RAT_TWO);
        const my = ratDiv(ratAdd(ay, by), RAT_TWO);
        midpoint = makeExactPointFromRats(mx, my);
        if (input.ratio !== undefined) {
            const k = parseExactRatInput(input.ratio, op, 'ratio');
            const onePlusK = ratAdd(RAT_ONE, k);
            if (onePlusK.num === 0n) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Division ratio k = -1 is undefined (AM = -MB has no finite solution).');
            }
            const px = ratDiv(ratAdd(ax, ratMul(k, bx)), onePlusK);
            const py = ratDiv(ratAdd(ay, ratMul(k, by)), onePlusK);
            divisionPoint = makeExactPointFromRats(px, py);
        }
        if (dx.num !== 0n || dy.num !== 0n) {
            const la = ratSub(ay, by);
            const lb = ratSub(bx, ax);
            const lc = ratSub(ratMul(ax, by), ratMul(bx, ay));
            lineThroughAB = formatLineSummary(la, lb, lc);
            const bisC = ratNeg(ratAdd(ratMul(dx, mx), ratMul(dy, my)));
            perpendicularBisector = formatLineSummary(dx, dy, bisC);
        }
        if (ptC) {
            const [cx, cy] = ptC;
            const three = { num: 3n, den: 1n };
            centroid = makeExactPointFromRats(ratDiv(ratAdd(ratAdd(ax, bx), cx), three), ratDiv(ratAdd(ratAdd(ay, by), cy), three));
            const dxAC = ratSub(cx, ax);
            const dyAC = ratSub(cy, ay);
            const cross = ratSub(ratMul(dx, dyAC), ratMul(dy, dxAC));
            collinear = cross.num === 0n;
            const areaRat = ratDiv(ratAbs(cross), RAT_TWO);
            triangleArea = algToExactScalar(algFromRat(areaRat));
            const dxBC = ratSub(cx, bx);
            const dyBC = ratSub(cy, by);
            const dBC2 = ratAdd(ratMul(dxBC, dxBC), ratMul(dyBC, dyBC));
            const dCA2 = ratAdd(ratMul(dxAC, dxAC), ratMul(dyAC, dyAC));
            const dABNum = Math.sqrt(ratToNumber(distSq));
            const dBCNum = Math.sqrt(ratToNumber(dBC2));
            const dCANum = Math.sqrt(ratToNumber(dCA2));
            trianglePerimeter = dABNum + dBCNum + dCANum;
            if (distSq.num > 0n) {
                distanceCToLineAB = exactDistanceFromSq(ratDiv(ratMul(cross, cross), distSq));
            }
            if (collinear) {
                triangleKind = 'degenerate';
            }
            else {
                const sides = [distSq, dBC2, dCA2].sort(ratCompare);
                const s0 = sides[0];
                const s1 = sides[1];
                const s2 = sides[2];
                const isEquilateral = ratCompare(s0, s1) === 0 && ratCompare(s1, s2) === 0;
                const isIsosceles = ratCompare(s0, s1) === 0 || ratCompare(s1, s2) === 0;
                const isRight = ratCompare(ratAdd(s0, s1), s2) === 0;
                if (isEquilateral)
                    triangleKind = 'equilateral';
                else if (isRight && isIsosceles)
                    triangleKind = 'right-isosceles';
                else if (isRight)
                    triangleKind = 'right';
                else if (isIsosceles)
                    triangleKind = 'isosceles';
                else
                    triangleKind = 'scalene';
            }
        }
    }
    let dotProduct;
    let crossProduct2D;
    let normU;
    let normV;
    let isPerpendicular;
    let isParallel;
    let angleDeg;
    let angleRad;
    if (vecU && vecV) {
        const [ux, uy] = vecU;
        const [vx, vy] = vecV;
        const dot = ratAdd(ratMul(ux, vx), ratMul(uy, vy));
        const cross = ratSub(ratMul(ux, vy), ratMul(uy, vx));
        const nu2 = ratAdd(ratMul(ux, ux), ratMul(uy, uy));
        const nv2 = ratAdd(ratMul(vx, vx), ratMul(vy, vy));
        dotProduct = algToExactScalar(algFromRat(dot));
        crossProduct2D = algToExactScalar(algFromRat(cross));
        normU = exactDistanceFromSq(nu2);
        normV = exactDistanceFromSq(nv2);
        isPerpendicular = dot.num === 0n;
        isParallel = cross.num === 0n;
        if (nu2.num === 0n || nv2.num === 0n) {
            angleRad = null;
            angleDeg = null;
        }
        else if (isPerpendicular) {
            angleRad = Math.PI / 2;
            angleDeg = 90;
        }
        else if (isParallel) {
            const sameDir = dot.num >= 0n;
            angleRad = sameDir ? 0 : Math.PI;
            angleDeg = sameDir ? 0 : 180;
        }
        else {
            const cosVal = Math.max(-1, Math.min(1, ratToNumber(dot) / Math.sqrt(ratToNumber(nu2) * ratToNumber(nv2))));
            angleRad = Math.acos(cosVal);
            angleDeg = (angleRad * 180) / Math.PI;
        }
    }
    return deepFreeze({
        kind: 'coord-2d',
        ...(vectorAB !== undefined ? { vectorAB } : {}),
        ...(distance !== undefined ? { distance } : {}),
        ...(distanceSquared !== undefined ? { distanceSquared } : {}),
        ...(midpoint !== undefined ? { midpoint } : {}),
        ...(divisionPoint !== undefined ? { divisionPoint } : {}),
        ...(lineThroughAB !== undefined ? { lineThroughAB } : {}),
        ...(perpendicularBisector !== undefined ? { perpendicularBisector } : {}),
        ...(centroid !== undefined ? { centroid } : {}),
        ...(collinear !== undefined ? { collinear } : {}),
        ...(triangleArea !== undefined ? { triangleArea } : {}),
        ...(trianglePerimeter !== undefined ? { trianglePerimeter } : {}),
        ...(distanceCToLineAB !== undefined ? { distanceCToLineAB } : {}),
        ...(triangleKind !== undefined ? { triangleKind } : {}),
        ...(dotProduct !== undefined ? { dotProduct } : {}),
        ...(crossProduct2D !== undefined ? { crossProduct2D } : {}),
        ...(normU !== undefined ? { normU } : {}),
        ...(normV !== undefined ? { normV } : {}),
        ...(isPerpendicular !== undefined ? { isPerpendicular } : {}),
        ...(isParallel !== undefined ? { isParallel } : {}),
        ...(angleDeg !== undefined ? { angleDeg } : {}),
        ...(angleRad !== undefined ? { angleRad } : {}),
    });
}
// ============================================================================
// 2. Line & Parabola Intersection + Symbolic Parameter Analysis
// ============================================================================
function stripYEqualsPrefix(raw, xVar, operation) {
    const s = raw.trim();
    if (!s) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, operation, 'Function expression cannot be empty.');
    }
    const eqCount = (s.match(/=/g) ?? []).length;
    if (eqCount > 1) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, operation, `Expected at most one "=" in "${s}".`);
    }
    if (eqCount === 1) {
        const idx = s.indexOf('=');
        const lhsRaw = s.slice(0, idx).trim();
        const rhsRaw = s.slice(idx + 1).trim();
        const lhsAst = parseExpression(lhsRaw);
        const rhsAst = parseExpression(rhsRaw);
        if (lhsAst.kind === 'ident' && lhsAst.name !== xVar) {
            return rhsAst;
        }
        if (rhsAst.kind === 'ident' && rhsAst.name !== xVar) {
            return lhsAst;
        }
        throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, operation, `Expected explicit form "y = f(${xVar})" or "f(${xVar})" in "${s}".`);
    }
    return parseExpression(s);
}
export function polyMapToUnivariateInXWithParamCoeffs(poly, xVar, paramVar, maxDegX, operation, label) {
    // Returns [c0(m), c1(m), ..., c_maxDegX(m)] where each entry is coeffs in paramVar
    const buckets = Array.from({ length: maxDegX + 1 }, () => new Map());
    for (const term of poly.values()) {
        let xDeg = 0;
        let mDeg = 0;
        for (const [key, exp] of Object.entries(term.factors)) {
            if (key === `id:${xVar}`) {
                xDeg = exp;
            }
            else if (paramVar && key === `id:${paramVar}`) {
                mDeg = exp;
            }
            else {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, `Unexpected symbolic factor "${key}" in ${label}; expected polynomial in "${xVar}"${paramVar ? ` and parameter "${paramVar}"` : ''}.`);
            }
        }
        if (xDeg > maxDegX) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, `${label} has degree ${xDeg} in "${xVar}", exceeding maximum ${maxDegX}.`);
        }
        const bucket = buckets[xDeg];
        bucket.set(mDeg, ratAdd(bucket.get(mDeg) ?? RAT_ZERO, term.coeff));
    }
    return buckets.map((bucket) => {
        let highest = -1;
        for (const d of bucket.keys()) {
            if (d > highest)
                highest = d;
        }
        if (highest < 0)
            return [];
        const arr = [];
        for (let i = 0; i <= highest; i += 1) {
            arr.push(bucket.get(i) ?? RAT_ZERO);
        }
        return trimPolyCoeffs(arr);
    });
}
export function coeffsToAstNode(coeffs, varName) {
    const ent = buildPolynomialEntity(coeffs, varName);
    return parseExpression(ent.expr);
}
function substituteParamValueInAst(node, paramVar, val) {
    const numAst = substRatAst(val);
    const replace = (n) => {
        switch (n.kind) {
            case 'number':
                return n;
            case 'ident':
                return n.name === paramVar ? numAst : n;
            case 'unary':
                return { kind: 'unary', op: n.op, arg: replace(n.arg) };
            case 'call':
                return makeCallNode(n.name, getCallArgs(n).map(replace));
            case 'binary':
                return { kind: 'binary', op: n.op, left: replace(n.left), right: replace(n.right) };
        }
    };
    return replace(node);
}
function formatRatioAst(numAst, denAst) {
    const nStr = formatAstExpr(numAst);
    const dStr = formatAstExpr(denAst);
    if (dStr === '1')
        return nStr;
    return `(${nStr})/(${dStr})`;
}
function symmetricBivariatePolyToSPExpr(poly, k1, k2, paramKey) {
    // Rewrite a symmetric polynomial in (x1, x2) (up to degree 4 in (x1, x2), arbitrary in param)
    // in terms of id:S = x1 + x2 and id:P = x1 * x2.
    const remaining = new Map(poly);
    let outPoly = new Map();
    // Verify symmetry and express in (S, P) by peeling highest symmetric pairs (x1^a x2^b + x1^b x2^a)
    const addToOut = (factors, coeff) => {
        if (coeff.num === 0n)
            return;
        const key = Object.keys(factors)
            .filter((k) => (factors[k] ?? 0) > 0)
            .sort()
            .map((k) => `${k}^${factors[k]}`)
            .join('*');
        const prev = outPoly.get(key);
        const nextCoeff = ratAdd(prev?.coeff ?? RAT_ZERO, coeff);
        if (nextCoeff.num === 0n)
            outPoly.delete(key);
        else
            outPoly.set(key, { coeff: nextCoeff, factors });
    };
    // Validate symmetry in k1, k2 first
    for (const term of poly.values()) {
        for (const key of Object.keys(term.factors)) {
            if (key !== k1 && key !== k2 && key !== paramKey)
                return null;
        }
        const e1 = term.factors[k1] ?? 0;
        const e2 = term.factors[k2] ?? 0;
        if (e1 === e2)
            continue;
        const swapped = { ...term.factors };
        delete swapped[k1];
        delete swapped[k2];
        if (e2 > 0)
            swapped[k1] = e2;
        if (e1 > 0)
            swapped[k2] = e1;
        const swapKey = Object.keys(swapped)
            .sort()
            .map((k) => `${k}^${swapped[k]}`)
            .join('*');
        const twin = poly.get(swapKey);
        if (!twin || !ratEqualsApproxZero(ratSub(term.coeff, twin.coeff)))
            return null;
    }
    // Group by (paramExp, e1+e2) and convert fundamental symmetric monomials up to degree 4 in (x1, x2):
    const seen = new Set();
    for (const [tKey, term] of remaining.entries()) {
        if (seen.has(tKey))
            continue;
        const e1 = term.factors[k1] ?? 0;
        const e2 = term.factors[k2] ?? 0;
        const mExp = paramKey ? (term.factors[paramKey] ?? 0) : 0;
        if (e1 < e2)
            continue; // handled when visiting e1 >= e2
        seen.add(tKey);
        const a = Math.max(e1, e2);
        const b = Math.min(e1, e2);
        const diff = a - b;
        // x1^b * x2^b * (x1^diff + x2^diff) [or x1^b*x2^b if diff == 0]
        // Here term corresponds to P^b * p_diff(S, P)
        // p_0 = 1
        // p_1 = S
        // p_2 = S^2 - 2P
        // p_3 = S^3 - 3SP
        // p_4 = S^4 - 4S^2P + 2P^2
        if (diff > 4)
            return null;
        const baseFactors = (sExp, pExp) => {
            const f = {};
            if (sExp > 0)
                f['id:__S__'] = sExp;
            if (pExp + b > 0)
                f['id:__P__'] = pExp + b;
            if (paramKey && mExp > 0)
                f[paramKey] = mExp;
            return f;
        };
        const c = term.coeff;
        if (diff === 0) {
            addToOut(baseFactors(0, 0), c);
        }
        else if (diff === 1) {
            addToOut(baseFactors(1, 0), c);
        }
        else if (diff === 2) {
            addToOut(baseFactors(2, 0), c);
            addToOut(baseFactors(0, 1), ratMul({ num: -2n, den: 1n }, c));
        }
        else if (diff === 3) {
            addToOut(baseFactors(3, 0), c);
            addToOut(baseFactors(1, 1), ratMul({ num: -3n, den: 1n }, c));
        }
        else if (diff === 4) {
            addToOut(baseFactors(4, 0), c);
            addToOut(baseFactors(2, 1), ratMul({ num: -4n, den: 1n }, c));
            addToOut(baseFactors(0, 2), ratMul(RAT_TWO, c));
        }
    }
    return { num: outPoly };
}
function ratEqualsApproxZero(r) {
    return r.num === 0n;
}
export function computeLineParabola(spec, options = {}) {
    const op = 'computeLineParabola';
    assertPlainObject(spec, op);
    rejectUnknownKeys(spec, ['parabola', 'line'], op);
    assertPlainObject(options, op);
    rejectUnknownKeys(options, ['variable', 'param', 'vietaCondition', 'signal'], op);
    checkAborted(options.signal, op);
    if (typeof spec.parabola !== 'string' || typeof spec.line !== 'string') {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'parabola and line must be expression strings.');
    }
    const xVar = options.variable !== undefined ? validateId(options.variable, op) : 'x';
    const pAst = stripYEqualsPrefix(spec.parabola, xVar, op);
    const lAst = stripYEqualsPrefix(spec.line, xVar, op);
    const allVars = new Set([...extractVariables(pAst), ...extractVariables(lAst)]);
    allVars.delete(xVar);
    let paramVar = null;
    if (options.param !== undefined) {
        paramVar = validateId(options.param, op);
        allVars.delete(paramVar);
        if (allVars.size > 0) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, `Unexpected variables (${[...allVars].join(', ')}) alongside variable "${xVar}" and param "${paramVar}".`);
        }
    }
    else if (allVars.size === 1) {
        paramVar = [...allVars][0];
    }
    else if (allVars.size > 1) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, `Multiple parameter candidates (${[...allVars].join(', ')}); pass options.param explicitly.`);
    }
    const pReg = new Map();
    const lReg = new Map();
    const pPoly = expandToPolyMap(pAst, pReg);
    const lPoly = expandToPolyMap(lAst, lReg);
    const pBuckets = polyMapToUnivariateInXWithParamCoeffs(pPoly, xVar, paramVar, 2, op, 'parabola');
    const lBuckets = polyMapToUnivariateInXWithParamCoeffs(lPoly, xVar, paramVar, 1, op, 'line');
    const diffC = polyCoeffsAdd(pBuckets[0], lBuckets[0], -1);
    const diffB = polyCoeffsAdd(pBuckets[1], lBuckets[1], -1);
    const diffA = pBuckets[2];
    // Non-parametric path
    if (!paramVar || (diffA.length <= 1 && diffB.length <= 1 && diffC.length <= 1 && allVars.size === 0 && !extractVariables(pAst).some((v) => v !== xVar) && !extractVariables(lAst).some((v) => v !== xVar))) {
        const aRat = diffA[0] ?? RAT_ZERO;
        const bRat = diffB[0] ?? RAT_ZERO;
        const cRat = diffC[0] ?? RAT_ZERO;
        const l0 = lBuckets[0][0] ?? RAT_ZERO;
        const l1 = lBuckets[1][0] ?? RAT_ZERO;
        const eqEnt = buildPolynomialEntity([cRat, bRat, aRat], xVar);
        const intersectionEquation = `${eqEnt.expr} = 0`;
        const intersectionLatex = `${eqEnt.latex} = 0`;
        if (aRat.num === 0n) {
            if (bRat.num === 0n) {
                return deepFreeze({
                    kind: 'line-parabola-relation',
                    variable: xVar,
                    param: null,
                    isParametric: false,
                    intersectionEquation,
                    intersectionLatex,
                    relation: cRat.num === 0n ? 'coincident' : 'disjoint',
                    intersections: [],
                });
            }
            const xRoot = ratNeg(ratDiv(cRat, bRat));
            const yRoot = ratAdd(ratMul(l1, xRoot), l0);
            return deepFreeze({
                kind: 'line-parabola-relation',
                variable: xVar,
                param: null,
                isParametric: false,
                intersectionEquation,
                intersectionLatex,
                relation: 'linear-one',
                intersections: [makeExactPointFromRats(xRoot, yRoot)],
            });
        }
        const { discriminant, vieta, roots } = solveQuadraticRatCoeffs(cRat, bRat, aRat);
        const intersections = [];
        for (const xr of roots) {
            const yr = algEvalPoly([l0, l1], xr) ?? algFromNumber(ratToNumber(l1) * algValue(xr) + ratToNumber(l0));
            intersections.push(makeExactPoint(xr, yr));
        }
        const relation = discriminant.value > 0 ? 'two-intersections' : discriminant.value === 0 ? 'tangent' : 'disjoint';
        return deepFreeze({
            kind: 'line-parabola-relation',
            variable: xVar,
            param: null,
            isParametric: false,
            intersectionEquation,
            intersectionLatex,
            relation,
            discriminant,
            intersections,
            ...(relation === 'tangent' && intersections[0] ? { tangentPoint: intersections[0] } : {}),
            vieta,
        });
    }
    // Parametric path in `paramVar`
    const aAst = coeffsToAstNode(diffA, paramVar);
    const bAst = coeffsToAstNode(diffB, paramVar);
    const cAst = coeffsToAstNode(diffC, paramVar);
    const aExpr = formatAstExpr(aAst);
    const bExpr = formatAstExpr(bAst);
    const cExpr = formatAstExpr(cAst);
    const discCoeffs = polyCoeffsAdd(polyCoeffsMul(diffB, diffB), polyCoeffsMul([{ num: 4n, den: 1n }], polyCoeffsMul(diffA, diffC)), -1);
    const discEnt = buildPolynomialEntity(discCoeffs, paramVar);
    const negOne = algFromRat({ num: -1n, den: 1n });
    void negOne;
    const eqDiffAst = combineLikeAdditiveTerms(simplifyAstNode({ kind: 'binary', op: '-', left: pAst, right: lAst }));
    const intersectionEquation = `${formatAstExpr(eqDiffAst)} = 0`;
    const intersectionLatex = `${formatAstLatex(eqDiffAst)} = 0`;
    const allReals = buildIntervalEntity([{ start: -Infinity, end: Infinity, startOpen: true, endOpen: true }]);
    let nonDegenerate = allReals;
    if (diffA.length === 0) {
        nonDegenerate = buildIntervalEntity([]);
    }
    else if (diffA.length > 1) {
        const aEq = solveEquation(`${aExpr} = 0`, { variable: paramVar });
        if (aEq.solutions.length > 0) {
            const aRoots = aEq.solutions.map((s) => ({
                start: s.value,
                end: s.value,
                startOpen: false,
                endOpen: false,
            }));
            nonDegenerate = buildIntervalEntity(allReals.intervals);
            // Subtract roots from allReals
            const parts = [];
            let curStart = -Infinity;
            const sortedPts = aRoots.map((r) => r.start).sort((x, y) => x - y);
            for (const pt of sortedPts) {
                if (pt > curStart)
                    parts.push({ start: curStart, end: pt, startOpen: true, endOpen: true });
                curStart = pt;
            }
            parts.push({ start: curStart, end: Infinity, startOpen: true, endOpen: true });
            nonDegenerate = buildIntervalEntity(parts);
        }
    }
    const twoIneq = solveInequality(`${discEnt.expr} > 0`, { variable: paramVar });
    const twoIntersections = buildIntervalEntity(intersectIntervals(twoIneq.solutionSet.intervals, nonDegenerate.intervals));
    const disjIneq = solveInequality(`${discEnt.expr} < 0`, { variable: paramVar });
    const disjoint = buildIntervalEntity(intersectIntervals(disjIneq.solutionSet.intervals, nonDegenerate.intervals));
    const tangEq = solveEquation(`${discEnt.expr} = 0`, { variable: paramVar });
    const tangentValues = tangEq.solutions.filter((s) => nonDegenerate.contains(s.value));
    const tangentPoints = [];
    for (const tv of tangentValues) {
        if (tv.rat !== null) {
            const subP = formatAstExpr(substituteParamValueInAst(pAst, paramVar, tv.rat));
            const subL = formatAstExpr(substituteParamValueInAst(lAst, paramVar, tv.rat));
            const solved = computeLineParabola({ parabola: subP, line: subL }, { variable: xVar });
            if (solved.intersections[0]) {
                tangentPoints.push(deepFreeze({ paramValue: tv, point: solved.intersections[0] }));
            }
        }
        else if (diffA.length === 1 && diffA[0].num !== 0n && diffB.length <= 2) {
            // Quadratic tangent value tv when A is constant rational and B is linear in m: x = -(b0 + b1*m)/(2*a)
            const a0 = diffA[0];
            const b0 = diffB[0] ?? RAT_ZERO;
            const b1 = diffB[1] ?? RAT_ZERO;
            const denom = ratMul(RAT_TWO, a0);
            // Use evaluateExact fallback via value if exact quad surd
            const xVal = -(ratToNumber(b0) + ratToNumber(b1) * tv.value) / ratToNumber(denom);
            const l0 = lBuckets[0][0] ?? RAT_ZERO;
            const l1 = lBuckets[1][0] ?? RAT_ZERO;
            const yVal = (ratToNumber(l1) + ratToNumber(lBuckets[1][1] ?? RAT_ZERO) * tv.value) * xVal +
                (ratToNumber(l0) + ratToNumber(lBuckets[0][1] ?? RAT_ZERO) * tv.value);
            tangentPoints.push(deepFreeze({
                paramValue: tv,
                point: makeExactPoint(algFromNumber(xVal), algFromNumber(yVal)),
            }));
        }
    }
    const negBAst = simplifyAstNode({ kind: 'unary', op: '-', arg: bAst });
    const vietaSumExpr = diffA.length > 0 ? formatRatioAst(negBAst, aAst) : null;
    const vietaProductExpr = diffA.length > 0 ? formatRatioAst(cAst, aAst) : null;
    let conditionSatisfied;
    if (options.vietaCondition !== undefined) {
        if (typeof options.vietaCondition !== 'string' || !options.vietaCondition.trim()) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'vietaCondition must be a non-empty string.');
        }
        const cond = options.vietaCondition.trim();
        if (cond === 'both-positive' ||
            cond === 'distinct-positive' ||
            cond === 'both-negative' ||
            cond === 'distinct-negative' ||
            cond === 'opposite-signs') {
            const conds = [];
            if (cond === 'opposite-signs') {
                conds.push(`(${aExpr})*(${cExpr}) < 0`);
            }
            else {
                conds.push(cond.startsWith('distinct') ? `${discEnt.expr} > 0` : `${discEnt.expr} >= 0`);
                conds.push(cond.endsWith('positive')
                    ? `-(${bExpr})*(${aExpr}) > 0`
                    : `-(${bExpr})*(${aExpr}) < 0`);
                conds.push(`(${cExpr})*(${aExpr}) > 0`);
            }
            const resIneq = solveInequality(conds, { variable: paramVar });
            conditionSatisfied = buildIntervalEntity(intersectIntervals(resIneq.solutionSet.intervals, nonDegenerate.intervals));
        }
        else if (vietaSumExpr !== null && vietaProductExpr !== null) {
            // General Vieta equation/inequality in x1, x2 (and paramVar)
            const geEq = cond.includes('<=') || cond.includes('>=') || cond.includes('<') || cond.includes('>');
            const isEq = cond.includes('=') && !geEq;
            const condOps = isEq ? null : parseInequalityString(cond, op);
            const geqDisc = solveInequality(`${discEnt.expr} >= 0`, { variable: paramVar });
            const validDomain = buildIntervalEntity(intersectIntervals(geqDisc.solutionSet.intervals, nonDegenerate.intervals));
            const rewriteRationalSide = (diffNode) => {
                const reg = new Map();
                const rat = extractMultivarRational(diffNode, reg);
                if (!rat) {
                    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, `vietaCondition "${cond}" must be a rational/polynomial symmetric expression in x1, x2.`);
                }
                const sp = symmetricBivariatePolyToSPExpr(rat.num, 'id:x1', 'id:x2', `id:${paramVar}`);
                if (!sp) {
                    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, `vietaCondition "${cond}" must be symmetric in x1, x2 (up to degree 4).`);
                }
                const spReg = new Map([
                    ['id:__S__', parseExpression(vietaSumExpr)],
                    ['id:__P__', parseExpression(vietaProductExpr)],
                    [`id:${paramVar}`, { kind: 'ident', name: paramVar }],
                ]);
                const rewrittenDens = [];
                if (rat.denFactors.length > 0) {
                    const combinedDenAst = rat.denFactors.reduce((acc, d) => ({
                        kind: 'binary',
                        op: '*',
                        left: acc,
                        right: d,
                    }));
                    const dReg = new Map();
                    const dPm = expandToPolyMap(combinedDenAst, dReg);
                    const dSp = symmetricBivariatePolyToSPExpr(dPm, 'id:x1', 'id:x2', `id:${paramVar}`);
                    if (!dSp) {
                        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, `Denominator in vietaCondition "${cond}" must be symmetric in x1, x2.`);
                    }
                    rewrittenDens.push(polyMapToAst(dSp.num, spReg));
                }
                return {
                    numAst: polyMapToAst(sp.num, spReg),
                    denAsts: rewrittenDens,
                };
            };
            if (isEq) {
                const { lhs, rhs } = splitEquationSides(cond, op);
                const diffAst = {
                    kind: 'binary',
                    op: '-',
                    left: parseExpression(lhs),
                    right: parseExpression(rhs),
                };
                const { numAst, denAsts } = rewriteRationalSide(diffAst);
                const eqRes = solveEquation(`${formatAstExpr(numAst)} = 0`, { variable: paramVar });
                conditionSatisfied = eqRes.solutions.filter((s) => {
                    if (!validDomain.contains(s.value))
                        return false;
                    for (const dAst of denAsts) {
                        if (Math.abs(evaluateAst(dAst, { [paramVar]: s.value })) <= 1e-9)
                            return false;
                    }
                    return true;
                });
            }
            else if (condOps && condOps.length === 1) {
                const part = condOps[0];
                const diffAst = {
                    kind: 'binary',
                    op: '-',
                    left: part.lhs,
                    right: part.rhs,
                };
                const { numAst, denAsts } = rewriteRationalSide(diffAst);
                const fullExpr = denAsts.length === 0
                    ? formatAstExpr(numAst)
                    : `(${formatAstExpr(numAst)})/(${denAsts.map((d) => `(${formatAstExpr(d)})`).join('*')})`;
                const ineqRes = solveInequality(`${fullExpr} ${part.op} 0`, { variable: paramVar });
                conditionSatisfied = buildIntervalEntity(intersectIntervals(ineqRes.solutionSet.intervals, validDomain.intervals));
            }
            else {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, `Unsupported vietaCondition "${cond}".`);
            }
        }
    }
    return deepFreeze({
        kind: 'line-parabola-relation',
        variable: xVar,
        param: paramVar,
        isParametric: true,
        intersectionEquation,
        intersectionLatex,
        relation: 'parametric',
        intersections: [],
        parametricAnalysis: deepFreeze({
            param: paramVar,
            aCoeffExpr: aExpr,
            bCoeffExpr: bExpr,
            cCoeffExpr: cExpr,
            discriminantExpr: discEnt.expr,
            discriminantLatex: discEnt.latex,
            nonDegenerate,
            twoIntersections,
            tangentValues,
            tangentPoints,
            disjoint,
            vietaSumExpr,
            vietaProductExpr,
            ...(conditionSatisfied !== undefined ? { conditionSatisfied } : {}),
        }),
    });
}
function decomposeQuadraticForm(poly, varNames) {
    // Check degree <= 2 and only allowed variable identifiers
    const varSet = new Set(varNames.map((v) => `id:${v}`));
    let nVars = varNames.length;
    const idxMap = new Map();
    varNames.forEach((v, idx) => idxMap.set(`id:${v}`, idx));
    // Represent polynomial as symmetric matrix Q (n x n) for quadratic terms (such that v^T Q v = sum q_ij v_i v_j),
    // linear vector L (n), constant C:
    // P(v) = sum_{i} A[i][i]*v_i^2 + sum_{i<j} A[i][j]*v_i*v_j + sum_i L[i]*v_i + C
    const A = Array.from({ length: nVars }, () => Array.from({ length: nVars }, () => RAT_ZERO));
    const L = Array.from({ length: nVars }, () => RAT_ZERO);
    let C = RAT_ZERO;
    for (const term of poly.values()) {
        const keys = Object.keys(term.factors);
        let deg = 0;
        const picked = [];
        for (const k of keys) {
            if (!varSet.has(k))
                return null;
            const e = term.factors[k];
            deg += e;
            if (deg > 2)
                return null;
            const idx = idxMap.get(k);
            for (let t = 0; t < e; t += 1)
                picked.push(idx);
        }
        if (deg === 0) {
            C = ratAdd(C, term.coeff);
        }
        else if (deg === 1) {
            const i = picked[0];
            L[i] = ratAdd(L[i], term.coeff);
        }
        else {
            const i = Math.min(picked[0], picked[1]);
            const j = Math.max(picked[0], picked[1]);
            A[i][j] = ratAdd(A[i][j], term.coeff);
        }
    }
    // Iterative completing the square over indices 0 .. nVars-1
    const active = Array.from({ length: nVars }, (_, i) => i);
    const squares = [];
    for (let step = 0; step < nVars; step += 1) {
        // Find first remaining variable with nonzero diagonal A[k][k]
        const kPos = active.findIndex((i) => A[i][i].num !== 0n);
        if (kPos === -1) {
            // Check if any remaining A[i][j] or L[i] is non-zero -> indefinite!
            let remNonZero = false;
            for (const i of active) {
                if (L[i].num !== 0n)
                    remNonZero = true;
                for (const j of active) {
                    if (i <= j && A[i][j].num !== 0n)
                        remNonZero = true;
                }
            }
            if (remNonZero) {
                return {
                    vars: varNames,
                    squares,
                    constantTerm: C,
                    isPureSosPositive: false,
                    isPureSosNegative: false,
                    isIndefinite: true,
                    canonicalForm: '',
                    canonicalLatex: '',
                    equalityPoint: null,
                };
            }
            break;
        }
        const k = active[kPos];
        active.splice(kPos, 1);
        const d = A[k][k];
        const twoD = ratMul(RAT_TWO, d);
        // Build linear expression u_k = v_k + sum_{j in active} (cross_{k,j} / (2*d)) * v_j + L[k]/(2*d)
        const uVars = new Map();
        uVars.set(k, RAT_ONE);
        for (const j of active) {
            const lo = Math.min(k, j);
            const hi = Math.max(k, j);
            const cross = A[lo][hi];
            if (cross.num !== 0n) {
                uVars.set(j, ratDiv(cross, twoD));
            }
            A[lo][hi] = RAT_ZERO;
        }
        const uConst = ratDiv(L[k], twoD);
        A[k][k] = RAT_ZERO;
        L[k] = RAT_ZERO;
        // Subtract d * u_k^2 from remaining active terms:
        // d * (v_k + sum_{j in active} c_j v_j + c0)^2 leaves -d*(sum_{j} c_j v_j + c0)^2 on remaining terms
        for (const j1 of active) {
            const c1 = uVars.get(j1) ?? RAT_ZERO;
            if (c1.num === 0n)
                continue;
            // Subtract d * c1^2 * v_{j1}^2
            A[j1][j1] = ratSub(A[j1][j1], ratMul(d, ratMul(c1, c1)));
            for (const j2 of active) {
                if (j1 >= j2)
                    continue;
                const c2 = uVars.get(j2) ?? RAT_ZERO;
                if (c2.num !== 0n) {
                    A[j1][j2] = ratSub(A[j1][j2], ratMul(twoD, ratMul(c1, c2)));
                }
            }
            if (uConst.num !== 0n) {
                L[j1] = ratSub(L[j1], ratMul(twoD, ratMul(c1, uConst)));
            }
        }
        if (uConst.num !== 0n) {
            C = ratSub(C, ratMul(d, ratMul(uConst, uConst)));
        }
        // Format linear expression for u_k
        const coeffsByVar = new Map();
        const astParts = [];
        for (let idx = 0; idx < nVars; idx += 1) {
            const c = uVars.get(idx);
            if (c && c.num !== 0n) {
                const vn = varNames[idx];
                coeffsByVar.set(vn, c);
                const ratAst = substRatAst(c);
                const vAst = { kind: 'ident', name: vn };
                astParts.push(c.num === 1n && c.den === 1n
                    ? vAst
                    : c.num === -1n && c.den === 1n
                        ? { kind: 'unary', op: '-', arg: vAst }
                        : { kind: 'binary', op: '*', left: ratAst, right: vAst });
            }
        }
        if (uConst.num !== 0n) {
            astParts.push(substRatAst(uConst));
        }
        let innerAst = astParts[0];
        for (let i = 1; i < astParts.length; i += 1) {
            innerAst = { kind: 'binary', op: '+', left: innerAst, right: astParts[i] };
        }
        const simplifiedInner = combineLikeAdditiveTerms(simplifyAstNode(innerAst));
        squares.push({
            weight: d,
            linearExpr: formatAstExpr(simplifiedInner),
            linearLatex: formatAstLatex(simplifiedInner),
            coeffsByVar,
            constTerm: uConst,
        });
    }
    const isPureSosPositive = squares.every((s) => s.weight.num > 0n);
    const isPureSosNegative = squares.every((s) => s.weight.num < 0n);
    const isIndefinite = !isPureSosPositive && !isPureSosNegative;
    // Format canonical form string & LaTeX
    const formParts = [];
    const latexParts = [];
    for (const sq of squares) {
        const wAbs = ratAbs(sq.weight);
        const wIsOne = wAbs.num === 1n && wAbs.den === 1n;
        const isSingleIdent = /^[A-Za-z_][A-Za-z0-9_]*$/.test(sq.linearExpr);
        const sqBody = isSingleIdent ? `${sq.linearExpr}^2` : `(${sq.linearExpr})^2`;
        const sqLatexBody = isSingleIdent ? `${sq.linearLatex}^2` : `(${sq.linearLatex})^2`;
        const wStr = wIsOne ? '' : `${ratToString(wAbs)}*`;
        const wTex = wIsOne ? '' : ratToLatex(wAbs);
        const termStr = `${wStr}${sqBody}`;
        const termTex = `${wTex}${sqLatexBody}`;
        if (formParts.length === 0) {
            formParts.push(sq.weight.num < 0n ? `-${termStr}` : termStr);
            latexParts.push(sq.weight.num < 0n ? `-${termTex}` : termTex);
        }
        else {
            formParts.push(sq.weight.num < 0n ? ` - ${termStr}` : ` + ${termStr}`);
            latexParts.push(sq.weight.num < 0n ? ` - ${termTex}` : ` + ${termTex}`);
        }
    }
    if (C.num !== 0n || formParts.length === 0) {
        const cAbs = ratAbs(C);
        const cStr = ratToString(cAbs);
        const cTex = ratToLatex(cAbs);
        if (formParts.length === 0) {
            formParts.push(ratToString(C));
            latexParts.push(ratToLatex(C));
        }
        else {
            formParts.push(C.num < 0n ? ` - ${cStr}` : ` + ${cStr}`);
            latexParts.push(C.num < 0n ? ` - ${cTex}` : ` + ${cTex}`);
        }
    }
    // Compute unique equality point by back-substituting squares in reverse order when full rank
    let equalityPoint = null;
    if (!isIndefinite && squares.length === nVars && nVars > 0) {
        const solvedVars = new Map();
        let ok = true;
        for (let i = squares.length - 1; i >= 0; i -= 1) {
            const sq = squares[i];
            let rhs = ratNeg(sq.constTerm);
            let unknownName = null;
            let unknownCoeff = RAT_ZERO;
            for (const [vn, cf] of sq.coeffsByVar.entries()) {
                const known = solvedVars.get(vn);
                if (known !== undefined) {
                    rhs = ratSub(rhs, ratMul(cf, known));
                }
                else if (unknownName === null) {
                    unknownName = vn;
                    unknownCoeff = cf;
                }
                else {
                    ok = false;
                }
            }
            if (!ok || !unknownName || unknownCoeff.num === 0n) {
                ok = false;
                break;
            }
            solvedVars.set(unknownName, ratDiv(rhs, unknownCoeff));
        }
        if (ok) {
            const rec = {};
            for (const vn of varNames) {
                rec[vn] = algToExactScalar(algFromRat(solvedVars.get(vn) ?? RAT_ZERO));
            }
            equalityPoint = deepFreeze(rec);
        }
    }
    return {
        vars: varNames,
        squares,
        constantTerm: C,
        isPureSosPositive,
        isPureSosNegative,
        isIndefinite,
        canonicalForm: formParts.join(''),
        canonicalLatex: latexParts.join(''),
        equalityPoint,
    };
}
function substRatAst(r) {
    const n = ratNormalize(r.num, r.den);
    const absNum = n.num < 0n ? -n.num : n.num;
    const base = n.den === 1n
        ? { kind: 'number', value: Number(absNum) }
        : {
            kind: 'binary',
            op: '/',
            left: { kind: 'number', value: Number(absNum) },
            right: { kind: 'number', value: Number(n.den) },
        };
    return n.num < 0n ? { kind: 'unary', op: '-', arg: base } : base;
}
// ============================================================================
// 4. THCS Algebraic Extremum Solver (computeAlgebraicExtremum)
// ============================================================================
function toRationalPolyStrict(node, varName, operation) {
    switch (node.kind) {
        case 'number':
            return { num: trimPolyCoeffs([ratParse(node.value)]), den: [RAT_ONE] };
        case 'ident':
            return node.name === varName ? { num: [RAT_ZERO, RAT_ONE], den: [RAT_ONE] } : null;
        case 'unary': {
            const inner = toRationalPolyStrict(node.arg, varName, operation);
            if (!inner)
                return null;
            return node.op === '+' ? inner : { num: inner.num.map(ratNeg), den: inner.den };
        }
        case 'call': {
            if (extractVariables(node).length === 0) {
                const res = evaluateExact(node, {});
                if (res.isExact && res.rat) {
                    return { num: trimPolyCoeffs([res.rat]), den: [RAT_ONE] };
                }
            }
            return null;
        }
        case 'binary': {
            const l = toRationalPolyStrict(node.left, varName, operation);
            const r = toRationalPolyStrict(node.right, varName, operation);
            if (!l || !r)
                return null;
            if (node.op === '+' || node.op === '-') {
                const num = polyCoeffsAdd(polyCoeffsMul(l.num, r.den), polyCoeffsMul(r.num, l.den), node.op === '+' ? 1 : -1);
                const den = polyCoeffsMul(l.den, r.den);
                return { num: trimPolyCoeffs(num), den: num.length === 0 ? [RAT_ONE] : trimPolyCoeffs(den) };
            }
            if (node.op === '*') {
                return {
                    num: trimPolyCoeffs(polyCoeffsMul(l.num, r.num)),
                    den: trimPolyCoeffs(polyCoeffsMul(l.den, r.den)),
                };
            }
            if (node.op === '/') {
                if (r.num.length === 0)
                    return null;
                return {
                    num: trimPolyCoeffs(polyCoeffsMul(l.num, r.den)),
                    den: trimPolyCoeffs(polyCoeffsMul(l.den, r.num)),
                };
            }
            if (r.den.length !== 1 || r.num.length > 1)
                return null;
            const expRat = r.num[0] ?? RAT_ZERO;
            if (expRat.den !== 1n)
                return null;
            const e = Number(expRat.num);
            if (!Number.isSafeInteger(e) || Math.abs(e) > 12)
                return null;
            if (e === 0)
                return { num: [RAT_ONE], den: [RAT_ONE] };
            let nOut = [RAT_ONE];
            let dOut = [RAT_ONE];
            const bn = e > 0 ? l.num : l.den;
            const bd = e > 0 ? l.den : l.num;
            for (let i = 0; i < Math.abs(e); i += 1) {
                nOut = polyCoeffsMul(nOut, bn);
                dOut = polyCoeffsMul(dOut, bd);
            }
            return { num: trimPolyCoeffs(nOut), den: trimPolyCoeffs(dOut) };
        }
    }
}
function trySolveLinearElimination(equalityStr, allVars) {
    const { lhs, rhs } = splitEquationSides(equalityStr, 'computeAlgebraicExtremum');
    const diffAst = { kind: 'binary', op: '-', left: parseExpression(lhs), right: parseExpression(rhs) };
    const reg = new Map();
    const pm = expandToPolyMap(diffAst, reg);
    for (const target of [...allVars].reverse()) {
        const key = `id:${target}`;
        let coeff = RAT_ZERO;
        let linearOnly = true;
        const remMap = new Map();
        for (const [mKey, t] of pm.entries()) {
            const e = t.factors[key] ?? 0;
            if (e > 1) {
                linearOnly = false;
                break;
            }
            if (e === 1) {
                if (Object.keys(t.factors).length > 1) {
                    linearOnly = false;
                    break;
                }
                coeff = ratAdd(coeff, t.coeff);
            }
            else {
                remMap.set(mKey, t);
            }
        }
        if (linearOnly && coeff.num !== 0n) {
            // coeff * target + rem = 0 => target = -rem / coeff
            const scaledMap = new Map();
            for (const [mKey, t] of remMap.entries()) {
                scaledMap.set(mKey, { coeff: ratNeg(ratDiv(t.coeff, coeff)), factors: t.factors });
            }
            const replAst = polyMapToAst(scaledMap, reg);
            return {
                elimVar: target,
                replacement: replAst,
                replacementExprStr: formatAstExpr(replAst),
            };
        }
    }
    return null;
}
function substituteVarAst(node, varName, repl) {
    switch (node.kind) {
        case 'number':
            return node;
        case 'ident':
            return node.name === varName ? repl : node;
        case 'unary':
            return { kind: 'unary', op: node.op, arg: substituteVarAst(node.arg, varName, repl) };
        case 'call':
            return makeCallNode(node.name, getCallArgs(node).map((a) => substituteVarAst(a, varName, repl)));
        case 'binary':
            return {
                kind: 'binary',
                op: node.op,
                left: substituteVarAst(node.left, varName, repl),
                right: substituteVarAst(node.right, varName, repl),
            };
    }
}
export function computeAlgebraicExtremum(expr, options = {}) {
    const op = 'computeAlgebraicExtremum';
    if (typeof expr !== 'string' || !expr.trim()) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'expr must be a non-empty math expression string.');
    }
    assertPlainObject(options, op);
    rejectUnknownKeys(options, ['variables', 'constraints', 'kind', 'signal'], op);
    checkAborted(options.signal, op);
    let ast = parseExpression(expr);
    const origVars = options.variables
        ? options.variables.map((v) => validateId(v, op))
        : [...extractVariables(ast)];
    const constraints = options.constraints ?? [];
    if (!Array.isArray(constraints)) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'constraints must be an array of strings.');
    }
    let workingAst = ast;
    const ineqConstraints = [];
    const eliminations = [];
    for (const c of constraints) {
        if (typeof c !== 'string' || !c.trim()) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Each constraint must be a non-empty string.');
        }
        const isEq = c.includes('=') && !c.includes('<=') && !c.includes('>=') && !c.includes('<') && !c.includes('>');
        if (isEq) {
            const currentVars = extractVariables(workingAst);
            const elim = trySolveLinearElimination(c, currentVars.length > 0 ? currentVars : origVars);
            if (elim) {
                workingAst = substituteVarAst(workingAst, elim.elimVar, elim.replacement);
                eliminations.push(elim);
                continue;
            }
        }
        ineqConstraints.push(c);
    }
    const activeVars = options.variables
        ? options.variables.filter((v) => !eliminations.some((e) => e.elimVar === v))
        : [...extractVariables(workingAst)];
    const simplifiedWork = combineLikeAdditiveTerms(simplifyAstNode(workingAst));
    const workExpr = formatAstExpr(simplifiedWork);
    const workLatex = formatAstLatex(simplifiedWork);
    const expandAttained = (pt) => {
        if (eliminations.length === 0)
            return pt;
        const out = { ...pt };
        for (let i = eliminations.length - 1; i >= 0; i -= 1) {
            const el = eliminations[i];
            const numEnv = {};
            const ratEnv = {};
            let allRat = true;
            for (const [k, v] of Object.entries(out)) {
                numEnv[k] = v.value;
                if (v.rat)
                    ratEnv[k] = v.rat;
                else
                    allRat = false;
            }
            if (allRat) {
                const ev = evaluateExact(el.replacementExprStr, ratEnv);
                if (ev.isExact && ev.rat) {
                    out[el.elimVar] = algToExactScalar(algFromRat(ev.rat));
                    continue;
                }
            }
            out[el.elimVar] = algToExactScalar(algFromNumber(evaluateAst(el.replacement, numEnv)));
        }
        return deepFreeze(out);
    };
    // Determine 1-var domain if single active variable
    let domain = null;
    if (activeVars.length <= 1) {
        const v = activeVars[0] ?? 'x';
        if (ineqConstraints.length > 0) {
            domain = solveInequality(ineqConstraints, { variable: v }).solutionSet;
        }
        else {
            domain = buildIntervalEntity([{ start: -Infinity, end: Infinity, startOpen: true, endOpen: true }]);
        }
    }
    // Case 1: Multivariable or Univariate Polynomial via SOS / Completing the Square
    let isPolyOnly = true;
    const reg = new Map();
    let pm = new Map();
    try {
        pm = expandToPolyMap(simplifiedWork, reg);
        for (const t of pm.values()) {
            for (const fk of Object.keys(t.factors)) {
                if (!fk.startsWith('id:'))
                    isPolyOnly = false;
            }
        }
    }
    catch {
        isPolyOnly = false;
    }
    // Subcase 1a: Constant expression
    if (activeVars.length === 0 && isPolyOnly) {
        const ev = evaluateExact(simplifiedWork, {});
        const val = ev.isExact && ev.rat ? algToExactScalar(algFromRat(ev.rat)) : algToExactScalar(algFromNumber(ev.value ?? 0));
        const bound = (kind) => deepFreeze({
            kind,
            value: val,
            attainedAt: eliminations.length > 0 ? [expandAttained({})] : [],
            equalityCondition: 'identically constant',
        });
        return deepFreeze({
            kind: 'algebraic-extremum',
            expr: formatAstExpr(ast),
            latex: formatAstLatex(ast),
            variables: origVars,
            method: 'completing-square',
            domain,
            canonicalForm: val.exact,
            canonicalLatex: val.latex,
            min: bound('min'),
            max: bound('max'),
            unboundedBelow: false,
            unboundedAbove: false,
        });
    }
    // Subcase 1b: Multivariate or unrestricted univariate quadratic (deg <= 2)
    if (isPolyOnly && ineqConstraints.length === 0) {
        const decomp = decomposeQuadraticForm(pm, activeVars);
        if (decomp) {
            if (decomp.isIndefinite) {
                return deepFreeze({
                    kind: 'algebraic-extremum',
                    expr: formatAstExpr(ast),
                    latex: formatAstLatex(ast),
                    variables: origVars,
                    method: activeVars.length > 1 ? 'sos-quadratic' : 'completing-square',
                    domain,
                    canonicalForm: workExpr,
                    canonicalLatex: workLatex,
                    min: null,
                    max: null,
                    unboundedBelow: true,
                    unboundedAbove: true,
                });
            }
            const valScalar = algToExactScalar(algFromRat(decomp.constantTerm));
            const eqCond = decomp.squares.map((s) => `${s.linearExpr} = 0`).join(', ');
            const attained = decomp.equalityPoint ? [expandAttained(decomp.equalityPoint)] : [];
            const bound = deepFreeze({
                kind: decomp.isPureSosPositive ? 'min' : 'max',
                value: valScalar,
                attainedAt: attained,
                equalityCondition: eqCond || 'all variables arbitrary',
            });
            return deepFreeze({
                kind: 'algebraic-extremum',
                expr: formatAstExpr(ast),
                latex: formatAstLatex(ast),
                variables: origVars,
                method: activeVars.length > 1 ? 'sos-quadratic' : 'completing-square',
                domain,
                canonicalForm: decomp.canonicalForm,
                canonicalLatex: decomp.canonicalLatex,
                min: decomp.isPureSosPositive ? bound : null,
                max: decomp.isPureSosNegative ? bound : null,
                unboundedBelow: !decomp.isPureSosPositive,
                unboundedAbove: !decomp.isPureSosNegative,
            });
        }
    }
    // Case 2: Univariate Polynomial or Rational Function (with optional domain constraints)
    if (activeVars.length === 1) {
        const v = activeVars[0];
        const rp = toRationalPolyStrict(simplifiedWork, v, op);
        if (rp && rp.den.length >= 1) {
            const nDeg = Math.max(0, rp.num.length - 1);
            const dDeg = Math.max(0, rp.den.length - 1);
            // Subcase 2a: Quadratic / Polynomial on constrained or unrestricted domain, or degree >= 3 polynomial
            if (dDeg === 0) {
                const d0 = rp.den[0];
                const coeffs = rp.num.map((c) => ratDiv(c, d0));
                const pEnt = buildPolynomialEntity(coeffs, v);
                // Derivative critical points
                const derivCoeffs = [];
                for (let i = 1; i < coeffs.length; i += 1) {
                    derivCoeffs.push(ratMul(coeffs[i], { num: BigInt(i), den: 1n }));
                }
                const derivRes = solvePolyCoeffsExact(derivCoeffs, op);
                const candidates = [];
                for (const r of derivRes.algSolutions) {
                    if (!domain || domain.contains(algValue(r)))
                        candidates.push(r);
                }
                if (domain) {
                    for (const iv of domain.intervals) {
                        if (Number.isFinite(iv.start) && !iv.startOpen) {
                            candidates.push(algFromRat(ratParse(iv.start)));
                        }
                        if (Number.isFinite(iv.end) && !iv.endOpen) {
                            candidates.push(algFromRat(ratParse(iv.end)));
                        }
                    }
                }
                const uniqCrit = dedupeSortAlgScalars(candidates);
                const evalFn = compileExpression(workExpr);
                const pts = uniqCrit.map((xc) => {
                    const yc = algEvalPoly(coeffs, xc) ?? algFromNumber(evalFn({ [v]: algValue(xc) }));
                    return { x: xc, y: yc };
                });
                const hasNegInf = domain ? domain.intervals.some((iv) => iv.start === -Infinity) : true;
                const hasPosInf = domain ? domain.intervals.some((iv) => iv.end === Infinity) : true;
                const lead = coeffs[coeffs.length - 1] ?? RAT_ZERO;
                const deg = coeffs.length - 1;
                let unboundedAbove = false;
                let unboundedBelow = false;
                if (hasPosInf && lead.num !== 0n) {
                    if (lead.num > 0n)
                        unboundedAbove = true;
                    else
                        unboundedBelow = true;
                }
                if (hasNegInf && lead.num !== 0n) {
                    const signNeg = deg % 2 === 0 ? lead.num > 0n : lead.num < 0n;
                    if (signNeg)
                        unboundedAbove = true;
                    else
                        unboundedBelow = true;
                }
                // Check open finite endpoints that push values beyond/within
                if (domain) {
                    for (const iv of domain.intervals) {
                        if (Number.isFinite(iv.start) && iv.startOpen) {
                            const eps = 1e-6;
                            const yIn = evalFn({ [v]: iv.start + eps });
                            const yLim = evalFn({ [v]: iv.start });
                            if (!pts.length || yLim < Math.min(...pts.map((p) => algValue(p.y))) - 1e-9) {
                                if (yIn >= yLim)
                                    unboundedBelow = true; // infimum not attained
                            }
                        }
                    }
                }
                let minBound = null;
                let maxBound = null;
                if (!unboundedBelow && pts.length > 0) {
                    let best = pts[0].y;
                    for (const p of pts)
                        if (algCompare(p.y, best) < 0)
                            best = p.y;
                    const winners = pts.filter((p) => algCompare(p.y, best) === 0);
                    minBound = deepFreeze({
                        kind: 'min',
                        value: algToExactScalar(best),
                        attainedAt: winners.map((w) => expandAttained({ [v]: algToExactScalar(w.x) })),
                        equalityCondition: winners.map((w) => `${v} = ${algToExactScalar(w.x).exact}`).join(' or '),
                    });
                }
                if (!unboundedAbove && pts.length > 0) {
                    let best = pts[0].y;
                    for (const p of pts)
                        if (algCompare(p.y, best) > 0)
                            best = p.y;
                    const winners = pts.filter((p) => algCompare(p.y, best) === 0);
                    maxBound = deepFreeze({
                        kind: 'max',
                        value: algToExactScalar(best),
                        attainedAt: winners.map((w) => expandAttained({ [v]: algToExactScalar(w.x) })),
                        equalityCondition: winners.map((w) => `${v} = ${algToExactScalar(w.x).exact}`).join(' or '),
                    });
                }
                // Nice canonical form for biquadratic a*x^4 + b*x^2 + c
                let canForm = pEnt.expr;
                let canLatex = pEnt.latex;
                if (deg === 4 && coeffs[1].num === 0n && coeffs[3].num === 0n) {
                    const decomp4 = decomposeQuadraticForm(expandToPolyMap(parseExpression(`${ratToString(coeffs[4])}*t^2 + ${ratToString(coeffs[2])}*t + ${ratToString(coeffs[0])}`), new Map()), ['t']);
                    if (decomp4) {
                        canForm = decomp4.canonicalForm.replace(/\bt\b/g, `${v}^2`);
                        canLatex = decomp4.canonicalLatex.replace(/\bt\b/g, `${v}^2`);
                    }
                }
                else if (deg === 2) {
                    const decomp2 = decomposeQuadraticForm(pm, [v]);
                    if (decomp2) {
                        canForm = decomp2.canonicalForm;
                        canLatex = decomp2.canonicalLatex;
                    }
                }
                return deepFreeze({
                    kind: 'algebraic-extremum',
                    expr: formatAstExpr(ast),
                    latex: formatAstLatex(ast),
                    variables: origVars,
                    method: deg === 2 ? 'completing-square' : 'derivative',
                    domain,
                    canonicalForm: canForm,
                    canonicalLatex: canLatex,
                    min: minBound,
                    max: maxBound,
                    unboundedBelow,
                    unboundedAbove,
                });
            }
            // Subcase 2b: Rational function P(x) / Q(x) with deg <= 2 over all R (Q has no real roots!)
            if (nDeg <= 2 && dDeg <= 2 && ineqConstraints.length === 0) {
                const qRoots = solvePolyCoeffsExact(rp.den, op);
                if (qRoots.algSolutions.length === 0) {
                    // Use Delta_x(y) >= 0 method:
                    // (d2*y - n2)*x^2 + (d1*y - n1)*x + (d0*y - n0) = 0
                    const n0 = rp.num[0] ?? RAT_ZERO;
                    const n1 = rp.num[1] ?? RAT_ZERO;
                    const n2 = rp.num[2] ?? RAT_ZERO;
                    const d0 = rp.den[0] ?? RAT_ZERO;
                    const d1 = rp.den[1] ?? RAT_ZERO;
                    const d2 = rp.den[2] ?? RAT_ZERO;
                    // Delta_x(y) = (d1*y - n1)^2 - 4*(d2*y - n2)*(d0*y - n0)
                    const four = { num: 4n, den: 1n };
                    const y2 = ratSub(ratMul(d1, d1), ratMul(four, ratMul(d2, d0)));
                    const y1 = ratSub(ratMul({ num: -2n, den: 1n }, ratMul(d1, n1)), ratMul(four, ratNeg(ratAdd(ratMul(d2, n0), ratMul(d0, n2)))));
                    const y0 = ratSub(ratMul(n1, n1), ratMul(four, ratMul(n2, n0)));
                    if (y2.num < 0n) {
                        const { roots: yBounds } = solveQuadraticRatCoeffs(y0, y1, y2);
                        if (yBounds.length >= 1) {
                            const yMinAlg = yBounds[0];
                            const yMaxAlg = yBounds[yBounds.length - 1];
                            const solveAttainedAtY = (yVal) => {
                                // Solve (d2*y - n2)*x^2 + (d1*y - n1)*x + (d0*y - n0) = 0
                                const A = algSub(algMul(algFromRat(d2), yVal), algFromRat(n2));
                                const B = algSub(algMul(algFromRat(d1), yVal), algFromRat(n1));
                                const C = algSub(algMul(algFromRat(d0), yVal), algFromRat(n0));
                                if (algSign(A) === 0) {
                                    if (algSign(B) === 0)
                                        return [];
                                    if (C.kind === 'rat' && B.kind === 'rat') {
                                        return [algFromRat(ratNeg(ratDiv(C.r, B.r)))];
                                    }
                                    return [algFromNumber(-algValue(C) / algValue(B))];
                                }
                                // Since Delta_x(y*) = 0 at global boundary, x* = -B / (2*A)
                                const twoA = algMul(algFromRat(RAT_TWO), A);
                                if (B.kind === 'rat' && twoA.kind === 'rat') {
                                    return [algFromRat(ratNeg(ratDiv(B.r, twoA.r)))];
                                }
                                if (yVal.kind === 'rat') {
                                    const A_r = ratSub(ratMul(d2, yVal.r), n2);
                                    const B_r = ratSub(ratMul(d1, yVal.r), n1);
                                    return [algFromRat(ratNeg(ratDiv(B_r, ratMul(RAT_TWO, A_r))))];
                                }
                                // Exact rationalized quadratic root x = -B/(2A) via alg evaluation
                                const aVal = algValue(twoA);
                                const bVal = algValue(B);
                                return [algFromNumber(-bVal / aVal)];
                            };
                            const xMinPts = solveAttainedAtY(yMinAlg);
                            const xMaxPts = solveAttainedAtY(yMaxAlg);
                            return deepFreeze({
                                kind: 'algebraic-extremum',
                                expr: formatAstExpr(ast),
                                latex: formatAstLatex(ast),
                                variables: origVars,
                                method: 'rational-delta',
                                domain,
                                canonicalForm: workExpr,
                                canonicalLatex: workLatex,
                                min: deepFreeze({
                                    kind: 'min',
                                    value: algToExactScalar(yMinAlg),
                                    attainedAt: xMinPts.map((x) => expandAttained({ [v]: algToExactScalar(x) })),
                                    equalityCondition: xMinPts.map((x) => `${v} = ${algToExactScalar(x).exact}`).join(' or '),
                                }),
                                max: deepFreeze({
                                    kind: 'max',
                                    value: algToExactScalar(yMaxAlg),
                                    attainedAt: xMaxPts.map((x) => expandAttained({ [v]: algToExactScalar(x) })),
                                    equalityCondition: xMaxPts.map((x) => `${v} = ${algToExactScalar(x).exact}`).join(' or '),
                                }),
                                unboundedBelow: false,
                                unboundedAbove: false,
                            });
                        }
                    }
                }
            }
            // Subcase 2c: Constrained rational P(x) / Q(x), e.g. x + 4/x on x > 0 (AM-GM / derivative)
            const qRoots = solvePolyCoeffsExact(rp.den, op);
            const derivNum = polyCoeffsAdd(polyCoeffsMul(derivativeCoeffs(rp.num), rp.den), polyCoeffsMul(rp.num, derivativeCoeffs(rp.den)), -1);
            const crit = solvePolyCoeffsExact(derivNum, op);
            const evalNum = compileExpression(workExpr);
            const validCrits = crit.algSolutions.filter((c) => {
                const xv = algValue(c);
                const denVal = polyEvalNumber(rp.den, xv);
                if (Math.abs(denVal) < 1e-12)
                    return false;
                return !domain || domain.contains(xv);
            });
            if (domain && domain.intervals.length === 1) {
                const iv = domain.intervals[0];
                const qHasPoleInside = qRoots.algSolutions.some((r) => {
                    const rv = algValue(r);
                    return rv > iv.start + 1e-10 && rv < iv.end - 1e-10;
                });
                if (!qHasPoleInside && validCrits.length > 0) {
                    const critPts = validCrits.map((c) => {
                        const valNum = polyEvalNumber(rp.num, algValue(c)) / polyEvalNumber(rp.den, algValue(c));
                        const exactRat = c.kind === 'rat'
                            ? (() => {
                                const ev = evaluateExact(workExpr, { [v]: c.r });
                                return ev.isExact && ev.rat ? algFromRat(ev.rat) : algFromNumber(valNum);
                            })()
                            : algFromNumber(valNum);
                        return { x: c, y: exactRat };
                    });
                    // Sample near left/right boundary
                    const leftProbeX = Number.isFinite(iv.start)
                        ? iv.start + 1e-4
                        : Math.min(-1000, Math.min(...validCrits.map(algValue)) - 100);
                    const rightProbeX = Number.isFinite(iv.end)
                        ? iv.end - 1e-4
                        : Math.max(1000, Math.max(...validCrits.map(algValue)) + 100);
                    const leftY = evalNum({ [v]: leftProbeX });
                    const rightY = evalNum({ [v]: rightProbeX });
                    const minCrit = critPts.reduce((a, b) => (algCompare(a.y, b.y) <= 0 ? a : b));
                    const maxCrit = critPts.reduce((a, b) => (algCompare(a.y, b.y) >= 0 ? a : b));
                    const minIsGlobal = leftY >= algValue(minCrit.y) - 1e-7 && rightY >= algValue(minCrit.y) - 1e-7;
                    const maxIsGlobal = leftY <= algValue(maxCrit.y) + 1e-7 && rightY <= algValue(maxCrit.y) + 1e-7;
                    const allPts = [...critPts];
                    if (!iv.startOpen && Number.isFinite(iv.start)) {
                        const sr = ratParse(iv.start);
                        const ev = evaluateExact(workExpr, { [v]: sr });
                        allPts.push({ x: algFromRat(sr), y: ev.isExact && ev.rat ? algFromRat(ev.rat) : algFromNumber(evalNum({ [v]: iv.start })) });
                    }
                    if (!iv.endOpen && Number.isFinite(iv.end)) {
                        const er = ratParse(iv.end);
                        const ev = evaluateExact(workExpr, { [v]: er });
                        allPts.push({ x: algFromRat(er), y: ev.isExact && ev.rat ? algFromRat(ev.rat) : algFromNumber(evalNum({ [v]: iv.end })) });
                    }
                    return deepFreeze({
                        kind: 'algebraic-extremum',
                        expr: formatAstExpr(ast),
                        latex: formatAstLatex(ast),
                        variables: origVars,
                        method: 'am-gm',
                        domain,
                        canonicalForm: workExpr,
                        canonicalLatex: workLatex,
                        min: minIsGlobal
                            ? deepFreeze({
                                kind: 'min',
                                value: algToExactScalar(minCrit.y),
                                attainedAt: [expandAttained({ [v]: algToExactScalar(minCrit.x) })],
                                equalityCondition: `${v} = ${algToExactScalar(minCrit.x).exact}`,
                            })
                            : null,
                        max: maxIsGlobal
                            ? deepFreeze({
                                kind: 'max',
                                value: algToExactScalar(maxCrit.y),
                                attainedAt: [expandAttained({ [v]: algToExactScalar(maxCrit.x) })],
                                equalityCondition: `${v} = ${algToExactScalar(maxCrit.x).exact}`,
                            })
                            : null,
                        unboundedBelow: !minIsGlobal,
                        unboundedAbove: !maxIsGlobal,
                    });
                }
            }
        }
        // Subcase 2d: Piecewise abs expression (e.g. abs(x - 1) + abs(x - 3))
        const absArgs = [];
        const walkAbs = (n) => {
            if (n.kind === 'call' && n.name === 'abs')
                absArgs.push(n.arg);
            if (n.kind === 'unary')
                walkAbs(n.arg);
            if (n.kind === 'binary') {
                walkAbs(n.left);
                walkAbs(n.right);
            }
        };
        walkAbs(simplifiedWork);
        if (absArgs.length > 0) {
            const bps = [];
            for (const arg of absArgs) {
                try {
                    const sol = solveEquation(`${formatAstExpr(arg)} = 0`, { variable: v });
                    for (const s of sol.solutions) {
                        if (s.rat)
                            bps.push(algFromRat(s.rat));
                        else
                            bps.push(algFromNumber(s.value));
                    }
                }
                catch {
                    // ignore non-algebraic inner
                }
            }
            const sortedBps = dedupeSortAlgScalars(bps).filter((b) => !domain || domain.contains(algValue(b)));
            if (sortedBps.length > 0) {
                const evalFn = compileExpression(workExpr);
                const vals = sortedBps.map((b) => {
                    if (b.kind === 'rat') {
                        const ev = evaluateExact(workExpr, { [v]: b.r });
                        if (ev.isExact && ev.rat)
                            return { x: b, y: algFromRat(ev.rat) };
                    }
                    return { x: b, y: algFromNumber(evalFn({ [v]: algValue(b) })) };
                });
                const leftSlope = evalFn({ [v]: -1001 }) - evalFn({ [v]: -1000 }); // negative if going to +inf as x -> -inf
                const rightSlope = evalFn({ [v]: 1001 }) - evalFn({ [v]: 1000 });
                const hasNegInf = !domain || domain.intervals.some((iv) => iv.start === -Infinity);
                const hasPosInf = !domain || domain.intervals.some((iv) => iv.end === Infinity);
                const unboundedAbove = (hasNegInf && leftSlope > 1e-6) || (hasPosInf && rightSlope > 1e-6);
                const unboundedBelow = (hasNegInf && leftSlope < -1e-6) || (hasPosInf && rightSlope < -1e-6);
                let bestMin = vals[0].y;
                for (const p of vals)
                    if (algCompare(p.y, bestMin) < 0)
                        bestMin = p.y;
                const minWinners = vals.filter((p) => algCompare(p.y, bestMin) === 0);
                let bestMax = vals[0].y;
                for (const p of vals)
                    if (algCompare(p.y, bestMax) > 0)
                        bestMax = p.y;
                const maxWinners = vals.filter((p) => algCompare(p.y, bestMax) === 0);
                return deepFreeze({
                    kind: 'algebraic-extremum',
                    expr: formatAstExpr(ast),
                    latex: formatAstLatex(ast),
                    variables: origVars,
                    method: 'abs-piecewise',
                    domain,
                    canonicalForm: workExpr,
                    canonicalLatex: workLatex,
                    min: unboundedBelow
                        ? null
                        : deepFreeze({
                            kind: 'min',
                            value: algToExactScalar(bestMin),
                            attainedAt: minWinners.map((w) => expandAttained({ [v]: algToExactScalar(w.x) })),
                            equalityCondition: minWinners.length > 1
                                ? `${algToExactScalar(minWinners[0].x).exact} <= ${v} <= ${algToExactScalar(minWinners[minWinners.length - 1].x).exact}`
                                : `${v} = ${algToExactScalar(minWinners[0].x).exact}`,
                        }),
                    max: unboundedAbove
                        ? null
                        : deepFreeze({
                            kind: 'max',
                            value: algToExactScalar(bestMax),
                            attainedAt: maxWinners.map((w) => expandAttained({ [v]: algToExactScalar(w.x) })),
                            equalityCondition: `${v} = ${algToExactScalar(maxWinners[0].x).exact}`,
                        }),
                    unboundedBelow,
                    unboundedAbove,
                });
            }
        }
    }
    throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, op, `Could not algebraically determine global extremum of "${expr}".`);
}
function derivativeCoeffs(coeffs) {
    if (coeffs.length <= 1)
        return [];
    const out = [];
    for (let i = 1; i < coeffs.length; i += 1) {
        out.push(ratMul(coeffs[i], { num: BigInt(i), den: 1n }));
    }
    return trimPolyCoeffs(out);
}
function polyEvalNumber(coeffs, x) {
    let acc = 0;
    for (let i = coeffs.length - 1; i >= 0; i -= 1) {
        acc = acc * x + ratToNumber(coeffs[i]);
    }
    return acc;
}
function parseTemplateItem(item, operation, label) {
    if (typeof item === 'string') {
        const ast = parseExpression(item);
        const simp = combineLikeAdditiveTerms(simplifyAstNode(ast));
        let exact = null;
        if (extractVariables(simp).length === 0) {
            const ev = evaluateExact(simp, {});
            if (ev.isExact && ev.rat)
                exact = algToExactScalar(algFromRat(ev.rat));
            else if (ev.value !== null)
                exact = algToExactScalar(algFromNumber(ev.value));
        }
        return { ast: simp, str: formatAstExpr(simp), latex: formatAstLatex(simp), exact };
    }
    const rat = parseExactRatInput(item, operation, label);
    const ast = substRatAst(rat);
    return { ast, str: ratToString(rat), latex: ratToLatex(rat), exact: algToExactScalar(algFromRat(rat)) };
}
function astWrapGroup(str) {
    return /^[A-Za-z0-9_.]+$/.test(str) ? str : `(${str})`;
}
function extractMultivarRational(node, reg) {
    switch (node.kind) {
        case 'number':
            return { num: expandToPolyMap(node, reg), denFactors: [] };
        case 'ident':
            return { num: expandToPolyMap(node, reg), denFactors: [] };
        case 'unary': {
            const inner = extractMultivarRational(node.arg, reg);
            if (!inner)
                return null;
            if (node.op === '+')
                return inner;
            const negMap = new Map();
            for (const [k, t] of inner.num.entries())
                negMap.set(k, { coeff: ratNeg(t.coeff), factors: t.factors });
            return { num: negMap, denFactors: inner.denFactors };
        }
        case 'call': {
            if (extractVariables(node).length === 0) {
                const ev = evaluateExact(node, {});
                if (ev.isExact && ev.rat) {
                    return { num: expandToPolyMap(substRatAst(ev.rat), reg), denFactors: [] };
                }
            }
            return null;
        }
        case 'binary': {
            if (node.op === '^') {
                // Require integer exponent
                const evExp = extractVariables(node.right).length === 0 ? evaluateExact(node.right, {}) : null;
                if (!evExp || !evExp.isExact || !evExp.rat || evExp.rat.den !== 1n)
                    return null;
                const e = Number(evExp.rat.num);
                if (!Number.isSafeInteger(e) || Math.abs(e) > 10)
                    return null;
                const inner = extractMultivarRational(node.left, reg);
                if (!inner)
                    return null;
                if (e === 0)
                    return { num: expandToPolyMap({ kind: 'number', value: 1 }, reg), denFactors: [] };
                const baseAst = polyMapToAst(inner.num, reg);
                if (e > 0) {
                    const pAst = { kind: 'binary', op: '^', left: baseAst, right: { kind: 'number', value: e } };
                    const dens = [];
                    for (let i = 0; i < e; i += 1)
                        dens.push(...inner.denFactors);
                    return { num: expandToPolyMap(pAst, reg), denFactors: dens };
                }
                // Negative integer power
                const absE = -e;
                const numAst = inner.denFactors.length === 0
                    ? { kind: 'number', value: 1 }
                    : inner.denFactors.reduce((acc, d) => ({ kind: 'binary', op: '*', left: acc, right: d }));
                const pNumAst = absE === 1 ? numAst : { kind: 'binary', op: '^', left: numAst, right: { kind: 'number', value: absE } };
                const dens = [];
                for (let i = 0; i < absE; i += 1)
                    dens.push(baseAst);
                return { num: expandToPolyMap(pNumAst, reg), denFactors: dens };
            }
            const l = extractMultivarRational(node.left, reg);
            const r = extractMultivarRational(node.right, reg);
            if (!l || !r)
                return null;
            if (node.op === '+' || node.op === '-') {
                // num = l.num * prod(r.den) +- r.num * prod(l.den)
                const rDenAst = r.denFactors.length === 0
                    ? null
                    : r.denFactors.reduce((a, b) => ({ kind: 'binary', op: '*', left: a, right: b }));
                const lDenAst = l.denFactors.length === 0
                    ? null
                    : l.denFactors.reduce((a, b) => ({ kind: 'binary', op: '*', left: a, right: b }));
                const lAst = polyMapToAst(l.num, reg);
                const rAst = polyMapToAst(r.num, reg);
                const leftProd = rDenAst ? { kind: 'binary', op: '*', left: lAst, right: rDenAst } : lAst;
                const rightProd = lDenAst ? { kind: 'binary', op: '*', left: rAst, right: lDenAst } : rAst;
                const combAst = {
                    kind: 'binary',
                    op: node.op,
                    left: leftProd,
                    right: rightProd,
                };
                return {
                    num: expandToPolyMap(combAst, reg),
                    denFactors: [...l.denFactors, ...r.denFactors],
                };
            }
            if (node.op === '*') {
                const lAst = polyMapToAst(l.num, reg);
                const rAst = polyMapToAst(r.num, reg);
                return {
                    num: expandToPolyMap({ kind: 'binary', op: '*', left: lAst, right: rAst }, reg),
                    denFactors: [...l.denFactors, ...r.denFactors],
                };
            }
            if (node.op === '/') {
                const rAst = polyMapToAst(r.num, reg);
                if (r.num.size === 0)
                    return null;
                const lAst = polyMapToAst(l.num, reg);
                const rDenAst = r.denFactors.length === 0
                    ? null
                    : r.denFactors.reduce((a, b) => ({ kind: 'binary', op: '*', left: a, right: b }));
                const numAst = rDenAst ? { kind: 'binary', op: '*', left: lAst, right: rDenAst } : lAst;
                return {
                    num: expandToPolyMap(numAst, reg),
                    denFactors: [...l.denFactors, rAst],
                };
            }
            return null;
        }
    }
}
function isAstGuaranteedPositive(node, bounds) {
    const vars = extractVariables(node);
    if (vars.length === 0) {
        try {
            const v = evaluateAst(node, {});
            return Number.isFinite(v) && v > 0;
        }
        catch {
            return false;
        }
    }
    switch (node.kind) {
        case 'number':
            return Number(node.value) > 0;
        case 'ident': {
            const info = bounds.get(node.name);
            return Boolean(info && info.positive);
        }
        case 'unary':
            return node.op === '+' ? isAstGuaranteedPositive(node.arg, bounds) : false;
        case 'call':
            return node.name === 'exp';
        case 'binary': {
            if (node.op === '*') {
                return isAstGuaranteedPositive(node.left, bounds) && isAstGuaranteedPositive(node.right, bounds);
            }
            if (node.op === '/') {
                return isAstGuaranteedPositive(node.left, bounds) && isAstGuaranteedPositive(node.right, bounds);
            }
            if (node.op === '+') {
                if (isAstGuaranteedPositive(node.left, bounds) && isAstGuaranteedPositive(node.right, bounds))
                    return true;
                // Check a + positive_const when a >= 0, or sum of >=0 with at least one >0
                const lNonNeg = isAstGuaranteedNonNegative(node.left, bounds);
                const rNonNeg = isAstGuaranteedNonNegative(node.right, bounds);
                if (lNonNeg && isAstGuaranteedPositive(node.right, bounds))
                    return true;
                if (rNonNeg && isAstGuaranteedPositive(node.left, bounds))
                    return true;
                return false;
            }
            if (node.op === '^') {
                if (isAstGuaranteedPositive(node.left, bounds))
                    return true;
                return false;
            }
            return false;
        }
    }
}
function isAstGuaranteedNonNegative(node, bounds) {
    if (isAstGuaranteedPositive(node, bounds))
        return true;
    switch (node.kind) {
        case 'number':
            return Number(node.value) >= 0;
        case 'ident': {
            const info = bounds.get(node.name);
            return Boolean(info && info.nonNegative);
        }
        case 'unary':
            return node.op === '+' && isAstGuaranteedNonNegative(node.arg, bounds);
        case 'call':
            return node.name === 'abs' || node.name === 'sqrt' || node.name === 'exp';
        case 'binary': {
            if (node.op === '+' || node.op === '*') {
                return isAstGuaranteedNonNegative(node.left, bounds) && isAstGuaranteedNonNegative(node.right, bounds);
            }
            if (node.op === '^' && node.right.kind === 'number') {
                const e = Number(node.right.value);
                if (Number.isInteger(e) && e >= 0 && e % 2 === 0)
                    return true;
            }
            return false;
        }
    }
}
function tryDecomposeEvenDegreeGramSos(poly, varNames) {
    // Attempt SOS decomposition over degree-2 half-monomials whose squares appear with > 0 coeff in P
    // Supports e.g. (a^2+b^2)(c^2+d^2)-(ac+bd)^2 = (ad-bc)^2, a^4+b^4+c^4 - a^2b^2-b^2c^2-c^2a^2, etc.
    const varSet = new Set(varNames.map((v) => `id:${v}`));
    let maxDeg = 0;
    for (const t of poly.values()) {
        let d = 0;
        for (const [k, e] of Object.entries(t.factors)) {
            if (!varSet.has(k))
                return null;
            d += e;
        }
        if (d > maxDeg)
            maxDeg = d;
    }
    if (maxDeg !== 4)
        return null;
    // Candidate basis: degree-2 or lower monomials m whose square m^2 has positive coeff in P
    const basis = [];
    const basisKeys = [];
    for (const t of poly.values()) {
        if (t.coeff.num <= 0n)
            continue;
        const entries = Object.entries(t.factors);
        if (entries.every(([, e]) => e % 2 === 0)) {
            const half = {};
            let deg = 0;
            for (const [k, e] of entries) {
                half[k] = e / 2;
                deg += e / 2;
            }
            if (deg <= 2) {
                const key = Object.keys(half)
                    .sort()
                    .map((k) => `${k}^${half[k]}`)
                    .join('*');
                if (!basisKeys.includes(key)) {
                    basisKeys.push(key);
                    basis.push(half);
                }
            }
        }
    }
    if (basis.length === 0 || basis.length > 12)
        return null;
    // Check if every term in poly is a product b_i * b_j for some unique or matched pair;
    // Use Gram matrix M where P(v) = b^T M b. For non-unique pairs (like a*b*c*d in (ad)(bc)),
    // assign symmetrically across matching pairs that satisfy M_{ij} off-diagonal!
    const n = basis.length;
    const prodKey = (f1, f2) => {
        const merged = { ...f1 };
        for (const [k, e] of Object.entries(f2)) {
            merged[k] = (merged[k] ?? 0) + e;
        }
        return Object.keys(merged)
            .filter((k) => (merged[k] ?? 0) > 0)
            .sort()
            .map((k) => `${k}^${merged[k]}`)
            .join('*');
    };
    const termPairs = new Map();
    for (let i = 0; i < n; i += 1) {
        for (let j = i; j < n; j += 1) {
            const k = prodKey(basis[i], basis[j]);
            const arr = termPairs.get(k) ?? [];
            arr.push([i, j]);
            termPairs.set(k, arr);
        }
    }
    // Every monomial in poly must be representable
    for (const k of poly.keys()) {
        if (!termPairs.has(k))
            return null;
    }
    // Fill M from unique representations first; handle shared pairs if single ambiguity
    const M = Array.from({ length: n }, () => Array.from({ length: n }, () => RAT_ZERO));
    for (const [k, t] of poly.entries()) {
        const pairs = termPairs.get(k);
        // Prefer pair where both i, j are distinct or unique
        const [i, j] = pairs[0];
        if (pairs.length > 1)
            return null; // keep exact and unambiguous
        if (i === j) {
            M[i][i] = t.coeff;
        }
        else {
            const half = ratDiv(t.coeff, RAT_TWO);
            M[i][j] = half;
            M[j][i] = half;
        }
    }
    // Exact LDL^T Cholesky over Q
    const piv = [];
    const rows = [];
    const used = new Array(n).fill(false);
    for (let step = 0; step < n; step += 1) {
        let k = -1;
        for (let i = 0; i < n; i += 1) {
            if (!used[i] && M[i][i].num !== 0n) {
                k = i;
                break;
            }
        }
        if (k === -1) {
            for (let i = 0; i < n; i += 1) {
                for (let j = 0; j < n; j += 1) {
                    if (M[i][j].num !== 0n)
                        return null;
                }
            }
            break;
        }
        used[k] = true;
        const d = M[k][k];
        if (d.num < 0n)
            return null;
        const row = new Array(n).fill(RAT_ZERO);
        row[k] = RAT_ONE;
        for (let j = 0; j < n; j += 1) {
            if (!used[j] && M[k][j].num !== 0n) {
                row[j] = ratDiv(M[k][j], d);
            }
        }
        // Subtract d * row^T * row from M
        for (let i = 0; i < n; i += 1) {
            for (let j = 0; j < n; j += 1) {
                if (row[i].num !== 0n && row[j].num !== 0n) {
                    M[i][j] = ratSub(M[i][j], ratMul(d, ratMul(row[i], row[j])));
                }
            }
        }
        piv.push(d);
        rows.push(row);
    }
    // Verify residual M is zero
    for (let i = 0; i < n; i += 1) {
        for (let j = 0; j < n; j += 1) {
            if (M[i][j].num !== 0n)
                return null;
        }
    }
    const exprParts = [];
    const latexParts = [];
    const eqConds = [];
    for (let s = 0; s < piv.length; s += 1) {
        const w = piv[s];
        const r = rows[s];
        const linMap = new Map();
        for (let j = 0; j < n; j += 1) {
            if (r[j].num !== 0n) {
                linMap.set(basisKeys[j], { coeff: r[j], factors: basis[j] });
            }
        }
        const linAst = polyMapToAst(linMap, new Map());
        const linStr = formatAstExpr(linAst);
        const linTex = formatAstLatex(linAst);
        const wIsOne = w.num === 1n && w.den === 1n;
        exprParts.push(`${wIsOne ? '' : `${ratToString(w)}*`}(${linStr})^2`);
        latexParts.push(`${wIsOne ? '' : ratToLatex(w)}(${linTex})^2`);
        eqConds.push(`${linStr} = 0`);
    }
    return {
        sosExpr: exprParts.join(' + '),
        sosLatex: latexParts.join(' + '),
        equalityConditions: eqConds,
    };
}
function tryDecomposePositiveOrthantCubicOrDiffSos(poly, varNames, bounds) {
    if (varNames.length < 2 || varNames.length > 4)
        return null;
    if (!varNames.every((v) => bounds.get(v)?.nonNegative))
        return null;
    // Handle Schur/AM-GM cubic: a^3+b^3+c^3 - 3*a*b*c = (1/2)*(a+b+c)*((a-b)^2+(b-c)^2+(c-a)^2)
    // AND Nesbitt cleared numerator: 2*(a^3+b^3+c^3) - sum_sym(a^2*b) = (a+b)*(a-b)^2 + (b+c)*(b-c)^2 + (c+a)*(c-a)^2
    const reg = new Map();
    const pAst = polyMapToAst(poly, reg);
    const vars = varNames;
    // Test weighted difference-of-squares template: sum_{i<j} (c_i * v_i + c_j * v_j) * (v_i - v_j)^2
    // Special check 1: (v1 + v2 + v3) * Q(v) (e.g. a^3 + b^3 + c^3 - 3abc)
    if (vars.length === 3) {
        const [a, b, c] = vars;
        const sumStr = `(${a} + ${b} + ${c})`;
        const qCandidateExpr = `1/2*((${a} - ${b})^2 + (${b} - ${c})^2 + (${c} - ${a})^2)`;
        const prodMap = expandToPolyMap(parseExpression(`${sumStr} * (${qCandidateExpr})`), new Map());
        if (polyMapEqualsScaled(poly, prodMap) !== null) {
            const k = polyMapEqualsScaled(poly, prodMap);
            if (k.num > 0n) {
                const kPrefix = k.num === 1n && k.den === 1n ? '' : `${ratToString(k)}*`;
                const kTex = k.num === 1n && k.den === 1n ? '' : ratToLatex(k);
                return {
                    sosExpr: `${kPrefix}1/2*(${a} + ${b} + ${c})*((${a} - ${b})^2 + (${b} - ${c})^2 + (${c} - ${a})^2)`,
                    sosLatex: `${kTex}\\frac{1}{2}(${a} + ${b} + ${c})\\left((${a}-${b})^2 + (${b}-${c})^2 + (${c}-${a})^2\\right)`,
                    equalityConditions: [`${a} = ${b} = ${c}`],
                };
            }
        }
        const nesbittNumExpr = `(${a} + ${b})*(${a} - ${b})^2 + (${b} + ${c})*(${b} - ${c})^2 + (${c} + ${a})*(${c} - ${a})^2`;
        const nesbMap = expandToPolyMap(parseExpression(nesbittNumExpr), new Map());
        const kNesb = polyMapEqualsScaled(poly, nesbMap);
        if (kNesb && kNesb.num > 0n) {
            const kPrefix = kNesb.num === 1n && kNesb.den === 1n ? '' : `${ratToString(kNesb)}*`;
            const kTex = kNesb.num === 1n && kNesb.den === 1n ? '' : ratToLatex(kNesb);
            return {
                sosExpr: `${kPrefix}(${nesbittNumExpr})`,
                sosLatex: `${kTex}\\left((${a}+${b})(${a}-${b})^2 + (${b}+${c})(${b}-${c})^2 + (${c}+${a})(${c}-${a})^2\\right)`,
                equalityConditions: [`${a} = ${b} = ${c}`],
            };
        }
    }
    // Test positive-orthant polynomial: all coefficients >= 0
    let allPositiveCoeffs = poly.size > 0;
    for (const t of poly.values()) {
        if (t.coeff.num < 0n) {
            allPositiveCoeffs = false;
            break;
        }
    }
    if (allPositiveCoeffs) {
        return {
            sosExpr: formatAstExpr(pAst),
            sosLatex: formatAstLatex(pAst),
            equalityConditions: vars.map((v) => `${v} = 0`),
        };
    }
    return null;
}
function polyMapEqualsScaled(a, b) {
    if (a.size !== b.size || a.size === 0)
        return null;
    let scale = null;
    for (const [k, ta] of a.entries()) {
        const tb = b.get(k);
        if (!tb || tb.coeff.num === 0n)
            return null;
        const ratio = ratDiv(ta.coeff, tb.coeff);
        if (scale === null)
            scale = ratio;
        else if (ratCompare(scale, ratio) !== 0)
            return null;
    }
    return scale;
}
function parseVariableConstraints(constraints, vars, operation) {
    const bounds = new Map();
    for (const v of vars) {
        bounds.set(v, { min: -Infinity, minOpen: true, max: Infinity, maxOpen: true, positive: false, nonNegative: false });
    }
    const linearEqs = [];
    for (const raw of constraints) {
        if (typeof raw !== 'string' || !raw.trim()) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, 'Constraint must be a non-empty string.');
        }
        const hasIneq = raw.includes('<=') || raw.includes('>=') || raw.includes('<') || raw.includes('>');
        if (!hasIneq && raw.includes('=')) {
            linearEqs.push(raw);
            continue;
        }
        const parts = parseInequalityString(raw, operation);
        for (const part of parts) {
            const partVars = new Set([...extractVariables(part.lhs), ...extractVariables(part.rhs)]);
            if (partVars.size === 1) {
                const v = [...partVars][0];
                const expr = `${formatAstExpr(part.lhs)} ${part.op} ${formatAstExpr(part.rhs)}`;
                const sol = solveInequality(expr, { variable: v }).solutionSet;
                const prev = bounds.get(v) ?? {
                    min: -Infinity,
                    minOpen: true,
                    max: Infinity,
                    maxOpen: true,
                    positive: false,
                    nonNegative: false,
                };
                if (sol.intervals.length === 1) {
                    const iv = sol.intervals[0];
                    const min = Math.max(prev.min, iv.start);
                    const minOpen = iv.start > prev.min ? iv.startOpen : iv.start === prev.min ? prev.minOpen || iv.startOpen : prev.minOpen;
                    const max = Math.min(prev.max, iv.end);
                    const maxOpen = iv.end < prev.max ? iv.endOpen : iv.end === prev.max ? prev.maxOpen || iv.endOpen : prev.maxOpen;
                    const positive = min > 0 || (min === 0 && minOpen);
                    const nonNegative = min >= 0;
                    bounds.set(v, { min, minOpen, max, maxOpen, positive, nonNegative });
                }
            }
        }
    }
    return { bounds, linearEqs };
}
function searchCounterexample(diffFn, vars, bounds, strict, samples, signal, operation = 'verifyInequality') {
    const sampleDomain = (v, idx, total) => {
        const info = bounds.get(v);
        const lo = info && Number.isFinite(info.min) ? info.min : -6;
        const hi = info && Number.isFinite(info.max) ? info.max : 6;
        const eps = 1e-4;
        const a = info && info.minOpen && Number.isFinite(info.min) ? lo + eps : lo;
        const b = info && info.maxOpen && Number.isFinite(info.max) ? Math.max(a + eps, hi - eps) : Math.max(a, hi);
        if (!Number.isFinite(info?.max ?? Infinity) && Number.isFinite(lo)) {
            const span = [lo + (info?.minOpen ? 0.05 : 0), lo + 0.5, lo + 1, lo + 2, lo + 3, lo + 5, lo + 10];
            return span[idx % span.length];
        }
        if (total <= 1)
            return 0.5 * (a + b);
        return a + ((b - a) * idx) / (total - 1);
    };
    // Deterministic pseudo-random (LCG) across domain
    let seed = 133742;
    const nextRand = () => {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        return seed / 4294967296;
    };
    const randVal = (v) => {
        const info = bounds.get(v);
        const lo = info && Number.isFinite(info.min) ? info.min + (info.minOpen ? 1e-3 : 0) : -5;
        const hi = info && Number.isFinite(info.max) ? info.max - (info.maxOpen ? 1e-3 : 0) : lo + 10;
        return lo + (hi - lo) * nextRand();
    };
    const checkPt = (env) => {
        const d = diffFn(env);
        if (!Number.isFinite(d))
            return null;
        if (strict ? d <= 1e-12 : d < -1e-9) {
            return { point: { ...env }, diff: d };
        }
        return null;
    };
    // Fixed interesting points (equal vars, unit vectors, boundary tests)
    const interestingScalars = [0.25, 0.5, 1, 2, 3, 5, -1, -2];
    for (const s of interestingScalars) {
        const env = {};
        let valid = true;
        for (const v of vars) {
            const info = bounds.get(v);
            let candidate = s;
            if (info) {
                if (candidate < info.min || (candidate === info.min && info.minOpen)) {
                    candidate = Number.isFinite(info.min) ? info.min + (info.minOpen ? 0.25 : 0) : candidate;
                }
                if (candidate > info.max || (candidate === info.max && info.maxOpen)) {
                    candidate = Number.isFinite(info.max) ? info.max - (info.maxOpen ? 0.25 : 0) : candidate;
                }
                if (candidate < info.min || candidate > info.max)
                    valid = false;
            }
            env[v] = candidate;
        }
        if (valid) {
            const hit = checkPt(env);
            if (hit)
                return hit;
        }
    }
    for (let i = 0; i < samples; i += 1) {
        if (i % 250 === 0)
            checkAborted(signal, operation);
        const env = {};
        for (let j = 0; j < vars.length; j += 1) {
            const vn = vars[j];
            env[vn] = i < 20 ? sampleDomain(vn, (i + j) % 7, 7) : randVal(vn);
        }
        const hit = checkPt(env);
        if (hit)
            return hit;
    }
    return null;
}
export function verifyInequality(input, options = {}) {
    const op = 'verifyInequality';
    assertPlainObject(options, op);
    rejectUnknownKeys(options, ['variables', 'constraints', 'samples', 'signal'], op);
    checkAborted(options.signal, op);
    const samples = options.samples !== undefined
        ? Math.max(50, Math.round(validateFinite(options.samples, op, 'samples')))
        : 400;
    enforceLimit(samples, MAX_SAMPLES, op, 'samples');
    // Structured classical inequality template mode
    if (typeof input === 'object' && input !== null) {
        assertPlainObject(input, op);
        rejectUnknownKeys(input, ['theorem', 'terms', 'weights', 'a', 'b', 'numerators', 'denominators'], op);
        if (input.theorem === 'am-gm') {
            if (!Array.isArray(input.terms) || input.terms.length < 2) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'AM-GM requires at least 2 terms.');
            }
            const parsed = input.terms.map((t, idx) => parseTemplateItem(t, op, `terms[${idx}]`));
            const n = parsed.length;
            const sumExprRaw = parsed.map((p) => astWrapGroup(p.str)).join(' + ');
            const lhsStr = n === 1 ? sumExprRaw : `(${sumExprRaw})/${n}`;
            const prodStr = parsed.map((p) => astWrapGroup(p.str)).join('*');
            const rhsStr = n === 2 ? `sqrt(${prodStr})` : n === 3 ? `cbrt(${prodStr})` : `(${prodStr})^(1/${n})`;
            const lhsTex = `\\frac{${parsed.map((p) => p.latex).join(' + ')}}{${n}}`;
            const rhsTex = n === 2
                ? `\\sqrt{${parsed.map((p) => p.latex).join(' \\cdot ')}}`
                : `\\sqrt[${n}]{${parsed.map((p) => p.latex).join(' \\cdot ')}}`;
            const allNumeric = parsed.every((p) => p.exact !== null);
            if (allNumeric) {
                let sumVal = 0;
                let prodVal = 1;
                for (const p of parsed) {
                    if (p.exact.value < -1e-12) {
                        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, `AM-GM terms must be non-negative; got ${p.str}.`);
                    }
                    sumVal += p.exact.value;
                    prodVal *= Math.max(0, p.exact.value);
                }
                const lhsNum = sumVal / n;
                const rhsNum = Math.pow(prodVal, 1 / n);
                // Compute exact rat if available
                let lhsScalar;
                if (parsed.every((p) => p.exact.rat !== null)) {
                    let sRat = RAT_ZERO;
                    for (const p of parsed)
                        sRat = ratAdd(sRat, p.exact.rat);
                    lhsScalar = algToExactScalar(algFromRat(ratDiv(sRat, { num: BigInt(n), den: 1n })));
                }
                else {
                    lhsScalar = algToExactScalar(algFromNumber(lhsNum));
                }
                let rhsScalar;
                if (n === 2 && parsed.every((p) => p.exact.rat !== null)) {
                    const prodRat = ratMul(parsed[0].exact.rat, parsed[1].exact.rat);
                    const rad = simplifyRadical(prodRat, { index: 2 });
                    rhsScalar = algToExactScalar(algFromQuad(RAT_ZERO, rad.coeff, rad.radicand));
                }
                else if (n === 3 && parsed.every((p) => p.exact.rat !== null)) {
                    const prodRat = ratMul(ratMul(parsed[0].exact.rat, parsed[1].exact.rat), parsed[2].exact.rat);
                    const rad = simplifyRadical(prodRat, { index: 3 });
                    rhsScalar = rad.isRational
                        ? algToExactScalar(algFromRat(rad.coeff))
                        : algToExactScalar(algFromNumber(rhsNum));
                }
                else {
                    rhsScalar = algToExactScalar(algFromNumber(rhsNum));
                }
                return deepFreeze({
                    kind: 'inequality-verification',
                    holds: true,
                    strict: false,
                    method: 'am-gm',
                    lhsExpr: lhsStr,
                    rhsExpr: rhsStr,
                    differenceExpr: `${lhsScalar.exact} - ${rhsScalar.exact}`,
                    latex: `${lhsTex} \\ge ${rhsTex}`,
                    equalityConditions: [parsed.map((p) => p.str).join(' = ')],
                    evaluatedBounds: deepFreeze({ lhs: lhsScalar, rhs: rhsScalar }),
                });
            }
            // Symbolic AM-GM terms
            const eqConds = [parsed.map((p) => p.str).join(' = ')];
            if (n === 2) {
                const prodVars = extractVariables(parseExpression(prodStr));
                if (prodVars.length === 0) {
                    const evProd = evaluateExact(prodStr, {});
                    if (evProd.isExact && evProd.rat && evProd.rat.num >= 0n) {
                        const rad = simplifyRadical(evProd.rat, { index: 2 });
                        const boundAlg = algFromQuad(RAT_ZERO, rad.coeff, rad.radicand);
                        const rhsExact = algToExactScalar(boundAlg);
                        const simpLhs = formatAstExpr(combineLikeAdditiveTerms(simplifyAstNode(parseExpression(lhsStr))));
                        return deepFreeze({
                            kind: 'inequality-verification',
                            holds: true,
                            strict: false,
                            method: 'am-gm',
                            lhsExpr: simpLhs,
                            rhsExpr: rhsExact.exact,
                            differenceExpr: `${simpLhs} - (${rhsExact.exact})`,
                            latex: `${lhsTex} \\ge ${rhsExact.latex}`,
                            equalityConditions: eqConds,
                        });
                    }
                }
            }
            return deepFreeze({
                kind: 'inequality-verification',
                holds: true,
                strict: false,
                method: 'am-gm',
                lhsExpr: lhsStr,
                rhsExpr: rhsStr,
                differenceExpr: `(${lhsStr}) - (${rhsStr})`,
                latex: `${lhsTex} \\ge ${rhsTex}`,
                equalityConditions: eqConds,
            });
        }
        if (input.theorem === 'cauchy-schwarz') {
            if (!Array.isArray(input.a) || !Array.isArray(input.b) || input.a.length === 0 || input.a.length !== input.b.length) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Cauchy-Schwarz requires non-empty arrays a and b of equal length.');
            }
            const n = input.a.length;
            const aItems = input.a.map((v, i) => parseTemplateItem(v, op, `a[${i}]`));
            const bItems = input.b.map((v, i) => parseTemplateItem(v, op, `b[${i}]`));
            const sumA2 = aItems.map((x) => `${astWrapGroup(x.str)}^2`).join(' + ');
            const sumB2 = bItems.map((x) => `${astWrapGroup(x.str)}^2`).join(' + ');
            const sumAB = aItems.map((x, i) => `${astWrapGroup(x.str)}*${astWrapGroup(bItems[i].str)}`).join(' + ');
            const lhsExpr = `(${sumA2})*(${sumB2})`;
            const rhsExpr = `(${sumAB})^2`;
            const lhsTex = `(${aItems.map((x) => `${x.latex}^2`).join(' + ')})(${bItems.map((x) => `${x.latex}^2`).join(' + ')})`;
            const rhsTex = `(${aItems.map((x, i) => `${x.latex}${bItems[i].latex}`).join(' + ')})^2`;
            const lagrangeTerms = [];
            const lagrangeTex = [];
            const eqConds = [];
            for (let i = 0; i < n; i += 1) {
                for (let j = i + 1; j < n; j += 1) {
                    const term = `${astWrapGroup(aItems[i].str)}*${astWrapGroup(bItems[j].str)} - ${astWrapGroup(aItems[j].str)}*${astWrapGroup(bItems[i].str)}`;
                    lagrangeTerms.push(`(${term})^2`);
                    lagrangeTex.push(`(${aItems[i].latex}\\cdot ${bItems[j].latex} - ${aItems[j].latex}\\cdot ${bItems[i].latex})^2`);
                    eqConds.push(`${term} = 0`);
                }
            }
            let evaluatedBounds;
            if (aItems.every((x) => x.exact?.rat) && bItems.every((x) => x.exact?.rat)) {
                let sa = RAT_ZERO;
                let sb = RAT_ZERO;
                let sab = RAT_ZERO;
                for (let i = 0; i < n; i += 1) {
                    const ai = aItems[i].exact.rat;
                    const bi = bItems[i].exact.rat;
                    sa = ratAdd(sa, ratMul(ai, ai));
                    sb = ratAdd(sb, ratMul(bi, bi));
                    sab = ratAdd(sab, ratMul(ai, bi));
                }
                evaluatedBounds = deepFreeze({
                    lhs: algToExactScalar(algFromRat(ratMul(sa, sb))),
                    rhs: algToExactScalar(algFromRat(ratMul(sab, sab))),
                });
            }
            return deepFreeze({
                kind: 'inequality-verification',
                holds: true,
                strict: false,
                method: 'cauchy-schwarz',
                lhsExpr,
                rhsExpr,
                differenceExpr: `(${lhsExpr}) - (${rhsExpr})`,
                latex: `${lhsTex} \\ge ${rhsTex}`,
                ...(lagrangeTerms.length > 0
                    ? { sosDecomposition: lagrangeTerms.join(' + '), sosLatex: lagrangeTex.join(' + ') }
                    : {}),
                equalityConditions: eqConds.length > 0 ? eqConds : ['always equal'],
                ...(evaluatedBounds ? { evaluatedBounds } : {}),
            });
        }
        if (input.theorem === 'engel') {
            if (!Array.isArray(input.numerators) ||
                !Array.isArray(input.denominators) ||
                input.numerators.length === 0 ||
                input.numerators.length !== input.denominators.length) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Engel (Cauchy-Schwarz fraction form) requires non-empty numerators and denominators of equal length.');
            }
            const n = input.numerators.length;
            const numItems = input.numerators.map((v, i) => parseTemplateItem(v, op, `numerators[${i}]`));
            const denItems = input.denominators.map((v, i) => parseTemplateItem(v, op, `denominators[${i}]`));
            for (const d of denItems) {
                if (d.exact && d.exact.value <= 0) {
                    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, `Engel inequality denominators must be positive; got ${d.str}.`);
                }
            }
            const lhsExpr = numItems.map((x, i) => `${astWrapGroup(x.str)}^2/${astWrapGroup(denItems[i].str)}`).join(' + ');
            const numSum = numItems.map((x) => astWrapGroup(x.str)).join(' + ');
            const denSum = denItems.map((d) => astWrapGroup(d.str)).join(' + ');
            const rhsExpr = `(${numSum})^2/(${denSum})`;
            const lhsTex = numItems.map((x, i) => `\\frac{${x.latex}^2}{${denItems[i].latex}}`).join(' + ');
            const rhsTex = `\\frac{(${numItems.map((x) => x.latex).join(' + ')})^2}{${denItems.map((d) => d.latex).join(' + ')}}`;
            let evaluatedBounds;
            if (numItems.every((x) => x.exact?.rat) && denItems.every((d) => d.exact?.rat)) {
                let lhsRat = RAT_ZERO;
                let sn = RAT_ZERO;
                let sd = RAT_ZERO;
                for (let i = 0; i < n; i += 1) {
                    const ni = numItems[i].exact.rat;
                    const di = denItems[i].exact.rat;
                    lhsRat = ratAdd(lhsRat, ratDiv(ratMul(ni, ni), di));
                    sn = ratAdd(sn, ni);
                    sd = ratAdd(sd, di);
                }
                evaluatedBounds = deepFreeze({
                    lhs: algToExactScalar(algFromRat(lhsRat)),
                    rhs: algToExactScalar(algFromRat(ratDiv(ratMul(sn, sn), sd))),
                });
            }
            const ratioCond = numItems.map((x, i) => `${astWrapGroup(x.str)}/${astWrapGroup(denItems[i].str)}`).join(' = ');
            return deepFreeze({
                kind: 'inequality-verification',
                holds: true,
                strict: false,
                method: 'engel',
                lhsExpr,
                rhsExpr,
                differenceExpr: `(${lhsExpr}) - (${rhsExpr})`,
                latex: `${lhsTex} \\ge ${rhsTex}`,
                equalityConditions: [ratioCond],
                ...(evaluatedBounds ? { evaluatedBounds } : {}),
            });
        }
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Unknown inequality theorem.');
    }
    // General Algebraic Inequality String Verification & Proof
    if (typeof input !== 'string' || !input.trim()) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'input must be an inequality string or template spec.');
    }
    const parts = parseInequalityString(input, op);
    if (parts.length !== 1) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'verifyInequality expects a single inequality relation.');
    }
    const part = parts[0];
    const isFlipped = part.op === '<=' || part.op === '<';
    const strict = part.op === '>' || part.op === '<';
    let lhsAst = isFlipped ? part.rhs : part.lhs;
    let rhsAst = isFlipped ? part.lhs : part.rhs;
    let diffAst = { kind: 'binary', op: '-', left: lhsAst, right: rhsAst };
    const detectedVars = options.variables
        ? options.variables.map((v) => validateId(v, op))
        : extractVariables(diffAst);
    const constraints = options.constraints ?? [];
    if (!Array.isArray(constraints)) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'constraints must be an array of strings.');
    }
    const { bounds, linearEqs } = parseVariableConstraints(constraints, detectedVars, op);
    for (const eq of linearEqs) {
        const elim = trySolveLinearElimination(eq, extractVariables(diffAst));
        if (elim) {
            diffAst = substituteVarAst(diffAst, elim.elimVar, elim.replacement);
            lhsAst = substituteVarAst(lhsAst, elim.elimVar, elim.replacement);
            rhsAst = substituteVarAst(rhsAst, elim.elimVar, elim.replacement);
        }
    }
    const vars = extractVariables(diffAst);
    const lhsExpr = formatAstExpr(combineLikeAdditiveTerms(simplifyAstNode(lhsAst)));
    const rhsExpr = formatAstExpr(combineLikeAdditiveTerms(simplifyAstNode(rhsAst)));
    const diffSimp = combineLikeAdditiveTerms(simplifyAstNode(diffAst));
    const differenceExpr = formatAstExpr(diffSimp);
    const latex = `${formatAstLatex(lhsAst)} ${strict ? '>' : '\\ge'} ${formatAstLatex(rhsAst)}`;
    // 1-Variable Exact Symbolic Verification
    if (vars.length <= 1) {
        const v = vars[0] ?? 'x';
        const domain = constraints.length > 0
            ? solveInequality(constraints, { variable: v }).solutionSet
            : buildIntervalEntity([{ start: -Infinity, end: Infinity, startOpen: true, endOpen: true }]);
        const diffCheck = solveInequality(`${differenceExpr} ${strict ? '>' : '>='} 0`, { variable: v });
        const holds = diffCheck.domain.intervals.length > 0 &&
            domain.intervals.every((iv) => {
                // Test whether iv is completely contained in diffCheck.solutionSet
                const inter = intersectIntervals([iv], diffCheck.solutionSet.intervals);
                return buildIntervalEntity(inter).notation === buildIntervalEntity([iv]).notation;
            });
        if (holds) {
            // Also try quadratic SOS form for nicer proof
            const pm1 = expandToPolyMap(diffSimp, new Map());
            const decomp1 = decomposeQuadraticForm(pm1, vars);
            return deepFreeze({
                kind: 'inequality-verification',
                holds: true,
                strict,
                method: decomp1 && !decomp1.isIndefinite && decomp1.isPureSosPositive ? 'sos' : 'polynomial-interval',
                lhsExpr,
                rhsExpr,
                differenceExpr,
                latex,
                ...(decomp1 && !decomp1.isIndefinite && decomp1.isPureSosPositive
                    ? { sosDecomposition: decomp1.canonicalForm, sosLatex: decomp1.canonicalLatex }
                    : {}),
                equalityConditions: diffCheck.criticalPoints.map((c) => `${v} = ${c.exact}`),
            });
        }
    }
    // Multivariable Rational Denominator Clearing -> Polynomial SOS Prover
    const reg = new Map();
    const ratPoly = extractMultivarRational(diffAst, reg);
    if (ratPoly) {
        const allDensPositive = ratPoly.denFactors.every((d) => isAstGuaranteedPositive(d, bounds));
        if (allDensPositive && !strict) {
            // Polynomial numerator P(x) must be >= 0
            const polyDecomp2 = decomposeQuadraticForm(ratPoly.num, vars);
            if (polyDecomp2 && !polyDecomp2.isIndefinite && polyDecomp2.isPureSosPositive && polyDecomp2.constantTerm.num >= 0n) {
                return deepFreeze({
                    kind: 'inequality-verification',
                    holds: true,
                    strict,
                    method: 'sos',
                    lhsExpr,
                    rhsExpr,
                    differenceExpr,
                    latex,
                    sosDecomposition: polyDecomp2.canonicalForm,
                    sosLatex: polyDecomp2.canonicalLatex,
                    equalityConditions: polyDecomp2.constantTerm.num === 0n
                        ? polyDecomp2.squares.map((s) => `${s.linearExpr} = 0`)
                        : [],
                });
            }
            const gramSos = tryDecomposeEvenDegreeGramSos(ratPoly.num, vars);
            if (gramSos) {
                return deepFreeze({
                    kind: 'inequality-verification',
                    holds: true,
                    strict,
                    method: 'sos',
                    lhsExpr,
                    rhsExpr,
                    differenceExpr,
                    latex,
                    sosDecomposition: gramSos.sosExpr,
                    sosLatex: gramSos.sosLatex,
                    equalityConditions: gramSos.equalityConditions,
                });
            }
            const orthoSos = tryDecomposePositiveOrthantCubicOrDiffSos(ratPoly.num, vars, bounds);
            if (orthoSos) {
                return deepFreeze({
                    kind: 'inequality-verification',
                    holds: true,
                    strict,
                    method: 'sos',
                    lhsExpr,
                    rhsExpr,
                    differenceExpr,
                    latex,
                    sosDecomposition: orthoSos.sosExpr,
                    sosLatex: orthoSos.sosLatex,
                    equalityConditions: orthoSos.equalityConditions,
                });
            }
        }
    }
    // Counterexample search / numerical verification
    const compiledDiff = compileExpression(differenceExpr);
    const counter = searchCounterexample(compiledDiff, vars, bounds, strict, samples, options.signal, op);
    if (counter) {
        return deepFreeze({
            kind: 'inequality-verification',
            holds: false,
            strict,
            method: 'counterexample',
            lhsExpr,
            rhsExpr,
            differenceExpr,
            latex,
            equalityConditions: [],
            counterexample: deepFreeze(counter.point),
            counterexampleDiff: counter.diff,
        });
    }
    return deepFreeze({
        kind: 'inequality-verification',
        holds: true,
        strict,
        method: 'verified-numeric',
        lhsExpr,
        rhsExpr,
        differenceExpr,
        latex,
        equalityConditions: vars.length >= 2 ? [vars.join(' = ')] : [],
    });
}
