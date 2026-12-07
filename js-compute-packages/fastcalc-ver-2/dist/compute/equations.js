import { FastCalcError, FASTCALC_ERROR_CODES } from '../errors/index.js';
import { gcdBigInt, lcmBigInt, ratAbs, ratAdd, ratCompare, ratDiv, ratEquals, ratMul, ratNeg, ratNormalize, ratParse, ratSub, ratToNumber, ratToString, } from '../internal/math/index.js';
import { compileExpression, evaluateAst, extractVariables, getCallArgs, makeCallNode, parseExpression, } from '../internal/parser/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertPlainObject, checkAborted, rejectUnknownKeys, validateFinite, validateId, validateRange, } from '../internal/validation/index.js';
import { buildPolynomialEntity, combineLikeAdditiveTerms, expandToPolyMap, formatAstExpr, formatAstLatex, polyCoeffsAdd, polyCoeffsDiv, polyCoeffsGcd, polyCoeffsMul, polyMapToAst, simplifyAstNode, trimPolyCoeffs, } from './algebra.js';
import { evaluateExact, simplifyRadical } from './exact.js';
import { buildIntervalEntity, intersectIntervals, normalizeIntervals, } from './intervals.js';
export const DEFAULT_FALLBACK_RANGE = [-100, 100];
export const DEFAULT_TOLERANCE = 1e-8;
const MAX_CONSTRAINT_DEPTH = 4;
const MAX_SYSTEM_DEPTH = 3;
const RAT_ZERO = Object.freeze({ num: 0n, den: 1n });
const RAT_ONE = Object.freeze({ num: 1n, den: 1n });
export function ratToLatex(r) {
    const n = ratNormalize(r.num, r.den);
    if (n.den === 1n)
        return n.num.toString();
    const sign = n.num < 0n ? '-' : '';
    const absNum = n.num < 0n ? -n.num : n.num;
    return `${sign}\\frac{${absNum.toString()}}{${n.den.toString()}}`;
}
export function algFromRat(r) {
    return { kind: 'rat', r: ratNormalize(r.num, r.den) };
}
export function algFromQuad(p, q, m) {
    const pn = ratNormalize(p.num, p.den);
    const qn = ratNormalize(q.num, q.den);
    if (qn.num === 0n || m === 1n) {
        return algFromRat(m === 1n ? ratAdd(pn, qn) : pn);
    }
    return { kind: 'quad', p: pn, q: qn, m };
}
export function algFromNumber(v) {
    const clean = Math.abs(v) < 1e-12 ? 0 : Number(v.toFixed(10));
    const s = String(clean);
    return { kind: 'expr', exact: s, latex: s, value: clean, isExact: false };
}
export function algValue(s) {
    switch (s.kind) {
        case 'rat':
            return ratToNumber(s.r);
        case 'quad':
            return ratToNumber(s.p) + ratToNumber(s.q) * Math.sqrt(Number(s.m));
        case 'expr':
            return s.value;
    }
}
function formatQuadScalar(p, q, m) {
    const qAbs = ratAbs(q);
    const qSignNeg = q.num < 0n;
    if (p.num === 0n) {
        const sign = qSignNeg ? '-' : '';
        if (qAbs.den === 1n) {
            if (qAbs.num === 1n) {
                return { exact: `${sign}sqrt(${m.toString()})`, latex: `${sign}\\sqrt{${m.toString()}}` };
            }
            return {
                exact: `${sign}${qAbs.num.toString()}*sqrt(${m.toString()})`,
                latex: `${sign}${qAbs.num.toString()}\\sqrt{${m.toString()}}`,
            };
        }
        const coefPrefix = qAbs.num === 1n ? '' : `${qAbs.num.toString()}`;
        const exactPrefix = qAbs.num === 1n ? '' : `${qAbs.num.toString()}*`;
        return {
            exact: `${sign}${exactPrefix}sqrt(${m.toString()})/${qAbs.den.toString()}`,
            latex: `${sign}\\frac{${coefPrefix}\\sqrt{${m.toString()}}}{${qAbs.den.toString()}}`,
        };
    }
    const den = lcmBigInt(p.den, q.den);
    const pNum = p.num * (den / p.den);
    const qNum = q.num * (den / q.den);
    const absQNum = qNum < 0n ? -qNum : qNum;
    const opStr = qNum < 0n ? ' - ' : ' + ';
    const qPartExact = absQNum === 1n ? `sqrt(${m.toString()})` : `${absQNum.toString()}*sqrt(${m.toString()})`;
    const qPartLatex = absQNum === 1n ? `\\sqrt{${m.toString()}}` : `${absQNum.toString()}\\sqrt{${m.toString()}}`;
    const numExact = `${pNum.toString()}${opStr}${qPartExact}`;
    const numLatex = `${pNum.toString()}${opStr}${qPartLatex}`;
    if (den === 1n) {
        return { exact: numExact, latex: numLatex };
    }
    return {
        exact: `(${numExact})/${den.toString()}`,
        latex: `\\frac{${numLatex}}{${den.toString()}}`,
    };
}
export function algToExactScalar(s) {
    switch (s.kind) {
        case 'rat': {
            const n = ratNormalize(s.r.num, s.r.den);
            return deepFreeze({
                exact: ratToString(n),
                latex: ratToLatex(n),
                value: ratToNumber(n),
                rat: n,
                isExact: true,
            });
        }
        case 'quad': {
            const fmt = formatQuadScalar(s.p, s.q, s.m);
            return deepFreeze({
                exact: fmt.exact,
                latex: fmt.latex,
                value: algValue(s),
                rat: null,
                isExact: true,
            });
        }
        case 'expr':
            return deepFreeze({
                exact: s.exact,
                latex: s.latex,
                value: s.value,
                rat: null,
                isExact: s.isExact,
            });
    }
}
export function algSign(s) {
    if (s.kind === 'rat') {
        return s.r.num === 0n ? 0 : s.r.num > 0n ? 1 : -1;
    }
    if (s.kind === 'quad') {
        const { p, q, m } = s;
        if (p.num === 0n)
            return q.num > 0n ? 1 : -1;
        if (p.num > 0n && q.num > 0n)
            return 1;
        if (p.num < 0n && q.num < 0n)
            return -1;
        const p2 = ratMul(p, p);
        const q2m = ratMul(ratMul(q, q), { num: m, den: 1n });
        const cmp = ratCompare(p2, q2m);
        if (cmp === 0)
            return 0;
        if (p.num > 0n)
            return cmp > 0 ? 1 : -1;
        return cmp > 0 ? -1 : 1;
    }
    if (Math.abs(s.value) <= 1e-12)
        return 0;
    return s.value > 0 ? 1 : -1;
}
export function algNeg(s) {
    if (s.kind === 'rat')
        return algFromRat(ratNeg(s.r));
    if (s.kind === 'quad')
        return algFromQuad(ratNeg(s.p), ratNeg(s.q), s.m);
    const negExpr = s.exact.startsWith('-') ? s.exact.slice(1) : `-(${s.exact})`;
    const negLatex = s.latex.startsWith('-') ? s.latex.slice(1) : `-${s.latex}`;
    return { kind: 'expr', exact: negExpr, latex: negLatex, value: -s.value, isExact: s.isExact };
}
export function algAdd(a, b) {
    if (a.kind === 'rat' && b.kind === 'rat') {
        return algFromRat(ratAdd(a.r, b.r));
    }
    if (a.kind === 'rat' && b.kind === 'quad') {
        return algFromQuad(ratAdd(a.r, b.p), b.q, b.m);
    }
    if (a.kind === 'quad' && b.kind === 'rat') {
        return algFromQuad(ratAdd(a.p, b.r), a.q, a.m);
    }
    if (a.kind === 'quad' && b.kind === 'quad' && a.m === b.m) {
        return algFromQuad(ratAdd(a.p, b.p), ratAdd(a.q, b.q), a.m);
    }
    return null;
}
export function algSub(a, b) {
    return algAdd(a, algNeg(b));
}
export function algMul(a, b) {
    if (a.kind === 'rat' && b.kind === 'rat') {
        return algFromRat(ratMul(a.r, b.r));
    }
    if (a.kind === 'rat' && b.kind === 'quad') {
        return algFromQuad(ratMul(a.r, b.p), ratMul(a.r, b.q), b.m);
    }
    if (a.kind === 'quad' && b.kind === 'rat') {
        return algFromQuad(ratMul(a.p, b.r), ratMul(a.q, b.r), a.m);
    }
    if (a.kind === 'quad' && b.kind === 'quad' && a.m === b.m) {
        const pNew = ratAdd(ratMul(a.p, b.p), ratMul(ratMul(a.q, b.q), { num: a.m, den: 1n }));
        const qNew = ratAdd(ratMul(a.p, b.q), ratMul(a.q, b.p));
        return algFromQuad(pNew, qNew, a.m);
    }
    return null;
}
export function algDivRat(a, d) {
    if (d.num === 0n)
        return null;
    if (a.kind === 'rat')
        return algFromRat(ratDiv(a.r, d));
    if (a.kind === 'quad')
        return algFromQuad(ratDiv(a.p, d), ratDiv(a.q, d), a.m);
    return null;
}
export function algCompare(a, b) {
    const diff = algSub(a, b);
    if (diff)
        return algSign(diff);
    const va = algValue(a);
    const vb = algValue(b);
    if (a.kind !== 'expr' && b.kind !== 'expr') {
        // Distinct square-free surds m1 != m2 cannot be equal unless both irrational parts are 0
        return va < vb ? -1 : 1;
    }
    if (Math.abs(va - vb) <= 1e-10)
        return 0;
    return va < vb ? -1 : 1;
}
export function dedupeSortAlgScalars(list) {
    const sorted = [...list].sort(algCompare);
    const out = [];
    for (const item of sorted) {
        const prev = out[out.length - 1];
        if (!prev || algCompare(prev, item) !== 0) {
            out.push(item);
        }
    }
    return out;
}
export function algEvalPoly(coeffs, x) {
    if (coeffs.length === 0)
        return algFromRat(RAT_ZERO);
    let acc = algFromRat(coeffs[coeffs.length - 1]);
    for (let i = coeffs.length - 2; i >= 0; i -= 1) {
        const prod = algMul(acc, x);
        if (!prod)
            return null;
        const sum = algAdd(prod, algFromRat(coeffs[i]));
        if (!sum)
            return null;
        acc = sum;
    }
    return acc;
}
function bigintSqrtExact(n) {
    if (n < 0n)
        return null;
    if (n < 2n)
        return n;
    let x = n;
    let y = (x + 1n) >> 1n;
    while (y < x) {
        x = y;
        y = (x + n / x) >> 1n;
    }
    return x * x === n ? x : null;
}
function ratSqrtExact(r) {
    const n = ratNormalize(r.num, r.den);
    if (n.num < 0n)
        return null;
    const sn = bigintSqrtExact(n.num);
    const sd = bigintSqrtExact(n.den);
    if (sn === null || sd === null)
        return null;
    return ratNormalize(sn, sd);
}
export function sqrtOfAlgScalar(s) {
    const sign = algSign(s);
    if (sign < 0)
        return null;
    if (sign === 0)
        return algFromRat(RAT_ZERO);
    if (s.kind === 'rat') {
        const rad = simplifyRadical(s.r, { index: 2 });
        return algFromQuad(RAT_ZERO, rad.coeff, rad.radicand);
    }
    if (s.kind === 'quad') {
        // Check simple quadratic denesting: sqrt(p + q*sqrt(m)) = sqrt(u) + sign(q)*sqrt(v) when p^2 - q^2*m = w^2
        const disc = ratSub(ratMul(s.p, s.p), ratMul(ratMul(s.q, s.q), { num: s.m, den: 1n }));
        const w = ratSqrtExact(disc);
        if (w !== null) {
            const two = { num: 2n, den: 1n };
            const u = ratDiv(ratAdd(s.p, w), two);
            const v = ratDiv(ratSub(s.p, w), two);
            if (u.num >= 0n && v.num >= 0n) {
                const ru = simplifyRadical(u, { index: 2 });
                const rv = simplifyRadical(v, { index: 2 });
                const sqU = algFromQuad(RAT_ZERO, ru.coeff, ru.radicand);
                const sqV = algFromQuad(RAT_ZERO, rv.coeff, rv.radicand);
                const combined = s.q.num < 0n ? algSub(sqU, sqV) : algAdd(sqU, sqV);
                if (combined)
                    return combined;
            }
        }
        const fmt = formatQuadScalar(s.p, s.q, s.m);
        const val = Math.sqrt(algValue(s));
        return {
            kind: 'expr',
            exact: `sqrt(${fmt.exact})`,
            latex: `\\sqrt{${fmt.latex}}`,
            value: val,
            isExact: true,
        };
    }
    const val = Math.sqrt(s.value);
    return {
        kind: 'expr',
        exact: `sqrt(${s.exact})`,
        latex: `\\sqrt{${s.latex}}`,
        value: val,
        isExact: s.isExact,
    };
}
// ============================================================================
// AST Helpers: Evaluation, Rational Function Conversion, Substitution
// ============================================================================
export function findSingleVar(asts, explicitVar, operation = 'solveEquation') {
    if (explicitVar !== undefined) {
        return validateId(explicitVar, operation);
    }
    const found = new Set();
    for (const a of asts) {
        for (const v of extractVariables(a))
            found.add(v);
    }
    if (found.size === 0)
        return 'x';
    if (found.size === 1)
        return [...found][0];
    if (found.has('x'))
        return 'x';
    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, `Expression contains multiple variables (${[...found].join(', ')}); pass options.variable explicitly.`);
}
export function substituteAstVar(node, varName, replacement) {
    switch (node.kind) {
        case 'number':
            return node;
        case 'ident':
            return node.name === varName ? replacement : node;
        case 'unary':
            return { kind: 'unary', op: node.op, arg: substituteAstVar(node.arg, varName, replacement) };
        case 'call':
            return makeCallNode(node.name, getCallArgs(node).map((a) => substituteAstVar(a, varName, replacement)));
        case 'binary':
            return {
                kind: 'binary',
                op: node.op,
                left: substituteAstVar(node.left, varName, replacement),
                right: substituteAstVar(node.right, varName, replacement),
            };
    }
}
export class NonAlgebraicSignal {
}
export function toRationalPoly(node, varName, operation) {
    switch (node.kind) {
        case 'number':
            return { num: trimPolyCoeffs([ratParse(node.value)]), den: [RAT_ONE] };
        case 'ident':
            if (node.name === varName) {
                return { num: [RAT_ZERO, RAT_ONE], den: [RAT_ONE] };
            }
            throw new NonAlgebraicSignal();
        case 'unary': {
            const inner = toRationalPoly(node.arg, varName, operation);
            if (node.op === '+')
                return inner;
            return { num: inner.num.map(ratNeg), den: inner.den };
        }
        case 'call': {
            if (extractVariables(node).length === 0) {
                const res = evaluateExact(node, {});
                if (res.isExact && res.rat) {
                    return { num: trimPolyCoeffs([res.rat]), den: [RAT_ONE] };
                }
            }
            throw new NonAlgebraicSignal();
        }
        case 'binary': {
            const l = toRationalPoly(node.left, varName, operation);
            const r = toRationalPoly(node.right, varName, operation);
            if (node.op === '+' || node.op === '-') {
                const gDen = polyCoeffsGcd(l.den, r.den);
                const d1 = gDen.length > 1 ? polyCoeffsDiv(l.den, gDen, operation).quotient : l.den;
                const d2 = gDen.length > 1 ? polyCoeffsDiv(r.den, gDen, operation).quotient : r.den;
                const num = polyCoeffsAdd(polyCoeffsMul(l.num, d2), polyCoeffsMul(r.num, d1), node.op === '+' ? 1 : -1);
                const den = polyCoeffsMul(l.den, d2);
                return { num, den: num.length === 0 ? [RAT_ONE] : den };
            }
            if (node.op === '*') {
                const num = polyCoeffsMul(l.num, r.num);
                const den = polyCoeffsMul(l.den, r.den);
                if (num.length === 0)
                    return { num: [], den: [RAT_ONE] };
                const g = polyCoeffsGcd(num, den);
                if (g.length > 1) {
                    return {
                        num: polyCoeffsDiv(num, g, operation).quotient,
                        den: polyCoeffsDiv(den, g, operation).quotient,
                    };
                }
                return { num, den };
            }
            if (node.op === '/') {
                if (r.num.length === 0) {
                    throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, operation, 'Division by zero polynomial in equation.', { reason: 'division-by-zero' });
                }
                const num = polyCoeffsMul(l.num, r.den);
                const den = polyCoeffsMul(l.den, r.num);
                if (num.length === 0)
                    return { num: [], den: [RAT_ONE] };
                const g = polyCoeffsGcd(num, den);
                if (g.length > 1) {
                    return {
                        num: polyCoeffsDiv(num, g, operation).quotient,
                        den: polyCoeffsDiv(den, g, operation).quotient,
                    };
                }
                return { num, den };
            }
            // '^'
            if (r.den.length !== 1 || r.num.length > 1) {
                throw new NonAlgebraicSignal();
            }
            const expRat = ratDiv(r.num[0] ?? RAT_ZERO, r.den[0]);
            if (expRat.den !== 1n) {
                throw new NonAlgebraicSignal();
            }
            const e = Number(expRat.num);
            if (!Number.isSafeInteger(e) || Math.abs(e) > 20) {
                throw new NonAlgebraicSignal();
            }
            if (e === 0)
                return { num: [RAT_ONE], den: [RAT_ONE] };
            const absE = Math.abs(e);
            let baseNum = e > 0 ? l.num : l.den;
            let baseDen = e > 0 ? l.den : l.num;
            if (baseDen.length === 0) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, operation, 'Zero polynomial raised to a negative power.', { reason: 'division-by-zero' });
            }
            let numPow = [RAT_ONE];
            let denPow = [RAT_ONE];
            for (let i = 0; i < absE; i += 1) {
                numPow = polyCoeffsMul(numPow, baseNum);
                denPow = polyCoeffsMul(denPow, baseDen);
            }
            return { num: numPow, den: denPow };
        }
    }
}
function containsCallOrNonPoly(node, fnName) {
    switch (node.kind) {
        case 'number':
        case 'ident':
            return false;
        case 'unary':
            return containsCallOrNonPoly(node.arg, fnName);
        case 'binary':
            return containsCallOrNonPoly(node.left, fnName) || containsCallOrNonPoly(node.right, fnName);
        case 'call': {
            const args = getCallArgs(node);
            if (!fnName)
                return true;
            return node.name === fnName || args.some((a) => containsCallOrNonPoly(a, fnName));
        }
    }
}
function collectCalls(node, fnName, out = []) {
    switch (node.kind) {
        case 'number':
        case 'ident':
            return out;
        case 'unary':
            return collectCalls(node.arg, fnName, out);
        case 'binary':
            collectCalls(node.left, fnName, out);
            collectCalls(node.right, fnName, out);
            return out;
        case 'call':
            if (node.name === fnName)
                out.push(node);
            for (const a of getCallArgs(node))
                collectCalls(a, fnName, out);
            return out;
    }
}
function astSignature(node) {
    switch (node.kind) {
        case 'number':
            return `#${node.value}`;
        case 'ident':
            return `$${node.name}`;
        case 'unary':
            return `(${node.op}${astSignature(node.arg)})`;
        case 'call':
            return `${node.name}(${getCallArgs(node).map(astSignature).join(',')})`;
        case 'binary':
            return `(${astSignature(node.left)}${node.op}${astSignature(node.right)})`;
    }
}
function replaceSubAst(node, targetSig, replacement) {
    if (astSignature(node) === targetSig)
        return replacement;
    switch (node.kind) {
        case 'number':
        case 'ident':
            return node;
        case 'unary':
            return { kind: 'unary', op: node.op, arg: replaceSubAst(node.arg, targetSig, replacement) };
        case 'call':
            return makeCallNode(node.name, getCallArgs(node).map((a) => replaceSubAst(a, targetSig, replacement)));
        case 'binary':
            return {
                kind: 'binary',
                op: node.op,
                left: replaceSubAst(node.left, targetSig, replacement),
                right: replaceSubAst(node.right, targetSig, replacement),
            };
    }
}
export function evalAstWithAlg(node, varName, x, tol = 1e-8) {
    const ex = algToExactScalar(x);
    if (ex.rat !== null) {
        try {
            const res = evaluateExact(node, { [varName]: ex.rat });
            if (res.value === null || !Number.isFinite(res.value)) {
                return { ok: false, value: Number.NaN, exactZero: false };
            }
            if (res.isExact && res.rat !== null) {
                return { ok: true, value: res.value, exactZero: res.rat.num === 0n };
            }
            return { ok: true, value: res.value, exactZero: Math.abs(res.value) <= tol ? null : false };
        }
        catch {
            return { ok: false, value: Number.NaN, exactZero: false };
        }
    }
    const v = evaluateAst(node, { [varName]: ex.value });
    if (!Number.isFinite(v))
        return { ok: false, value: Number.NaN, exactZero: false };
    return { ok: true, value: v, exactZero: Math.abs(v) <= tol ? null : false };
}
export function evalExprStringWithAlg(node, varName, x, tol = 1e-8) {
    const res = evalAstWithAlg(node, varName, x, tol);
    if (!res.ok)
        return false;
    if (res.exactZero !== null)
        return res.exactZero;
    return Math.abs(res.value) <= tol;
}
// ============================================================================
// Domain Constraints (ĐKXĐ) Extractor
// ============================================================================
function domainExcludePoints(domain, excluded) {
    if (excluded.length === 0)
        return domain;
    const epsIntervals = excluded.map((v) => ({ start: v, end: v, startOpen: false, endOpen: false }));
    const sorted = [...domain.intervals];
    // Subtract singletons from intervals cleanly
    let cur = sorted;
    for (const pt of epsIntervals) {
        const next = [];
        for (const iv of cur) {
            if (pt.start < iv.start || pt.start > iv.end) {
                next.push(iv);
            }
            else if (pt.start === iv.start) {
                if (iv.end > iv.start) {
                    next.push({ start: iv.start, end: iv.end, startOpen: true, endOpen: iv.endOpen });
                }
            }
            else if (pt.start === iv.end) {
                next.push({ start: iv.start, end: iv.end, startOpen: iv.startOpen, endOpen: true });
            }
            else {
                next.push({ start: iv.start, end: pt.start, startOpen: iv.startOpen, endOpen: true });
                next.push({ start: pt.start, end: iv.end, startOpen: true, endOpen: iv.endOpen });
            }
        }
        cur = next;
    }
    return buildIntervalEntity(normalizeIntervals(cur, 'domainExcludePoints'), {}, 'domainExcludePoints');
}
export function collectDomainConstraints(asts, varName, operation, depth) {
    let domain = buildIntervalEntity([{ start: -Infinity, end: Infinity, startOpen: true, endOpen: true }], {}, operation);
    const excluded = [];
    if (depth > MAX_CONSTRAINT_DEPTH) {
        return { domain, excludedValues: excluded };
    }
    const denominators = [];
    const notOneBaseExprs = [];
    const nonNegativeExprs = [];
    const positiveExprs = [];
    let hasConstantInvalidDomain = false;
    const walk = (n) => {
        switch (n.kind) {
            case 'number':
            case 'ident':
                return;
            case 'unary':
                walk(n.arg);
                return;
            case 'binary':
                walk(n.left);
                walk(n.right);
                if (n.op === '/') {
                    denominators.push(n.right);
                }
                else if (n.op === '^') {
                    const leftHasVar = extractVariables(n.left).includes(varName);
                    const rightHasVar = extractVariables(n.right).includes(varName);
                    if (leftHasVar && !rightHasVar) {
                        try {
                            const expEv = evaluateExact(n.right, {});
                            if (expEv.isExact && expEv.rat) {
                                if (expEv.rat.den % 2n === 0n) {
                                    if (expEv.rat.num > 0n)
                                        nonNegativeExprs.push(n.left);
                                    else if (expEv.rat.num < 0n)
                                        positiveExprs.push(n.left);
                                }
                                else if (expEv.rat.num < 0n) {
                                    denominators.push(n.left);
                                }
                            }
                            else if (expEv.value !== null && Number.isFinite(expEv.value)) {
                                positiveExprs.push(n.left);
                            }
                        }
                        catch {
                            if (n.right.kind === 'unary' && n.right.op === '-') {
                                denominators.push(n.left);
                            }
                        }
                    }
                }
                return;
            case 'call': {
                const callArgs = getCallArgs(n);
                for (const a of callArgs)
                    walk(a);
                if (n.name === 'sqrt') {
                    nonNegativeExprs.push(n.arg);
                }
                else if (n.name === 'ln' || n.name === 'log' || n.name === 'log2') {
                    positiveExprs.push(n.arg);
                }
                else if (n.name === 'logBase' && callArgs.length === 2) {
                    const baseNode = callArgs[0];
                    const argNode = callArgs[1];
                    positiveExprs.push(argNode);
                    if (extractVariables(baseNode).includes(varName)) {
                        positiveExprs.push(baseNode);
                        notOneBaseExprs.push({
                            kind: 'binary',
                            op: '-',
                            left: baseNode,
                            right: { kind: 'number', value: 1 },
                        });
                    }
                    else {
                        try {
                            const bv = evaluateAst(baseNode, {});
                            if (!Number.isFinite(bv) || bv <= 0 || Math.abs(bv - 1) <= 1e-12) {
                                hasConstantInvalidDomain = true;
                            }
                        }
                        catch {
                            hasConstantInvalidDomain = true;
                        }
                    }
                }
                else if (n.name === 'asin' || n.name === 'acos') {
                    nonNegativeExprs.push({ kind: 'binary', op: '+', left: n.arg, right: { kind: 'number', value: 1 } });
                    nonNegativeExprs.push({ kind: 'binary', op: '-', left: { kind: 'number', value: 1 }, right: n.arg });
                }
                return;
            }
        }
    };
    for (const ast of asts)
        walk(ast);
    if (hasConstantInvalidDomain) {
        return { domain: buildIntervalEntity([], {}, operation), excludedValues: [] };
    }
    for (const den of denominators) {
        const vars = extractVariables(den);
        if (!vars.includes(varName)) {
            const ev = evaluateExact(den, {});
            if (ev.value === 0) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, operation, 'Division by zero constant in expression.', { reason: 'division-by-zero' });
            }
            continue;
        }
        const solved = solveEquationAst(den, { kind: 'number', value: 0 }, varName, DEFAULT_FALLBACK_RANGE, DEFAULT_TOLERANCE, undefined, operation, depth + 1);
        if (solved.status === 'infinite') {
            throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, operation, 'Denominator is identically zero.', { reason: 'division-by-zero' });
        }
        for (const s of solved.algSolutions) {
            excluded.push(s);
        }
    }
    for (const notOneExpr of notOneBaseExprs) {
        const solved = solveEquationAst(notOneExpr, { kind: 'number', value: 0 }, varName, DEFAULT_FALLBACK_RANGE, DEFAULT_TOLERANCE, undefined, operation, depth + 1);
        if (solved.status === 'infinite') {
            return { domain: buildIntervalEntity([], {}, operation), excludedValues: [] };
        }
        for (const s of solved.algSolutions) {
            excluded.push(s);
        }
    }
    const dedupedExcluded = dedupeSortAlgScalars(excluded);
    domain = domainExcludePoints(domain, dedupedExcluded.map(algValue));
    for (const expr of nonNegativeExprs) {
        if (!extractVariables(expr).includes(varName)) {
            const ev = evaluateAst(expr, {});
            if (!Number.isFinite(ev) || ev < -1e-12) {
                domain = buildIntervalEntity([], {}, operation);
            }
            continue;
        }
        const ineq = solveSingleInequalityAst(expr, '>=', { kind: 'number', value: 0 }, varName, DEFAULT_FALLBACK_RANGE, undefined, operation, depth + 1);
        domain = buildIntervalEntity(intersectIntervals(domain.intervals, ineq.solutionSet.intervals), {}, operation);
    }
    for (const expr of positiveExprs) {
        if (!extractVariables(expr).includes(varName)) {
            const ev = evaluateAst(expr, {});
            if (!Number.isFinite(ev) || ev <= 0) {
                domain = buildIntervalEntity([], {}, operation);
            }
            continue;
        }
        const ineq = solveSingleInequalityAst(expr, '>', { kind: 'number', value: 0 }, varName, DEFAULT_FALLBACK_RANGE, undefined, operation, depth + 1);
        domain = buildIntervalEntity(intersectIntervals(domain.intervals, ineq.solutionSet.intervals), {}, operation);
    }
    return { domain, excludedValues: dedupedExcluded };
}
let registeredExpLogHook = null;
export function registerExpLogEquationHook(hook) {
    registeredExpLogHook = hook;
}
function solveQuadraticIntegerCoeffs(A, B, C) {
    // Normalize A > 0
    const a = A < 0n ? -A : A;
    const b = A < 0n ? -B : B;
    const c = A < 0n ? -C : C;
    const D = b * b - 4n * a * c;
    const discRat = ratNormalize(D, 1n);
    if (D < 0n) {
        return { discriminant: discRat, roots: [] };
    }
    if (D === 0n) {
        return { discriminant: discRat, roots: [algFromRat(ratNormalize(-b, 2n * a))] };
    }
    const rad = simplifyRadical(D, { index: 2 });
    if (rad.isRational) {
        const k = rad.coeff.num;
        const r1 = ratNormalize(-b - k, 2n * a);
        const r2 = ratNormalize(-b + k, 2n * a);
        return { discriminant: discRat, roots: dedupeSortAlgScalars([algFromRat(r1), algFromRat(r2)]) };
    }
    const p = ratNormalize(-b, 2n * a);
    const q = ratDiv(rad.coeff, { num: 2n * a, den: 1n });
    const r1 = algFromQuad(p, ratNeg(q), rad.radicand);
    const r2 = algFromQuad(p, q, rad.radicand);
    return { discriminant: discRat, roots: dedupeSortAlgScalars([r1, r2]) };
}
export function solveQuadraticRatCoeffs(c0, c1, c2) {
    // c2*x^2 + c1*x + c0 = 0
    const discRat = ratSub(ratMul(c1, c1), ratMul({ num: 4n, den: 1n }, ratMul(c2, c0)));
    const discriminant = algToExactScalar(algFromRat(discRat));
    const sumRat = ratNeg(ratDiv(c1, c2));
    const prodRat = ratDiv(c0, c2);
    let signAnalysis;
    if (discRat.num < 0n) {
        signAnalysis = 'complex-roots';
    }
    else if (prodRat.num < 0n) {
        signAnalysis = 'opposite-signs';
    }
    else if (prodRat.num === 0n) {
        if (sumRat.num > 0n)
            signAnalysis = 'one-zero-one-positive';
        else if (sumRat.num < 0n)
            signAnalysis = 'one-zero-one-negative';
        else
            signAnalysis = 'both-zero';
    }
    else {
        signAnalysis = sumRat.num > 0n ? 'both-positive' : 'both-negative';
    }
    const vieta = deepFreeze({
        sumOfRoots: algToExactScalar(algFromRat(sumRat)),
        productOfRoots: algToExactScalar(algFromRat(prodRat)),
        signAnalysis,
    });
    const commonDen = lcmBigInt(lcmBigInt(c0.den, c1.den), c2.den);
    const A = (c2.num * commonDen) / c2.den;
    const B = (c1.num * commonDen) / c1.den;
    const C = (c0.num * commonDen) / c0.den;
    const { roots } = solveQuadraticIntegerCoeffs(A, B, C);
    return { discriminant, vieta, roots };
}
function findRealNumericRootsOfPoly(coeffs, tol = 1e-9) {
    const trimmed = trimPolyCoeffs(coeffs);
    if (trimmed.length <= 1)
        return [];
    const lead = Math.abs(ratToNumber(trimmed[trimmed.length - 1]));
    let maxOther = 0;
    for (let i = 0; i < trimmed.length - 1; i += 1) {
        maxOther = Math.max(maxOther, Math.abs(ratToNumber(trimmed[i])));
    }
    const bound = Math.min(1e6, 1 + maxOther / (lead || 1));
    const fn = (x) => {
        let acc = 0;
        for (let i = trimmed.length - 1; i >= 0; i -= 1) {
            acc = acc * x + ratToNumber(trimmed[i]);
        }
        return acc;
    };
    const samples = 800;
    const step = (2 * bound) / samples;
    const roots = [];
    let prevX = -bound;
    let prevY = fn(prevX);
    const pushRoot = (r) => {
        const clean = Math.abs(r) < 1e-11 ? 0 : r;
        if (roots.every((ex) => Math.abs(ex - clean) > 1e-6)) {
            roots.push(clean);
        }
    };
    if (Math.abs(prevY) <= tol)
        pushRoot(prevX);
    for (let i = 1; i <= samples; i += 1) {
        const x = i === samples ? bound : -bound + i * step;
        const y = fn(x);
        if (Math.abs(y) <= tol) {
            pushRoot(x);
        }
        else if (prevY * y < 0) {
            let lo = prevX;
            let hi = x;
            let flo = prevY;
            for (let k = 0; k < 80; k += 1) {
                const mid = 0.5 * (lo + hi);
                const fmid = fn(mid);
                if (Math.abs(fmid) <= tol || Math.abs(hi - lo) * 0.5 <= tol) {
                    lo = mid;
                    hi = mid;
                    break;
                }
                if (flo * fmid <= 0) {
                    hi = mid;
                }
                else {
                    lo = mid;
                    flo = fmid;
                }
            }
            pushRoot(0.5 * (lo + hi));
        }
        prevX = x;
        prevY = y;
    }
    return roots.sort((a, b) => a - b);
}
function positiveDivisorsSmall(nAbs) {
    if (nAbs === 0n)
        return [1n];
    if (nAbs > 1000000000n)
        return [1n, nAbs];
    const small = [];
    const large = [];
    for (let d = 1n; d * d <= nAbs; d += 1n) {
        if (nAbs % d === 0n) {
            small.push(d);
            const q = nAbs / d;
            if (q !== d)
                large.push(q);
        }
    }
    large.reverse();
    return [...small, ...large];
}
export function solvePolyCoeffsExact(rawCoeffs, operation) {
    const coeffs = trimPolyCoeffs(rawCoeffs);
    if (coeffs.length === 0) {
        return {
            equationType: 'constant',
            status: 'infinite',
            algSolutions: [],
            algExtraneous: [],
            solutionIntervals: [{ start: -Infinity, end: Infinity, startOpen: true, endOpen: true }],
        };
    }
    const deg = coeffs.length - 1;
    if (deg === 0) {
        return {
            equationType: 'constant',
            status: 'none',
            algSolutions: [],
            algExtraneous: [],
        };
    }
    if (deg === 1) {
        const root = ratNeg(ratDiv(coeffs[0], coeffs[1]));
        return {
            equationType: 'linear',
            status: 'finite',
            algSolutions: [algFromRat(root)],
            algExtraneous: [],
        };
    }
    if (deg === 2) {
        const { discriminant, vieta, roots } = solveQuadraticRatCoeffs(coeffs[0], coeffs[1], coeffs[2]);
        return {
            equationType: 'quadratic',
            status: roots.length > 0 ? 'finite' : 'none',
            algSolutions: roots,
            algExtraneous: [],
            discriminant,
            vieta,
        };
    }
    if (deg === 4 && coeffs[1].num === 0n && coeffs[3].num === 0n) {
        // Biquadratic a*x^4 + b*x^2 + c = 0
        const { discriminant, roots: tRoots } = solveQuadraticRatCoeffs(coeffs[0], coeffs[2], coeffs[4]);
        const xRoots = [];
        for (const t of tRoots) {
            const sign = algSign(t);
            if (sign === 0) {
                xRoots.push(algFromRat(RAT_ZERO));
            }
            else if (sign > 0) {
                const sq = sqrtOfAlgScalar(t);
                if (sq) {
                    xRoots.push(algNeg(sq), sq);
                }
            }
        }
        const finalRoots = dedupeSortAlgScalars(xRoots);
        return {
            equationType: 'biquadratic',
            status: finalRoots.length > 0 ? 'finite' : 'none',
            algSolutions: finalRoots,
            algExtraneous: [],
            discriminant,
        };
    }
    // General degree >= 3: factor out rational roots first, then check remaining quadratic
    const found = [];
    let working = [...coeffs];
    while (working.length > 1 && working[0].num === 0n) {
        found.push(algFromRat(RAT_ZERO));
        working = working.slice(1);
    }
    if (working.length > 1) {
        let commonDen = 1n;
        for (const c of working)
            commonDen = lcmBigInt(commonDen, c.den);
        const intC = working.map((c) => (c.num * commonDen) / c.den);
        const a0 = intC[0];
        const an = intC[intC.length - 1];
        const pDivs = positiveDivisorsSmall(a0 < 0n ? -a0 : a0);
        const qDivs = positiveDivisorsSmall(an < 0n ? -an : an);
        for (const p of pDivs) {
            for (const q of qDivs) {
                if (working.length <= 2)
                    break;
                if (gcdBigInt(p, q) !== 1n)
                    continue;
                for (const sgn of [1n, -1n]) {
                    const cand = ratNormalize(sgn * p, q);
                    while (working.length > 1) {
                        let horner = RAT_ZERO;
                        for (let i = working.length - 1; i >= 0; i -= 1) {
                            horner = ratAdd(ratMul(horner, cand), working[i]);
                        }
                        if (horner.num !== 0n)
                            break;
                        found.push(algFromRat(cand));
                        working = [...polyCoeffsDiv(working, [ratNeg(cand), RAT_ONE], operation).quotient];
                    }
                }
            }
        }
    }
    if (working.length === 2) {
        found.push(algFromRat(ratNeg(ratDiv(working[0], working[1]))));
    }
    else if (working.length === 3) {
        const { roots } = solveQuadraticRatCoeffs(working[0], working[1], working[2]);
        found.push(...roots);
    }
    else if (working.length > 3) {
        const numRoots = findRealNumericRootsOfPoly(working);
        for (const nr of numRoots) {
            found.push(algFromNumber(nr));
        }
    }
    const deduped = dedupeSortAlgScalars(found);
    return {
        equationType: 'polynomial',
        status: deduped.length > 0 ? 'finite' : 'none',
        algSolutions: deduped,
        algExtraneous: [],
    };
}
// ============================================================================
// Product, Absolute, Radical & General Equation Solver
// ============================================================================
function flattenProductFactors(node) {
    if (node.kind === 'binary' && node.op === '*') {
        return [...flattenProductFactors(node.left), ...flattenProductFactors(node.right)];
    }
    if (node.kind === 'unary' && node.op === '-') {
        return flattenProductFactors(node.arg);
    }
    return [node];
}
function reduceEvenPowersOfRadical(poly, radKey, radContentAst, atomRegistry) {
    // Replace radKey^2 -> radContentAst inside PolyMap by splitting even/odd powers of radKey
    const contentPoly = expandToPolyMap(radContentAst, atomRegistry);
    let out = new Map();
    const addScaledTerm = (coeff, factors, extraPoly) => {
        for (const et of extraPoly.values()) {
            const nc = ratMul(coeff, et.coeff);
            if (nc.num === 0n)
                continue;
            const merged = { ...factors };
            for (const [k, e] of Object.entries(et.factors)) {
                merged[k] = (merged[k] ?? 0) + e;
            }
            const mKey = Object.keys(merged).sort().map((k) => `${k}^${merged[k]}`).join('*');
            const prev = out.get(mKey);
            if (!prev)
                out.set(mKey, { coeff: nc, factors: merged });
            else {
                const sum = ratAdd(prev.coeff, nc);
                if (sum.num === 0n)
                    out.delete(mKey);
                else
                    out.set(mKey, { coeff: sum, factors: prev.factors });
            }
        }
    };
    const powPoly = (base, exp) => {
        let acc = new Map([['', { coeff: RAT_ONE, factors: {} }]]);
        for (let i = 0; i < exp; i += 1) {
            const next = new Map();
            for (const ta of acc.values()) {
                for (const tb of base.values()) {
                    const nc = ratMul(ta.coeff, tb.coeff);
                    const merged = { ...ta.factors };
                    for (const [k, e] of Object.entries(tb.factors))
                        merged[k] = (merged[k] ?? 0) + e;
                    const mKey = Object.keys(merged).sort().map((k) => `${k}^${merged[k]}`).join('*');
                    const prev = next.get(mKey);
                    if (!prev)
                        next.set(mKey, { coeff: nc, factors: merged });
                    else {
                        const sum = ratAdd(prev.coeff, nc);
                        if (sum.num === 0n)
                            next.delete(mKey);
                        else
                            next.set(mKey, { coeff: sum, factors: prev.factors });
                    }
                }
            }
            acc = next;
        }
        return acc;
    };
    for (const term of poly.values()) {
        const exp = term.factors[radKey] ?? 0;
        if (exp < 2) {
            const mKey = Object.keys(term.factors).sort().map((k) => `${k}^${term.factors[k]}`).join('*');
            const prev = out.get(mKey);
            if (!prev)
                out.set(mKey, term);
            else {
                const sum = ratAdd(prev.coeff, term.coeff);
                if (sum.num === 0n)
                    out.delete(mKey);
                else
                    out.set(mKey, { coeff: sum, factors: prev.factors });
            }
        }
        else {
            const pairs = Math.floor(exp / 2);
            const rem = exp % 2;
            const baseFactors = { ...term.factors };
            if (rem === 0)
                delete baseFactors[radKey];
            else
                baseFactors[radKey] = 1;
            const replacement = powPoly(contentPoly, pairs);
            addScaledTerm(term.coeff, baseFactors, replacement);
        }
    }
    return out;
}
function splitBySingleAtom(poly, targetKey, atomRegistry) {
    let maxDegree = 0;
    const coeffPoly = new Map();
    const restPoly = new Map();
    for (const term of poly.values()) {
        const deg = term.factors[targetKey] ?? 0;
        if (deg > maxDegree)
            maxDegree = deg;
        if (deg === 1) {
            const nf = { ...term.factors };
            delete nf[targetKey];
            const k = Object.keys(nf).sort().map((x) => `${x}^${nf[x]}`).join('*');
            coeffPoly.set(k, { coeff: term.coeff, factors: nf });
        }
        else if (deg === 0) {
            const k = Object.keys(term.factors).sort().map((x) => `${x}^${term.factors[x]}`).join('*');
            restPoly.set(k, term);
        }
    }
    return {
        coeffAst: polyMapToAst(coeffPoly, atomRegistry),
        restAst: polyMapToAst(restPoly, atomRegistry),
        maxDegree,
    };
}
export function solveEquationAst(lhsAst, rhsAst, varName, range, tolerance, signal, operation, depth) {
    checkAborted(signal, operation);
    const { domain, excludedValues } = collectDomainConstraints([lhsAst, rhsAst], varName, operation, depth);
    const diffRaw = { kind: 'binary', op: '-', left: lhsAst, right: rhsAst };
    const diffAst = combineLikeAdditiveTerms(simplifyAstNode(diffRaw));
    const filterAndCheck = (rawCandidates, eqType, extra) => {
        const valid = [];
        const extraneous = [];
        for (const cand of dedupeSortAlgScalars(rawCandidates)) {
            const v = algValue(cand);
            if (!Number.isFinite(v) || !domain.contains(v)) {
                extraneous.push(cand);
                continue;
            }
            if (eqType === 'radical' || eqType === 'absolute' || eqType === 'general') {
                if (!evalExprStringWithAlg(diffAst, varName, cand, Math.max(tolerance, 1e-7))) {
                    extraneous.push(cand);
                    continue;
                }
            }
            valid.push(cand);
        }
        return {
            equationType: eqType,
            status: valid.length > 0 ? 'finite' : 'none',
            algSolutions: valid,
            algExtraneous: extraneous,
            domain,
            excludedValues,
            normalizedAst: diffAst,
            discriminant: extra?.discriminant,
            vieta: extra?.vieta,
        };
    };
    // 1. Check for abs(...) calls in diffAst (piecewise polynomial/rational with abs)
    const absCalls = collectCalls(diffAst, 'abs');
    if (absCalls.length > 0 && depth <= MAX_CONSTRAINT_DEPTH) {
        const absArgs = absCalls.map((c) => (c.kind === 'call' ? c.arg : c));
        const breakpoints = [];
        let allArgsSolvable = true;
        for (const arg of absArgs) {
            if (!extractVariables(arg).includes(varName))
                continue;
            if (containsCallOrNonPoly(arg)) {
                allArgsSolvable = false;
                break;
            }
            const sub = solveEquationAst(arg, { kind: 'number', value: 0 }, varName, range, tolerance, signal, operation, depth + 1);
            breakpoints.push(...sub.algSolutions);
        }
        if (allArgsSolvable) {
            const sortedPts = dedupeSortAlgScalars(breakpoints);
            const validRoots = [];
            const extraneous = [];
            const infiniteIntervals = [];
            // Test each breakpoint directly
            for (const bp of sortedPts) {
                if (domain.contains(algValue(bp)) && evalExprStringWithAlg(diffAst, varName, bp, tolerance)) {
                    validRoots.push(bp);
                }
            }
            // Build open sub-intervals (-inf, p0), (p0, p1), ..., (pk, +inf)
            const bounds = [-Infinity, ...sortedPts.map(algValue), Infinity];
            for (let i = 0; i < bounds.length - 1; i += 1) {
                const lo = bounds[i];
                const hi = bounds[i + 1];
                if (hi - lo <= 1e-12)
                    continue;
                const sample = !Number.isFinite(lo) && !Number.isFinite(hi)
                    ? 0
                    : !Number.isFinite(lo)
                        ? hi - 1
                        : !Number.isFinite(hi)
                            ? lo + 1
                            : 0.5 * (lo + hi);
                let branchAst = diffAst;
                for (const callNode of absCalls) {
                    if (callNode.kind !== 'call')
                        continue;
                    const sig = astSignature(callNode);
                    const argVal = evaluateAst(callNode.arg, { [varName]: sample });
                    const repl = argVal >= 0 ? callNode.arg : { kind: 'unary', op: '-', arg: callNode.arg };
                    branchAst = replaceSubAst(branchAst, sig, repl);
                }
                const branchRes = solveEquationAst(branchAst, { kind: 'number', value: 0 }, varName, range, tolerance, signal, operation, depth + 1);
                if (branchRes.status === 'infinite') {
                    infiniteIntervals.push({ start: lo, end: hi, startOpen: true, endOpen: true });
                }
                else {
                    for (const r of branchRes.algSolutions) {
                        const rv = algValue(r);
                        if (rv > lo + 1e-10 && rv < hi - 1e-10) {
                            if (domain.contains(rv))
                                validRoots.push(r);
                            else
                                extraneous.push(r);
                        }
                    }
                    extraneous.push(...branchRes.algExtraneous);
                }
            }
            if (infiniteIntervals.length > 0) {
                const unionParts = [
                    ...infiniteIntervals,
                    ...validRoots.map((r) => {
                        const rv = algValue(r);
                        return { start: rv, end: rv, startOpen: false, endOpen: false };
                    }),
                ];
                const inter = intersectIntervals(domain.intervals, normalizeIntervals(unionParts, operation));
                return {
                    equationType: 'absolute',
                    status: inter.length > 0 ? 'infinite' : 'none',
                    algSolutions: dedupeSortAlgScalars(validRoots),
                    algExtraneous: dedupeSortAlgScalars(extraneous),
                    solutionIntervals: inter,
                    domain,
                    excludedValues,
                    normalizedAst: diffAst,
                };
            }
            const finalValid = dedupeSortAlgScalars(validRoots);
            return {
                equationType: 'absolute',
                status: finalValid.length > 0 ? 'finite' : 'none',
                algSolutions: finalValid,
                algExtraneous: dedupeSortAlgScalars(extraneous),
                domain,
                excludedValues,
                normalizedAst: diffAst,
            };
        }
    }
    // 2. Product form check before expanding when rhs == 0
    let rhsIsZero = false;
    if (!extractVariables(rhsAst).includes(varName)) {
        try {
            rhsIsZero = evaluateAst(rhsAst, {}) === 0;
        }
        catch {
            rhsIsZero = false;
        }
    }
    if (rhsIsZero && lhsAst.kind === 'binary' && lhsAst.op === '*') {
        const factors = flattenProductFactors(lhsAst);
        if (factors.length > 1) {
            const collected = [];
            const extra = [];
            let isInfinite = false;
            for (const f of factors) {
                if (!extractVariables(f).includes(varName)) {
                    const val = evaluateAst(f, {});
                    if (val === 0) {
                        isInfinite = true;
                    }
                    continue;
                }
                const sub = solveEquationAst(f, { kind: 'number', value: 0 }, varName, range, tolerance, signal, operation, depth + 1);
                if (sub.status === 'infinite')
                    isInfinite = true;
                for (const r of sub.algSolutions) {
                    if (domain.contains(algValue(r)))
                        collected.push(r);
                    else
                        extra.push(r);
                }
                extra.push(...sub.algExtraneous);
            }
            if (isInfinite && !domain.isEmpty) {
                return {
                    equationType: 'product',
                    status: 'infinite',
                    algSolutions: [],
                    algExtraneous: dedupeSortAlgScalars(extra),
                    solutionIntervals: domain.intervals,
                    domain,
                    excludedValues,
                    normalizedAst: diffAst,
                };
            }
            const valid = dedupeSortAlgScalars(collected);
            return {
                equationType: 'product',
                status: valid.length > 0 ? 'finite' : 'none',
                algSolutions: valid,
                algExtraneous: dedupeSortAlgScalars(extra),
                domain,
                excludedValues,
                normalizedAst: diffAst,
            };
        }
    }
    // 3. Radical equations (sqrt, cbrt)
    const sqrtCalls = collectCalls(diffAst, 'sqrt');
    const cbrtCalls = collectCalls(diffAst, 'cbrt');
    if ((sqrtCalls.length > 0 || cbrtCalls.length > 0) && depth <= MAX_CONSTRAINT_DEPTH) {
        const atomRegistry = new Map();
        let poly = expandToPolyMap(diffAst, atomRegistry);
        const radKeys = [];
        for (const [k, astNode] of atomRegistry.entries()) {
            if (astNode.kind === 'call' && (astNode.name === 'sqrt' || astNode.name === 'cbrt')) {
                radKeys.push({ key: k, node: astNode, fnName: astNode.name });
            }
        }
        // Reduce any even powers of sqrt atoms
        for (const rk of radKeys) {
            if (rk.fnName === 'sqrt' && rk.node.kind === 'call') {
                poly = reduceEvenPowersOfRadical(poly, rk.key, rk.node.arg, atomRegistry);
            }
        }
        // Recompute active radical keys present in poly
        const activeRad = radKeys.filter((rk) => [...poly.values()].some((t) => (t.factors[rk.key] ?? 0) > 0));
        if (radKeys.length > 0 && activeRad.length === 0) {
            // Radicals squared away cleanly! Re-solve resulting algebraic AST
            const reducedAst = polyMapToAst(poly, atomRegistry);
            const sub = solveEquationAst(reducedAst, { kind: 'number', value: 0 }, varName, range, tolerance, signal, operation, depth + 1);
            return filterAndCheck(sub.algSolutions, 'radical');
        }
        if (activeRad.length === 1 && activeRad[0].fnName === 'sqrt') {
            const rk = activeRad[0];
            const { coeffAst: P, restAst: Q, maxDegree } = splitBySingleAtom(poly, rk.key, atomRegistry);
            if (maxDegree === 1 && rk.node.kind === 'call') {
                const A = rk.node.arg;
                // P*sqrt(A) + Q = 0 => P^2 * A - Q^2 = 0
                const squaredAst = {
                    kind: 'binary',
                    op: '-',
                    left: {
                        kind: 'binary',
                        op: '*',
                        left: { kind: 'binary', op: '*', left: P, right: P },
                        right: A,
                    },
                    right: { kind: 'binary', op: '*', left: Q, right: Q },
                };
                const sub = solveEquationAst(squaredAst, { kind: 'number', value: 0 }, varName, range, tolerance, signal, operation, depth + 1);
                return filterAndCheck(sub.algSolutions, 'radical');
            }
        }
        if (activeRad.length === 1 && activeRad[0].fnName === 'cbrt') {
            const rk = activeRad[0];
            const { coeffAst: P, restAst: Q, maxDegree } = splitBySingleAtom(poly, rk.key, atomRegistry);
            if (maxDegree === 1 && rk.node.kind === 'call') {
                const A = rk.node.arg;
                // P*cbrt(A) + Q = 0 => P^3 * A + Q^3 = 0
                const cubedAst = {
                    kind: 'binary',
                    op: '+',
                    left: {
                        kind: 'binary',
                        op: '*',
                        left: { kind: 'binary', op: '^', left: P, right: { kind: 'number', value: 3 } },
                        right: A,
                    },
                    right: { kind: 'binary', op: '^', left: Q, right: { kind: 'number', value: 3 } },
                };
                const sub = solveEquationAst(cubedAst, { kind: 'number', value: 0 }, varName, range, tolerance, signal, operation, depth + 1);
                return filterAndCheck(sub.algSolutions, 'radical');
            }
        }
        if (activeRad.length === 2 && activeRad[0].fnName === 'sqrt' && activeRad[1].fnName === 'sqrt') {
            const r1 = activeRad[0];
            const r2 = activeRad[1];
            // Check if linear in both sqrt(A) and sqrt(B): P*sqrt(A) + R*sqrt(B) + Q = 0
            const polyR1 = new Map();
            const polyR2 = new Map();
            const polyQ = new Map();
            let linearInBoth = true;
            for (const term of poly.values()) {
                const d1 = term.factors[r1.key] ?? 0;
                const d2 = term.factors[r2.key] ?? 0;
                if (d1 + d2 > 1) {
                    linearInBoth = false;
                    break;
                }
                const nf = { ...term.factors };
                if (d1 === 1) {
                    delete nf[r1.key];
                    const k = Object.keys(nf).sort().map((x) => `${x}^${nf[x]}`).join('*');
                    polyR1.set(k, { coeff: term.coeff, factors: nf });
                }
                else if (d2 === 1) {
                    delete nf[r2.key];
                    const k = Object.keys(nf).sort().map((x) => `${x}^${nf[x]}`).join('*');
                    polyR2.set(k, { coeff: term.coeff, factors: nf });
                }
                else {
                    const k = Object.keys(nf).sort().map((x) => `${x}^${nf[x]}`).join('*');
                    polyQ.set(k, { coeff: term.coeff, factors: nf });
                }
            }
            if (linearInBoth && r1.node.kind === 'call' && r2.node.kind === 'call') {
                const P = polyMapToAst(polyR1, atomRegistry);
                const R = polyMapToAst(polyR2, atomRegistry);
                const Q = polyMapToAst(polyQ, atomRegistry);
                const A = r1.node.arg;
                const B = r2.node.arg;
                const p2A = { kind: 'binary', op: '*', left: { kind: 'binary', op: '^', left: P, right: { kind: 'number', value: 2 } }, right: A };
                const r2B = { kind: 'binary', op: '*', left: { kind: 'binary', op: '^', left: R, right: { kind: 'number', value: 2 } }, right: B };
                let clearedAst;
                if (polyQ.size === 0) {
                    // P*sqrt(A) + R*sqrt(B) = 0 => P^2*A - R^2*B = 0
                    clearedAst = { kind: 'binary', op: '-', left: p2A, right: r2B };
                }
                else {
                    // (Q^2 - P^2*A - R^2*B)^2 - 4*P^2*R^2*A*B = 0
                    const q2 = { kind: 'binary', op: '^', left: Q, right: { kind: 'number', value: 2 } };
                    const rhsDiff = {
                        kind: 'binary',
                        op: '-',
                        left: { kind: 'binary', op: '-', left: q2, right: p2A },
                        right: r2B,
                    };
                    const cross = {
                        kind: 'binary',
                        op: '*',
                        left: { kind: 'number', value: 4 },
                        right: { kind: 'binary', op: '*', left: p2A, right: r2B },
                    };
                    clearedAst = {
                        kind: 'binary',
                        op: '-',
                        left: { kind: 'binary', op: '^', left: rhsDiff, right: { kind: 'number', value: 2 } },
                        right: cross,
                    };
                }
                const sub = solveEquationAst(clearedAst, { kind: 'number', value: 0 }, varName, range, tolerance, signal, operation, depth + 1);
                return filterAndCheck(sub.algSolutions, 'radical');
            }
        }
    }
    // 3b. Exponential & Logarithmic symbolic hook (when registered)
    if (registeredExpLogHook && depth <= MAX_CONSTRAINT_DEPTH) {
        const expLogRes = registeredExpLogHook(lhsAst, rhsAst, varName, domain, excludedValues, range, tolerance, signal, operation, depth);
        if (expLogRes)
            return expLogRes;
    }
    // 4. Rational / Polynomial equation via toRationalPoly
    try {
        const rp = toRationalPoly(diffAst, varName, operation);
        const hasExcluded = excludedValues.length > 0;
        const polyRes = solvePolyCoeffsExact(rp.num, operation);
        if (polyRes.status === 'infinite') {
            return {
                ...polyRes,
                equationType: hasExcluded ? 'rational' : polyRes.equationType,
                solutionIntervals: domain.intervals,
                domain,
                excludedValues,
                normalizedAst: diffAst,
            };
        }
        if (hasExcluded) {
            const filtered = filterAndCheck(polyRes.algSolutions, 'rational', {
                discriminant: polyRes.discriminant,
                vieta: polyRes.vieta,
            });
            return filtered;
        }
        return {
            ...polyRes,
            domain,
            excludedValues,
            normalizedAst: diffAst,
        };
    }
    catch (err) {
        if (!(err instanceof NonAlgebraicSignal))
            throw err;
    }
    // 5. Fallback numeric root search on domain ∩ range
    const compiled = compileExpression(formatAstExpr(diffAst));
    const fn = (x) => compiled({ [varName]: x });
    const searchIntervals = intersectIntervals(domain.intervals, [
        { start: range[0], end: range[1], startOpen: false, endOpen: false },
    ]);
    const numericRoots = [];
    for (const iv of searchIntervals) {
        if (!Number.isFinite(iv.start) || !Number.isFinite(iv.end))
            continue;
        const span = iv.end - iv.start;
        if (span <= 0) {
            if (Math.abs(fn(iv.start)) <= tolerance)
                numericRoots.push(iv.start);
            continue;
        }
        const samples = 400;
        const step = span / samples;
        let prevX = iv.startOpen ? iv.start + Math.min(1e-7, span * 0.01) : iv.start;
        let prevY = fn(prevX);
        if (Number.isFinite(prevY) && Math.abs(prevY) <= tolerance)
            numericRoots.push(prevX);
        for (let i = 1; i <= samples; i += 1) {
            if (i % 100 === 0)
                checkAborted(signal, operation);
            const x = i === samples ? (iv.endOpen ? iv.end - Math.min(1e-7, span * 0.01) : iv.end) : iv.start + i * step;
            const y = fn(x);
            if (Number.isFinite(prevY) && Number.isFinite(y)) {
                if (Math.abs(y) <= tolerance) {
                    numericRoots.push(x);
                }
                else if (prevY * y < 0) {
                    let lo = prevX;
                    let hi = x;
                    let flo = prevY;
                    for (let k = 0; k < 70; k += 1) {
                        const mid = 0.5 * (lo + hi);
                        const fmid = fn(mid);
                        if (!Number.isFinite(fmid))
                            break;
                        if (Math.abs(fmid) <= tolerance || Math.abs(hi - lo) * 0.5 <= tolerance) {
                            numericRoots.push(mid);
                            break;
                        }
                        if (flo * fmid <= 0)
                            hi = mid;
                        else {
                            lo = mid;
                            flo = fmid;
                        }
                    }
                }
            }
            prevX = x;
            prevY = y;
        }
    }
    const algNum = dedupeSortAlgScalars(numericRoots.map(algFromNumber));
    return {
        equationType: 'general',
        status: algNum.length > 0 ? 'finite' : 'none',
        algSolutions: algNum,
        algExtraneous: [],
        domain,
        excludedValues,
        normalizedAst: diffAst,
    };
}
export function splitEquationSides(raw, operation) {
    const parts = raw.split('=');
    if (parts.length === 1) {
        return { lhs: raw, rhs: '0' };
    }
    if (parts.length !== 2 || !parts[0]?.trim() || !parts[1]?.trim()) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, operation, `Invalid equation "${raw}". Expected "LHS = RHS" or expression string.`);
    }
    return { lhs: parts[0], rhs: parts[1] };
}
/**
 * Solve 1-variable THCS/THPT equations exactly when algebraic (linear, quadratic with Vieta,
 * biquadratic, product, rational with excluded values & extraneous root detection, absolute value, radical).
 */
export function solveEquation(target, options = {}) {
    assertPlainObject(options, 'solveEquation');
    rejectUnknownKeys(options, ['variable', 'range', 'tolerance', 'signal'], 'solveEquation');
    checkAborted(options.signal, 'solveEquation');
    const range = options.range ? validateRange(options.range, 'solveEquation') : DEFAULT_FALLBACK_RANGE;
    const tol = options.tolerance !== undefined ? validateFinite(options.tolerance, 'solveEquation', 'tolerance') : DEFAULT_TOLERANCE;
    let lhsAst;
    let rhsAst;
    let varName;
    if (typeof target === 'string') {
        const { lhs, rhs } = splitEquationSides(target, 'solveEquation');
        lhsAst = parseExpression(lhs);
        rhsAst = parseExpression(rhs);
        varName = findSingleVar([lhsAst, rhsAst], options.variable, 'solveEquation');
    }
    else if (target && typeof target === 'object' && 'kind' in target && target.kind === 'polynomial') {
        varName = options.variable ? validateId(options.variable, 'solveEquation') : target.variable;
        lhsAst = parseExpression(target.expr);
        rhsAst = { kind: 'number', value: 0 };
    }
    else if (target && typeof target === 'object' && 'a' in target && 'b' in target) {
        assertPlainObject(target, 'solveEquation');
        rejectUnknownKeys(target, ['a', 'b', 'c', 'degree'], 'solveEquation');
        varName = options.variable ? validateId(options.variable, 'solveEquation') : 'x';
        const a = ratParse(target.a);
        const b = ratParse(target.b);
        const c = target.c !== undefined ? ratParse(target.c) : null;
        const deg = target.degree ?? (c !== null ? 2 : 1);
        if (deg !== 1 && deg !== 2 && deg !== 4) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, 'solveEquation', `QuadraticSpec.degree must be 1, 2, or 4.`);
        }
        const coeffs = deg === 1
            ? [b, a]
            : deg === 2
                ? [c ?? RAT_ZERO, b, a]
                : [c ?? RAT_ZERO, RAT_ZERO, b, RAT_ZERO, a];
        const poly = buildPolynomialEntity(coeffs, varName, {}, 'solveEquation');
        lhsAst = parseExpression(poly.expr);
        rhsAst = { kind: 'number', value: 0 };
    }
    else {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'solveEquation', 'Expected an equation string, PolynomialEntity, or { a, b, c? } spec.');
    }
    const solved = solveEquationAst(lhsAst, rhsAst, varName, range, tol, options.signal, 'solveEquation', 0);
    const solutions = solved.algSolutions.map(algToExactScalar);
    const extraneousRoots = solved.algExtraneous.map(algToExactScalar);
    const excludedValues = solved.excludedValues.map(algToExactScalar);
    let solutionSet;
    if (solved.status === 'infinite' && solved.solutionIntervals) {
        solutionSet = buildIntervalEntity(solved.solutionIntervals, {}, 'solveEquation');
    }
    else if (solutions.length === 0) {
        solutionSet = buildIntervalEntity([], {}, 'solveEquation');
    }
    else {
        const pts = solutions.map((s) => ({ start: s.value, end: s.value, startOpen: false, endOpen: false }));
        solutionSet = buildIntervalEntity(normalizeIntervals(pts, 'solveEquation'), {}, 'solveEquation');
    }
    const normStr = `${formatAstExpr(solved.normalizedAst)} = 0`;
    const normLatex = `${formatAstLatex(solved.normalizedAst)} = 0`;
    return deepFreeze({
        kind: 'equation-solution',
        variable: varName,
        equationType: solved.equationType,
        status: solved.status,
        normalizedExpr: normStr,
        latex: normLatex,
        domain: solved.domain,
        excludedValues,
        solutions,
        extraneousRoots,
        solutionSet,
        discriminant: solved.discriminant,
        vieta: solved.vieta,
    });
}
export function parseInequalityString(raw, operation) {
    const s = raw.trim();
    if (!s) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, operation, 'Inequality string cannot be empty.');
    }
    const tokens = [];
    let depth = 0;
    for (let i = 0; i < s.length; i += 1) {
        const ch = s[i];
        if (ch === '(')
            depth += 1;
        else if (ch === ')')
            depth = Math.max(0, depth - 1);
        else if (depth === 0) {
            const two = s.slice(i, i + 2);
            if (two === '<=' || two === '>=') {
                tokens.push({ idx: i, op: two, len: 2 });
                i += 1;
            }
            else if (ch === '<' || ch === '>') {
                tokens.push({ idx: i, op: ch, len: 1 });
            }
        }
    }
    if (tokens.length === 0) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, operation, `Expected comparison operator (<, <=, >, >=) in "${raw}".`);
    }
    const exprSlices = [];
    let cursor = 0;
    for (const tk of tokens) {
        const part = s.slice(cursor, tk.idx).trim();
        if (!part) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, operation, `Missing operand in inequality "${raw}".`);
        }
        exprSlices.push(part);
        cursor = tk.idx + tk.len;
    }
    const tail = s.slice(cursor).trim();
    if (!tail) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, operation, `Missing trailing operand in inequality "${raw}".`);
    }
    exprSlices.push(tail);
    const asts = exprSlices.map((e) => parseExpression(e));
    const out = [];
    for (let i = 0; i < tokens.length; i += 1) {
        out.push({ lhs: asts[i], op: tokens[i].op, rhs: asts[i + 1] });
    }
    return out;
}
function compareWithOp(val, op, tol = 1e-11) {
    switch (op) {
        case '<':
            return val < -tol;
        case '<=':
            return val <= tol;
        case '>':
            return val > tol;
        case '>=':
            return val >= -tol;
    }
}
export function solveSingleInequalityAst(lhsAst, op, rhsAst, varName, range, signal, operation, depth) {
    const { domain, excludedValues } = collectDomainConstraints([lhsAst, rhsAst], varName, operation, depth);
    const diffAst = combineLikeAdditiveTerms(simplifyAstNode({ kind: 'binary', op: '-', left: lhsAst, right: rhsAst }));
    // Collect roots of lhs = rhs
    const eqRes = solveEquationAst(lhsAst, rhsAst, varName, range, DEFAULT_TOLERANCE, signal, operation, depth + 1);
    if (eqRes.status === 'infinite') {
        const holdsIdentically = op === '>=' || op === '<=';
        const solIntervals = holdsIdentically && !domain.isEmpty ? domain.intervals : [];
        const solutionSet = buildIntervalEntity(normalizeIntervals(solIntervals, operation), {}, operation);
        const segments = domain.intervals.map((iv) => ({
            interval: iv,
            sign: '0',
            included: holdsIdentically,
        }));
        return deepFreeze({
            kind: 'inequality-solution',
            variable: varName,
            isSystem: false,
            domain,
            solutionSet,
            criticalPoints: [],
            signSegments: segments,
            notation: solutionSet.notation,
            latex: solutionSet.latex,
            contains: solutionSet.contains,
        });
    }
    const critList = [...excludedValues, ...eqRes.algSolutions];
    // Add finite endpoints of domain
    for (const iv of domain.intervals) {
        if (Number.isFinite(iv.start))
            critList.push(algFromNumber(iv.start));
        if (Number.isFinite(iv.end))
            critList.push(algFromNumber(iv.end));
    }
    // Dedupe critList cleanly (prefer exact rat/quad/exact-expr over numeric float when values match)
    const sortedRaw = [...critList].sort((a, b) => algValue(a) - algValue(b));
    const criticalAlg = [];
    for (const c of sortedRaw) {
        const prev = criticalAlg[criticalAlg.length - 1];
        if (!prev || Math.abs(algValue(prev) - algValue(c)) > 1e-9) {
            criticalAlg.push(c);
        }
        else if (prev.kind === 'expr' &&
            (c.kind !== 'expr' || (!prev.isExact && c.isExact))) {
            criticalAlg[criticalAlg.length - 1] = c;
        }
    }
    const critNums = criticalAlg.map(algValue);
    const compiledDiff = compileExpression(formatAstExpr(diffAst));
    const evalDiffNum = (x) => compiledDiff({ [varName]: x });
    const segments = [];
    const includedIntervals = [];
    const bounds = [-Infinity, ...critNums, Infinity];
    for (let i = 0; i < bounds.length - 1; i += 1) {
        const lo = bounds[i];
        const hi = bounds[i + 1];
        if (hi - lo > 1e-12) {
            const sample = !Number.isFinite(lo) && !Number.isFinite(hi)
                ? 0
                : !Number.isFinite(lo)
                    ? hi - 1
                    : !Number.isFinite(hi)
                        ? lo + 1
                        : 0.5 * (lo + hi);
            const inDomain = domain.contains(sample);
            if (!inDomain) {
                segments.push({
                    interval: { start: lo, end: hi, startOpen: true, endOpen: true },
                    sign: 'undefined',
                    included: false,
                });
            }
            else {
                const y = evalDiffNum(sample);
                if (!Number.isFinite(y)) {
                    segments.push({
                        interval: { start: lo, end: hi, startOpen: true, endOpen: true },
                        sign: 'undefined',
                        included: false,
                    });
                }
                else {
                    const sign = Math.abs(y) <= 1e-15 ? '0' : y > 0 ? '+' : '-';
                    const inc = compareWithOp(y, op, 1e-15);
                    const iv = { start: lo, end: hi, startOpen: true, endOpen: true };
                    segments.push({ interval: iv, sign, included: inc });
                    if (inc)
                        includedIntervals.push(iv);
                }
            }
        }
        if (i < criticalAlg.length) {
            const ptAlg = criticalAlg[i];
            const pt = algValue(ptAlg);
            const iv = { start: pt, end: pt, startOpen: false, endOpen: false };
            if (!domain.contains(pt)) {
                segments.push({ interval: iv, sign: 'undefined', included: false });
            }
            else {
                let res = evalAstWithAlg(diffAst, varName, ptAlg);
                if (!res.ok) {
                    // Handle tiny IEEE-754 boundary rounding inside sqrt at irrational domain boundary
                    const eps = 1e-11;
                    const probe = domain.contains(pt + eps) ? pt + eps : domain.contains(pt - eps) ? pt - eps : Number.NaN;
                    if (Number.isFinite(probe)) {
                        res = evalAstWithAlg(diffAst, varName, algFromNumber(probe), 1e-5);
                    }
                }
                if (!res.ok) {
                    segments.push({ interval: iv, sign: 'undefined', included: false });
                }
                else {
                    const isZero = res.exactZero === true || Math.abs(res.value) <= 1e-9;
                    const vCheck = isZero ? 0 : res.value;
                    const sign = vCheck === 0 ? '0' : vCheck > 0 ? '+' : '-';
                    const inc = compareWithOp(vCheck, op);
                    segments.push({ interval: iv, sign, included: inc });
                    if (inc)
                        includedIntervals.push(iv);
                }
            }
        }
    }
    const solutionSet = buildIntervalEntity(normalizeIntervals(includedIntervals, operation), {}, operation);
    return deepFreeze({
        kind: 'inequality-solution',
        variable: varName,
        isSystem: false,
        domain,
        solutionSet,
        criticalPoints: criticalAlg.map(algToExactScalar),
        signSegments: segments,
        notation: solutionSet.notation,
        latex: solutionSet.latex,
        contains: solutionSet.contains,
    });
}
/**
 * Solve 1-variable inequalities, chained inequalities ("a <= expr < b"),
 * and systems of 1-variable inequalities over R (polynomial, rational, absolute, radical).
 */
export function solveInequality(input, options = {}) {
    assertPlainObject(options, 'solveInequality');
    rejectUnknownKeys(options, ['variable', 'range', 'signal'], 'solveInequality');
    checkAborted(options.signal, 'solveInequality');
    const range = options.range ? validateRange(options.range, 'solveInequality') : DEFAULT_FALLBACK_RANGE;
    const rawList = Array.isArray(input) ? input : [input];
    if (rawList.length === 0 || !rawList.every((s) => typeof s === 'string')) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'solveInequality', 'Expected an inequality string or non-empty array of inequality strings.');
    }
    const parts = [];
    const allAsts = [];
    for (const item of rawList) {
        const parsed = parseInequalityString(item, 'solveInequality');
        for (const p of parsed) {
            parts.push(p);
            allAsts.push(p.lhs, p.rhs);
        }
    }
    const varName = findSingleVar(allAsts, options.variable, 'solveInequality');
    const first = solveSingleInequalityAst(parts[0].lhs, parts[0].op, parts[0].rhs, varName, range, options.signal, 'solveInequality', 0);
    if (parts.length === 1) {
        return first;
    }
    let combinedDomain = first.domain.intervals;
    let combinedSol = first.solutionSet.intervals;
    const allCrit = [...first.criticalPoints];
    for (let i = 1; i < parts.length; i += 1) {
        const p = parts[i];
        const sub = solveSingleInequalityAst(p.lhs, p.op, p.rhs, varName, range, options.signal, 'solveInequality', 0);
        combinedDomain = intersectIntervals(combinedDomain, sub.domain.intervals);
        combinedSol = intersectIntervals(combinedSol, sub.solutionSet.intervals);
        for (const c of sub.criticalPoints) {
            if (allCrit.every((e) => Math.abs(e.value - c.value) > 1e-9)) {
                allCrit.push(c);
            }
        }
    }
    allCrit.sort((a, b) => a.value - b.value);
    const domainEntity = buildIntervalEntity(combinedDomain, {}, 'solveInequality');
    const solEntity = buildIntervalEntity(combinedSol, {}, 'solveInequality');
    return deepFreeze({
        kind: 'inequality-solution',
        variable: varName,
        isSystem: true,
        domain: domainEntity,
        solutionSet: solEntity,
        criticalPoints: allCrit,
        signSegments: first.signSegments,
        notation: solEntity.notation,
        latex: solEntity.latex,
        contains: solEntity.contains,
    });
}
// ============================================================================
// Systems of Equations Solver (2x2, nxn, Substitution, Linear-Quad, Symmetric I & II, Homogeneous)
// ============================================================================
function orderSystemVariables(detected, explicit) {
    if (explicit !== undefined) {
        const out = explicit.map((v) => validateId(v, 'solveSystem'));
        if (new Set(out).size !== out.length) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'solveSystem', 'Variable list contains duplicates.');
        }
        return out;
    }
    const priority = ['x', 'y', 'z', 't', 'u', 'v', 'w'];
    const list = [...new Set(detected)];
    list.sort((a, b) => {
        const ia = priority.indexOf(a);
        const ib = priority.indexOf(b);
        if (ia !== -1 && ib !== -1)
            return ia - ib;
        if (ia !== -1)
            return -1;
        if (ib !== -1)
            return 1;
        return a.localeCompare(b);
    });
    return list;
}
function solveLinearMatrixExact(A, b, variables) {
    const m = A.length;
    const n = variables.length;
    // Special 2x2 Cramer metadata
    let determinants = undefined;
    if (m === 2 && n === 2) {
        const a1 = A[0][0];
        const b1 = A[0][1];
        const a2 = A[1][0];
        const b2 = A[1][1];
        const c1 = b[0];
        const c2 = b[1];
        const D = ratSub(ratMul(a1, b2), ratMul(a2, b1));
        const Dx = ratSub(ratMul(c1, b2), ratMul(c2, b1));
        const Dy = ratSub(ratMul(a1, c2), ratMul(a2, c1));
        determinants = deepFreeze({
            D: algToExactScalar(algFromRat(D)),
            Dx: algToExactScalar(algFromRat(Dx)),
            Dy: algToExactScalar(algFromRat(Dy)),
        });
    }
    // Exact Gauss-Jordan RREF on augmented matrix [A | b]
    const aug = A.map((row, r) => [...row, b[r]]);
    const pivotCols = [];
    let pivotRow = 0;
    for (let col = 0; col < n && pivotRow < m; col += 1) {
        let best = -1;
        for (let r = pivotRow; r < m; r += 1) {
            if (aug[r][col].num !== 0n) {
                best = r;
                break;
            }
        }
        if (best === -1)
            continue;
        [aug[pivotRow], aug[best]] = [aug[best], aug[pivotRow]];
        const pivotVal = aug[pivotRow][col];
        for (let c = col; c <= n; c += 1) {
            aug[pivotRow][c] = ratDiv(aug[pivotRow][c], pivotVal);
        }
        for (let r = 0; r < m; r += 1) {
            if (r === pivotRow)
                continue;
            const factor = aug[r][col];
            if (factor.num === 0n)
                continue;
            for (let c = col; c <= n; c += 1) {
                aug[r][c] = ratSub(aug[r][c], ratMul(factor, aug[pivotRow][c]));
            }
        }
        pivotCols.push(col);
        pivotRow += 1;
    }
    // Check inconsistency: row [0 ... 0 | nonzero]
    for (let r = 0; r < m; r += 1) {
        let allZero = true;
        for (let c = 0; c < n; c += 1) {
            if (aug[r][c].num !== 0n) {
                allZero = false;
                break;
            }
        }
        if (allZero && aug[r][n].num !== 0n) {
            return deepFreeze({
                kind: 'system-solution',
                systemType: m === 2 && n === 2 ? 'linear-2x2' : 'linear-nxn',
                variables,
                status: 'none',
                solutions: [],
                tupleValues: [],
                determinants,
            });
        }
    }
    if (pivotCols.length === n) {
        const solObj = {};
        const tuple = [];
        for (let i = 0; i < n; i += 1) {
            const rIdx = pivotCols.indexOf(i);
            const valRat = aug[rIdx][n];
            solObj[variables[i]] = algToExactScalar(algFromRat(valRat));
            tuple.push(ratToNumber(valRat));
        }
        return deepFreeze({
            kind: 'system-solution',
            systemType: m === 2 && n === 2 ? 'linear-2x2' : 'linear-nxn',
            variables,
            status: 'finite',
            solutions: [solObj],
            tupleValues: [tuple],
            determinants,
        });
    }
    // Infinite solutions: build parametric form
    const pivotSet = new Set(pivotCols);
    const parametricForm = [];
    for (let r = 0; r < pivotCols.length; r += 1) {
        const pCol = pivotCols[r];
        const pVar = variables[pCol];
        const rhsVal = aug[r][n];
        const terms = [];
        if (rhsVal.num !== 0n)
            terms.push(ratToString(rhsVal));
        for (let c = 0; c < n; c += 1) {
            if (pivotSet.has(c))
                continue;
            const coeff = ratNeg(aug[r][c]);
            if (coeff.num === 0n)
                continue;
            const freeVar = variables[c];
            const absC = ratAbs(coeff);
            const cPrefix = absC.num === 1n && absC.den === 1n ? '' : `${ratToString(absC)}*`;
            if (terms.length === 0) {
                terms.push(`${coeff.num < 0n ? '-' : ''}${cPrefix}${freeVar}`);
            }
            else {
                terms.push(`${coeff.num < 0n ? ' - ' : ' + '}${cPrefix}${freeVar}`);
            }
        }
        parametricForm.push(`${pVar} = ${terms.length > 0 ? terms.join('') : '0'}`);
    }
    for (let c = 0; c < n; c += 1) {
        if (!pivotSet.has(c)) {
            parametricForm.push(`${variables[c]} in R`);
        }
    }
    return deepFreeze({
        kind: 'system-solution',
        systemType: m === 2 && n === 2 ? 'linear-2x2' : 'linear-nxn',
        variables,
        status: 'infinite',
        solutions: [],
        tupleValues: [],
        determinants,
        parametricForm,
    });
}
function normalizeReciprocalAtoms(node) {
    switch (node.kind) {
        case 'number':
        case 'ident':
            return node;
        case 'unary':
            return { kind: 'unary', op: node.op, arg: normalizeReciprocalAtoms(node.arg) };
        case 'call':
            return { kind: 'call', name: node.name, arg: normalizeReciprocalAtoms(node.arg) };
        case 'binary': {
            const l = normalizeReciprocalAtoms(node.left);
            const r = normalizeReciprocalAtoms(node.right);
            if (node.op === '/' && extractVariables(r).length > 0 && extractVariables(l).length === 0) {
                const res = evaluateExact(l, {});
                if (res.isExact && res.rat && (res.rat.num !== 1n || res.rat.den !== 1n)) {
                    const invNode = { kind: 'binary', op: '/', left: { kind: 'number', value: 1 }, right: r };
                    return { kind: 'binary', op: '*', left: l, right: invNode };
                }
            }
            return { kind: 'binary', op: node.op, left: l, right: r };
        }
    }
}
function tryExtractLinearPolyMap(polys, atomOrder) {
    const A = [];
    const b = [];
    const allowed = new Set(atomOrder);
    for (const poly of polys) {
        const row = Array.from({ length: atomOrder.length }, () => RAT_ZERO);
        let constTerm = RAT_ZERO;
        for (const term of poly.values()) {
            const keys = Object.keys(term.factors);
            if (keys.length === 0) {
                constTerm = ratAdd(constTerm, term.coeff);
            }
            else if (keys.length === 1) {
                const k = keys[0];
                if (term.factors[k] !== 1 || !allowed.has(k))
                    return null;
                const col = atomOrder.indexOf(k);
                row[col] = ratAdd(row[col], term.coeff);
            }
            else {
                return null;
            }
        }
        A.push(row);
        b.push(ratNeg(constTerm));
    }
    return { A, b };
}
function solveQuadOrRat2x2Substitution(poly1, poly2, v1, v2, eqAst1, eqAst2, operation) {
    const k1 = `id:${v1}`;
    const k2 = `id:${v2}`;
    const isPoly2D = (p) => {
        for (const t of p.values()) {
            for (const k of Object.keys(t.factors)) {
                if (k !== k1 && k !== k2)
                    return false;
            }
        }
        return true;
    };
    if (!isPoly2D(poly1) || !isPoly2D(poly2))
        return null;
    const evalBothAt = (xAlg, yAlg) => {
        const xv = algValue(xAlg);
        const yv = algValue(yAlg);
        if (!Number.isFinite(xv) || !Number.isFinite(yv))
            return false;
        const r1 = evaluateAst(eqAst1, { [v1]: xv, [v2]: yv });
        const r2 = evaluateAst(eqAst2, { [v1]: xv, [v2]: yv });
        return Number.isFinite(r1) && Number.isFinite(r2) && Math.abs(r1) <= 1e-7 && Math.abs(r2) <= 1e-7;
    };
    // Helper: solve when one PolyMap is linear in (v1, v2)
    const totalDeg = (p) => {
        let maxD = 0;
        for (const t of p.values()) {
            const d = (t.factors[k1] ?? 0) + (t.factors[k2] ?? 0);
            if (d > maxD)
                maxD = d;
        }
        return maxD;
    };
    const d1 = totalDeg(poly1);
    const d2 = totalDeg(poly2);
    if (d1 === 1 || d2 === 1) {
        const lin = d1 === 1 ? poly1 : poly2;
        const otherAst = d1 === 1 ? eqAst2 : eqAst1;
        let a = RAT_ZERO;
        let b = RAT_ZERO;
        let c = RAT_ZERO;
        for (const t of lin.values()) {
            const e1 = t.factors[k1] ?? 0;
            const e2 = t.factors[k2] ?? 0;
            if (e1 === 1 && e2 === 0)
                a = ratAdd(a, t.coeff);
            else if (e1 === 0 && e2 === 1)
                b = ratAdd(b, t.coeff);
            else
                c = ratAdd(c, t.coeff);
        }
        if (b.num !== 0n) {
            // y = (-a*x - c) / b
            const negAOverB = ratNeg(ratDiv(a, b));
            const negCOverB = ratNeg(ratDiv(c, b));
            const replY = {
                kind: 'binary',
                op: '/',
                left: {
                    kind: 'binary',
                    op: '-',
                    left: {
                        kind: 'binary',
                        op: '*',
                        left: { kind: 'number', value: ratToNumber(ratNeg(a)) },
                        right: { kind: 'ident', name: v1 },
                    },
                    right: { kind: 'number', value: ratToNumber(c) },
                },
                right: { kind: 'number', value: ratToNumber(b) },
            };
            // Build exact rational AST for (-a*x - c)/b using BigRat AST helper
            const ratExpr = (r) => r.den === 1n
                ? r.num < 0n
                    ? { kind: 'unary', op: '-', arg: { kind: 'number', value: Number(-r.num) } }
                    : { kind: 'number', value: Number(r.num) }
                : {
                    kind: 'binary',
                    op: '/',
                    left: r.num < 0n ? { kind: 'unary', op: '-', arg: { kind: 'number', value: Number(-r.num) } } : { kind: 'number', value: Number(r.num) },
                    right: { kind: 'number', value: Number(r.den) },
                };
            const exactReplY = {
                kind: 'binary',
                op: '+',
                left: { kind: 'binary', op: '*', left: ratExpr(negAOverB), right: { kind: 'ident', name: v1 } },
                right: ratExpr(negCOverB),
            };
            void replY;
            const subAst = substituteAstVar(otherAst, v2, exactReplY);
            const solvedX = solveEquationAst(subAst, { kind: 'number', value: 0 }, v1, DEFAULT_FALLBACK_RANGE, DEFAULT_TOLERANCE, undefined, operation, 1);
            const pairs = [];
            for (const xAlg of solvedX.algSolutions) {
                const yProd = algMul(xAlg, algFromRat(negAOverB));
                const yAlg = yProd ? algAdd(yProd, algFromRat(negCOverB)) : null;
                const yFinal = yAlg ?? algFromNumber(ratToNumber(negAOverB) * algValue(xAlg) + ratToNumber(negCOverB));
                if (evalBothAt(xAlg, yFinal))
                    pairs.push({ x: xAlg, y: yFinal });
            }
            return pairs;
        }
        if (a.num !== 0n) {
            const xVal = ratNeg(ratDiv(c, a));
            const xAlg = algFromRat(xVal);
            const subAst = substituteAstVar(otherAst, v1, {
                kind: 'binary',
                op: '/',
                left: { kind: 'number', value: Number(xVal.num) },
                right: { kind: 'number', value: Number(xVal.den) },
            });
            const solvedY = solveEquationAst(subAst, { kind: 'number', value: 0 }, v2, DEFAULT_FALLBACK_RANGE, DEFAULT_TOLERANCE, undefined, operation, 1);
            const pairs = [];
            for (const yAlg of solvedY.algSolutions) {
                if (evalBothAt(xAlg, yAlg))
                    pairs.push({ x: xAlg, y: yAlg });
            }
            return pairs;
        }
    }
    return null;
}
function isSymmetric2D(poly, k1, k2) {
    for (const term of poly.values()) {
        for (const key of Object.keys(term.factors)) {
            if (key !== k1 && key !== k2)
                return false;
        }
        const e1 = term.factors[k1] ?? 0;
        const e2 = term.factors[k2] ?? 0;
        if (e1 === e2)
            continue;
        const swappedFactors = {};
        if (e2 > 0)
            swappedFactors[k1] = e2;
        if (e1 > 0)
            swappedFactors[k2] = e1;
        const swapKey = Object.keys(swappedFactors).sort().map((k) => `${k}^${swappedFactors[k]}`).join('*');
        const twin = poly.get(swapKey);
        if (!twin || !ratEquals(term.coeff, twin.coeff))
            return false;
    }
    return true;
}
function symmetricPolyToSP(poly, k1, k2) {
    // Represent up to deg 3 symmetric polynomial in (S, P) where S = x + y, P = x*y:
    let cConst = RAT_ZERO;
    let cLin = RAT_ZERO;
    let cXY = RAT_ZERO;
    let cSq = RAT_ZERO;
    let cCube = RAT_ZERO;
    let cSqY = RAT_ZERO;
    for (const t of poly.values()) {
        for (const key of Object.keys(t.factors)) {
            if (key !== k1 && key !== k2)
                return null;
        }
        const e1 = t.factors[k1] ?? 0;
        const e2 = t.factors[k2] ?? 0;
        if (e1 === 0 && e2 === 0)
            cConst = ratAdd(cConst, t.coeff);
        else if ((e1 === 1 && e2 === 0))
            cLin = ratAdd(cLin, t.coeff);
        else if ((e1 === 0 && e2 === 1))
            continue; // symmetric partner
        else if (e1 === 1 && e2 === 1)
            cXY = ratAdd(cXY, t.coeff);
        else if (e1 === 2 && e2 === 0)
            cSq = ratAdd(cSq, t.coeff);
        else if (e1 === 0 && e2 === 2)
            continue;
        else if (e1 === 3 && e2 === 0)
            cCube = ratAdd(cCube, t.coeff);
        else if (e1 === 0 && e2 === 3)
            continue;
        else if (e1 === 2 && e2 === 1)
            cSqY = ratAdd(cSqY, t.coeff);
        else if (e1 === 1 && e2 === 2)
            continue;
        else
            return null;
    }
    return {
        c0: cConst,
        cS: cLin,
        cP: ratSub(cXY, ratMul({ num: 2n, den: 1n }, cSq)),
        cS2: cSq,
        cS3: cCube,
        cSP: ratSub(cSqY, ratMul({ num: 3n, den: 1n }, cCube)),
    };
}
function solveSystemEquations(rawEquations, explicitVars, signal, operation, depth) {
    checkAborted(signal, operation);
    if (depth > MAX_SYSTEM_DEPTH) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, operation, 'System recursion limit exceeded.');
    }
    const astDiffs = [];
    const allVars = new Set();
    for (const raw of rawEquations) {
        const { lhs, rhs } = splitEquationSides(raw, operation);
        const lAst = parseExpression(lhs);
        const rAst = parseExpression(rhs);
        for (const v of extractVariables(lAst))
            allVars.add(v);
        for (const v of extractVariables(rAst))
            allVars.add(v);
        const diff = combineLikeAdditiveTerms(simplifyAstNode(normalizeReciprocalAtoms({ kind: 'binary', op: '-', left: lAst, right: rAst })));
        astDiffs.push(diff);
    }
    const variables = orderSystemVariables(allVars, explicitVars);
    if (variables.length === 0) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, 'System equations contain no variables.');
    }
    const atomRegistries = astDiffs.map(() => new Map());
    const polys = astDiffs.map((ast, i) => expandToPolyMap(ast, atomRegistries[i]));
    // 1. Direct linear system in `variables`
    const varAtomKeys = variables.map((v) => `id:${v}`);
    const linearDirect = tryExtractLinearPolyMap(polys, varAtomKeys);
    if (linearDirect) {
        return solveLinearMatrixExact(linearDirect.A, linearDirect.b, variables);
    }
    // 2. Substitution system: collect all non-constant atom keys across equations
    const unionAtomMap = new Map();
    for (let i = 0; i < polys.length; i += 1) {
        for (const term of polys[i].values()) {
            for (const k of Object.keys(term.factors)) {
                const node = atomRegistries[i].get(k);
                if (node && !unionAtomMap.has(k))
                    unionAtomMap.set(k, node);
            }
        }
    }
    const subAtomKeys = [...unionAtomMap.keys()].sort();
    if (subAtomKeys.length === variables.length && subAtomKeys.length <= 4) {
        const subLinear = tryExtractLinearPolyMap(polys, subAtomKeys);
        if (subLinear) {
            const subVars = subAtomKeys.map((_, idx) => `__u${idx}`);
            const subSolved = solveLinearMatrixExact(subLinear.A, subLinear.b, subVars);
            if (subSolved.status === 'none') {
                return deepFreeze({
                    kind: 'system-solution',
                    systemType: 'substitution',
                    variables,
                    status: 'none',
                    solutions: [],
                    tupleValues: [],
                });
            }
            if (subSolved.status === 'finite' && subSolved.solutions.length === 1) {
                const uVals = subSolved.solutions[0];
                const atomEqs = subAtomKeys.map((k, idx) => {
                    const atomNode = unionAtomMap.get(k);
                    const targetScalar = uVals[subVars[idx]];
                    return `${formatAstExpr(atomNode)} = ${targetScalar.exact}`;
                });
                // Check if each atom depends on a single distinct variable
                const atomVarLists = subAtomKeys.map((k) => extractVariables(unionAtomMap.get(k)));
                const isSeparable = atomVarLists.every((vl) => vl.length === 1) &&
                    new Set(atomVarLists.map((vl) => vl[0])).size === variables.length;
                if (isSeparable) {
                    const perVarRoots = new Map();
                    for (let i = 0; i < atomEqs.length; i += 1) {
                        const vName = atomVarLists[i][0];
                        const solved1D = solveEquation(atomEqs[i], { variable: vName, signal });
                        perVarRoots.set(vName, solved1D.solutions);
                    }
                    // Cartesian product across variables
                    let combos = [{}];
                    for (const v of variables) {
                        const roots = perVarRoots.get(v) ?? [];
                        const next = [];
                        for (const c of combos) {
                            for (const r of roots) {
                                next.push({ ...c, [v]: r });
                            }
                        }
                        combos = next;
                    }
                    const tuples = combos.map((obj) => variables.map((v) => obj[v].value));
                    return deepFreeze({
                        kind: 'system-solution',
                        systemType: 'substitution',
                        variables,
                        status: combos.length > 0 ? 'finite' : 'none',
                        solutions: combos,
                        tupleValues: tuples,
                    });
                }
                const invertAtomEquations = (node, val) => {
                    if (node.kind === 'binary' && node.op === '/' && extractVariables(node.left).length === 0) {
                        const numRes = evaluateExact(node.left, {});
                        if (numRes.isExact && numRes.rat) {
                            if (val.rat && val.rat.num === 0n)
                                return numRes.rat.num === 0n ? [] : null;
                            return [`${ratToString(numRes.rat)} = (${val.exact})*(${formatAstExpr(node.right)})`];
                        }
                    }
                    if (node.kind === 'call' && node.name === 'sqrt') {
                        if (val.value < -1e-12)
                            return null;
                        return [`${formatAstExpr(node.arg)} = (${val.exact})^2`];
                    }
                    if (node.kind === 'call' && node.name === 'cbrt') {
                        return [`${formatAstExpr(node.arg)} = (${val.exact})^3`];
                    }
                    return [`${formatAstExpr(node)} = ${val.exact}`];
                };
                const invertedAll = [];
                let impossible = false;
                for (let i = 0; i < subAtomKeys.length; i += 1) {
                    const k = subAtomKeys[i];
                    const atomNode = unionAtomMap.get(k);
                    const targetScalar = uVals[subVars[i]];
                    const eqs = invertAtomEquations(atomNode, targetScalar);
                    if (eqs === null) {
                        impossible = true;
                        break;
                    }
                    invertedAll.push(...eqs);
                }
                if (impossible) {
                    return deepFreeze({
                        kind: 'system-solution',
                        systemType: 'substitution',
                        variables,
                        status: 'none',
                        solutions: [],
                        tupleValues: [],
                    });
                }
                // Coupled substitution (e.g. U = x + y, V = 1/(x - y)) -> solve reduced system
                const inner = solveSystemEquations(invertedAll, variables, signal, operation, depth + 1);
                return deepFreeze({
                    ...inner,
                    systemType: 'substitution',
                });
            }
        }
    }
    else if (polys.length === 2 && variables.length === 2 && subAtomKeys.length === 3) {
        const k1 = `id:${variables[0]}`;
        const k2 = `id:${variables[1]}`;
        const extraKey = subAtomKeys.find((k) => k !== k1 && k !== k2);
        if (extraKey && unionAtomMap.has(k1) && unionAtomMap.has(k2)) {
            const lin3 = tryExtractLinearPolyMap(polys, [k1, k2, extraKey]);
            if (lin3) {
                const a1 = lin3.A[0][0];
                const b1 = lin3.A[0][1];
                const w1 = lin3.A[0][2];
                const a2 = lin3.A[1][0];
                const b2 = lin3.A[1][1];
                const w2 = lin3.A[1][2];
                const detLin = ratSub(ratMul(a1, b2), ratMul(a2, b1));
                if (detLin.num === 0n &&
                    (a1.num !== 0n || b1.num !== 0n || a2.num !== 0n || b2.num !== 0n) &&
                    w1.num !== 0n &&
                    w2.num !== 0n) {
                    // Proportional linear parts: U = baseA*x + baseB*y
                    const useFirst = a1.num !== 0n || b1.num !== 0n;
                    const baseA = useFirst ? a1 : a2;
                    const baseB = useFirst ? b1 : b2;
                    const s1 = baseA.num !== 0n ? ratDiv(a1, baseA) : ratDiv(b1, baseB);
                    const s2 = baseA.num !== 0n ? ratDiv(a2, baseA) : ratDiv(b2, baseB);
                    const solvedUW = solveLinearMatrixExact([
                        [s1, w1],
                        [s2, w2],
                    ], lin3.b, ['__u0', '__w0']);
                    if (solvedUW.status === 'finite' && solvedUW.solutions.length === 1) {
                        const uVal = solvedUW.solutions[0].__u0;
                        const wVal = solvedUW.solutions[0].__w0;
                        const uExpr = `(${ratToString(baseA)})*${variables[0]} + (${ratToString(baseB)})*${variables[1]}`;
                        const wNode = unionAtomMap.get(extraKey);
                        let wEq = `${formatAstExpr(wNode)} = ${wVal.exact}`;
                        if (wNode.kind === 'binary' && wNode.op === '/' && extractVariables(wNode.left).length === 0) {
                            const numRes = evaluateExact(wNode.left, {});
                            if (numRes.isExact && numRes.rat) {
                                if (wVal.rat && wVal.rat.num === 0n) {
                                    return deepFreeze({
                                        kind: 'system-solution',
                                        systemType: 'substitution',
                                        variables,
                                        status: 'none',
                                        solutions: [],
                                        tupleValues: [],
                                    });
                                }
                                wEq = `${ratToString(numRes.rat)} = (${wVal.exact})*(${formatAstExpr(wNode.right)})`;
                            }
                        }
                        const inner = solveSystemEquations([`${uExpr} = ${uVal.exact}`, wEq], variables, signal, operation, depth + 1);
                        return deepFreeze({
                            ...inner,
                            systemType: 'substitution',
                        });
                    }
                }
            }
        }
    }
    // 3. 2-variable THCS Nonlinear Systems (Linear-Quad, Symmetric I & II, Homogeneous Deg 2)
    if (polys.length === 2 && variables.length === 2) {
        const v1 = variables[0];
        const v2 = variables[1];
        const k1 = `id:${v1}`;
        const k2 = `id:${v2}`;
        const p1 = polys[0];
        const p2 = polys[1];
        const ast1 = astDiffs[0];
        const ast2 = astDiffs[1];
        const formatSolutionPairs = (rawPairs, sysType) => {
            const unique = [];
            for (const pair of rawPairs) {
                if (unique.every((u) => algCompare(u.x, pair.x) !== 0 || algCompare(u.y, pair.y) !== 0)) {
                    unique.push(pair);
                }
            }
            unique.sort((a, b) => {
                const cx = algCompare(a.x, b.x);
                return cx !== 0 ? cx : algCompare(a.y, b.y);
            });
            const sols = unique.map((p) => deepFreeze({
                [v1]: algToExactScalar(p.x),
                [v2]: algToExactScalar(p.y),
            }));
            const tuples = sols.map((s) => [s[v1].value, s[v2].value]);
            return deepFreeze({
                kind: 'system-solution',
                systemType: sysType,
                variables,
                status: sols.length > 0 ? 'finite' : 'none',
                solutions: sols,
                tupleValues: tuples,
            });
        };
        // 3a. Linear + Quadratic/Polynomial substitution
        const linQuadPairs = solveQuadOrRat2x2Substitution(p1, p2, v1, v2, ast1, ast2, operation);
        if (linQuadPairs !== null) {
            return formatSolutionPairs(linQuadPairs, 'linear-quadratic');
        }
        // 3b. Symmetric Type I: both polynomials symmetric in (v1, v2)
        if (isSymmetric2D(p1, k1, k2) && isSymmetric2D(p2, k1, k2)) {
            const sp1 = symmetricPolyToSP(p1, k1, k2);
            const sp2 = symmetricPolyToSP(p2, k1, k2);
            if (sp1 && sp2) {
                const spEq1 = `${ratToString(sp1.c0)} + (${ratToString(sp1.cS)})*S + (${ratToString(sp1.cP)})*P + (${ratToString(sp1.cS2)})*S^2 + (${ratToString(sp1.cS3)})*S^3 + (${ratToString(sp1.cSP)})*S*P = 0`;
                const spEq2 = `${ratToString(sp2.c0)} + (${ratToString(sp2.cS)})*S + (${ratToString(sp2.cP)})*P + (${ratToString(sp2.cS2)})*S^2 + (${ratToString(sp2.cS3)})*S^3 + (${ratToString(sp2.cSP)})*S*P = 0`;
                const spRes = solveSystemEquations([spEq1, spEq2], ['S', 'P'], signal, operation, depth + 1);
                const outPairs = [];
                for (const spSol of spRes.solutions) {
                    const S = spSol.S;
                    const P = spSol.P;
                    if (S.rat !== null && P.rat !== null) {
                        const { roots } = solveQuadraticRatCoeffs(P.rat, ratNeg(S.rat), RAT_ONE);
                        if (roots.length === 1) {
                            outPairs.push({ x: roots[0], y: roots[0] });
                        }
                        else if (roots.length === 2) {
                            outPairs.push({ x: roots[0], y: roots[1] });
                            outPairs.push({ x: roots[1], y: roots[0] });
                        }
                    }
                    else {
                        const sAlg = parseExpression(S.exact);
                        const pAlg = parseExpression(P.exact);
                        const disc = S.value * S.value - 4 * P.value;
                        if (disc >= -1e-10) {
                            const discClean = Math.max(0, disc);
                            const t1 = 0.5 * (S.value - Math.sqrt(discClean));
                            const t2 = 0.5 * (S.value + Math.sqrt(discClean));
                            void sAlg;
                            void pAlg;
                            const a1 = algFromNumber(t1);
                            const a2 = algFromNumber(t2);
                            outPairs.push({ x: a1, y: a2 });
                            if (Math.abs(t1 - t2) > 1e-9)
                                outPairs.push({ x: a2, y: a1 });
                        }
                    }
                }
                return formatSolutionPairs(outPairs, 'symmetric-type-1');
            }
        }
        // 3c. Symmetric Type II: F1(x, y) = +/- F2(y, x)
        const swappedAst2 = substituteAstVar(substituteAstVar(ast2, v1, { kind: 'ident', name: '__tmp_swap' }), v2, { kind: 'ident', name: v1 });
        const finalSwappedAst2 = substituteAstVar(swappedAst2, '__tmp_swap', { kind: 'ident', name: v2 });
        const diffSwap = expandToPolyMap({ kind: 'binary', op: '-', left: ast1, right: finalSwappedAst2 }, new Map());
        const sumSwap = expandToPolyMap({ kind: 'binary', op: '+', left: ast1, right: finalSwappedAst2 }, new Map());
        if (diffSwap.size === 0 || sumSwap.size === 0) {
            const outPairs = [];
            // Branch 1: x = y
            const eqDiag = substituteAstVar(ast1, v2, { kind: 'ident', name: v1 });
            const diagSolved = solveEquationAst(eqDiag, { kind: 'number', value: 0 }, v1, DEFAULT_FALLBACK_RANGE, DEFAULT_TOLERANCE, signal, operation, 1);
            for (const r of diagSolved.algSolutions) {
                outPairs.push({ x: r, y: r });
            }
            // Branch 2: F1(x, y) - F2(x, y) = 0 (or + if sumSwap == 0) divided by (x - y)
            const combOp = diffSwap.size === 0 ? '-' : '+';
            const combPoly = expandToPolyMap({ kind: 'binary', op: combOp, left: ast1, right: ast2 }, new Map());
            // Divide bivariate combPoly(x, y) by (x - y) using Horner in x with poly coeffs in y
            let maxDegX = 0;
            for (const t of combPoly.values())
                maxDegX = Math.max(maxDegX, t.factors[k1] ?? 0);
            if (maxDegX >= 2) {
                // Build coefficients C_d(y) for x^d
                const colY = Array.from({ length: maxDegX + 1 }, () => new Map());
                for (const t of combPoly.values()) {
                    const dx = t.factors[k1] ?? 0;
                    const dy = t.factors[k2] ?? 0;
                    colY[dx].set(dy, ratAdd(colY[dx].get(dy) ?? RAT_ZERO, t.coeff));
                }
                const polyYMul = (a, b) => {
                    const res = new Map();
                    for (const [da, ca] of a.entries()) {
                        for (const [db, cb] of b.entries()) {
                            res.set(da + db, ratAdd(res.get(da + db) ?? RAT_ZERO, ratMul(ca, cb)));
                        }
                    }
                    return res;
                };
                const polyYAdd = (a, b) => {
                    const res = new Map(a);
                    for (const [d, c] of b.entries()) {
                        const s = ratAdd(res.get(d) ?? RAT_ZERO, c);
                        if (s.num === 0n)
                            res.delete(d);
                        else
                            res.set(d, s);
                    }
                    return res;
                };
                const yPoly = new Map([[1, RAT_ONE]]);
                const quotCoeffs = Array.from({ length: maxDegX }, () => new Map());
                let rem = colY[maxDegX];
                quotCoeffs[maxDegX - 1] = rem;
                for (let d = maxDegX - 1; d >= 1; d -= 1) {
                    rem = polyYAdd(colY[d], polyYMul(rem, yPoly));
                    quotCoeffs[d - 1] = rem;
                }
                // Build AST of quotient G(x, y)
                const quotTerms = [];
                for (let dx = 0; dx < quotCoeffs.length; dx += 1) {
                    for (const [dy, c] of quotCoeffs[dx].entries()) {
                        if (c.num === 0n)
                            continue;
                        const xStr = dx === 0 ? '' : dx === 1 ? `*${v1}` : `*${v1}^${dx}`;
                        const yStr = dy === 0 ? '' : dy === 1 ? `*${v2}` : `*${v2}^${dy}`;
                        quotTerms.push(`(${ratToString(c)})${xStr}${yStr}`);
                    }
                }
                if (quotTerms.length > 0) {
                    const gEq = `${quotTerms.join(' + ')} = 0`;
                    const f1Eq = `${formatAstExpr(ast1)} = 0`;
                    const branch2 = solveSystemEquations([gEq, f1Eq], variables, signal, operation, depth + 1);
                    for (const sol of branch2.solutions) {
                        const sx = sol[v1];
                        const sy = sol[v2];
                        outPairs.push({
                            x: sx.rat ? algFromRat(sx.rat) : { kind: 'expr', exact: sx.exact, latex: sx.latex, value: sx.value, isExact: sx.isExact },
                            y: sy.rat ? algFromRat(sy.rat) : { kind: 'expr', exact: sy.exact, latex: sy.latex, value: sy.value, isExact: sy.isExact },
                        });
                    }
                }
            }
            return formatSolutionPairs(outPairs, 'symmetric-type-2');
        }
        // 3d. Homogeneous degree 2: a*x^2 + b*x*y + c*y^2 + d = 0
        const extractHomog2 = (p) => {
            let a = RAT_ZERO;
            let b = RAT_ZERO;
            let c = RAT_ZERO;
            let d = RAT_ZERO;
            for (const t of p.values()) {
                const e1 = t.factors[k1] ?? 0;
                const e2 = t.factors[k2] ?? 0;
                if (e1 === 2 && e2 === 0)
                    a = ratAdd(a, t.coeff);
                else if (e1 === 1 && e2 === 1)
                    b = ratAdd(b, t.coeff);
                else if (e1 === 0 && e2 === 2)
                    c = ratAdd(c, t.coeff);
                else if (e1 === 0 && e2 === 0)
                    d = ratAdd(d, ratNeg(t.coeff)); // rhs = d
                else
                    return null;
            }
            return { a, b, c, d };
        };
        const h1 = extractHomog2(p1);
        const h2 = extractHomog2(p2);
        if (h1 && h2) {
            const outPairs = [];
            // Case y = 0: a1*x^2 = d1 and a2*x^2 = d2
            if (h1.a.num !== 0n || h1.d.num === 0n) {
                if (h1.a.num !== 0n && h2.a.num !== 0n) {
                    const x2_1 = ratDiv(h1.d, h1.a);
                    const x2_2 = ratDiv(h2.d, h2.a);
                    if (ratEquals(x2_1, x2_2) && x2_1.num >= 0n) {
                        const xRoot = sqrtOfAlgScalar(algFromRat(x2_1));
                        if (xRoot) {
                            if (algSign(xRoot) === 0)
                                outPairs.push({ x: algFromRat(RAT_ZERO), y: algFromRat(RAT_ZERO) });
                            else {
                                outPairs.push({ x: algNeg(xRoot), y: algFromRat(RAT_ZERO) });
                                outPairs.push({ x: xRoot, y: algFromRat(RAT_ZERO) });
                            }
                        }
                    }
                }
            }
            // Case y != 0: d2*H1 - d1*H2 = 0 (or H1 if d1==0, H2 if d2==0)
            let A;
            let B;
            let C;
            let refEq = h1;
            if (h1.d.num === 0n) {
                A = h1.a;
                B = h1.b;
                C = h1.c;
                refEq = h2;
            }
            else if (h2.d.num === 0n) {
                A = h2.a;
                B = h2.b;
                C = h2.c;
                refEq = h1;
            }
            else {
                A = ratSub(ratMul(h2.d, h1.a), ratMul(h1.d, h2.a));
                B = ratSub(ratMul(h2.d, h1.b), ratMul(h1.d, h2.b));
                C = ratSub(ratMul(h2.d, h1.c), ratMul(h1.d, h2.c));
            }
            // Solve A*k^2 + B*k + C = 0
            const kRes = solvePolyCoeffsExact([C, B, A], operation);
            for (const kAlg of kRes.algSolutions) {
                // Compute M = a*k^2 + b*k + c
                const k2 = algMul(kAlg, kAlg);
                if (k2 && kAlg.kind !== 'expr') {
                    const term1 = algMul(k2, algFromRat(refEq.a));
                    const term2 = algMul(kAlg, algFromRat(refEq.b));
                    const sum12 = term1 && term2 ? algAdd(term1, term2) : null;
                    const M = sum12 ? algAdd(sum12, algFromRat(refEq.c)) : null;
                    if (M && algSign(M) !== 0) {
                        if (M.kind === 'rat') {
                            const y2 = ratDiv(refEq.d, M.r);
                            if (y2.num > 0n) {
                                const ySq = sqrtOfAlgScalar(algFromRat(y2));
                                if (ySq) {
                                    for (const yCand of [algNeg(ySq), ySq]) {
                                        const xCand = algMul(kAlg, yCand);
                                        if (xCand)
                                            outPairs.push({ x: xCand, y: yCand });
                                        else {
                                            const xv = algValue(kAlg) * algValue(yCand);
                                            outPairs.push({ x: algFromNumber(xv), y: yCand });
                                        }
                                    }
                                }
                            }
                        }
                        else if (M.kind === 'quad') {
                            // Divide d / (p + q*sqrt(m)) = d*(p - q*sqrt(m)) / (p^2 - q^2*m)
                            const norm = ratSub(ratMul(M.p, M.p), ratMul(ratMul(M.q, M.q), { num: M.m, den: 1n }));
                            if (norm.num !== 0n) {
                                const conj = algFromQuad(M.p, ratNeg(M.q), M.m);
                                const y2 = algDivRat(algMul(algFromRat(refEq.d), conj), norm);
                                if (y2 && algSign(y2) > 0) {
                                    const ySq = sqrtOfAlgScalar(y2);
                                    if (ySq) {
                                        for (const yCand of [algNeg(ySq), ySq]) {
                                            const xCand = algMul(kAlg, yCand) ?? algFromNumber(algValue(kAlg) * algValue(yCand));
                                            outPairs.push({ x: xCand, y: yCand });
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
            return formatSolutionPairs(outPairs, 'homogeneous-deg2');
        }
    }
    throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, operation, 'Could not solve system analytically with supported THCS linear, substitution, symmetric, or homogeneous methods.');
}
/**
 * Solve THCS systems of equations with exact rational & radical arithmetic:
 * linear 2x2 (with Cramer D, Dx, Dy), nxn Gauss-Jordan, substitution systems,
 * linear-quadratic systems, symmetric Type I & II systems, and homogeneous degree-2 systems.
 */
export function solveSystem(equations, options = {}) {
    assertPlainObject(options, 'solveSystem');
    rejectUnknownKeys(options, ['variables', 'signal'], 'solveSystem');
    checkAborted(options.signal, 'solveSystem');
    if (equations && typeof equations === 'object' && !Array.isArray(equations) && 'A' in equations && 'b' in equations) {
        assertPlainObject(equations, 'solveSystem');
        rejectUnknownKeys(equations, ['A', 'b', 'variables'], 'solveSystem');
        const A = equations.A;
        const b = equations.b;
        if (!Array.isArray(A) || !Array.isArray(b) || A.length === 0 || A.length !== b.length) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'solveSystem', 'Matrix A and vector b must be non-empty arrays with matching row count.');
        }
        const cols = A[0]?.length ?? 0;
        if (cols === 0 || !A.every((row) => Array.isArray(row) && row.length === cols)) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'solveSystem', 'All rows in matrix A must be non-empty arrays of identical length.');
        }
        const defaultVars = Array.from({ length: cols }, (_, i) => ['x', 'y', 'z', 't', 'u', 'v', 'w'][i] ?? `x${i + 1}`);
        const variables = orderSystemVariables(defaultVars, options.variables ?? equations.variables);
        if (variables.length !== cols) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'solveSystem', `Expected ${cols} variable names to match matrix columns (received ${variables.length}).`);
        }
        const ratA = A.map((row) => row.map((v) => ratParse(v)));
        const ratB = b.map((v) => ratParse(v));
        return solveLinearMatrixExact(ratA, ratB, variables);
    }
    if (!Array.isArray(equations) || equations.length === 0 || !equations.every((e) => typeof e === 'string')) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'solveSystem', 'Expected a non-empty array of equation strings or { A, b } matrix specification.');
    }
    return solveSystemEquations(equations, options.variables, options.signal, 'solveSystem', 0);
}
