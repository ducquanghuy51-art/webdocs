import { FastCalcError, FASTCALC_ERROR_CODES } from '../errors/index.js';
import { gcdBigInt, ratAbs, ratAdd, ratCompare, ratDiv, ratMul, ratNeg, ratNormalize, ratParse, ratSub, ratToNumber, } from '../internal/math/index.js';
import { extractVariables, parseExpression, } from '../internal/parser/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertPlainObject, checkAborted, enforceLimit, rejectUnknownKeys, validateId, } from '../internal/validation/index.js';
import { combineLikeAdditiveTerms, buildPolynomialEntity, expandToPolyMap, formatAstExpr, formatAstLatex, polyCoeffsAdd, polyCoeffsMul, simplifyAstNode, } from './algebra.js';
import { makeExactPointFromRats, parseExactRatInput, polyMapToUnivariateInXWithParamCoeffs, } from './elementary.js';
import { algEvalPoly, algFromRat, algSign, algToExactScalar, algValue, parseInequalityString, solveEquation, solveInequality, } from './equations.js';
import { buildIntervalEntity, intersectIntervals, normalizeIntervals } from './intervals.js';
const RAT_ZERO = Object.freeze({ num: 0n, den: 1n });
const RAT_ONE = Object.freeze({ num: 1n, den: 1n });
const RAT_TWO = Object.freeze({ num: 2n, den: 1n });
const RAT_FOUR = Object.freeze({ num: 4n, den: 1n });
const MAX_CONSTRAINTS = 200;
// ============================================================================
// STT 34: Quadratic Sign Condition over R (Parametric & Non-Parametric)
// ============================================================================
function normalizeSignConditionInput(cond, operation) {
    if (cond === undefined)
        return '> 0';
    switch (cond) {
        case '> 0':
        case '>':
        case 'positive':
            return '> 0';
        case '>= 0':
        case '>=':
        case 'non-negative':
            return '>= 0';
        case '< 0':
        case '<':
        case 'negative':
            return '< 0';
        case '<= 0':
        case '<=':
        case 'non-positive':
            return '<= 0';
        default:
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, operation, `Invalid condition "${String(cond)}". Expected "> 0", ">= 0", "< 0", or "<= 0".`);
    }
}
function holdsZeroRelation(sign, rel) {
    switch (rel) {
        case '> 0':
            return sign > 0;
        case '>= 0':
            return sign >= 0;
        case '< 0':
            return sign < 0;
        case '<= 0':
            return sign <= 0;
    }
}
function solvePolyInequalityOrConst(coeffs, exprStr, rel, paramVar) {
    const allReal = buildIntervalEntity([{ start: -Infinity, end: Infinity, startOpen: true, endOpen: true }]);
    const empty = buildIntervalEntity([]);
    if (coeffs.length <= 1) {
        const val = coeffs[0] ?? RAT_ZERO;
        const sign = val.num === 0n ? 0 : val.num > 0n ? 1 : -1;
        return holdsZeroRelation(sign, rel) ? allReal : empty;
    }
    return solveInequality(`${exprStr} ${rel}`, { variable: paramVar }).solutionSet;
}
function unionPointIntoIntervals(base, pts, operation) {
    if (pts.length === 0)
        return base;
    const intervals = [...base.intervals];
    for (const pt of pts) {
        // Snap near boundary endpoints so {m0} U (m0, b) merges seamlessly
        let snapped = pt;
        for (const iv of base.intervals) {
            if (Number.isFinite(iv.start) && Math.abs(pt - iv.start) <= 1e-11) {
                snapped = iv.start;
                break;
            }
            if (Number.isFinite(iv.end) && Math.abs(pt - iv.end) <= 1e-11) {
                snapped = iv.end;
                break;
            }
        }
        intervals.push({ start: snapped, end: snapped, startOpen: false, endOpen: false });
    }
    return buildIntervalEntity(normalizeIntervals(intervals, operation), {}, operation);
}
/**
 * Determine parameter values (or boolean status) such that a quadratic expression
 * satisfies ax^2 + bx + c > 0 (>= 0, < 0, <= 0) for all real x.
 * Automatically checks both the quadratic branch (a(m) != 0, sign(a), Delta <= 0 or < 0)
 * and degenerate linear/constant cases where a(m) = 0.
 */
export function computeQuadraticSignCondition(target, options = {}) {
    const op = 'computeQuadraticSignCondition';
    assertPlainObject(options, op);
    rejectUnknownKeys(options, ['variable', 'param', 'condition', 'signal'], op);
    checkAborted(options.signal, op);
    const xVar = options.variable !== undefined ? validateId(options.variable, op) : 'x';
    let diffAst;
    let relation;
    if (typeof target === 'string') {
        const raw = target.trim();
        if (!raw) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, op, 'Quadratic target expression cannot be empty.');
        }
        const hasIneqToken = /<=|>=|<|>/.test(raw);
        const hasBareEq = /(^|[^<>])=([^=]|$)/.test(raw);
        if (hasBareEq && !hasIneqToken) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Expected an inequality (>, >=, <, <=) or expression string, not an equality "=".');
        }
        if (hasIneqToken) {
            const parts = parseInequalityString(raw, op);
            if (parts.length !== 1) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Chained inequalities are not supported for quadratic sign condition.');
            }
            const part = parts[0];
            const parsedRel = `${part.op} 0`;
            if (options.condition !== undefined) {
                const optRel = normalizeSignConditionInput(options.condition, op);
                if (optRel !== parsedRel) {
                    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, op, `Conflicting conditions: string uses "${parsedRel}" while options.condition specifies "${optRel}".`);
                }
            }
            relation = parsedRel;
            diffAst = combineLikeAdditiveTerms(simplifyAstNode({ kind: 'binary', op: '-', left: part.lhs, right: part.rhs }));
        }
        else {
            relation = normalizeSignConditionInput(options.condition, op);
            diffAst = combineLikeAdditiveTerms(simplifyAstNode(parseExpression(raw)));
        }
    }
    else if (target && typeof target === 'object' && !Array.isArray(target)) {
        assertPlainObject(target, op);
        rejectUnknownKeys(target, ['a', 'b', 'c'], op);
        const toCoeffAst = (val, name) => {
            if (typeof val === 'string') {
                if (!val.trim()) {
                    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, `Coefficient "${name}" cannot be empty.`);
                }
                return parseExpression(val);
            }
            const rat = parseExactRatInput(val, op, name);
            if (rat.den === 1n) {
                return rat.num < 0n
                    ? { kind: 'unary', op: '-', arg: { kind: 'number', value: Number(-rat.num) } }
                    : { kind: 'number', value: Number(rat.num) };
            }
            return {
                kind: 'binary',
                op: '/',
                left: rat.num < 0n
                    ? { kind: 'unary', op: '-', arg: { kind: 'number', value: Number(-rat.num) } }
                    : { kind: 'number', value: Number(rat.num) },
                right: { kind: 'number', value: Number(rat.den) },
            };
        };
        const aNode = toCoeffAst(target.a, 'a');
        const bNode = toCoeffAst(target.b, 'b');
        const cNode = toCoeffAst(target.c, 'c');
        const xNode = { kind: 'ident', name: xVar };
        const ax2 = { kind: 'binary', op: '*', left: aNode, right: { kind: 'binary', op: '^', left: xNode, right: { kind: 'number', value: 2 } } };
        const bx = { kind: 'binary', op: '*', left: bNode, right: xNode };
        diffAst = combineLikeAdditiveTerms(simplifyAstNode({
            kind: 'binary',
            op: '+',
            left: { kind: 'binary', op: '+', left: ax2, right: bx },
            right: cNode,
        }));
        relation = normalizeSignConditionInput(options.condition, op);
    }
    else {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Expected an expression/inequality string or structured coefficients { a, b, c }.');
    }
    const allVars = new Set(extractVariables(diffAst));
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
    const reg = new Map();
    const poly = expandToPolyMap(diffAst, reg);
    const buckets = polyMapToUnivariateInXWithParamCoeffs(poly, xVar, paramVar, 2, op, 'quadratic');
    const cCoeffs = buckets[0];
    const bCoeffs = buckets[1];
    const aCoeffs = buckets[2];
    const discCoeffs = polyCoeffsAdd(polyCoeffsMul(bCoeffs, bCoeffs), polyCoeffsMul([RAT_FOUR], polyCoeffsMul(aCoeffs, cCoeffs)), -1);
    // Reduced discriminant Delta' = Delta / 4 when b has even integer coefficients
    const bAllEvenInt = bCoeffs.every((coef) => coef.den === 1n && coef.num % 2n === 0n);
    const redDiscCoeffs = bAllEvenInt ? polyCoeffsMul([{ num: 1n, den: 4n }], discCoeffs) : null;
    const pLabel = paramVar ?? 'x';
    const aEnt = buildPolynomialEntity(aCoeffs, pLabel);
    const bEnt = buildPolynomialEntity(bCoeffs, pLabel);
    const cEnt = buildPolynomialEntity(cCoeffs, pLabel);
    const discEnt = buildPolynomialEntity(discCoeffs, pLabel);
    const redDiscEnt = redDiscCoeffs ? buildPolynomialEntity(redDiscCoeffs, pLabel) : null;
    const wantPositiveA = relation === '> 0' || relation === '>= 0';
    const wantStrict = relation === '> 0' || relation === '< 0';
    if (!paramVar) {
        const a0 = aCoeffs[0] ?? RAT_ZERO;
        const b0 = bCoeffs[0] ?? RAT_ZERO;
        const c0 = cCoeffs[0] ?? RAT_ZERO;
        const d0 = discCoeffs[0] ?? RAT_ZERO;
        let ok = false;
        if (a0.num === 0n) {
            if (b0.num === 0n) {
                const s = c0.num === 0n ? 0 : c0.num > 0n ? 1 : -1;
                ok = holdsZeroRelation(s, relation);
            }
            else {
                ok = false;
            }
        }
        else {
            const aSignOk = wantPositiveA ? a0.num > 0n : a0.num < 0n;
            const dSignOk = wantStrict ? d0.num < 0n : d0.num <= 0n;
            ok = aSignOk && dSignOk;
        }
        const sol = buildIntervalEntity(ok ? [{ start: -Infinity, end: Infinity, startOpen: true, endOpen: true }] : []);
        return deepFreeze({
            kind: 'quadratic-sign-condition',
            variable: xVar,
            param: null,
            isParametric: false,
            condition: relation,
            aCoeffExpr: aEnt.expr,
            bCoeffExpr: bEnt.expr,
            cCoeffExpr: cEnt.expr,
            discriminantExpr: discEnt.expr,
            discriminantLatex: discEnt.latex,
            reducedDiscriminantExpr: redDiscEnt?.expr ?? null,
            satisfied: ok,
            quadraticCase: sol,
            degenerateCases: [],
            solutionSet: sol,
            notation: sol.notation,
            latex: sol.latex,
            contains: sol.contains,
        });
    }
    // Parametric path in paramVar
    const aSignRel = wantPositiveA ? '> 0' : '< 0';
    const discRel = wantStrict ? '< 0' : '<= 0';
    const aCondSet = solvePolyInequalityOrConst(aCoeffs, aEnt.expr, aSignRel, paramVar);
    const discCondSet = solvePolyInequalityOrConst(discCoeffs, discEnt.expr, discRel, paramVar);
    const quadraticCase = buildIntervalEntity(intersectIntervals(aCondSet.intervals, discCondSet.intervals), {}, op);
    const degenerateCases = [];
    const validDegenValues = [];
    let extraNonQuadSet = null;
    if (aCoeffs.length === 0) {
        // Identically 0*x^2 + b(m)*x + c(m): only constant when b(m) = 0 AND c(m) satisfies relation
        if (bCoeffs.length === 0) {
            extraNonQuadSet = solvePolyInequalityOrConst(cCoeffs, cEnt.expr, relation, paramVar);
        }
        else {
            const bZeros = solveEquation(`${bEnt.expr} = 0`, { variable: paramVar });
            for (const mScalar of bZeros.solutions) {
                const mAlg = mScalar.rat !== null ? algFromRat(mScalar.rat) : { kind: 'expr', exact: mScalar.exact, latex: mScalar.latex, value: mScalar.value, isExact: mScalar.isExact };
                const cAlg = algEvalPoly(cCoeffs, mAlg);
                const cSign = cAlg ? algSign(cAlg) : (Math.abs(cEnt.evaluate(mScalar.value)) < 1e-12 ? 0 : cEnt.evaluate(mScalar.value) > 0 ? 1 : -1);
                const holds = holdsZeroRelation(cSign, relation);
                degenerateCases.push(deepFreeze({
                    paramValue: mScalar,
                    bValue: algToExactScalar(algFromRat(RAT_ZERO)),
                    cValue: cAlg ? algToExactScalar(cAlg) : algToExactScalar(algFromRat(ratParse(cEnt.evaluate(mScalar.value)))),
                    holdsForAllReal: holds,
                }));
                if (holds)
                    validDegenValues.push(mScalar.value);
            }
        }
    }
    else if (aCoeffs.length > 1) {
        // Roots of a(m) = 0
        const aZeros = solveEquation(`${aEnt.expr} = 0`, { variable: paramVar });
        for (const mScalar of aZeros.solutions) {
            const mAlg = mScalar.rat !== null ? algFromRat(mScalar.rat) : null;
            const bAlg = mAlg ? algEvalPoly(bCoeffs, mAlg) : null;
            const cAlg = mAlg ? algEvalPoly(cCoeffs, mAlg) : null;
            const bValNum = bAlg ? algValue(bAlg) : bEnt.evaluate(mScalar.value);
            const cValNum = cAlg ? algValue(cAlg) : cEnt.evaluate(mScalar.value);
            const bIsZero = bAlg ? algSign(bAlg) === 0 : Math.abs(bValNum) <= 1e-11;
            const cSign = cAlg
                ? algSign(cAlg)
                : Math.abs(cValNum) <= 1e-11
                    ? 0
                    : cValNum > 0
                        ? 1
                        : -1;
            const holds = bIsZero && holdsZeroRelation(cSign, relation);
            degenerateCases.push(deepFreeze({
                paramValue: mScalar,
                bValue: bAlg ? algToExactScalar(bAlg) : algToExactScalar(algFromRat(ratParse(bValNum))),
                cValue: cAlg ? algToExactScalar(cAlg) : algToExactScalar(algFromRat(ratParse(cValNum))),
                holdsForAllReal: holds,
            }));
            if (holds)
                validDegenValues.push(mScalar.value);
        }
    }
    let solutionSet = extraNonQuadSet ?? quadraticCase;
    solutionSet = unionPointIntoIntervals(solutionSet, validDegenValues, op);
    return deepFreeze({
        kind: 'quadratic-sign-condition',
        variable: xVar,
        param: paramVar,
        isParametric: true,
        condition: relation,
        aCoeffExpr: aEnt.expr,
        bCoeffExpr: bEnt.expr,
        cCoeffExpr: cEnt.expr,
        discriminantExpr: discEnt.expr,
        discriminantLatex: discEnt.latex,
        reducedDiscriminantExpr: redDiscEnt?.expr ?? null,
        satisfied: !solutionSet.isEmpty,
        quadraticCase,
        degenerateCases,
        solutionSet,
        notation: solutionSet.notation,
        latex: solutionSet.latex,
        contains: solutionSet.contains,
    });
}
function reduceRatVector(dx, dy) {
    const denLcm = ratNormalize(dx.den * dy.den, gcdBigInt(dx.den, dy.den)).num; // lcm(dx.den, dy.den)
    let ix = (dx.num * denLcm) / dx.den;
    let iy = (dy.num * denLcm) / dy.den;
    const g = gcdBigInt(ix < 0n ? -ix : ix, iy < 0n ? -iy : iy);
    if (g > 1n) {
        ix /= g;
        iy /= g;
    }
    return [ratNormalize(ix, 1n), ratNormalize(iy, 1n)];
}
function extractLinearCoeffs2D(diffAst, xVar, yVar, operation) {
    // Expression a*x + b*y + k
    const reg = new Map();
    const poly = expandToPolyMap(simplifyAstNode(diffAst), reg);
    let a = RAT_ZERO;
    let b = RAT_ZERO;
    let k = RAT_ZERO;
    for (const term of poly.values()) {
        let xDeg = 0;
        let yDeg = 0;
        for (const [key, exp] of Object.entries(term.factors)) {
            if (key === `id:${xVar}`)
                xDeg = exp;
            else if (key === `id:${yVar}`)
                yDeg = exp;
            else {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, `Unexpected factor "${key}" in 2D linear expression; expected linear polynomial in "${xVar}" and "${yVar}".`);
            }
        }
        if (xDeg + yDeg > 1) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, `Expression has degree ${xDeg + yDeg} > 1 in (${xVar}, ${yVar}).`);
        }
        if (xDeg === 1)
            a = ratAdd(a, term.coeff);
        else if (yDeg === 1)
            b = ratAdd(b, term.coeff);
        else
            k = ratAdd(k, term.coeff);
    }
    return { a, b, k };
}
function resolve2DVariables(exprStrings, explicitVars, operation) {
    if (explicitVars !== undefined) {
        if (!Array.isArray(explicitVars) || explicitVars.length !== 2) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, operation, 'options.variables must be a pair [var1, var2].');
        }
        const v1 = validateId(explicitVars[0], operation);
        const v2 = validateId(explicitVars[1], operation);
        if (v1 === v2) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, operation, 'options.variables must contain two distinct variable names.');
        }
        return [v1, v2];
    }
    const found = new Set();
    for (const raw of exprStrings) {
        const clean = raw.trim();
        if (!clean)
            continue;
        const splitParts = clean.split(/<=|>=|<|>|=/);
        for (const part of splitParts) {
            if (!part.trim())
                continue;
            try {
                for (const v of extractVariables(parseExpression(part))) {
                    found.add(v);
                }
            }
            catch {
                // Defer syntax validation to constraint parser
            }
        }
    }
    if (found.size === 0 || (found.has('x') && found.size <= 2 && ([...found].every((v) => v === 'x' || v === 'y')))) {
        return ['x', 'y'];
    }
    if (found.has('y') && !found.has('x') && found.size === 1) {
        return ['x', 'y'];
    }
    if (found.size === 2) {
        const sorted = [...found].sort();
        return [sorted[0], sorted[1]];
    }
    if (found.size === 1 && !found.has('x') && !found.has('y')) {
        return [[...found][0], 'y'];
    }
    if (found.size > 2) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, `Detected ${found.size} variables (${[...found].join(', ')}); pass options.variables: [v1, v2] or restrict to 2 linear variables.`);
    }
    return ['x', 'y'];
}
function parseConstraintsToHalfPlanes(constraints, xVar, yVar, operation) {
    if (!Array.isArray(constraints) || constraints.length === 0) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, 'constraints must be a non-empty array of linear inequalities.');
    }
    enforceLimit(constraints.length, MAX_CONSTRAINTS, operation, 'constraints');
    const out = [];
    const pushOp = (a, b, c, op) => {
        if (op === '<=' || op === '<') {
            out.push({ a, b, c, strict: op === '<' });
        }
        else if (op === '>=' || op === '>') {
            out.push({ a: ratNeg(a), b: ratNeg(b), c: ratNeg(c), strict: op === '>' });
        }
        else {
            out.push({ a, b, c, strict: false });
            out.push({ a: ratNeg(a), b: ratNeg(b), c: ratNeg(c), strict: false });
        }
    };
    for (let i = 0; i < constraints.length; i += 1) {
        const item = constraints[i];
        if (typeof item === 'string') {
            const s = item.trim();
            if (!s) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, operation, `Constraint [${i}] cannot be empty.`);
            }
            const hasIneq = /<=|>=|<|>/.test(s);
            const eqMatches = s.match(/(^|[^<>])=([^=]|$)/g);
            if (eqMatches && !hasIneq) {
                if ((s.match(/=/g) ?? []).length !== 1) {
                    throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, operation, `Invalid equality "${s}".`);
                }
                const eqIdx = s.indexOf('=');
                const lAst = parseExpression(s.slice(0, eqIdx));
                const rAst = parseExpression(s.slice(eqIdx + 1));
                const diff = combineLikeAdditiveTerms(simplifyAstNode({ kind: 'binary', op: '-', left: lAst, right: rAst }));
                const { a, b, k } = extractLinearCoeffs2D(diff, xVar, yVar, operation);
                // a*x + b*y + k = 0 => a*x + b*y = -k
                pushOp(a, b, ratNeg(k), '=');
            }
            else {
                const parts = parseInequalityString(s, operation);
                for (const p of parts) {
                    const diff = combineLikeAdditiveTerms(simplifyAstNode({ kind: 'binary', op: '-', left: p.lhs, right: p.rhs }));
                    const { a, b, k } = extractLinearCoeffs2D(diff, xVar, yVar, operation);
                    pushOp(a, b, ratNeg(k), p.op);
                }
            }
        }
        else if (item && typeof item === 'object' && !Array.isArray(item)) {
            const spec = item;
            assertPlainObject(spec, operation);
            rejectUnknownKeys(spec, ['a', 'b', 'op', 'c'], operation);
            if (!['<=', '<', '>=', '>', '='].includes(spec.op)) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, operation, `Invalid constraint operator "${String(spec.op)}". Expected <=, <, >=, >, or =.`);
            }
            const a = parseExactRatInput(spec.a, operation, `constraints[${i}].a`);
            const b = parseExactRatInput(spec.b, operation, `constraints[${i}].b`);
            const c = parseExactRatInput(spec.c, operation, `constraints[${i}].c`);
            pushOp(a, b, c, spec.op);
        }
        else {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, `Constraint [${i}] must be a string or LinearHalfPlaneSpec object.`);
        }
    }
    return out;
}
function pointSatisfiesRat(hp, x, y, enforceStrict) {
    const lhs = ratAdd(ratMul(hp.a, x), ratMul(hp.b, y));
    const cmp = ratCompare(lhs, hp.c);
    return enforceStrict && hp.strict ? cmp < 0 : cmp <= 0;
}
function pointSatisfiesNum(hp, x, y) {
    const lhs = ratToNumber(hp.a) * x + ratToNumber(hp.b) * y;
    const c = ratToNumber(hp.c);
    if (hp.strict)
        return lhs < c - 1e-12;
    return lhs <= c + 1e-11 * Math.max(1, Math.abs(c), Math.abs(lhs));
}
function sameRatPoint(p1, p2) {
    return ratCompare(p1[0], p2[0]) === 0 && ratCompare(p1[1], p2[1]) === 0;
}
function sortPolygonVerticesCCW(pts) {
    if (pts.length <= 2)
        return pts;
    const nRat = ratNormalize(BigInt(pts.length), 1n);
    let sumX = RAT_ZERO;
    let sumY = RAT_ZERO;
    for (const [x, y] of pts) {
        sumX = ratAdd(sumX, x);
        sumY = ratAdd(sumY, y);
    }
    const cx = ratToNumber(ratDiv(sumX, nRat));
    const cy = ratToNumber(ratDiv(sumY, nRat));
    const withAngles = pts.map((p) => {
        const dx = ratToNumber(p[0]) - cx;
        const dy = ratToNumber(p[1]) - cy;
        return { p, angle: Math.atan2(dy, dx), distSq: dx * dx + dy * dy };
    });
    withAngles.sort((a, b) => {
        if (Math.abs(a.angle - b.angle) > 1e-12)
            return a.angle - b.angle;
        return a.distSq - b.distSq;
    });
    return withAngles.map((w) => w.p);
}
function pruneCollinearDuplicateVertices(pts) {
    if (pts.length <= 2)
        return pts;
    // Check if ALL points are collinear (collapsed to 1D segment)
    const p0 = pts[0];
    const p1 = pts[1];
    const dx0 = ratSub(p1[0], p0[0]);
    const dy0 = ratSub(p1[1], p0[1]);
    const allCollinear = pts.every((p) => {
        const dx = ratSub(p[0], p0[0]);
        const dy = ratSub(p[1], p0[1]);
        return ratSub(ratMul(dx0, dy), ratMul(dy0, dx)).num === 0n;
    });
    if (allCollinear) {
        // Keep two extreme endpoints along line direction
        const sorted = [...pts].sort((a, b) => {
            const cx = ratCompare(a[0], b[0]);
            return cx !== 0 ? cx : ratCompare(a[1], b[1]);
        });
        return [sorted[0], sorted[sorted.length - 1]];
    }
    return pts;
}
function computePolygonAreaRat(ccwPts) {
    if (ccwPts.length < 3)
        return RAT_ZERO;
    let sum = RAT_ZERO;
    for (let i = 0; i < ccwPts.length; i += 1) {
        const [x1, y1] = ccwPts[i];
        const [x2, y2] = ccwPts[(i + 1) % ccwPts.length];
        sum = ratAdd(sum, ratSub(ratMul(x1, y2), ratMul(x2, y1)));
    }
    return ratDiv(ratAbs(sum), RAT_TWO);
}
function analyzeLinearFeasibleRegionInternal(constraints, options = {}, operation = 'computeLinearFeasibleRegion') {
    assertPlainObject(options, operation);
    rejectUnknownKeys(options, ['variables', 'signal'], operation);
    checkAborted(options.signal, operation);
    if (!Array.isArray(constraints) || constraints.length === 0) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, 'constraints must be a non-empty array of linear inequalities.');
    }
    const strInputs = constraints.filter((c) => typeof c === 'string');
    const vars = resolve2DVariables(strInputs, options.variables, operation);
    const halfPlanes = parseConstraintsToHalfPlanes(constraints, vars[0], vars[1], operation);
    const nonZero = [];
    let hasStrict = false;
    for (const hp of halfPlanes) {
        if (hp.strict)
            hasStrict = true;
        if (hp.a.num === 0n && hp.b.num === 0n) {
            // 0 <= c or 0 < c
            const ok = hp.strict ? hp.c.num > 0n : hp.c.num >= 0n;
            if (!ok) {
                return {
                    result: deepFreeze({
                        kind: 'linear-feasible-region',
                        variables: vars,
                        status: 'infeasible',
                        isFeasible: false,
                        isBounded: false,
                        hasStrictBoundaries: hasStrict,
                        vertices: [],
                        edges: [],
                        recessionRays: [],
                        area: null,
                        xBounds: [null, null],
                        yBounds: [null, null],
                        contains: () => false,
                    }),
                    nonZeroHalfPlanes: [],
                    rawVertices: [],
                    rawRays: [],
                    parallelStripBounds: null,
                };
            }
        }
        else {
            nonZero.push(hp);
        }
    }
    const containsFn = (x, y) => {
        if (typeof x !== 'number' || typeof y !== 'number' || !Number.isFinite(x) || !Number.isFinite(y)) {
            return false;
        }
        return halfPlanes.every((hp) => pointSatisfiesNum(hp, x, y));
    };
    // Unconstrained R^2
    if (nonZero.length === 0) {
        return {
            result: deepFreeze({
                kind: 'linear-feasible-region',
                variables: vars,
                status: 'unbounded',
                isFeasible: true,
                isBounded: false,
                hasStrictBoundaries: false,
                vertices: [],
                edges: [],
                recessionRays: [],
                area: null,
                xBounds: [null, null],
                yBounds: [null, null],
                contains: containsFn,
            }),
            nonZeroHalfPlanes: [],
            rawVertices: [],
            rawRays: [],
            parallelStripBounds: null,
        };
    }
    // Check whether all non-zero constraint normals are parallel
    const ref = nonZero[0];
    const allParallel = nonZero.every((hp) => ratSub(ratMul(hp.a, ref.b), ratMul(hp.b, ref.a)).num === 0n);
    if (allParallel) {
        let tMin = null;
        let tMax = null;
        for (const hp of nonZero) {
            const k = hp.a.num !== 0n ? ratDiv(hp.a, ref.a) : ratDiv(hp.b, ref.b);
            const rhs = ratDiv(hp.c, k);
            if (k.num > 0n) {
                // t <= rhs
                if (!tMax) {
                    tMax = { val: rhs, strict: hp.strict };
                }
                else {
                    const cmp = ratCompare(rhs, tMax.val);
                    if (cmp < 0 || (cmp === 0 && hp.strict)) {
                        tMax = { val: rhs, strict: hp.strict };
                    }
                }
            }
            else {
                // t >= rhs
                if (!tMin) {
                    tMin = { val: rhs, strict: hp.strict };
                }
                else {
                    const cmp = ratCompare(rhs, tMin.val);
                    if (cmp > 0 || (cmp === 0 && hp.strict)) {
                        tMin = { val: rhs, strict: hp.strict };
                    }
                }
            }
        }
        const infeasibleStrip = tMin !== null &&
            tMax !== null &&
            (ratCompare(tMin.val, tMax.val) > 0 ||
                (ratCompare(tMin.val, tMax.val) === 0 && (tMin.strict || tMax.strict)));
        if (infeasibleStrip) {
            return {
                result: deepFreeze({
                    kind: 'linear-feasible-region',
                    variables: vars,
                    status: 'infeasible',
                    isFeasible: false,
                    isBounded: false,
                    hasStrictBoundaries: hasStrict,
                    vertices: [],
                    edges: [],
                    recessionRays: [],
                    area: null,
                    xBounds: [null, null],
                    yBounds: [null, null],
                    contains: () => false,
                }),
                nonZeroHalfPlanes: nonZero,
                rawVertices: [],
                rawRays: [],
                parallelStripBounds: null,
            };
        }
        const [r1x, r1y] = reduceRatVector(ratNeg(ref.b), ref.a);
        const [r2x, r2y] = [ratNeg(r1x), ratNeg(r1y)];
        const rawRays = [
            [r1x, r1y],
            [r2x, r2y],
        ];
        const rays = rawRays.map(([dx, dy]) => deepFreeze({
            dx: algToExactScalar(algFromRat(dx)),
            dy: algToExactScalar(algFromRat(dy)),
            coords: [ratToNumber(dx), ratToNumber(dy)],
        }));
        let xBounds = [null, null];
        let yBounds = [null, null];
        if (ref.b.num === 0n) {
            // Pure x bounds: t = a0*x
            const x1 = tMin ? ratDiv(tMin.val, ref.a) : null;
            const x2 = tMax ? ratDiv(tMax.val, ref.a) : null;
            const lo = ref.a.num > 0n ? x1 : x2;
            const hi = ref.a.num > 0n ? x2 : x1;
            xBounds = [lo ? algToExactScalar(algFromRat(lo)) : null, hi ? algToExactScalar(algFromRat(hi)) : null];
        }
        else if (ref.a.num === 0n) {
            const y1 = tMin ? ratDiv(tMin.val, ref.b) : null;
            const y2 = tMax ? ratDiv(tMax.val, ref.b) : null;
            const lo = ref.b.num > 0n ? y1 : y2;
            const hi = ref.b.num > 0n ? y2 : y1;
            yBounds = [lo ? algToExactScalar(algFromRat(lo)) : null, hi ? algToExactScalar(algFromRat(hi)) : null];
        }
        return {
            result: deepFreeze({
                kind: 'linear-feasible-region',
                variables: vars,
                status: 'unbounded',
                isFeasible: true,
                isBounded: false,
                hasStrictBoundaries: hasStrict,
                vertices: [],
                edges: [],
                recessionRays: rays,
                area: null,
                xBounds,
                yBounds,
                contains: containsFn,
            }),
            nonZeroHalfPlanes: nonZero,
            rawVertices: [],
            rawRays,
            parallelStripBounds: { a0: ref.a, b0: ref.b, tMin, tMax },
        };
    }
    // Non-parallel half-planes: exact pairwise vertex enumeration
    const closureVertices = [];
    for (let i = 0; i < nonZero.length; i += 1) {
        if (i % 40 === 0)
            checkAborted(options.signal, operation);
        const hi = nonZero[i];
        for (let j = i + 1; j < nonZero.length; j += 1) {
            const hj = nonZero[j];
            const det = ratSub(ratMul(hi.a, hj.b), ratMul(hj.a, hi.b));
            if (det.num === 0n)
                continue;
            const vx = ratDiv(ratSub(ratMul(hi.c, hj.b), ratMul(hj.c, hi.b)), det);
            const vy = ratDiv(ratSub(ratMul(hi.a, hj.c), ratMul(hj.a, hi.c)), det);
            if (nonZero.every((hk) => pointSatisfiesRat(hk, vx, vy, false))) {
                if (!closureVertices.some((p) => sameRatPoint(p, [vx, vy]))) {
                    closureVertices.push([vx, vy]);
                }
            }
        }
    }
    if (closureVertices.length === 0) {
        return {
            result: deepFreeze({
                kind: 'linear-feasible-region',
                variables: vars,
                status: 'infeasible',
                isFeasible: false,
                isBounded: false,
                hasStrictBoundaries: hasStrict,
                vertices: [],
                edges: [],
                recessionRays: [],
                area: null,
                xBounds: [null, null],
                yBounds: [null, null],
                contains: () => false,
            }),
            nonZeroHalfPlanes: nonZero,
            rawVertices: [],
            rawRays: [],
            parallelStripBounds: null,
        };
    }
    // Recession rays: test tangents +/- (-b_i, a_i) against A_k*dx + B_k*dy <= 0
    const rawRays = [];
    const tryAddRay = (rawDx, rawDy) => {
        const [dx, dy] = reduceRatVector(rawDx, rawDy);
        if (dx.num === 0n && dy.num === 0n)
            return;
        if (!nonZero.every((hp) => ratAdd(ratMul(hp.a, dx), ratMul(hp.b, dy)).num <= 0n))
            return;
        // Deduplicate same ray direction (cross == 0 and dot > 0)
        const exists = rawRays.some(([rx, ry]) => {
            const cross = ratSub(ratMul(rx, dy), ratMul(ry, dx));
            const dot = ratAdd(ratMul(rx, dx), ratMul(ry, dy));
            return cross.num === 0n && dot.num > 0n;
        });
        if (!exists)
            rawRays.push([dx, dy]);
    };
    for (const hp of nonZero) {
        tryAddRay(ratNeg(hp.b), hp.a);
        tryAddRay(hp.b, ratNeg(hp.a));
    }
    rawRays.sort((r1, r2) => Math.atan2(ratToNumber(r1[1]), ratToNumber(r1[0])) -
        Math.atan2(ratToNumber(r2[1]), ratToNumber(r2[0])));
    // Strict-inequality witness check
    if (hasStrict) {
        const nVertRat = ratNormalize(BigInt(closureVertices.length), 1n);
        let wx = RAT_ZERO;
        let wy = RAT_ZERO;
        for (const [vx, vy] of closureVertices) {
            wx = ratAdd(wx, vx);
            wy = ratAdd(wy, vy);
        }
        wx = ratDiv(wx, nVertRat);
        wy = ratDiv(wy, nVertRat);
        for (const [rx, ry] of rawRays) {
            wx = ratAdd(wx, rx);
            wy = ratAdd(wy, ry);
        }
        const witnessOk = nonZero.every((hp) => pointSatisfiesRat(hp, wx, wy, true));
        if (!witnessOk) {
            return {
                result: deepFreeze({
                    kind: 'linear-feasible-region',
                    variables: vars,
                    status: 'infeasible',
                    isFeasible: false,
                    isBounded: false,
                    hasStrictBoundaries: hasStrict,
                    vertices: [],
                    edges: [],
                    recessionRays: [],
                    area: null,
                    xBounds: [null, null],
                    yBounds: [null, null],
                    contains: () => false,
                }),
                nonZeroHalfPlanes: nonZero,
                rawVertices: [],
                rawRays: [],
                parallelStripBounds: null,
            };
        }
    }
    const orderedRawVertices = sortPolygonVerticesCCW(pruneCollinearDuplicateVertices(closureVertices));
    const exactVertices = orderedRawVertices.map(([vx, vy]) => makeExactPointFromRats(vx, vy));
    const isBounded = rawRays.length === 0;
    const edges = [];
    const isEdgeStrict = (p1, p2) => nonZero.some((hp) => hp.strict &&
        ratCompare(ratAdd(ratMul(hp.a, p1[0]), ratMul(hp.b, p1[1])), hp.c) === 0 &&
        ratCompare(ratAdd(ratMul(hp.a, p2[0]), ratMul(hp.b, p2[1])), hp.c) === 0);
    if (isBounded) {
        if (orderedRawVertices.length === 2) {
            edges.push(deepFreeze({
                from: exactVertices[0],
                to: exactVertices[1],
                strict: isEdgeStrict(orderedRawVertices[0], orderedRawVertices[1]),
            }));
        }
        else if (orderedRawVertices.length >= 3) {
            for (let i = 0; i < orderedRawVertices.length; i += 1) {
                const j = (i + 1) % orderedRawVertices.length;
                edges.push(deepFreeze({
                    from: exactVertices[i],
                    to: exactVertices[j],
                    strict: isEdgeStrict(orderedRawVertices[i], orderedRawVertices[j]),
                }));
            }
        }
    }
    else if (orderedRawVertices.length >= 2) {
        // Include bounded segments connecting adjacent vertices that share an active boundary line
        for (let i = 0; i < orderedRawVertices.length; i += 1) {
            const j = (i + 1) % orderedRawVertices.length;
            if (orderedRawVertices.length === 2 && j === 0)
                continue;
            const p1 = orderedRawVertices[i];
            const p2 = orderedRawVertices[j];
            const sharesActiveBoundary = nonZero.some((hp) => ratCompare(ratAdd(ratMul(hp.a, p1[0]), ratMul(hp.b, p1[1])), hp.c) === 0 &&
                ratCompare(ratAdd(ratMul(hp.a, p2[0]), ratMul(hp.b, p2[1])), hp.c) === 0);
            if (sharesActiveBoundary) {
                edges.push(deepFreeze({
                    from: exactVertices[i],
                    to: exactVertices[j],
                    strict: isEdgeStrict(p1, p2),
                }));
            }
        }
    }
    const rays = rawRays.map(([dx, dy]) => deepFreeze({
        dx: algToExactScalar(algFromRat(dx)),
        dy: algToExactScalar(algFromRat(dy)),
        coords: [ratToNumber(dx), ratToNumber(dy)],
    }));
    const area = isBounded
        ? algToExactScalar(algFromRat(computePolygonAreaRat(orderedRawVertices)))
        : null;
    const xs = orderedRawVertices.map((v) => v[0]).sort(ratCompare);
    const ys = orderedRawVertices.map((v) => v[1]).sort(ratCompare);
    const minXUnbounded = rawRays.some(([dx]) => dx.num < 0n);
    const maxXUnbounded = rawRays.some(([dx]) => dx.num > 0n);
    const minYUnbounded = rawRays.some(([, dy]) => dy.num < 0n);
    const maxYUnbounded = rawRays.some(([, dy]) => dy.num > 0n);
    const xBounds = [
        minXUnbounded ? null : algToExactScalar(algFromRat(xs[0])),
        maxXUnbounded ? null : algToExactScalar(algFromRat(xs[xs.length - 1])),
    ];
    const yBounds = [
        minYUnbounded ? null : algToExactScalar(algFromRat(ys[0])),
        maxYUnbounded ? null : algToExactScalar(algFromRat(ys[ys.length - 1])),
    ];
    const status = isBounded ? 'bounded-polygon' : 'unbounded';
    return {
        result: deepFreeze({
            kind: 'linear-feasible-region',
            variables: vars,
            status,
            isFeasible: true,
            isBounded,
            hasStrictBoundaries: hasStrict,
            vertices: exactVertices,
            edges,
            recessionRays: rays,
            area,
            xBounds,
            yBounds,
            contains: containsFn,
        }),
        nonZeroHalfPlanes: nonZero,
        rawVertices: orderedRawVertices,
        rawRays,
        parallelStripBounds: null,
    };
}
/**
 * Compute the exact feasible polygon / unbounded region of a 2D system of linear inequalities.
 */
export function computeLinearFeasibleRegion(constraints, options = {}) {
    return analyzeLinearFeasibleRegionInternal(constraints, options, 'computeLinearFeasibleRegion').result;
}
// ============================================================================
// STT 37: 2D Linear Programming Solver (max / min F = ax + by + c)
// ============================================================================
function parseObjective2D(objective, xVar, yVar, operation) {
    if (typeof objective === 'string') {
        let raw = objective.trim();
        if (!raw) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, operation, 'Objective function cannot be empty.');
        }
        const eqIdx = raw.indexOf('=');
        if (eqIdx !== -1) {
            const lhsStr = raw.slice(0, eqIdx).trim();
            const rhsStr = raw.slice(eqIdx + 1).trim();
            const lAst = parseExpression(lhsStr);
            if (lAst.kind === 'ident' && lAst.name !== xVar && lAst.name !== yVar) {
                raw = rhsStr;
            }
            else {
                throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, operation, `Expected objective "F = a*${xVar} + b*${yVar}" or "a*${xVar} + b*${yVar}", got "${objective}".`);
            }
        }
        const ast = combineLikeAdditiveTerms(simplifyAstNode(parseExpression(raw)));
        const { a, b, k } = extractLinearCoeffs2D(ast, xVar, yVar, operation);
        return {
            a,
            b,
            c: k,
            expr: formatAstExpr(ast),
            latex: formatAstLatex(ast),
        };
    }
    if (objective && typeof objective === 'object' && !Array.isArray(objective)) {
        assertPlainObject(objective, operation);
        rejectUnknownKeys(objective, ['a', 'b', 'c'], operation);
        const a = parseExactRatInput(objective.a, operation, 'objective.a');
        const b = parseExactRatInput(objective.b, operation, 'objective.b');
        const c = objective.c !== undefined ? parseExactRatInput(objective.c, operation, 'objective.c') : RAT_ZERO;
        const termNode = (coef, name) => {
            if (coef.num === 0n)
                return null;
            const absNum = coef.num < 0n ? -coef.num : coef.num;
            const magNode = coef.den === 1n
                ? { kind: 'number', value: Number(absNum) }
                : { kind: 'binary', op: '/', left: { kind: 'number', value: Number(absNum) }, right: { kind: 'number', value: Number(coef.den) } };
            let body = magNode;
            if (name) {
                body =
                    coef.den === 1n && absNum === 1n
                        ? { kind: 'ident', name }
                        : { kind: 'binary', op: '*', left: magNode, right: { kind: 'ident', name } };
            }
            return coef.num < 0n ? { kind: 'unary', op: '-', arg: body } : body;
        };
        const parts = [termNode(a, xVar), termNode(b, yVar), termNode(c, null)].filter((n) => n !== null);
        const ast = parts.length === 0
            ? { kind: 'number', value: 0 }
            : parts.reduce((acc, cur) => ({ kind: 'binary', op: '+', left: acc, right: cur }));
        const clean = combineLikeAdditiveTerms(simplifyAstNode(ast));
        return {
            a,
            b,
            c,
            expr: formatAstExpr(clean),
            latex: formatAstLatex(clean),
        };
    }
    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, 'Objective must be an expression string or { a, b, c? } specification.');
}
/**
 * Solve a 2-variable linear programming problem (maximize and/or minimize F = a*x + b*y + c)
 * over the exact feasible polygon / polyhedron of linear constraints.
 */
export function solveLinearProgram2D(spec, options = {}) {
    const op = 'solveLinearProgram2D';
    assertPlainObject(spec, op);
    rejectUnknownKeys(spec, ['objective', 'constraints', 'goal'], op);
    assertPlainObject(options, op);
    rejectUnknownKeys(options, ['variables', 'goal', 'signal'], op);
    checkAborted(options.signal, op);
    const goal = options.goal ?? spec.goal ?? 'both';
    if (goal !== 'max' && goal !== 'min' && goal !== 'both') {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, op, `Invalid goal "${String(goal)}". Expected "max", "min", or "both".`);
    }
    if (!Array.isArray(spec.constraints) || spec.constraints.length === 0) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'constraints must be a non-empty array of linear inequalities.');
    }
    // Gather expression strings (without "F =" prefix) to detect 2D variables if options.variables omitted
    const hintStrings = spec.constraints.filter((c) => typeof c === 'string');
    if (typeof spec.objective === 'string') {
        const eqIdx = spec.objective.indexOf('=');
        hintStrings.push(eqIdx !== -1 ? spec.objective.slice(eqIdx + 1) : spec.objective);
    }
    const vars = resolve2DVariables(hintStrings, options.variables, op);
    const obj = parseObjective2D(spec.objective, vars[0], vars[1], op);
    const analysis = analyzeLinearFeasibleRegionInternal(spec.constraints, { variables: vars, signal: options.signal }, op);
    const region = analysis.result;
    if (!region.isFeasible) {
        return deepFreeze({
            kind: 'linear-program-2d',
            variables: vars,
            objectiveExpr: obj.expr,
            objectiveLatex: obj.latex,
            status: 'infeasible',
            feasibleRegion: region,
            vertexEvaluations: [],
            max: null,
            min: null,
            unboundedAbove: false,
            unboundedBelow: false,
        });
    }
    const evalObj = (x, y) => ratAdd(ratAdd(ratMul(obj.a, x), ratMul(obj.b, y)), obj.c);
    const vertexEvaluations = analysis.rawVertices.map((pt, idx) => deepFreeze({
        point: region.vertices[idx],
        value: algToExactScalar(algFromRat(evalObj(pt[0], pt[1]))),
    }));
    // Check unboundedness along recession rays (or unconstrained R^2 when nonZeroHalfPlanes empty)
    let unboundedAbove = false;
    let unboundedBelow = false;
    if (analysis.nonZeroHalfPlanes.length === 0) {
        if (obj.a.num !== 0n || obj.b.num !== 0n) {
            unboundedAbove = true;
            unboundedBelow = true;
        }
    }
    else {
        for (const [dx, dy] of analysis.rawRays) {
            const rate = ratAdd(ratMul(obj.a, dx), ratMul(obj.b, dy));
            if (rate.num > 0n)
                unboundedAbove = true;
            if (rate.num < 0n)
                unboundedBelow = true;
        }
    }
    // Special case: parallel strip where objective normal is parallel to strip normal (no vertices, but finite min/max!)
    const solveParallelStripBound = (wantMax) => {
        const strip = analysis.parallelStripBounds;
        if (!strip)
            return null;
        // obj = k * (a0*x + b0*y) + c, where k = obj.a / a0 (or obj.b / b0)
        const k = strip.a0.num !== 0n ? ratDiv(obj.a, strip.a0) : ratDiv(obj.b, strip.b0);
        if (k.num === 0n) {
            return deepFreeze({
                kind: wantMax ? 'max' : 'min',
                value: algToExactScalar(algFromRat(obj.c)),
                attained: true,
                optimalVertices: [],
                hasMultipleOptimalSolutions: true,
            });
        }
        const useUpperT = (wantMax && k.num > 0n) || (!wantMax && k.num < 0n);
        const chosenT = useUpperT ? strip.tMax : strip.tMin;
        if (!chosenT)
            return null;
        const val = ratAdd(ratMul(k, chosenT.val), obj.c);
        return deepFreeze({
            kind: wantMax ? 'max' : 'min',
            value: algToExactScalar(algFromRat(val)),
            attained: !chosenT.strict,
            optimalVertices: [],
            hasMultipleOptimalSolutions: true,
        });
    };
    const buildOptimum = (wantMax) => {
        if (wantMax && unboundedAbove)
            return null;
        if (!wantMax && unboundedBelow)
            return null;
        if (analysis.rawVertices.length === 0) {
            if (analysis.parallelStripBounds)
                return solveParallelStripBound(wantMax);
            // Constant objective over R^2
            return deepFreeze({
                kind: wantMax ? 'max' : 'min',
                value: algToExactScalar(algFromRat(obj.c)),
                attained: true,
                optimalVertices: [],
                hasMultipleOptimalSolutions: true,
            });
        }
        let bestVal = null;
        let optIndices = [];
        for (let i = 0; i < analysis.rawVertices.length; i += 1) {
            const [vx, vy] = analysis.rawVertices[i];
            const val = evalObj(vx, vy);
            if (bestVal === null) {
                bestVal = val;
                optIndices = [i];
            }
            else {
                const cmp = ratCompare(val, bestVal);
                if ((wantMax && cmp > 0) || (!wantMax && cmp < 0)) {
                    bestVal = val;
                    optIndices = [i];
                }
                else if (cmp === 0) {
                    optIndices.push(i);
                }
            }
        }
        const optimalVertices = optIndices.map((idx) => region.vertices[idx]);
        const attained = optIndices.every((idx) => {
            const [vx, vy] = analysis.rawVertices[idx];
            return analysis.nonZeroHalfPlanes.every((hp) => pointSatisfiesRat(hp, vx, vy, true));
        });
        return deepFreeze({
            kind: wantMax ? 'max' : 'min',
            value: algToExactScalar(algFromRat(bestVal)),
            attained,
            optimalVertices,
            hasMultipleOptimalSolutions: optimalVertices.length > 1,
        });
    };
    const maxOpt = goal === 'max' || goal === 'both' ? buildOptimum(true) : null;
    const minOpt = goal === 'min' || goal === 'both' ? buildOptimum(false) : null;
    let status = 'optimal';
    if (goal === 'max' && unboundedAbove)
        status = 'unbounded';
    else if (goal === 'min' && unboundedBelow)
        status = 'unbounded';
    else if (goal === 'both' && unboundedAbove && unboundedBelow)
        status = 'unbounded';
    return deepFreeze({
        kind: 'linear-program-2d',
        variables: vars,
        objectiveExpr: obj.expr,
        objectiveLatex: obj.latex,
        status,
        feasibleRegion: region,
        vertexEvaluations,
        max: maxOpt,
        min: minOpt,
        unboundedAbove,
        unboundedBelow,
    });
}
