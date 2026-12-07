import { createFunction, formatNumber, } from '../core/factories.js';
import { FastCalcError, FASTCALC_ERROR_CODES } from '../errors/index.js';
import { ratAbs, ratAdd, ratDiv, ratEquals, ratMul, ratNeg, ratNormalize, ratParse, ratSub, ratToNumber, ratToString, } from '../internal/math/index.js';
import { compileExpression, extractVariables, getCallArgs, makeCallNode, parseExpression, } from '../internal/parser/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertPlainObject, checkAborted, enforceLimit, rejectUnknownKeys, validateFinite, validateId, validateRange, } from '../internal/validation/index.js';
import { combineLikeAdditiveTerms, expandToPolyMap, formatAstExpr, formatAstLatex, polyCoeffsAdd, polyCoeffsDiv, polyCoeffsGcd, polyCoeffsMul, simplifyAstNode, trimPolyCoeffs, } from './algebra.js';
import { polyMapToUnivariateInXWithParamCoeffs } from './elementary.js';
import { algFromRat, algToExactScalar, algValue, NonAlgebraicSignal, ratToLatex, solveEquation, solveInequality, solvePolyCoeffsExact, splitEquationSides, substituteAstVar, toRationalPoly, } from './equations.js';
import { evaluateExact } from './exact.js';
import { analyzeExactDomain, resolveTargetInfo, } from './general-functions.js';
import { buildIntervalEntity, createIntervalSet, intersectIntervals, normalizeIntervals, } from './intervals.js';
const RAT_ZERO = Object.freeze({ num: 0n, den: 1n });
const RAT_ONE = Object.freeze({ num: 1n, den: 1n });
const RAT_TWO = Object.freeze({ num: 2n, den: 1n });
const RAT_THREE = Object.freeze({ num: 3n, den: 1n });
const MAX_SYMBOLIC_ORDER = 20;
const MAX_NUMERIC_ORDER = 8;
const NON_SMOOTH_FUNCS = new Set(['floor', 'ceil', 'round', 'trunc', 'frac', 'sign']);
class NonSymbolicDerivativeSignal {
}
// ============================================================================
// AST Helpers & Symbolic Differentiation Engine
// ============================================================================
function ratToAstNode(r) {
    const n = ratNormalize(r.num, r.den);
    if (n.den === 1n) {
        const val = Number(n.num);
        if (n.num < 0n) {
            return { kind: 'unary', op: '-', arg: { kind: 'number', value: Math.abs(val) } };
        }
        return { kind: 'number', value: val };
    }
    const absNum = Number(n.num < 0n ? -n.num : n.num);
    const denVal = Number(n.den);
    const frac = {
        kind: 'binary',
        op: '/',
        left: { kind: 'number', value: absNum },
        right: { kind: 'number', value: denVal },
    };
    return n.num < 0n ? { kind: 'unary', op: '-', arg: frac } : frac;
}
function tryNodeRat(node) {
    if (node.kind === 'number')
        return ratParse(node.value);
    if (node.kind === 'unary') {
        const inner = tryNodeRat(node.arg);
        if (!inner)
            return null;
        return node.op === '-' ? ratNeg(inner) : inner;
    }
    if (node.kind === 'binary' && node.op === '/') {
        const l = tryNodeRat(node.left);
        const r = tryNodeRat(node.right);
        if (l && r && r.num !== 0n)
            return ratDiv(l, r);
    }
    return null;
}
function containsVar(node, variable) {
    return extractVariables(node).includes(variable);
}
export function polyCoeffsToAst(coeffs, variable) {
    const trimmed = trimPolyCoeffs(coeffs);
    if (trimmed.length === 0)
        return { kind: 'number', value: 0 };
    let acc = null;
    for (let deg = trimmed.length - 1; deg >= 0; deg -= 1) {
        const c = trimmed[deg];
        if (!c || c.num === 0n)
            continue;
        const isNeg = c.num < 0n;
        const absC = ratAbs(c);
        const isOne = absC.num === 1n && absC.den === 1n;
        let varPart = null;
        if (deg === 1) {
            varPart = { kind: 'ident', name: variable };
        }
        else if (deg > 1) {
            varPart = {
                kind: 'binary',
                op: '^',
                left: { kind: 'ident', name: variable },
                right: { kind: 'number', value: deg },
            };
        }
        let unsigned;
        if (varPart === null) {
            unsigned = ratToAstNode(absC);
        }
        else if (isOne) {
            unsigned = varPart;
        }
        else {
            unsigned = { kind: 'binary', op: '*', left: ratToAstNode(absC), right: varPart };
        }
        if (acc === null) {
            acc = isNeg ? { kind: 'unary', op: '-', arg: unsigned } : unsigned;
        }
        else {
            acc = { kind: 'binary', op: isNeg ? '-' : '+', left: acc, right: unsigned };
        }
    }
    return acc ?? { kind: 'number', value: 0 };
}
export function polyDerivCoeffs(coeffs) {
    const out = [];
    for (let i = 1; i < coeffs.length; i += 1) {
        out.push(ratMul(coeffs[i], { num: BigInt(i), den: 1n }));
    }
    return trimPolyCoeffs(out);
}
function splitProductFactors(node, coeffRef, factors) {
    const r = tryNodeRat(node);
    if (r) {
        coeffRef.val = ratMul(coeffRef.val, r);
        return;
    }
    if (node.kind === 'unary') {
        if (node.op === '-')
            coeffRef.val = ratNeg(coeffRef.val);
        splitProductFactors(node.arg, coeffRef, factors);
        return;
    }
    if (node.kind === 'binary' && node.op === '*') {
        splitProductFactors(node.left, coeffRef, factors);
        splitProductFactors(node.right, coeffRef, factors);
        return;
    }
    if (node.kind === 'binary' && node.op === '/') {
        const denR = tryNodeRat(node.right);
        if (denR && denR.num !== 0n) {
            coeffRef.val = ratDiv(coeffRef.val, denR);
            splitProductFactors(node.left, coeffRef, factors);
            return;
        }
    }
    factors.push(node);
}
function canonicalProductNode(node) {
    if (node.kind === 'unary') {
        const inner = canonicalProductNode(node.arg);
        return node.op === '-' ? { kind: 'unary', op: '-', arg: inner } : inner;
    }
    if (node.kind === 'call') {
        return makeCallNode(node.name, getCallArgs(node).map(simplifyCalculusAst));
    }
    if (node.kind !== 'binary')
        return node;
    if (node.op !== '*') {
        if (node.op === '/') {
            const denR = tryNodeRat(node.right);
            if (denR && denR.num !== 0n) {
                return canonicalProductNode({
                    kind: 'binary',
                    op: '*',
                    left: ratToAstNode(ratDiv(RAT_ONE, denR)),
                    right: node.left,
                });
            }
        }
        return {
            kind: 'binary',
            op: node.op,
            left: simplifyCalculusAst(node.left),
            right: simplifyCalculusAst(node.right),
        };
    }
    const coeffRef = { val: RAT_ONE };
    const rawFactors = [];
    splitProductFactors(node, coeffRef, rawFactors);
    if (coeffRef.val.num === 0n) {
        return { kind: 'number', value: 0 };
    }
    // Group identical factors into powers (including u * u^k -> u^(k+1))
    const powerBuckets = new Map();
    const nonGrouped = [];
    for (const rawF of rawFactors) {
        const f = simplifyCalculusAst(rawF);
        const fRat = tryNodeRat(f);
        if (fRat) {
            coeffRef.val = ratMul(coeffRef.val, fRat);
            if (coeffRef.val.num === 0n)
                return { kind: 'number', value: 0 };
            continue;
        }
        if (f.kind === 'binary' && f.op === '^') {
            const expR = tryNodeRat(f.right);
            const baseKey = formatAstExpr(f.left);
            if (expR) {
                const existing = powerBuckets.get(baseKey);
                if (existing && existing.exp) {
                    existing.exp = ratAdd(existing.exp, expR);
                }
                else if (!existing) {
                    powerBuckets.set(baseKey, { base: f.left, exp: expR, rawExp: null });
                }
                else {
                    nonGrouped.push(f);
                }
                continue;
            }
            nonGrouped.push(f);
            continue;
        }
        const baseKey = formatAstExpr(f);
        const existing = powerBuckets.get(baseKey);
        if (existing && existing.exp) {
            existing.exp = ratAdd(existing.exp, RAT_ONE);
        }
        else if (!existing) {
            powerBuckets.set(baseKey, { base: f, exp: RAT_ONE, rawExp: null });
        }
        else {
            nonGrouped.push(f);
        }
    }
    const combinedFactors = [];
    for (const bucket of powerBuckets.values()) {
        if (bucket.exp) {
            if (bucket.exp.num === 0n)
                continue;
            if (bucket.exp.num === 1n && bucket.exp.den === 1n) {
                combinedFactors.push(bucket.base);
            }
            else {
                combinedFactors.push({
                    kind: 'binary',
                    op: '^',
                    left: bucket.base,
                    right: ratToAstNode(bucket.exp),
                });
            }
        }
        else if (bucket.rawExp) {
            combinedFactors.push({
                kind: 'binary',
                op: '^',
                left: bucket.base,
                right: bucket.rawExp,
            });
        }
    }
    combinedFactors.push(...nonGrouped);
    combinedFactors.sort((a, b) => formatAstExpr(a).localeCompare(formatAstExpr(b)));
    const isNeg = coeffRef.val.num < 0n;
    const absC = ratAbs(coeffRef.val);
    let body = null;
    if (combinedFactors.length === 0) {
        body = ratToAstNode(absC);
    }
    else {
        let startIdx = 0;
        if (!ratEquals(absC, RAT_ONE)) {
            if (absC.den === 1n) {
                body = ratToAstNode(absC);
            }
            else if (absC.num === 1n) {
                // Put /den at the end later, or keep rational coeff in front
                body = ratToAstNode(absC);
            }
            else {
                body = ratToAstNode(absC);
            }
        }
        else {
            body = combinedFactors[0];
            startIdx = 1;
        }
        for (let i = startIdx; i < combinedFactors.length; i += 1) {
            body = { kind: 'binary', op: '*', left: body, right: combinedFactors[i] };
        }
    }
    return isNeg ? { kind: 'unary', op: '-', arg: body } : body;
}
export function simplifyCalculusAst(node) {
    const step1 = simplifyAstNode(node);
    let normalized;
    if (step1.kind === 'binary' && (step1.op === '+' || step1.op === '-')) {
        normalized = {
            kind: 'binary',
            op: step1.op,
            left: simplifyCalculusAst(step1.left),
            right: simplifyCalculusAst(step1.right),
        };
    }
    else if (step1.kind === 'binary' && step1.op === '*') {
        normalized = canonicalProductNode(step1);
    }
    else if (step1.kind === 'binary' && step1.op === '/') {
        const l = simplifyCalculusAst(step1.left);
        const r = simplifyCalculusAst(step1.right);
        const denR = tryNodeRat(r);
        if (denR && denR.num !== 0n) {
            normalized = canonicalProductNode({
                kind: 'binary',
                op: '*',
                left: ratToAstNode(ratDiv(RAT_ONE, denR)),
                right: l,
            });
        }
        else {
            normalized = { kind: 'binary', op: '/', left: l, right: r };
        }
    }
    else if (step1.kind === 'binary' && step1.op === '^') {
        normalized = {
            kind: 'binary',
            op: '^',
            left: simplifyCalculusAst(step1.left),
            right: simplifyCalculusAst(step1.right),
        };
    }
    else if (step1.kind === 'unary') {
        const inner = simplifyCalculusAst(step1.arg);
        normalized = step1.op === '-' ? { kind: 'unary', op: '-', arg: inner } : inner;
    }
    else if (step1.kind === 'call') {
        normalized = makeCallNode(step1.name, getCallArgs(step1).map(simplifyCalculusAst));
    }
    else {
        normalized = step1;
    }
    return simplifyAstNode(combineLikeAdditiveTerms(simplifyAstNode(normalized)));
}
function tryRationalDerivativeAst(node, variable) {
    try {
        const rp = toRationalPoly(node, variable, 'computeDerivative');
        if (rp.num.length === 0)
            return { kind: 'number', value: 0 };
        if (rp.den.length === 1) {
            const den0 = rp.den[0];
            const pScaled = rp.num.map((c) => ratDiv(c, den0));
            return polyCoeffsToAst(polyDerivCoeffs(pScaled), variable);
        }
        const pPrime = polyDerivCoeffs(rp.num);
        const qPrime = polyDerivCoeffs(rp.den);
        const num = polyCoeffsAdd(polyCoeffsMul(pPrime, rp.den), polyCoeffsMul(rp.num, qPrime), -1);
        if (num.length === 0)
            return { kind: 'number', value: 0 };
        // Cancel any common polynomial factor between num and rp.den
        const g = polyCoeffsGcd(num, rp.den);
        let numReduced = num;
        let denFactor1 = rp.den;
        if (g.length > 1) {
            numReduced = polyCoeffsDiv(num, g, 'computeDerivative').quotient;
            denFactor1 = polyCoeffsDiv(rp.den, g, 'computeDerivative').quotient;
        }
        // Normalize denominator leading coefficient to positive integer/unit if convenient
        const leadQ = rp.den[rp.den.length - 1];
        const leadQ1 = denFactor1[denFactor1.length - 1];
        const scaleDen = ratMul(leadQ, leadQ1);
        const monicQ = rp.den.map((c) => ratDiv(c, leadQ));
        const monicQ1 = denFactor1.map((c) => ratDiv(c, leadQ1));
        const scaledNum = numReduced.map((c) => ratDiv(c, scaleDen));
        const numAst = polyCoeffsToAst(scaledNum, variable);
        if (monicQ1.length === 1) {
            return { kind: 'binary', op: '/', left: numAst, right: polyCoeffsToAst(monicQ, variable) };
        }
        if (monicQ.length === monicQ1.length && monicQ.every((c, i) => ratEquals(c, monicQ1[i]))) {
            return {
                kind: 'binary',
                op: '/',
                left: numAst,
                right: {
                    kind: 'binary',
                    op: '^',
                    left: polyCoeffsToAst(monicQ, variable),
                    right: { kind: 'number', value: 2 },
                },
            };
        }
        return {
            kind: 'binary',
            op: '/',
            left: numAst,
            right: polyCoeffsToAst(polyCoeffsMul(monicQ, monicQ1), variable),
        };
    }
    catch (err) {
        if (err instanceof NonAlgebraicSignal)
            return null;
        throw err;
    }
}
export function differentiateAstNode(node, variable) {
    const ratAst = tryRationalDerivativeAst(node, variable);
    if (ratAst !== null)
        return ratAst;
    if (!containsVar(node, variable)) {
        return { kind: 'number', value: 0 };
    }
    switch (node.kind) {
        case 'number':
            return { kind: 'number', value: 0 };
        case 'ident':
            return { kind: 'number', value: node.name === variable ? 1 : 0 };
        case 'unary': {
            const dArg = differentiateAstNode(node.arg, variable);
            return node.op === '-' ? { kind: 'unary', op: '-', arg: dArg } : dArg;
        }
        case 'binary': {
            const u = node.left;
            const v = node.right;
            const uHas = containsVar(u, variable);
            const vHas = containsVar(v, variable);
            if (node.op === '+' || node.op === '-') {
                return {
                    kind: 'binary',
                    op: node.op,
                    left: differentiateAstNode(u, variable),
                    right: differentiateAstNode(v, variable),
                };
            }
            if (node.op === '*') {
                if (!uHas) {
                    return { kind: 'binary', op: '*', left: u, right: differentiateAstNode(v, variable) };
                }
                if (!vHas) {
                    return { kind: 'binary', op: '*', left: v, right: differentiateAstNode(u, variable) };
                }
                const du = differentiateAstNode(u, variable);
                const dv = differentiateAstNode(v, variable);
                return {
                    kind: 'binary',
                    op: '+',
                    left: { kind: 'binary', op: '*', left: du, right: v },
                    right: { kind: 'binary', op: '*', left: u, right: dv },
                };
            }
            if (node.op === '/') {
                if (!vHas) {
                    return { kind: 'binary', op: '/', left: differentiateAstNode(u, variable), right: v };
                }
                const du = differentiateAstNode(u, variable);
                const dv = differentiateAstNode(v, variable);
                const vSq = { kind: 'binary', op: '^', left: v, right: { kind: 'number', value: 2 } };
                if (!uHas) {
                    return {
                        kind: 'binary',
                        op: '/',
                        left: {
                            kind: 'unary',
                            op: '-',
                            arg: { kind: 'binary', op: '*', left: u, right: dv },
                        },
                        right: vSq,
                    };
                }
                return {
                    kind: 'binary',
                    op: '/',
                    left: {
                        kind: 'binary',
                        op: '-',
                        left: { kind: 'binary', op: '*', left: du, right: v },
                        right: { kind: 'binary', op: '*', left: u, right: dv },
                    },
                    right: vSq,
                };
            }
            // '^'
            if (!vHas) {
                const vRat = tryNodeRat(simplifyAstNode(v));
                if (vRat && vRat.num === 0n)
                    return { kind: 'number', value: 0 };
                const du = differentiateAstNode(u, variable);
                if (vRat && vRat.num === 1n && vRat.den === 1n)
                    return du;
                const expMinusOne = vRat
                    ? ratToAstNode(ratSub(vRat, RAT_ONE))
                    : { kind: 'binary', op: '-', left: v, right: { kind: 'number', value: 1 } };
                const uPow = vRat && ratEquals(ratSub(vRat, RAT_ONE), RAT_ONE)
                    ? u
                    : { kind: 'binary', op: '^', left: u, right: expMinusOne };
                return {
                    kind: 'binary',
                    op: '*',
                    left: { kind: 'binary', op: '*', left: v, right: uPow },
                    right: du,
                };
            }
            if (!uHas) {
                const dv = differentiateAstNode(v, variable);
                if (u.kind === 'ident' && (u.name === 'e' || u.name === 'E')) {
                    return {
                        kind: 'binary',
                        op: '*',
                        left: { kind: 'call', name: 'exp', arg: v },
                        right: dv,
                    };
                }
                return {
                    kind: 'binary',
                    op: '*',
                    left: {
                        kind: 'binary',
                        op: '*',
                        left: { kind: 'binary', op: '^', left: u, right: v },
                        right: { kind: 'call', name: 'ln', arg: u },
                    },
                    right: dv,
                };
            }
            // General u(x)^v(x)
            const du = differentiateAstNode(u, variable);
            const dv = differentiateAstNode(v, variable);
            return {
                kind: 'binary',
                op: '*',
                left: { kind: 'binary', op: '^', left: u, right: v },
                right: {
                    kind: 'binary',
                    op: '+',
                    left: { kind: 'binary', op: '*', left: dv, right: { kind: 'call', name: 'ln', arg: u } },
                    right: {
                        kind: 'binary',
                        op: '*',
                        left: v,
                        right: { kind: 'binary', op: '/', left: du, right: u },
                    },
                },
            };
        }
        case 'call': {
            if (NON_SMOOTH_FUNCS.has(node.name)) {
                throw new NonSymbolicDerivativeSignal();
            }
            if (node.name === 'logBase') {
                const args = getCallArgs(node);
                if (args.length !== 2) {
                    throw new NonSymbolicDerivativeSignal();
                }
                const baseNode = args[0];
                const argNode = args[1];
                if (!containsVar(baseNode, variable)) {
                    const duArg = differentiateAstNode(argNode, variable);
                    return {
                        kind: 'binary',
                        op: '/',
                        left: duArg,
                        right: {
                            kind: 'binary',
                            op: '*',
                            left: argNode,
                            right: { kind: 'call', name: 'ln', arg: baseNode },
                        },
                    };
                }
                return differentiateAstNode({
                    kind: 'binary',
                    op: '/',
                    left: { kind: 'call', name: 'ln', arg: argNode },
                    right: { kind: 'call', name: 'ln', arg: baseNode },
                }, variable);
            }
            const u = node.arg;
            const du = differentiateAstNode(u, variable);
            const chain = (outerDeriv) => ({
                kind: 'binary',
                op: '*',
                left: outerDeriv,
                right: du,
            });
            switch (node.name) {
                case 'sin':
                    return chain({ kind: 'call', name: 'cos', arg: u });
                case 'cos':
                    return chain({ kind: 'unary', op: '-', arg: { kind: 'call', name: 'sin', arg: u } });
                case 'tan':
                    return {
                        kind: 'binary',
                        op: '/',
                        left: du,
                        right: {
                            kind: 'binary',
                            op: '^',
                            left: { kind: 'call', name: 'cos', arg: u },
                            right: { kind: 'number', value: 2 },
                        },
                    };
                case 'cot':
                    return {
                        kind: 'unary',
                        op: '-',
                        arg: {
                            kind: 'binary',
                            op: '/',
                            left: du,
                            right: {
                                kind: 'binary',
                                op: '^',
                                left: { kind: 'call', name: 'sin', arg: u },
                                right: { kind: 'number', value: 2 },
                            },
                        },
                    };
                case 'sec':
                    return chain({
                        kind: 'binary',
                        op: '*',
                        left: { kind: 'call', name: 'sec', arg: u },
                        right: { kind: 'call', name: 'tan', arg: u },
                    });
                case 'csc':
                    return chain({
                        kind: 'unary',
                        op: '-',
                        arg: {
                            kind: 'binary',
                            op: '*',
                            left: { kind: 'call', name: 'csc', arg: u },
                            right: { kind: 'call', name: 'cot', arg: u },
                        },
                    });
                case 'asin':
                    return {
                        kind: 'binary',
                        op: '/',
                        left: du,
                        right: {
                            kind: 'call',
                            name: 'sqrt',
                            arg: {
                                kind: 'binary',
                                op: '-',
                                left: { kind: 'number', value: 1 },
                                right: { kind: 'binary', op: '^', left: u, right: { kind: 'number', value: 2 } },
                            },
                        },
                    };
                case 'acos':
                    return {
                        kind: 'unary',
                        op: '-',
                        arg: {
                            kind: 'binary',
                            op: '/',
                            left: du,
                            right: {
                                kind: 'call',
                                name: 'sqrt',
                                arg: {
                                    kind: 'binary',
                                    op: '-',
                                    left: { kind: 'number', value: 1 },
                                    right: { kind: 'binary', op: '^', left: u, right: { kind: 'number', value: 2 } },
                                },
                            },
                        },
                    };
                case 'atan':
                    return {
                        kind: 'binary',
                        op: '/',
                        left: du,
                        right: {
                            kind: 'binary',
                            op: '+',
                            left: { kind: 'number', value: 1 },
                            right: { kind: 'binary', op: '^', left: u, right: { kind: 'number', value: 2 } },
                        },
                    };
                case 'arccot':
                case 'acot':
                    return {
                        kind: 'unary',
                        op: '-',
                        arg: {
                            kind: 'binary',
                            op: '/',
                            left: du,
                            right: {
                                kind: 'binary',
                                op: '+',
                                left: { kind: 'number', value: 1 },
                                right: { kind: 'binary', op: '^', left: u, right: { kind: 'number', value: 2 } },
                            },
                        },
                    };
                case 'exp':
                    return chain({ kind: 'call', name: 'exp', arg: u });
                case 'ln':
                    return { kind: 'binary', op: '/', left: du, right: u };
                case 'log':
                    return {
                        kind: 'binary',
                        op: '/',
                        left: du,
                        right: {
                            kind: 'binary',
                            op: '*',
                            left: u,
                            right: { kind: 'call', name: 'ln', arg: { kind: 'number', value: 10 } },
                        },
                    };
                case 'log2':
                    return {
                        kind: 'binary',
                        op: '/',
                        left: du,
                        right: {
                            kind: 'binary',
                            op: '*',
                            left: u,
                            right: { kind: 'call', name: 'ln', arg: { kind: 'number', value: 2 } },
                        },
                    };
                case 'sqrt':
                    return {
                        kind: 'binary',
                        op: '/',
                        left: du,
                        right: {
                            kind: 'binary',
                            op: '*',
                            left: { kind: 'number', value: 2 },
                            right: { kind: 'call', name: 'sqrt', arg: u },
                        },
                    };
                case 'cbrt':
                    return {
                        kind: 'binary',
                        op: '/',
                        left: du,
                        right: {
                            kind: 'binary',
                            op: '*',
                            left: { kind: 'number', value: 3 },
                            right: {
                                kind: 'binary',
                                op: '^',
                                left: { kind: 'call', name: 'cbrt', arg: u },
                                right: { kind: 'number', value: 2 },
                            },
                        },
                    };
                case 'abs':
                    return {
                        kind: 'binary',
                        op: '*',
                        left: { kind: 'binary', op: '/', left: u, right: { kind: 'call', name: 'abs', arg: u } },
                        right: du,
                    };
                default:
                    throw new NonSymbolicDerivativeSignal();
            }
        }
    }
}
export function trySymbolicDerivativeAst(ast, variable, order) {
    try {
        let cur = ast;
        for (let k = 0; k < order; k += 1) {
            cur = simplifyCalculusAst(differentiateAstNode(cur, variable));
        }
        const expr = formatAstExpr(cur);
        // Validate that the simplified AST stays within parser bounds and re-parses cleanly
        parseExpression(expr);
        return cur;
    }
    catch (err) {
        if (err instanceof NonSymbolicDerivativeSignal)
            return null;
        if (err instanceof FastCalcError && err.code === FASTCALC_ERROR_CODES.LIMIT_EXCEEDED) {
            return null;
        }
        throw err;
    }
}
export function numericNthDerivative(fn, x, order, customStep) {
    if (order === 1) {
        const h = customStep ?? 1e-5;
        const f1 = fn(x + h);
        const f2 = fn(x - h);
        const f3 = fn(x + 2 * h);
        const f4 = fn(x - 2 * h);
        if (Number.isFinite(f3) && Number.isFinite(f4) && Number.isFinite(f1) && Number.isFinite(f2)) {
            return (-f3 + 8 * f1 - 8 * f2 + f4) / (12 * h);
        }
        return (f1 - f2) / (2 * h);
    }
    if (order === 2) {
        const h = customStep ?? 1e-4;
        return (fn(x + h) - 2 * fn(x) + fn(x - h)) / (h * h);
    }
    const h = customStep ?? Math.pow(10, -4.5 / order);
    let sum = 0;
    let binom = 1;
    for (let j = 0; j <= order; j += 1) {
        if (j > 0)
            binom = (binom * (order - j + 1)) / j;
        const sign = j % 2 === 0 ? 1 : -1;
        sum += sign * binom * fn(x + (order / 2 - j) * h);
    }
    return sum / Math.pow(h, order);
}
function tryExactScalarAtAst(ast, variable, at) {
    try {
        const atRat = ratParse(at);
        const substituted = substituteAstVar(ast, variable, ratToAstNode(atRat));
        const ev = evaluateExact(substituted, {});
        if (ev.isExact && ev.rat !== null) {
            return algToExactScalar(algFromRat(ev.rat));
        }
    }
    catch {
        // non-exact or irrational
    }
    return null;
}
// ============================================================================
// STT 59 & 60: computeDerivative & deriveDerivative
// ============================================================================
/** Compute the symbolic and/or numeric n-th derivative f^(n)(x) of a function or expression. */
export function computeDerivative(target, options = {}) {
    assertPlainObject(options, 'computeDerivative');
    rejectUnknownKeys(options, ['at', 'order', 'variable', 'step', 'id', 'context'], 'computeDerivative');
    const order = options.order !== undefined
        ? validateFinite(options.order, 'computeDerivative', 'order')
        : 1;
    if (!Number.isInteger(order) || order < 1) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'computeDerivative', 'Derivative "order" must be a positive integer (>= 1).');
    }
    const at = options.at !== undefined ? validateFinite(options.at, 'computeDerivative', 'at') : null;
    const customStep = options.step !== undefined ? validateFinite(options.step, 'computeDerivative', 'step') : undefined;
    if (customStep !== undefined && customStep <= 0) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'computeDerivative', 'Finite difference "step" must be > 0.');
    }
    const resolved = resolveTargetInfo(target, options.variable, 'computeDerivative');
    const variable = resolved.variable;
    let derivAst = null;
    if (resolved.ast !== null) {
        enforceLimit(order, MAX_SYMBOLIC_ORDER, 'computeDerivative', 'order');
        derivAst = trySymbolicDerivativeAst(resolved.ast, variable, order);
    }
    if (derivAst !== null) {
        const expr = formatAstExpr(derivAst);
        const latex = formatAstLatex(derivAst);
        const compiled = compileExpression(expr);
        const evalFn = (x, params) => compiled(params ? { ...params, [variable]: x } : { [variable]: x });
        const derivativeFunction = createFunction(expr, {
            variable,
            ...(options.id !== undefined ? { id: options.id } : {}),
            ...(options.context !== undefined ? { context: options.context } : {}),
            ...(resolved.boundedDomain ? { domain: resolved.boundedDomain } : {}),
        });
        let value = null;
        let exactValue = null;
        if (at !== null) {
            const raw = evalFn(at);
            value = Number.isFinite(raw) ? (Math.abs(raw) < 1e-12 ? 0 : raw) : null;
            if (value !== null) {
                exactValue = tryExactScalarAtAst(derivAst, variable, at);
            }
        }
        return deepFreeze({
            kind: 'derivative-analysis',
            order,
            variable,
            isSymbolic: true,
            expr,
            latex,
            at,
            value,
            exactValue,
            derivativeFunction,
            evaluate: evalFn,
        });
    }
    enforceLimit(order, MAX_NUMERIC_ORDER, 'computeDerivative', 'order');
    const evalFn = (x, params) => numericNthDerivative((u) => resolved.fn(u, params), x, order, customStep);
    const derivativeFunction = createFunction(evalFn, {
        variable,
        ...(options.id !== undefined ? { id: options.id } : {}),
        ...(options.context !== undefined ? { context: options.context } : {}),
        ...(resolved.boundedDomain ? { domain: resolved.boundedDomain } : {}),
    });
    let value = null;
    if (at !== null) {
        const raw = evalFn(at);
        value = Number.isFinite(raw) ? (Math.abs(raw) < 1e-10 ? 0 : raw) : null;
    }
    return deepFreeze({
        kind: 'derivative-analysis',
        order,
        variable,
        isSymbolic: false,
        expr: null,
        latex: null,
        at,
        value,
        exactValue: null,
        derivativeFunction,
        evaluate: evalFn,
    });
}
/** Derive a new FunctionEntity representing f^(n)(x) (symbolic when AST is available). */
export function deriveDerivative(target, options = {}) {
    assertPlainObject(options, 'deriveDerivative');
    rejectUnknownKeys(options, ['order', 'variable', 'step', 'id', 'context', 'meta'], 'deriveDerivative');
    const res = computeDerivative(target, {
        order: options.order,
        variable: options.variable,
        step: options.step,
        id: options.id,
        context: options.context,
    });
    if (options.meta === undefined) {
        return res.derivativeFunction;
    }
    return createFunction(res.expr ?? res.evaluate, {
        variable: res.variable,
        ...(options.id !== undefined ? { id: options.id } : {}),
        ...(options.context !== undefined ? { context: options.context } : {}),
        meta: options.meta,
    });
}
// ============================================================================
// STT 61: computeDifferential (dy = f'(x) dx & Linear Approximation)
// ============================================================================
function formatLinearApproxStrings(x0, y0, slope, variable) {
    const x0Fmt = formatNumber(x0, { decimals: 6 });
    const y0Fmt = formatNumber(y0, { decimals: 6 });
    const mFmt = formatNumber(slope, { decimals: 6 });
    const intercept = y0 - slope * x0;
    const bClean = Math.abs(intercept) < 1e-12 ? 0 : intercept;
    const bFmt = formatNumber(Math.abs(bClean), { decimals: 6 });
    const bSign = bClean >= 0 ? '+' : '-';
    let expr;
    let latex;
    if (Math.abs(slope) < 1e-12) {
        expr = y0Fmt;
        latex = y0Fmt;
    }
    else if (Math.abs(bClean) < 1e-12) {
        expr = `${mFmt}*${variable}`;
        latex = `${mFmt}${variable}`;
    }
    else {
        expr = `${mFmt}*${variable} ${bSign} ${bFmt}`;
        latex = `${mFmt}${variable} ${bSign} ${bFmt}`;
    }
    // Fallback comment if caller expects point-slope context
    void x0Fmt;
    return { expr, latex };
}
/** Compute symbolic differential dy = f'(x) dx, numeric differential, and linear approximation L(x). */
export function computeDifferential(target, options = {}) {
    assertPlainObject(options, 'computeDifferential');
    rejectUnknownKeys(options, ['at', 'dx', 'x', 'variable'], 'computeDifferential');
    const resolved = resolveTargetInfo(target, options.variable, 'computeDifferential');
    const variable = resolved.variable;
    const deriv = computeDerivative(target, { order: 1, variable });
    const at = options.at !== undefined ? validateFinite(options.at, 'computeDifferential', 'at') : null;
    let dx = null;
    if (options.dx !== undefined && options.x !== undefined) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, 'computeDifferential', 'Specify either "dx" or "x", not both.');
    }
    if (options.dx !== undefined) {
        dx = validateFinite(options.dx, 'computeDifferential', 'dx');
    }
    else if (options.x !== undefined) {
        if (at === null) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.MISSING_FIELD, 'computeDifferential', 'Field "at" is required when "x" is provided.');
        }
        const targetX = validateFinite(options.x, 'computeDifferential', 'x');
        dx = targetX - at;
    }
    const differentialExpr = deriv.expr !== null ? `(${deriv.expr})*d${variable}` : null;
    const differentialLatex = deriv.latex !== null ? `\\left(${deriv.latex}\\right)\\,d${variable}` : null;
    if (at === null) {
        return deepFreeze({
            kind: 'differential-analysis',
            variable,
            isSymbolic: deriv.isSymbolic,
            derivativeExpr: deriv.expr,
            derivativeLatex: deriv.latex,
            differentialExpr,
            differentialLatex,
            at: null,
            dx,
            valueAt: null,
            slopeAt: null,
            differential: null,
            linearExpr: null,
            linearLatex: null,
            linearApproximation: null,
            actualValue: null,
            actualChange: null,
            approximationError: null,
            exactSlope: null,
            exactDifferential: null,
            linearize: null,
        });
    }
    const y0 = resolved.fn(at);
    if (!Number.isFinite(y0)) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, 'computeDifferential', `Function is not finite at ${variable} = ${at}.`);
    }
    const slopeRaw = deriv.evaluate(at);
    if (!Number.isFinite(slopeRaw)) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, 'computeDifferential', `Derivative is not finite at ${variable} = ${at}.`);
    }
    const slope = Math.abs(slopeRaw) < 1e-12 ? 0 : slopeRaw;
    const exactSlope = deriv.expr !== null ? tryExactScalarAtAst(parseExpression(deriv.expr), variable, at) : null;
    const { expr: linearExpr, latex: linearLatex } = formatLinearApproxStrings(at, y0, slope, variable);
    const linearize = (xVal) => y0 + slope * (xVal - at);
    let differential = null;
    let exactDifferential = null;
    let linearApproximation = null;
    let actualValue = null;
    let actualChange = null;
    let approximationError = null;
    if (dx !== null) {
        differential = slope * dx;
        linearApproximation = y0 + differential;
        if (exactSlope && exactSlope.rat !== null) {
            try {
                const dxRat = ratParse(dx);
                exactDifferential = algToExactScalar(algFromRat(ratMul(exactSlope.rat, dxRat)));
            }
            catch {
                exactDifferential = null;
            }
        }
        const fNext = resolved.fn(at + dx);
        if (Number.isFinite(fNext)) {
            actualValue = fNext;
            actualChange = fNext - y0;
            approximationError = Math.abs(fNext - linearApproximation);
        }
    }
    return deepFreeze({
        kind: 'differential-analysis',
        variable,
        isSymbolic: deriv.isSymbolic,
        derivativeExpr: deriv.expr,
        derivativeLatex: deriv.latex,
        differentialExpr,
        differentialLatex,
        at,
        dx,
        valueAt: y0,
        slopeAt: slope,
        differential,
        linearExpr,
        linearLatex,
        linearApproximation,
        actualValue,
        actualChange,
        approximationError,
        exactSlope,
        exactDifferential,
        linearize,
    });
}
function parseLineDescriptor(lineInput, operation) {
    if (typeof lineInput === 'object' && lineInput !== null) {
        assertPlainObject(lineInput, operation);
        rejectUnknownKeys(lineInput, ['slope', 'intercept'], operation);
        const slope = validateFinite(lineInput.slope, operation, 'line.slope');
        const intercept = validateFinite(lineInput.intercept, operation, 'line.intercept');
        let exactSlope = null;
        let exactIntercept = null;
        try {
            exactSlope = ratParse(slope);
            exactIntercept = ratParse(intercept);
        }
        catch {
            // ignore non-rational
        }
        return { isVertical: false, slope, intercept, exactSlope, exactIntercept };
    }
    if (typeof lineInput !== 'string' || !lineInput.trim()) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, 'Expected a line equation string or { slope, intercept } object.');
    }
    const trimmed = lineInput.trim();
    const hasEq = trimmed.includes('=');
    const exprStr = hasEq
        ? (() => {
            const { lhs, rhs } = splitEquationSides(trimmed, operation);
            return `(${lhs}) - (${rhs})`;
        })()
        : `y - (${trimmed})`;
    const ast = parseExpression(exprStr);
    const atomReg = new Map();
    const poly = expandToPolyMap(ast, atomReg);
    let a = RAT_ZERO;
    let b = RAT_ZERO;
    let c = RAT_ZERO;
    for (const term of poly.values()) {
        const keys = Object.keys(term.factors);
        if (keys.length === 0) {
            c = ratAdd(c, term.coeff);
        }
        else if (keys.length === 1 && keys[0] === 'id:x' && term.factors['id:x'] === 1) {
            a = ratAdd(a, term.coeff);
        }
        else if (keys.length === 1 && keys[0] === 'id:y' && term.factors['id:y'] === 1) {
            b = ratAdd(b, term.coeff);
        }
        else {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, `Line specification "${lineInput}" is not linear in (x, y).`);
        }
    }
    if (a.num === 0n && b.num === 0n) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, `Line specification "${lineInput}" has zero direction coefficients.`);
    }
    if (b.num === 0n) {
        return {
            isVertical: true,
            slope: null,
            intercept: null,
            exactSlope: null,
            exactIntercept: null,
        };
    }
    const exactSlope = ratNeg(ratDiv(a, b));
    const exactIntercept = ratNeg(ratDiv(c, b));
    return {
        isVertical: false,
        slope: ratToNumber(exactSlope),
        intercept: ratToNumber(exactIntercept),
        exactSlope,
        exactIntercept,
    };
}
function findRootsWithTouch(fn, a, b, samples, tol, signal, operation = 'solveTangentLines') {
    const roots = [];
    const step = (b - a) / samples;
    const pushUnique = (r) => {
        const clean = Math.abs(r) < 1e-12 ? 0 : r;
        if (roots.every((ex) => Math.abs(ex - clean) > 1e-5)) {
            roots.push(clean);
        }
    };
    const refineBisect = (lo, hi) => {
        let xLo = lo;
        let xHi = hi;
        let fLo = fn(xLo);
        const fHi = fn(xHi);
        if (!Number.isFinite(fLo) || !Number.isFinite(fHi))
            return null;
        if (Math.abs(fLo) <= tol)
            return xLo;
        if (Math.abs(fHi) <= tol)
            return xHi;
        if (fLo * fHi > 0)
            return null;
        for (let i = 0; i < 80; i += 1) {
            const mid = 0.5 * (xLo + xHi);
            const fMid = fn(mid);
            if (!Number.isFinite(fMid))
                return null;
            if (Math.abs(fMid) <= tol || Math.abs(xHi - xLo) * 0.5 <= tol)
                return mid;
            if (fLo * fMid <= 0) {
                xHi = mid;
            }
            else {
                xLo = mid;
                fLo = fMid;
            }
        }
        return 0.5 * (xLo + xHi);
    };
    const goldenMinAbs = (lo, hi) => {
        const phi = (Math.sqrt(5) - 1) / 2;
        let xLo = lo;
        let xHi = hi;
        let c = xHi - phi * (xHi - xLo);
        let d = xLo + phi * (xHi - xLo);
        let fc = Math.abs(fn(c));
        let fd = Math.abs(fn(d));
        for (let i = 0; i < 60 && Math.abs(xHi - xLo) > 1e-11; i += 1) {
            if (!Number.isFinite(fc) || !Number.isFinite(fd))
                return null;
            if (fc < fd) {
                xHi = d;
                d = c;
                fd = fc;
                c = xHi - phi * (xHi - xLo);
                fc = Math.abs(fn(c));
            }
            else {
                xLo = c;
                c = d;
                fc = fd;
                d = xLo + phi * (xHi - xLo);
                fd = Math.abs(fn(d));
            }
        }
        const mid = 0.5 * (xLo + xHi);
        const v = fn(mid);
        return Number.isFinite(v) && Math.abs(v) <= Math.max(tol * 100, 1e-6) ? mid : null;
    };
    const xs = [];
    const ys = [];
    for (let i = 0; i <= samples; i += 1) {
        if (i % 200 === 0)
            checkAborted(signal, operation);
        const x = i === samples ? b : a + i * step;
        const y = fn(x);
        xs.push(x);
        ys.push(y);
        if (Number.isFinite(y) && Math.abs(y) <= tol)
            pushUnique(x);
    }
    for (let i = 0; i < samples; i += 1) {
        const y0 = ys[i];
        const y1 = ys[i + 1];
        if (!Number.isFinite(y0) || !Number.isFinite(y1))
            continue;
        if (y0 * y1 < 0) {
            const r = refineBisect(xs[i], xs[i + 1]);
            if (r !== null)
                pushUnique(r);
        }
        else if (i > 0 && i < samples) {
            const yPrev = ys[i - 1];
            if (Number.isFinite(yPrev) && Math.abs(y0) <= Math.abs(yPrev) && Math.abs(y0) <= Math.abs(y1)) {
                const touch = goldenMinAbs(xs[i - 1], xs[i + 1]);
                if (touch !== null)
                    pushUnique(touch);
            }
        }
    }
    return roots.sort((u, v) => u - v);
}
function formatLineStrings(slope, intercept, exactSlope, exactIntercept) {
    const sClean = Math.abs(slope) < 1e-12 ? 0 : slope;
    const bClean = Math.abs(intercept) < 1e-12 ? 0 : intercept;
    const slopeStr = exactSlope && exactSlope.rat !== null ? exactSlope.exact : formatNumber(sClean, { decimals: 6 });
    const slopeTex = exactSlope && exactSlope.rat !== null ? exactSlope.latex : formatNumber(sClean, { decimals: 6 });
    if (sClean === 0) {
        const bStr = exactIntercept && exactIntercept.rat !== null
            ? exactIntercept.exact
            : formatNumber(bClean, { decimals: 6 });
        const bTex = exactIntercept && exactIntercept.rat !== null
            ? exactIntercept.latex
            : formatNumber(bClean, { decimals: 6 });
        return { equation: `y = ${bStr}`, latex: `y = ${bTex}` };
    }
    const xTermExpr = sClean === 1 ? 'x' : sClean === -1 ? '-x' : `${slopeStr}*x`;
    const xTermLatex = sClean === 1 ? 'x' : sClean === -1 ? '-x' : `${slopeTex}x`;
    if (bClean === 0) {
        return { equation: `y = ${xTermExpr}`, latex: `y = ${xTermLatex}` };
    }
    const sign = bClean > 0 ? ' + ' : ' - ';
    const absB = Math.abs(bClean);
    const absBStr = exactIntercept && exactIntercept.rat !== null
        ? ratToString(ratAbs(exactIntercept.rat))
        : formatNumber(absB, { decimals: 6 });
    const absBTex = exactIntercept && exactIntercept.rat !== null
        ? ratToLatex(ratAbs(exactIntercept.rat))
        : formatNumber(absB, { decimals: 6 });
    return {
        equation: `y = ${xTermExpr}${sign}${absBStr}`,
        latex: `y = ${xTermLatex}${sign}${absBTex}`,
    };
}
/**
 * Solve tangent line problems:
 * - at x0 (`at`)
 * - at y0 (`atY`)
 * - given slope k (`slope`)
 * - parallel to line d (`parallelTo`)
 * - perpendicular to line d (`perpendicularTo`)
 * - passing through point A(xA, yA) (`through`)
 */
export function solveTangentLines(target, options) {
    assertPlainObject(options, 'solveTangentLines');
    rejectUnknownKeys(options, [
        'at',
        'atY',
        'slope',
        'parallelTo',
        'perpendicularTo',
        'through',
        'range',
        'variable',
        'samples',
        'tolerance',
        'signal',
    ], 'solveTangentLines');
    checkAborted(options.signal, 'solveTangentLines');
    const modesPresent = [];
    if (options.at !== undefined)
        modesPresent.push('at');
    if (options.atY !== undefined)
        modesPresent.push('atY');
    if (options.slope !== undefined)
        modesPresent.push('slope');
    if (options.parallelTo !== undefined)
        modesPresent.push('parallel');
    if (options.perpendicularTo !== undefined)
        modesPresent.push('perpendicular');
    if (options.through !== undefined)
        modesPresent.push('through');
    if (modesPresent.length === 0) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.MISSING_FIELD, 'solveTangentLines', 'Specify one tangent condition: "at", "atY", "slope", "parallelTo", "perpendicularTo", or "through".');
    }
    if (modesPresent.length > 1) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, 'solveTangentLines', `Specify only one tangent condition (received: ${modesPresent.join(', ')}).`);
    }
    const mode = modesPresent[0];
    const resolved = resolveTargetInfo(target, options.variable, 'solveTangentLines');
    const variable = resolved.variable;
    const deriv = computeDerivative(target, { order: 1, variable });
    const explicitRange = options.range ? validateRange(options.range, 'solveTangentLines') : null;
    const scanRange = explicitRange ?? [-20, 20];
    const samples = options.samples !== undefined
        ? Math.max(40, Math.round(validateFinite(options.samples, 'solveTangentLines', 'samples')))
        : 500;
    const tol = options.tolerance !== undefined
        ? validateFinite(options.tolerance, 'solveTangentLines', 'tolerance')
        : 1e-8;
    const exactDom = analyzeExactDomain(target, { variable, operation: 'solveTangentLines' });
    let targetSlope = null;
    let throughPoint = null;
    let excludedLine = null;
    if (mode === 'slope') {
        targetSlope = validateFinite(options.slope, 'solveTangentLines', 'slope');
    }
    else if (mode === 'parallel') {
        const line = parseLineDescriptor(options.parallelTo, 'solveTangentLines');
        if (line.isVertical || line.slope === null || line.intercept === null) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, 'solveTangentLines', 'Cannot find tangent parallel to a vertical line for y = f(x).');
        }
        targetSlope = line.slope;
        excludedLine = { slope: line.slope, intercept: line.intercept };
    }
    else if (mode === 'perpendicular') {
        const line = parseLineDescriptor(options.perpendicularTo, 'solveTangentLines');
        if (line.isVertical) {
            targetSlope = 0;
        }
        else if (line.slope === null || Math.abs(line.slope) < 1e-12) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, 'solveTangentLines', 'Tangent perpendicular to a horizontal line is vertical and has no finite slope.');
        }
        else {
            targetSlope = -1 / line.slope;
        }
    }
    else if (mode === 'through') {
        if (!Array.isArray(options.through) || options.through.length !== 2) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'solveTangentLines', 'Field "through" must be a [xA, yA] point tuple.');
        }
        throughPoint = [
            validateFinite(options.through[0], 'solveTangentLines', 'through[0]'),
            validateFinite(options.through[1], 'solveTangentLines', 'through[1]'),
        ];
    }
    let candidateX0s = [];
    let isExact = false;
    const isAlgebraicRational = (() => {
        if (!resolved.ast || !deriv.expr)
            return false;
        try {
            toRationalPoly(resolved.ast, variable, 'solveTangentLines');
            return true;
        }
        catch {
            return false;
        }
    })();
    if (mode === 'at') {
        const x0 = validateFinite(options.at, 'solveTangentLines', 'at');
        let exactX0 = null;
        try {
            exactX0 = algToExactScalar(algFromRat(ratParse(x0)));
        }
        catch {
            exactX0 = null;
        }
        isExact = isAlgebraicRational;
        candidateX0s = [{ val: x0, exact: exactX0 }];
    }
    else if (isAlgebraicRational && resolved.rawExpr && deriv.expr) {
        let eqStr = null;
        if (mode === 'atY') {
            const y0 = validateFinite(options.atY, 'solveTangentLines', 'atY');
            eqStr = `(${resolved.rawExpr}) = ${y0}`;
        }
        else if (mode === 'slope' || mode === 'parallel' || mode === 'perpendicular') {
            eqStr = `(${deriv.expr}) = ${targetSlope}`;
        }
        else if (mode === 'through' && throughPoint) {
            const [xA, yA] = throughPoint;
            eqStr = `(${deriv.expr})*(${xA} - ${variable}) + (${resolved.rawExpr}) = ${yA}`;
        }
        if (eqStr !== null) {
            const solved = solveEquation(eqStr, { variable, signal: options.signal });
            if (solved.equationType !== 'general' && solved.status !== 'infinite') {
                isExact = true;
                candidateX0s = solved.solutions.map((s) => ({ val: s.value, exact: s }));
            }
        }
    }
    if (!isExact && mode !== 'at') {
        let residualFn;
        if (mode === 'atY') {
            const y0 = validateFinite(options.atY, 'solveTangentLines', 'atY');
            residualFn = (x) => resolved.fn(x) - y0;
        }
        else if (mode === 'slope' || mode === 'parallel' || mode === 'perpendicular') {
            residualFn = (x) => deriv.evaluate(x) - targetSlope;
        }
        else {
            const [xA, yA] = throughPoint;
            residualFn = (x) => deriv.evaluate(x) * (xA - x) + resolved.fn(x) - yA;
        }
        const rawXs = findRootsWithTouch(residualFn, scanRange[0], scanRange[1], samples, tol, options.signal, 'solveTangentLines');
        candidateX0s = rawXs.map((val) => ({ val, exact: null }));
    }
    // Filter by explicit range, domain membership, differentiability, and parallel coincidence
    const tangents = [];
    let excludedCoincidentCount = 0;
    for (const cand of candidateX0s) {
        const x0 = cand.val;
        if (!Number.isFinite(x0))
            continue;
        if (explicitRange && (x0 < explicitRange[0] - 1e-9 || x0 > explicitRange[1] + 1e-9)) {
            continue;
        }
        if (exactDom.isExact && exactDom.domainSet && !exactDom.domainSet.contains(x0)) {
            continue;
        }
        const y0 = resolved.fn(x0);
        const slope = deriv.evaluate(x0);
        if (!Number.isFinite(y0) || !Number.isFinite(slope))
            continue;
        // Verify smooth differentiability for non-symbolic or corner functions
        const h = 1e-5;
        const dl = (y0 - resolved.fn(x0 - h)) / h;
        const dr = (resolved.fn(x0 + h) - y0) / h;
        if (Number.isFinite(dl) && Number.isFinite(dr) && Math.abs(dl - dr) > 1e-2) {
            continue;
        }
        const cleanX0 = Math.abs(x0) < 1e-12 ? 0 : x0;
        const cleanY0 = Math.abs(y0) < 1e-12 ? 0 : y0;
        const cleanSlope = Math.abs(slope) < 1e-12 ? 0 : slope;
        const intercept = cleanY0 - cleanSlope * cleanX0;
        const cleanIntercept = Math.abs(intercept) < 1e-12 ? 0 : intercept;
        if (excludedLine &&
            Math.abs(cleanSlope - excludedLine.slope) <= 1e-6 &&
            Math.abs(cleanIntercept - excludedLine.intercept) <= 1e-6) {
            excludedCoincidentCount += 1;
            continue;
        }
        // Deduplicate tangent contact points
        if (tangents.some((t) => Math.abs(t.contactPoint[0] - cleanX0) <= 1e-6)) {
            continue;
        }
        let exactY0 = null;
        let exactSlope = null;
        let exactIntercept = null;
        if (cand.exact && cand.exact.rat !== null && resolved.ast && deriv.expr) {
            exactY0 = tryExactScalarAtAst(resolved.ast, variable, cleanX0);
            exactSlope = tryExactScalarAtAst(parseExpression(deriv.expr), variable, cleanX0);
            if (exactY0?.rat && exactSlope?.rat) {
                const bRat = ratSub(exactY0.rat, ratMul(exactSlope.rat, cand.exact.rat));
                exactIntercept = algToExactScalar(algFromRat(bRat));
            }
        }
        const { equation, latex } = formatLineStrings(cleanSlope, cleanIntercept, exactSlope, exactIntercept);
        tangents.push({
            contactPoint: [cleanX0, cleanY0],
            exactX0: cand.exact,
            exactY0,
            slope: cleanSlope,
            exactSlope,
            intercept: cleanIntercept,
            exactIntercept,
            equation,
            latex,
            evaluate: (x) => cleanSlope * x + cleanIntercept,
        });
    }
    return deepFreeze({
        kind: 'tangent-lines',
        mode,
        variable,
        isExact,
        targetSlope,
        throughPoint,
        tangents,
        count: tangents.length,
        excludedCoincidentCount,
    });
}
function makeAxisInfo(x0Num, x0Rat) {
    const clean = Math.abs(x0Num) < 1e-12 ? 0 : Number(x0Num.toFixed(8));
    const exactX0 = x0Rat ? algToExactScalar(algFromRat(x0Rat)) : null;
    const xStr = exactX0 ? exactX0.exact : formatNumber(clean, { decimals: 6 });
    const xTex = exactX0 ? exactX0.latex : formatNumber(clean, { decimals: 6 });
    return {
        x0: clean,
        exactX0,
        equation: `x = ${xStr}`,
        latex: `x = ${xTex}`,
    };
}
function makeCenterInfo(x0Num, y0Num, x0Rat, y0Rat) {
    const cx = Math.abs(x0Num) < 1e-12 ? 0 : Number(x0Num.toFixed(8));
    const cy = Math.abs(y0Num) < 1e-12 ? 0 : Number(y0Num.toFixed(8));
    const exactX = x0Rat ? algToExactScalar(algFromRat(x0Rat)) : null;
    const exactY = y0Rat ? algToExactScalar(algFromRat(y0Rat)) : null;
    const xStr = exactX ? exactX.exact : formatNumber(cx, { decimals: 6 });
    const yStr = exactY ? exactY.exact : formatNumber(cy, { decimals: 6 });
    const xTex = exactX ? exactX.latex : formatNumber(cx, { decimals: 6 });
    const yTex = exactY ? exactY.latex : formatNumber(cy, { decimals: 6 });
    return {
        point: [cx, cy],
        exactX,
        exactY,
        notation: `I(${xStr}, ${yStr})`,
        latex: `I\\left(${xTex}, ${yTex}\\right)`,
    };
}
function evalRatPoly(coeffs, x) {
    let acc = RAT_ZERO;
    for (let i = coeffs.length - 1; i >= 0; i -= 1) {
        acc = ratAdd(ratMul(acc, x), coeffs[i]);
    }
    return acc;
}
function shiftPolyCoeffs(coeffs, x0) {
    // P(x0 + t) using Taylor expansion or Horner binomial shift
    let result = [];
    const tPlusX0 = [x0, RAT_ONE];
    for (let i = coeffs.length - 1; i >= 0; i -= 1) {
        result = polyCoeffsAdd(polyCoeffsMul(result, tPlusX0), [coeffs[i]], 1);
    }
    return result;
}
function testAxisNumeric(fn, x0, offsets, tol, domainContains) {
    let valid = 0;
    for (const t of offsets) {
        const xp = x0 + t;
        const xm = x0 - t;
        if (domainContains) {
            if (domainContains(xp) !== domainContains(xm))
                return false;
            if (!domainContains(xp))
                continue;
        }
        const fp = fn(xp);
        const fm = fn(xm);
        const pFin = Number.isFinite(fp);
        const mFin = Number.isFinite(fm);
        if (pFin !== mFin)
            return false;
        if (!pFin && !mFin)
            continue;
        valid += 1;
        if (Math.abs(fp - fm) > tol)
            return false;
    }
    return valid >= 3;
}
function testCenterNumeric(fn, x0, y0, offsets, tol, domainContains) {
    let valid = 0;
    for (const t of offsets) {
        const xp = x0 + t;
        const xm = x0 - t;
        if (domainContains) {
            if (domainContains(xp) !== domainContains(xm))
                return false;
            if (!domainContains(xp))
                continue;
        }
        const fp = fn(xp);
        const fm = fn(xm);
        const pFin = Number.isFinite(fp);
        const mFin = Number.isFinite(fm);
        if (pFin !== mFin)
            return false;
        if (!pFin && !mFin)
            continue;
        valid += 1;
        if (Math.abs(fp + fm - 2 * y0) > tol)
            return false;
    }
    return valid >= 3;
}
export function analyzeGeneralSymmetry(target, options = {}) {
    const tol = options.tolerance ?? 1e-6;
    const resolved = resolveTargetInfo(target, options.variable, 'computeSymmetry');
    const exactDom = analyzeExactDomain(target, {
        variable: resolved.variable,
        operation: 'computeSymmetry',
    });
    const domCheck = exactDom.isExact && exactDom.domainSet ? exactDom.domainSet.contains : undefined;
    let axisInfo = null;
    let centerInfo = null;
    if (options.isEven) {
        axisInfo = makeAxisInfo(0, RAT_ZERO);
    }
    if (options.isOdd) {
        centerInfo = makeCenterInfo(0, 0, RAT_ZERO, RAT_ZERO);
    }
    // Explicit user check for axis / center
    const baseOffsets = [0.13, 0.37, 0.71, 1.23, 2.15, 3.41];
    if (options.axis !== undefined) {
        const x0 = validateFinite(options.axis, 'computeSymmetry', 'axis');
        let x0Rat = null;
        try {
            x0Rat = ratParse(x0);
        }
        catch {
            x0Rat = null;
        }
        if (testAxisNumeric(resolved.fn, x0, baseOffsets, tol, domCheck)) {
            axisInfo = makeAxisInfo(x0, x0Rat);
        }
        else {
            axisInfo = null;
        }
    }
    if (options.center !== undefined) {
        const cx = validateFinite(options.center[0], 'computeSymmetry', 'center[0]');
        const cy = validateFinite(options.center[1], 'computeSymmetry', 'center[1]');
        let cxRat = null;
        let cyRat = null;
        try {
            cxRat = ratParse(cx);
            cyRat = ratParse(cy);
        }
        catch {
            cxRat = null;
            cyRat = null;
        }
        if (testCenterNumeric(resolved.fn, cx, cy, baseOffsets, tol, domCheck)) {
            centerInfo = makeCenterInfo(cx, cy, cxRat, cyRat);
        }
        else {
            centerInfo = null;
        }
    }
    if ((options.axis !== undefined || options.center !== undefined) || (axisInfo && centerInfo)) {
        return {
            hasSymmetryAxis: axisInfo !== null,
            symmetryAxis: axisInfo,
            hasSymmetryCenter: centerInfo !== null,
            symmetryCenter: centerInfo,
        };
    }
    // Exact polynomial & rational analysis
    if (resolved.ast !== null) {
        try {
            const rp = toRationalPoly(resolved.ast, resolved.variable, 'computeSymmetry');
            const degP = rp.num.length - 1;
            const degQ = rp.den.length - 1;
            if (degQ === 0 && rp.den[0]) {
                const d0 = rp.den[0];
                const p = rp.num.map((c) => ratDiv(c, d0));
                const deg = p.length - 1;
                if (deg === 0) {
                    if (!axisInfo)
                        axisInfo = makeAxisInfo(0, RAT_ZERO);
                    const c0 = p[0] ?? RAT_ZERO;
                    if (!centerInfo)
                        centerInfo = makeCenterInfo(0, ratToNumber(c0), RAT_ZERO, c0);
                }
                else if (deg === 1) {
                    const c0 = p[0] ?? RAT_ZERO;
                    if (!centerInfo)
                        centerInfo = makeCenterInfo(0, ratToNumber(c0), RAT_ZERO, c0);
                }
                else if (deg === 2) {
                    const x0 = ratNeg(ratDiv(p[1], ratMul(RAT_TWO, p[2])));
                    if (!axisInfo)
                        axisInfo = makeAxisInfo(ratToNumber(x0), x0);
                }
                else if (deg === 3) {
                    const x0 = ratNeg(ratDiv(p[2], ratMul(RAT_THREE, p[3])));
                    const y0 = evalRatPoly(p, x0);
                    if (!centerInfo)
                        centerInfo = makeCenterInfo(ratToNumber(x0), ratToNumber(y0), x0, y0);
                }
                else if (deg >= 4) {
                    const nRat = { num: BigInt(deg), den: 1n };
                    const x0 = ratNeg(ratDiv(p[deg - 1], ratMul(nRat, p[deg])));
                    const shifted = shiftPolyCoeffs(p, x0);
                    const allOddZero = shifted.every((c, idx) => idx % 2 === 0 || c.num === 0n);
                    const allEvenHigherZero = shifted.every((c, idx) => idx === 0 || idx % 2 === 1 || c.num === 0n);
                    if (allOddZero && !axisInfo) {
                        axisInfo = makeAxisInfo(ratToNumber(x0), x0);
                    }
                    if (allEvenHigherZero && !centerInfo) {
                        const y0 = shifted[0] ?? RAT_ZERO;
                        centerInfo = makeCenterInfo(ratToNumber(x0), ratToNumber(y0), x0, y0);
                    }
                }
                return {
                    hasSymmetryAxis: axisInfo !== null,
                    symmetryAxis: axisInfo,
                    hasSymmetryCenter: centerInfo !== null,
                    symmetryCenter: centerInfo,
                };
            }
            if (degQ >= 1) {
                // Homographic (ax + b)/(cx + d)
                if (degP <= 1 && degQ === 1) {
                    const a = rp.num[1] ?? RAT_ZERO;
                    const c = rp.den[1];
                    const d = rp.den[0];
                    const x0 = ratNeg(ratDiv(d, c));
                    const y0 = ratDiv(a, c);
                    if (!centerInfo)
                        centerInfo = makeCenterInfo(ratToNumber(x0), ratToNumber(y0), x0, y0);
                    return {
                        hasSymmetryAxis: axisInfo !== null,
                        symmetryAxis: axisInfo,
                        hasSymmetryCenter: true,
                        symmetryCenter: centerInfo,
                    };
                }
                // Quadratic / Linear: (ax^2 + bx + c)/(px + q)
                if (degP === 2 && degQ === 1) {
                    const p = rp.den[1];
                    const q = rp.den[0];
                    const x0 = ratNeg(ratDiv(q, p));
                    const div = polyCoeffsDiv(rp.num, rp.den, 'computeSymmetry');
                    // div.quotient is linear oblique asymptote m*x + k
                    const y0 = evalRatPoly(div.quotient, x0);
                    if (!centerInfo)
                        centerInfo = makeCenterInfo(ratToNumber(x0), ratToNumber(y0), x0, y0);
                    return {
                        hasSymmetryAxis: axisInfo !== null,
                        symmetryAxis: axisInfo,
                        hasSymmetryCenter: true,
                        symmetryCenter: centerInfo,
                    };
                }
                // General rational function: candidate x0 from average of real roots of Q
                const qSolved = solvePolyCoeffsExact(rp.den, 'computeSymmetry');
                if (qSolved.algSolutions.length > 0) {
                    let sum = 0;
                    for (const s of qSolved.algSolutions)
                        sum += algValue(s);
                    const x0Approx = sum / qSolved.algSolutions.length;
                    let x0Rat = null;
                    try {
                        x0Rat = ratParse(Number(x0Approx.toFixed(10)));
                    }
                    catch {
                        x0Rat = null;
                    }
                    if (!axisInfo && testAxisNumeric(resolved.fn, x0Approx, baseOffsets, tol, domCheck)) {
                        axisInfo = makeAxisInfo(x0Approx, x0Rat);
                    }
                    if (!centerInfo) {
                        const p0 = resolved.fn(x0Approx + 1.37);
                        const m0 = resolved.fn(x0Approx - 1.37);
                        if (Number.isFinite(p0) && Number.isFinite(m0)) {
                            const y0Approx = 0.5 * (p0 + m0);
                            if (testCenterNumeric(resolved.fn, x0Approx, y0Approx, baseOffsets, tol, domCheck)) {
                                let y0Rat = null;
                                try {
                                    y0Rat = ratParse(Number(y0Approx.toFixed(10)));
                                }
                                catch {
                                    y0Rat = null;
                                }
                                centerInfo = makeCenterInfo(x0Approx, y0Approx, x0Rat, y0Rat);
                            }
                        }
                    }
                }
            }
        }
        catch (err) {
            if (!(err instanceof NonAlgebraicSignal))
                throw err;
        }
    }
    // General candidate discovery (bounded domains, excluded points, extrema, inflections)
    if (!axisInfo || !centerInfo) {
        const candidates = [0];
        if (exactDom.isExact && exactDom.domainSet) {
            const ivs = exactDom.domainSet.intervals;
            if (ivs.length === 1 && Number.isFinite(ivs[0].start) && Number.isFinite(ivs[0].end)) {
                candidates.push(0.5 * (ivs[0].start + ivs[0].end));
            }
            if (exactDom.exactExcludedPoints.length > 0) {
                const avg = exactDom.exactExcludedPoints.reduce((acc, p) => acc + p.value, 0) /
                    exactDom.exactExcludedPoints.length;
                candidates.push(avg);
            }
        }
        // Also probe extrema & inflection points in [-10, 10]
        const d1 = (x) => numericNthDerivative(resolved.fn, x, 1);
        const d2 = (x) => numericNthDerivative(resolved.fn, x, 2);
        const critXs = findRootsWithTouch(d1, -10, 10, 120, 1e-5);
        const infXs = findRootsWithTouch(d2, -10, 10, 120, 1e-4);
        candidates.push(...critXs, ...infXs);
        // Check abs(...) inner roots if AST contains abs(u)
        if (resolved.ast) {
            const collectAbsArgs = (n) => {
                if (n.kind === 'call' && n.name === 'abs') {
                    try {
                        const solved = solveEquation(`${formatAstExpr(n.arg)} = 0`, {
                            variable: resolved.variable,
                        });
                        for (const s of solved.solutions)
                            candidates.push(s.value);
                    }
                    catch {
                        // ignore
                    }
                }
                if (n.kind === 'unary')
                    collectAbsArgs(n.arg);
                if (n.kind === 'call') {
                    for (const a of getCallArgs(n))
                        collectAbsArgs(a);
                }
                if (n.kind === 'binary') {
                    collectAbsArgs(n.left);
                    collectAbsArgs(n.right);
                }
            };
            collectAbsArgs(resolved.ast);
        }
        const deduped = [];
        for (const c of candidates) {
            if (!Number.isFinite(c))
                continue;
            if (deduped.every((d) => Math.abs(d - c) > 1e-5))
                deduped.push(c);
        }
        const adaptiveOffsets = (x0) => {
            if (exactDom.isExact && exactDom.domainSet) {
                const ivs = exactDom.domainSet.intervals;
                if (ivs.length === 1 && Number.isFinite(ivs[0].start) && Number.isFinite(ivs[0].end)) {
                    const half = 0.5 * (ivs[0].end - ivs[0].start);
                    if (half > 1e-4 && half < 5) {
                        return [0.15 * half, 0.35 * half, 0.55 * half, 0.75 * half, 0.9 * half];
                    }
                }
            }
            void x0;
            return baseOffsets;
        };
        for (const x0 of deduped) {
            const offsets = adaptiveOffsets(x0);
            const cleanX = Math.abs(x0) < 1e-8 ? 0 : Math.abs(x0 - Math.round(x0)) < 1e-6 ? Math.round(x0) : x0;
            let x0Rat = null;
            try {
                x0Rat = ratParse(Number(cleanX.toFixed(8)));
            }
            catch {
                x0Rat = null;
            }
            if (!axisInfo && testAxisNumeric(resolved.fn, cleanX, offsets, tol, domCheck)) {
                axisInfo = makeAxisInfo(cleanX, x0Rat);
            }
            if (!centerInfo) {
                let sampleY0 = null;
                const yAtCenter = resolved.fn(cleanX);
                if (Number.isFinite(yAtCenter)) {
                    sampleY0 = yAtCenter;
                }
                else {
                    for (const t of offsets) {
                        const fp = resolved.fn(cleanX + t);
                        const fm = resolved.fn(cleanX - t);
                        if (Number.isFinite(fp) && Number.isFinite(fm)) {
                            sampleY0 = 0.5 * (fp + fm);
                            break;
                        }
                    }
                }
                if (sampleY0 !== null) {
                    const cleanY = Math.abs(sampleY0) < 1e-8
                        ? 0
                        : Math.abs(sampleY0 - Math.round(sampleY0)) < 1e-6
                            ? Math.round(sampleY0)
                            : sampleY0;
                    if (testCenterNumeric(resolved.fn, cleanX, cleanY, offsets, tol, domCheck)) {
                        let y0Rat = null;
                        try {
                            y0Rat = ratParse(Number(cleanY.toFixed(8)));
                        }
                        catch {
                            y0Rat = null;
                        }
                        centerInfo = makeCenterInfo(cleanX, cleanY, x0Rat, y0Rat);
                    }
                }
            }
            if (axisInfo && centerInfo)
                break;
        }
    }
    return {
        hasSymmetryAxis: axisInfo !== null,
        symmetryAxis: axisInfo,
        hasSymmetryCenter: centerInfo !== null,
        symmetryCenter: centerInfo,
    };
}
// ============================================================================
// STT 73: Analytical Parametric Calculus Solver (solveParametricCalculus)
// ============================================================================
function intervalSetFromSingle(iv) {
    return buildIntervalEntity([iv], {}, 'solveParametricCalculus');
}
function emptyIntervalSet() {
    return buildIntervalEntity([], {}, 'solveParametricCalculus');
}
function allRealIntervalSet() {
    return intervalSetFromSingle({
        start: -Infinity,
        end: Infinity,
        startOpen: true,
        endOpen: true,
    });
}
function unionIntervalSets(sets) {
    const raw = [];
    for (const s of sets)
        raw.push(...s.intervals);
    return buildIntervalEntity(normalizeIntervals(raw, 'solveParametricCalculus'), {}, 'solveParametricCalculus');
}
function intersectIntervalSets(sets) {
    if (sets.length === 0)
        return allRealIntervalSet();
    let cur = sets[0].intervals;
    for (let i = 1; i < sets.length; i += 1) {
        cur = intersectIntervals(cur, sets[i].intervals);
    }
    return buildIntervalEntity(cur, {}, 'solveParametricCalculus');
}
function complementIntervalSet(set) {
    if (set.isEmpty)
        return allRealIntervalSet();
    const out = [];
    let cursor = -Infinity;
    let cursorOpen = true;
    for (const iv of set.intervals) {
        if (iv.start > cursor) {
            out.push({ start: cursor, end: iv.start, startOpen: cursorOpen, endOpen: !iv.startOpen });
        }
        cursor = iv.end;
        cursorOpen = !iv.endOpen;
    }
    if (cursor < Infinity) {
        out.push({ start: cursor, end: Infinity, startOpen: cursorOpen, endOpen: true });
    }
    return buildIntervalEntity(out, {}, 'solveParametricCalculus');
}
function resolveParametricInterval(input) {
    if (input === undefined)
        return allRealIntervalSet();
    if (typeof input === 'object' && input !== null && !Array.isArray(input) && 'kind' in input && input.kind === 'interval-set') {
        return input;
    }
    if (Array.isArray(input) &&
        input.length === 2 &&
        typeof input[0] === 'number' &&
        typeof input[1] === 'number') {
        const a = input[0];
        const b = input[1];
        if (Number.isNaN(a) || Number.isNaN(b) || a >= b) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'solveParametricCalculus', 'Interval [a, b] requires a < b.');
        }
        return intervalSetFromSingle({
            start: a,
            end: b,
            startOpen: !Number.isFinite(a),
            endOpen: !Number.isFinite(b),
        });
    }
    return createIntervalSet(input);
}
function detectVarAndParam(asts, explicitVar, explicitParam) {
    const vars = new Set();
    for (const a of asts) {
        for (const v of extractVariables(a))
            vars.add(v);
    }
    const variable = explicitVar
        ? validateId(explicitVar, 'solveParametricCalculus')
        : vars.has('x')
            ? 'x'
            : 'x';
    let param;
    if (explicitParam) {
        param = validateId(explicitParam, 'solveParametricCalculus');
    }
    else if (vars.has('m')) {
        param = 'm';
    }
    else {
        const others = [...vars].filter((v) => v !== variable);
        param = others[0] ?? 'm';
    }
    return { variable, param };
}
function astFromParamPolyCoeffs(coeffs, param) {
    return polyCoeffsToAst(coeffs, param);
}
function solveParamExprCondition(expr, param) {
    return solveInequality(expr, { variable: param }).solutionSet;
}
function solveParamExprEq(lhsExpr, rhsExpr, param) {
    const res = solveEquation(`${lhsExpr} = ${rhsExpr}`, { variable: param });
    if (res.status === 'infinite')
        return allRealIntervalSet();
    if (res.status === 'none' || res.solutions.length === 0)
        return emptyIntervalSet();
    return buildIntervalEntity(res.solutions.map((s) => ({ start: s.value, end: s.value, startOpen: false, endOpen: false })), {}, 'solveParametricCalculus');
}
function trimUnivariateParamCoeffs(arr) {
    let end = arr.length;
    while (end > 0 && trimPolyCoeffs(arr[end - 1] ?? []).length === 0) {
        end -= 1;
    }
    return arr.slice(0, end);
}
function polyMapDegreeIn(node, variable) {
    const atomReg = new Map();
    const polyMap = expandToPolyMap(node, atomReg);
    const { param } = detectVarAndParam([node], variable);
    try {
        const coeffs = polyMapToUnivariateInXWithParamCoeffs(polyMap, variable, param, 12, 'solveParametricCalculus', 'expression');
        return { coeffsInVar: trimUnivariateParamCoeffs(coeffs), param };
    }
    catch {
        return { coeffsInVar: null, param };
    }
}
function splitRationalWithParam(node, variable, param) {
    try {
        const ast = simplifyAstNode(node);
        if (ast.kind === 'binary' && ast.op === '/') {
            const atomRegN = new Map();
            const atomRegD = new Map();
            const nMap = expandToPolyMap(ast.left, atomRegN);
            const dMap = expandToPolyMap(ast.right, atomRegD);
            const numCoeffs = trimUnivariateParamCoeffs(polyMapToUnivariateInXWithParamCoeffs(nMap, variable, param, 12, 'solveParametricCalculus', 'numerator'));
            const denCoeffs = trimUnivariateParamCoeffs(polyMapToUnivariateInXWithParamCoeffs(dMap, variable, param, 12, 'solveParametricCalculus', 'denominator'));
            return { numCoeffs, denCoeffs };
        }
        const atomReg = new Map();
        const map = expandToPolyMap(ast, atomReg);
        const numCoeffs = trimUnivariateParamCoeffs(polyMapToUnivariateInXWithParamCoeffs(map, variable, param, 12, 'solveParametricCalculus', 'expression'));
        return { numCoeffs, denCoeffs: [[RAT_ONE]] };
    }
    catch {
        return null;
    }
}
function paramPolyCoeffToExpr(coeffs, param) {
    if (!coeffs || coeffs.length === 0)
        return '0';
    return formatAstExpr(astFromParamPolyCoeffs(coeffs, param));
}
function paramPolyDegree(coeffs) {
    if (!coeffs)
        return -1;
    return trimPolyCoeffs(coeffs).length - 1;
}
function evalParamPolyAtRat(coeffs, mRat) {
    return evalRatPoly(coeffs, mRat);
}
function solveQuadraticMonoOnSingleInterval(A, B, C, iv, direction, param) {
    const op = direction === 'increasing' ? '>=' : '<=';
    const degA = paramPolyDegree(A);
    const degB = paramPolyDegree(B);
    const degC = paramPolyDegree(C);
    if (iv.start === -Infinity && iv.end === Infinity) {
        return solveQuadraticSignExactly(A, B, C, direction, param);
    }
    // Case 1: Linear in m: f'(x) = P(x)*m + Q(x) >= 0 (or <= 0)
    if (degA <= 1 && degB <= 1 && degC <= 1) {
        const pCoeffs = trimPolyCoeffs([C[1] ?? RAT_ZERO, B[1] ?? RAT_ZERO, A[1] ?? RAT_ZERO]);
        const qCoeffs = trimPolyCoeffs([C[0] ?? RAT_ZERO, B[0] ?? RAT_ZERO, A[0] ?? RAT_ZERO]);
        const pZero = pCoeffs.length === 0;
        const pStr = formatAstExpr(polyCoeffsToAst(pCoeffs, 'x'));
        const qStr = formatAstExpr(polyCoeffsToAst(qCoeffs, 'x'));
        if (pZero) {
            // Independent of m: check if Q(x) >= 0 (or <= 0) on iv
            const qIneq = solveInequality(`${qStr} ${op} 0`, { variable: 'x' }).solutionSet;
            const clipped = intersectIntervalSets([qIneq, intervalSetFromSingle(iv)]);
            const matches = clipped.intervals.length === 1 &&
                Math.abs(clipped.intervals[0].start - iv.start) <= 1e-9 &&
                Math.abs(clipped.intervals[0].end - iv.end) <= 1e-9;
            return matches ? allRealIntervalSet() : emptyIntervalSet();
        }
        // Split iv by roots of P(x) = 0
        const pRoots = solvePolyCoeffsExact(pCoeffs, 'solveParametricCalculus').algSolutions
            .map(algValue)
            .filter((r) => r > iv.start + 1e-9 && r < iv.end - 1e-9)
            .sort((u, v) => u - v);
        const pts = [iv.start, ...pRoots, iv.end];
        const constraints = [];
        const gExpr = `-(${qStr}) / (${pStr})`;
        const gAst = parseExpression(gExpr);
        const gDeriv = trySymbolicDerivativeAst(gAst, 'x', 1);
        const gCrit = gDeriv
            ? solveEquation(`${formatAstExpr(gDeriv)} = 0`, { variable: 'x' }).solutions.map((s) => s.value)
            : [];
        const gFn = compileExpression(gExpr);
        const evalGEndpoint = (x, side) => {
            if (x === Infinity || x === -Infinity) {
                const sign = x === Infinity ? 1 : -1;
                const y1 = gFn({ x: sign * 1e4 });
                const y2 = gFn({ x: sign * 2e4 });
                if (Math.abs(y2) > 1e6 && Math.abs(y2) > Math.abs(y1) * 1.5) {
                    return { val: y2 > 0 ? Infinity : -Infinity, attained: false };
                }
                return { val: Number(y2.toFixed(9)), attained: false };
            }
            const pVal = pCoeffs.reduce((acc, c, i) => acc + ratToNumber(c) * Math.pow(x, i), 0);
            if (Math.abs(pVal) < 1e-9) {
                const eps = side === 'right' ? 1e-5 : -1e-5;
                const y1 = gFn({ x: x + eps });
                const y2 = gFn({ x: x + eps * 0.1 });
                if (Math.abs(y2) > Math.abs(y1) * 5 && Math.abs(y2) > 1e3) {
                    return { val: y2 > 0 ? Infinity : -Infinity, attained: false };
                }
            }
            const y = gFn({ x });
            if (!Number.isFinite(y))
                return { val: y > 0 ? Infinity : -Infinity, attained: false };
            const isOpen = (side === 'right' && x === iv.start && iv.startOpen) ||
                (side === 'left' && x === iv.end && iv.endOpen) ||
                Math.abs(pVal) < 1e-9;
            return { val: y, attained: !isOpen };
        };
        for (let i = 0; i < pts.length - 1; i += 1) {
            const a = pts[i];
            const b = pts[i + 1];
            const sampleX = a === -Infinity && b === Infinity
                ? 0
                : a === -Infinity
                    ? b - 1
                    : b === Infinity
                        ? a + 1
                        : 0.5 * (a + b);
            const pSign = pCoeffs.reduce((acc, c, k) => acc + ratToNumber(c) * Math.pow(sampleX, k), 0);
            // Need P(x)*m + Q(x) >= 0 (if increasing) or <= 0 (if decreasing)
            const wantMGe = (direction === 'increasing' && pSign > 0) || (direction === 'decreasing' && pSign < 0);
            const candidates = [
                evalGEndpoint(a, 'right'),
                evalGEndpoint(b, 'left'),
            ];
            for (const c of gCrit) {
                if (c > a + 1e-9 && c < b - 1e-9) {
                    const y = gFn({ x: c });
                    if (Number.isFinite(y))
                        candidates.push({ val: y, attained: true });
                }
            }
            if (wantMGe) {
                // m >= sup g(x) (if attained at sup -> m >= sup, else m >= sup as limit unless g -> +Infinity)
                let sup = -Infinity;
                let supAttained = false;
                for (const cand of candidates) {
                    if (cand.val > sup + 1e-9) {
                        sup = cand.val;
                        supAttained = cand.attained;
                    }
                    else if (Math.abs(cand.val - sup) <= 1e-9 && cand.attained) {
                        supAttained = true;
                    }
                }
                void supAttained;
                if (sup === Infinity)
                    return emptyIntervalSet();
                if (sup === -Infinity) {
                    constraints.push(allRealIntervalSet());
                }
                else {
                    // For P(x)*m + Q(x) >= 0 on open (a, b), even if sup is a finite limit at open boundary, m >= sup makes f'(x) >= 0 on all (a, b)!
                    constraints.push(intervalSetFromSingle({
                        start: Math.abs(sup) < 1e-12 ? 0 : Number(sup.toFixed(9)),
                        end: Infinity,
                        startOpen: false,
                        endOpen: true,
                    }));
                }
            }
            else {
                // m <= inf g(x)
                let inf = Infinity;
                for (const cand of candidates) {
                    if (cand.val < inf - 1e-9)
                        inf = cand.val;
                }
                if (inf === -Infinity)
                    return emptyIntervalSet();
                if (inf === Infinity) {
                    constraints.push(allRealIntervalSet());
                }
                else {
                    constraints.push(intervalSetFromSingle({
                        start: -Infinity,
                        end: Math.abs(inf) < 1e-12 ? 0 : Number(inf.toFixed(9)),
                        startOpen: true,
                        endOpen: false,
                    }));
                }
            }
        }
        // Check roots of P(x) = 0 inside iv: at x_r where P(x_r)=0, Q(x_r) must satisfy op 0
        for (const r of pRoots) {
            const qAtR = qCoeffs.reduce((acc, c, k) => acc + ratToNumber(c) * Math.pow(r, k), 0);
            if ((direction === 'increasing' && qAtR < -1e-9) || (direction === 'decreasing' && qAtR > 1e-9)) {
                return emptyIntervalSet();
            }
        }
        // Also exclude m values where A(m)=B(m)=C(m)=0 (constant function)
        const zeroA = solveParamExprEq(paramPolyCoeffToExpr(A, param), '0', param);
        const zeroB = solveParamExprEq(paramPolyCoeffToExpr(B, param), '0', param);
        const zeroC = solveParamExprEq(paramPolyCoeffToExpr(C, param), '0', param);
        const allZeroM = intersectIntervalSets([zeroA, zeroB, zeroC]);
        const rawResult = intersectIntervalSets(constraints);
        if (!allZeroM.isEmpty) {
            return intersectIntervalSets([rawResult, complementIntervalSet(allZeroM)]);
        }
        return rawResult;
    }
    // Case 2: Nonlinear in m -> partition m-axis by critical equations:
    // A(m) = 0, Delta(m) = B^2 - 4AC = 0, f'(alpha) = 0, f'(beta) = 0, vertex x_v = alpha / beta
    const critMs = [];
    const collectEqRoots = (lhs, rhs) => {
        try {
            const s = solveEquation(`${lhs} = ${rhs}`, { variable: param });
            for (const sol of s.solutions)
                critMs.push(sol.value);
        }
        catch {
            // ignore
        }
    };
    const aExpr = paramPolyCoeffToExpr(A, param);
    const bExpr = paramPolyCoeffToExpr(B, param);
    const cExpr = paramPolyCoeffToExpr(C, param);
    collectEqRoots(aExpr, '0');
    collectEqRoots(`(${bExpr})^2 - 4*(${aExpr})*(${cExpr})`, '0');
    if (Number.isFinite(iv.start)) {
        collectEqRoots(`(${aExpr})*(${iv.start})^2 + (${bExpr})*(${iv.start}) + (${cExpr})`, '0');
        collectEqRoots(`-(${bExpr}) - 2*(${aExpr})*(${iv.start})`, '0');
    }
    if (Number.isFinite(iv.end)) {
        collectEqRoots(`(${aExpr})*(${iv.end})^2 + (${bExpr})*(${iv.end}) + (${cExpr})`, '0');
        collectEqRoots(`-(${bExpr}) - 2*(${aExpr})*(${iv.end})`, '0');
    }
    critMs.sort((u, v) => u - v);
    const uniqMs = [];
    for (const m of critMs) {
        if (Number.isFinite(m) && uniqMs.every((u) => Math.abs(u - m) > 1e-8)) {
            uniqMs.push(Math.abs(m) < 1e-12 ? 0 : m);
        }
    }
    const evalCoeff = (coeffs, m) => coeffs.reduce((acc, c, idx) => acc + ratToNumber(c) * Math.pow(m, idx), 0);
    const holdsForM = (m) => {
        const a = evalCoeff(A, m);
        const b = evalCoeff(B, m);
        const c = evalCoeff(C, m);
        if (Math.abs(a) < 1e-10 && Math.abs(b) < 1e-10 && Math.abs(c) < 1e-10)
            return false;
        const fPrime = (x) => a * x * x + b * x + c;
        const signWant = direction === 'increasing' ? 1 : -1;
        // Check endpoints and interior vertex/roots
        const testXs = [];
        if (iv.start === -Infinity && iv.end === Infinity) {
            testXs.push(-10, 0, 10);
            if (Math.abs(a) > 1e-10) {
                testXs.push(-b / (2 * a));
            }
            // If a != 0 and sign(a) != signWant, cannot hold on all R
            if (Math.abs(a) > 1e-10 && a * signWant < 0)
                return false;
            if (Math.abs(a) <= 1e-10 && Math.abs(b) > 1e-10)
                return false;
        }
        else {
            const lo = Number.isFinite(iv.start) ? iv.start : iv.end - 10;
            const hi = Number.isFinite(iv.end) ? iv.end : iv.start + 10;
            testXs.push(lo, hi, 0.5 * (lo + hi));
            if (iv.start === -Infinity && Math.abs(a) > 1e-10 && a * signWant < 0)
                return false;
            if (iv.end === Infinity && Math.abs(a) > 1e-10 && a * signWant < 0)
                return false;
            if (iv.start === -Infinity && Math.abs(a) <= 1e-10 && b * signWant > 1e-10)
                return false;
            if (iv.end === Infinity && Math.abs(a) <= 1e-10 && b * signWant < -1e-10)
                return false;
            if (Math.abs(a) > 1e-10) {
                const disc = b * b - 4 * a * c;
                if (disc > 1e-10) {
                    const r1 = (-b - Math.sqrt(disc)) / (2 * a);
                    const r2 = (-b + Math.sqrt(disc)) / (2 * a);
                    const rLo = Math.min(r1, r2);
                    const rHi = Math.max(r1, r2);
                    const midR = 0.5 * (rLo + rHi);
                    if (midR > iv.start + 1e-9 && midR < iv.end - 1e-9)
                        testXs.push(midR);
                }
            }
        }
        return testXs.every((x) => fPrime(x) * signWant >= -1e-8);
    };
    const boundaries = [-Infinity, ...uniqMs, Infinity];
    const validIntervals = [];
    for (let i = 0; i < boundaries.length - 1; i += 1) {
        const m0 = boundaries[i];
        const m1 = boundaries[i + 1];
        const mid = m0 === -Infinity && m1 === Infinity
            ? 0
            : m0 === -Infinity
                ? m1 - 1
                : m1 === Infinity
                    ? m0 + 1
                    : 0.5 * (m0 + m1);
        if (holdsForM(mid)) {
            validIntervals.push({ start: m0, end: m1, startOpen: true, endOpen: true });
        }
    }
    for (const m of uniqMs) {
        if (holdsForM(m)) {
            validIntervals.push({ start: m, end: m, startOpen: false, endOpen: false });
        }
    }
    return buildIntervalEntity(normalizeIntervals(validIntervals, 'solveParametricCalculus'), {}, 'solveParametricCalculus');
}
function solveQuadraticSignExactly(A, B, C, direction, param) {
    const aExpr = paramPolyCoeffToExpr(A, param);
    const bExpr = paramPolyCoeffToExpr(B, param);
    const cExpr = paramPolyCoeffToExpr(C, param);
    // Delta = B^2 - 4AC <= 0 AND (A > 0 for inc / A < 0 for dec)
    const signAOp = direction === 'increasing' ? '>' : '<';
    const discExpr = `(${bExpr})^2 - 4*(${aExpr})*(${cExpr})`;
    const aSignSet = solveParamExprCondition(`${aExpr} ${signAOp} 0`, param);
    const discLeSet = solveParamExprCondition(`${discExpr} <= 0`, param);
    const quadSet = intersectIntervalSets([aSignSet, discLeSet]);
    // Degenerate A(m) = 0 -> B(m) must be 0 and C(m) > 0 (inc) or < 0 (dec)
    const aZeroRes = solveEquation(`${aExpr} = 0`, { variable: param });
    const degenPts = [];
    if (aZeroRes.status === 'infinite') {
        const bZero = solveParamExprEq(bExpr, '0', param);
        const cSign = solveParamExprCondition(`${cExpr} ${signAOp} 0`, param);
        return intersectIntervalSets([bZero, cSign]);
    }
    for (const sol of aZeroRes.solutions) {
        if (sol.rat === null)
            continue;
        const bAt = evalParamPolyAtRat(B, sol.rat);
        const cAt = evalParamPolyAtRat(C, sol.rat);
        if (bAt.num === 0n) {
            const ok = direction === 'increasing' ? cAt.num > 0n : cAt.num < 0n;
            if (ok) {
                degenPts.push({ start: sol.value, end: sol.value, startOpen: false, endOpen: false });
            }
        }
    }
    return unionIntervalSets([
        quadSet,
        buildIntervalEntity(degenPts, {}, 'solveParametricCalculus'),
    ]);
}
function solveVietaCubicExtremumCondition(A, B, C, condRaw, param) {
    // Require two distinct extrema: A != 0 and Delta > 0
    const aExpr = paramPolyCoeffToExpr(A, param);
    const bExpr = paramPolyCoeffToExpr(B, param);
    const cExpr = paramPolyCoeffToExpr(C, param);
    const aNeqZero = complementIntervalSet(solveParamExprEq(aExpr, '0', param));
    const discPos = solveParamExprCondition(`(${bExpr})^2 - 4*(${aExpr})*(${cExpr}) > 0`, param);
    const existSet = intersectIntervalSets([aNeqZero, discPos]);
    const S = `(-(${bExpr}))/(${aExpr})`;
    const P = `(${cExpr})/(${aExpr})`;
    // Handle comma-separated compound conditions like "x1 > 0, x2 > 0"
    const parts = condRaw
        .split(/,|&&|and/i)
        .map((p) => p.trim())
        .filter(Boolean);
    // Special combined patterns: "x1 > k, x2 > k" or "x1 < k, x2 < k" or "x1 < k < x2"
    const subSets = [existSet];
    // Rewrite symmetric Vieta terms in an expression string
    const rewriteSymmetric = (expr) => {
        let out = expr
            .replace(/\b(x1\s*\+\s*x2|x2\s*\+\s*x1)\b/g, `(${S})`)
            .replace(/\b(x1\s*\*\s*x2|x2\s*\*\s*x1)\b/g, `(${P})`)
            .replace(/\bx1\^2\s*\+\s*x2\^2\b/g, `((${S})^2 - 2*(${P}))`)
            .replace(/\bx2\^2\s*\+\s*x1\^2\b/g, `((${S})^2 - 2*(${P}))`)
            .replace(/\b\(x1\s*-\s*x2\)\^2\b/g, `((${S})^2 - 4*(${P}))`)
            .replace(/\b\(x2\s*-\s*x1\)\^2\b/g, `((${S})^2 - 4*(${P}))`)
            .replace(/\bx1\^3\s*\+\s*x2\^3\b/g, `((${S})^3 - 3*(${P})*(${S}))`)
            .replace(/\b1\/x1\s*\+\s*1\/x2\b/g, `((${S})/(${P}))`);
        return out;
    };
    // Detect x1 > k, x2 > k or x1 < k, x2 < k pairs
    const gtMatches = parts.map((p) => p.match(/^x([12])\s*(>=|>)\s*(.+)$/)).filter(Boolean);
    const ltMatches = parts.map((p) => p.match(/^x([12])\s*(<=|<)\s*(.+)$/)).filter(Boolean);
    if (gtMatches.length === 2 &&
        gtMatches[0][1] !== gtMatches[1][1] &&
        gtMatches[0][3].trim() === gtMatches[1][3].trim()) {
        const kExpr = gtMatches[0][3].trim();
        const strict = gtMatches[0][2] === '>' && gtMatches[1][2] === '>';
        const op = strict ? '>' : '>=';
        // x1, x2 > k iff Delta > 0 & A*f'(k) > 0 & S/2 > k
        const fK = `(${aExpr})*(${kExpr})^2 + (${bExpr})*(${kExpr}) + (${cExpr})`;
        subSets.push(solveParamExprCondition(`(${aExpr})*(${fK}) ${op} 0`, param));
        subSets.push(solveParamExprCondition(`(${S})/2 ${op} (${kExpr})`, param));
        return intersectIntervalSets(subSets);
    }
    if (ltMatches.length === 2 &&
        ltMatches[0][1] !== ltMatches[1][1] &&
        ltMatches[0][3].trim() === ltMatches[1][3].trim()) {
        const kExpr = ltMatches[0][3].trim();
        const strict = ltMatches[0][2] === '<' && ltMatches[1][2] === '<';
        const op = strict ? '>' : '>=';
        const opHalf = strict ? '<' : '<=';
        const fK = `(${aExpr})*(${kExpr})^2 + (${bExpr})*(${kExpr}) + (${cExpr})`;
        subSets.push(solveParamExprCondition(`(${aExpr})*(${fK}) ${op} 0`, param));
        subSets.push(solveParamExprCondition(`(${S})/2 ${opHalf} (${kExpr})`, param));
        return intersectIntervalSets(subSets);
    }
    for (const part of parts) {
        // Pattern: x1 < k < x2
        const betweenMatch = part.match(/^x1\s*<\s*(.+?)\s*<\s*x2$/);
        if (betweenMatch) {
            const kExpr = betweenMatch[1];
            const fK = `(${aExpr})*(${kExpr})^2 + (${bExpr})*(${kExpr}) + (${cExpr})`;
            subSets.push(solveParamExprCondition(`(${aExpr})*(${fK}) < 0`, param));
            continue;
        }
        // Pattern: |x1 - x2| = d or |x1 - x2| > d
        const absDiffMatch = part.match(/^abs\(\s*x1\s*-\s*x2\s*\)\s*(=|>=|<=|>|<)\s*(.+)$/);
        if (absDiffMatch) {
            const op = absDiffMatch[1];
            const rhs = absDiffMatch[2];
            const sqCond = `(${S})^2 - 4*(${P}) ${op} (${rhs})^2`;
            if (op === '=') {
                const [l, r] = sqCond.split('=');
                subSets.push(solveParamExprEq(l, r, param));
            }
            else {
                subSets.push(solveParamExprCondition(sqCond, param));
            }
            subSets.push(solveParamExprCondition(`(${rhs}) >= 0`, param));
            continue;
        }
        const rewritten = rewriteSymmetric(part);
        if (rewritten.includes('x1') || rewritten.includes('x2')) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'solveParametricCalculus', `Unsupported extremum condition "${part}". Use symmetric Vieta expressions (x1+x2, x1*x2, x1^2+x2^2, abs(x1-x2)) or root bounds (x1 < k < x2, x1 > 0, x2 > 0).`);
        }
        if (/(>=|<=|>|<)/.test(rewritten)) {
            subSets.push(solveParamExprCondition(rewritten, param));
        }
        else if (rewritten.includes('=')) {
            const { lhs, rhs } = splitEquationSides(rewritten, 'solveParametricCalculus');
            subSets.push(solveParamExprEq(lhs, rhs, param));
        }
        else {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'solveParametricCalculus', `Extremum condition "${part}" must be an equation or inequality.`);
        }
    }
    return intersectIntervalSets(subSets);
}
function solveRootCountOnIsolatedEquation(fExpr, gExpr, variable, param, intervalSet, targetCount, countOp) {
    // Build variation branches of f(x) over intervalSet
    const fAst = parseExpression(fExpr);
    const dAst = trySymbolicDerivativeAst(fAst, variable, 1);
    const dExpr = dAst ? formatAstExpr(dAst) : null;
    const fFn = compileExpression(fExpr);
    // Domain of f(x) intersected with intervalSet
    const fDom = analyzeExactDomain(fExpr, { variable, operation: 'solveParametricCalculus' });
    const activeDom = fDom.domainSet
        ? intersectIntervalSets([intervalSet, fDom.domainSet])
        : intervalSet;
    // Critical points of f'(x) = 0
    const critXs = [];
    if (dExpr) {
        try {
            const solved = solveEquation(`${dExpr} = 0`, { variable });
            for (const s of solved.solutions) {
                if (activeDom.contains(s.value))
                    critXs.push(s.value);
            }
        }
        catch {
            // fallback numeric scan
            for (const iv of activeDom.intervals) {
                const lo = Number.isFinite(iv.start) ? iv.start : -20;
                const hi = Number.isFinite(iv.end) ? iv.end : 20;
                const d1Fn = compileExpression(dExpr);
                const roots = findRootsWithTouch((x) => d1Fn({ [variable]: x }), lo, hi, 200, 1e-7);
                critXs.push(...roots);
            }
        }
    }
    const branches = [];
    const yBoundaries = new Set();
    const evalBoundaryY = (x, side, open) => {
        if (x === Infinity || x === -Infinity) {
            const lim = computeLimitSafe((u) => fFn({ [variable]: u }), x);
            return { y: lim ?? (x > 0 ? Infinity : -Infinity), open: true };
        }
        if (open || (fDom.domainSet && !fDom.domainSet.contains(x))) {
            const lim = computeLimitOneSidedSafe((u) => fFn({ [variable]: u }), x, side);
            return { y: lim ?? fFn({ [variable]: x + (side === 'right' ? 1e-5 : -1e-5) }), open: true };
        }
        const val = fFn({ [variable]: x });
        if (!Number.isFinite(val)) {
            const lim = computeLimitOneSidedSafe((u) => fFn({ [variable]: u }), x, side);
            return { y: lim ?? val, open: true };
        }
        return { y: Math.abs(val) < 1e-12 ? 0 : val, open: false };
    };
    for (const iv of activeDom.intervals) {
        const innerCrits = critXs
            .filter((x) => x > iv.start + 1e-8 && x < iv.end - 1e-8)
            .sort((a, b) => a - b);
        const pts = [iv.start, ...innerCrits, iv.end];
        for (let i = 0; i < pts.length - 1; i += 1) {
            const x0 = pts[i];
            const x1 = pts[i + 1];
            const x0Open = i === 0 ? iv.startOpen : false;
            const x1Open = i === pts.length - 2 ? iv.endOpen : false;
            const b0 = evalBoundaryY(x0, 'right', x0Open);
            const b1 = evalBoundaryY(x1, 'left', x1Open);
            if (Math.abs(b0.y - b1.y) < 1e-9 && Number.isFinite(b0.y)) {
                // Constant branch
                yBoundaries.add(b0.y);
                continue;
            }
            const loFirst = b0.y <= b1.y;
            const yLo = loFirst ? b0.y : b1.y;
            const yHi = loFirst ? b1.y : b0.y;
            const yLoOpen = loFirst ? b0.open : b1.open;
            const yHiOpen = loFirst ? b1.open : b0.open;
            branches.push({ yLo, yHi, yLoOpen, yHiOpen });
            if (Number.isFinite(yLo))
                yBoundaries.add(Number(yLo.toFixed(9)));
            if (Number.isFinite(yHi))
                yBoundaries.add(Number(yHi.toFixed(9)));
        }
    }
    // Also deduplicate shared interior critical points across adjacent monotone branches!
    // On a monotone branch (yLo, yHi], if x_c is an interior closed endpoint shared by 2 branches,
    // x_c must only be counted ONCE when y === f(x_c)!
    // Let's count roots directly by checking:
    // - At any y: number of open-interior crossings on each branch + number of closed endpoints matching y (deduped by x)!
    const uniqueYVals = [...yBoundaries].sort((a, b) => a - b);
    const yPts = [-Infinity, ...uniqueYVals, Infinity];
    const countRootsAtY = (y) => {
        let count = 0;
        // Open interior of every branch
        for (const br of branches) {
            if (y > br.yLo + 1e-9 && y < br.yHi - 1e-9)
                count += 1;
        }
        // Closed endpoints (critical points & closed interval ends), deduplicated by x!
        const matchedXs = [];
        for (const iv of activeDom.intervals) {
            const innerCrits = critXs.filter((x) => x > iv.start + 1e-8 && x < iv.end - 1e-8);
            const checkPts = [
                { x: iv.start, open: iv.startOpen },
                ...innerCrits.map((x) => ({ x, open: false })),
                { x: iv.end, open: iv.endOpen },
            ];
            for (const pt of checkPts) {
                if (pt.open || !Number.isFinite(pt.x))
                    continue;
                const fy = fFn({ [variable]: pt.x });
                if (Number.isFinite(fy) && Math.abs(fy - y) <= 1e-7) {
                    if (matchedXs.every((mx) => Math.abs(mx - pt.x) > 1e-6)) {
                        matchedXs.push(pt.x);
                    }
                }
            }
        }
        return count + matchedXs.length;
    };
    // Group y intervals & points by root count
    const yIntervalsByCount = new Map();
    const addToCount = (cnt, iv) => {
        const arr = yIntervalsByCount.get(cnt) ?? [];
        arr.push(iv);
        yIntervalsByCount.set(cnt, arr);
    };
    for (let i = 0; i < yPts.length - 1; i += 1) {
        const y0 = yPts[i];
        const y1 = yPts[i + 1];
        const midY = y0 === -Infinity && y1 === Infinity
            ? 0
            : y0 === -Infinity
                ? y1 - 1
                : y1 === Infinity
                    ? y0 + 1
                    : 0.5 * (y0 + y1);
        addToCount(countRootsAtY(midY), { start: y0, end: y1, startOpen: true, endOpen: true });
    }
    for (const yv of uniqueYVals) {
        addToCount(countRootsAtY(yv), { start: yv, end: yv, startOpen: false, endOpen: false });
    }
    // Convert each ySet to an mSet via g(m) in ySet
    const mapYSetToMSet = (ySet) => {
        if (ySet.isEmpty)
            return emptyIntervalSet();
        const parts = [];
        for (const iv of ySet.intervals) {
            if (iv.start === -Infinity && iv.end === Infinity)
                return allRealIntervalSet();
            if (iv.start === iv.end) {
                parts.push(solveParamExprEq(gExpr, String(iv.start), param));
                continue;
            }
            const conds = [];
            if (Number.isFinite(iv.start)) {
                const op = iv.startOpen ? '>' : '>=';
                conds.push(solveParamExprCondition(`(${gExpr}) ${op} ${iv.start}`, param));
            }
            if (Number.isFinite(iv.end)) {
                const op = iv.endOpen ? '<' : '<=';
                conds.push(solveParamExprCondition(`(${gExpr}) ${op} ${iv.end}`, param));
            }
            parts.push(intersectIntervalSets(conds));
        }
        return unionIntervalSets(parts);
    };
    const cases = [];
    const sortedCounts = [...yIntervalsByCount.keys()].sort((a, b) => a - b);
    const matchingMSets = [];
    for (const cnt of sortedCounts) {
        const ySet = buildIntervalEntity(normalizeIntervals(yIntervalsByCount.get(cnt), 'solveParametricCalculus'), {}, 'solveParametricCalculus');
        const mSet = mapYSetToMSet(ySet);
        if (!mSet.isEmpty) {
            cases.push({
                label: `${cnt} root(s)`,
                count: cnt,
                conditionSet: mSet,
                notation: mSet.notation,
                latex: mSet.latex,
            });
        }
        if (targetCount !== undefined) {
            const ok = countOp === '='
                ? cnt === targetCount
                : countOp === '>='
                    ? cnt >= targetCount
                    : countOp === '<='
                        ? cnt <= targetCount
                        : countOp === '>'
                            ? cnt > targetCount
                            : cnt < targetCount;
            if (ok)
                matchingMSets.push(mSet);
        }
    }
    const solutionSet = targetCount !== undefined ? unionIntervalSets(matchingMSets) : allRealIntervalSet();
    return { solutionSet, cases, derivativeExpr: dExpr };
}
function computeLimitSafe(fn, at) {
    const sign = at === Infinity ? 1 : -1;
    const xs = [1e3, 1e4, 1e5, 1e6];
    const ys = xs.map((v) => fn(sign * v));
    const last = ys[ys.length - 1];
    const prev = ys[ys.length - 2];
    if (!Number.isFinite(last))
        return last;
    if (Math.abs(last - prev) <= 1e-4 * Math.max(1, Math.abs(last))) {
        return Math.abs(last) < 1e-10 ? 0 : last;
    }
    if (Math.abs(last) > Math.abs(prev) * 5 && Math.abs(last) > 10) {
        return last > 0 ? Infinity : -Infinity;
    }
    return null;
}
function computeLimitOneSidedSafe(fn, at, dir) {
    const sign = dir === 'right' ? 1 : -1;
    const hs = [1e-2, 1e-3, 1e-4, 1e-5, 1e-6];
    const ys = hs.map((h) => fn(at + sign * h));
    const last = ys[ys.length - 1];
    const prev = ys[ys.length - 2];
    if (!Number.isFinite(last))
        return null;
    if (Math.abs(last - prev) <= 1e-4 * Math.max(1, Math.abs(last))) {
        return Math.abs(last) < 1e-10 ? 0 : last;
    }
    if (Math.abs(last) > 1e4 && Math.abs(last) > Math.abs(prev) * 5) {
        return last > 0 ? Infinity : -Infinity;
    }
    return null;
}
/**
 * Analytically solve Vietnamese THPT Grade 11–12 parametric calculus problems:
 * - monotonicity (`increasing` / `decreasing` on R or interval K)
 * - extremum (`extremumCount`, `extremumKind`, `extremumAt`, Vieta/location `extremumCondition`)
 * - root-count (`f(x) = g(m)` or parametric quadratic root counting)
 */
export function solveParametricCalculus(target, options = {}) {
    assertPlainObject(options, 'solveParametricCalculus');
    rejectUnknownKeys(options, [
        'variable',
        'param',
        'mode',
        'direction',
        'interval',
        'strict',
        'extremumCount',
        'extremumKind',
        'extremumAt',
        'extremumCondition',
        'rootCount',
        'rootCountOp',
        'signal',
    ], 'solveParametricCalculus');
    checkAborted(options.signal, 'solveParametricCalculus');
    let rawExpr;
    let mode;
    let direction = options.direction ?? 'increasing';
    let intervalInput = options.interval;
    let extremumCount = options.extremumCount;
    let extremumKind = options.extremumKind ?? 'any';
    let extremumAt = options.extremumAt;
    let extremumCondition = options.extremumCondition;
    let rootCount = options.rootCount;
    let rootCountOp = options.rootCountOp ?? '=';
    if (typeof target === 'string') {
        if (!options.mode) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.MISSING_FIELD, 'solveParametricCalculus', 'Field "options.mode" ("monotonicity" | "extremum" | "root-count") is required when target is a string.');
        }
        rawExpr = target.trim();
        mode = options.mode;
    }
    else {
        assertPlainObject(target, 'solveParametricCalculus');
        rejectUnknownKeys(target, [
            'expr',
            'equation',
            'mode',
            'direction',
            'interval',
            'strict',
            'extremumCount',
            'extremumKind',
            'extremumAt',
            'extremumCondition',
            'rootCount',
            'rootCountOp',
        ], 'solveParametricCalculus');
        rawExpr = (target.equation ?? target.expr ?? '').trim();
        if (!rawExpr) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.MISSING_FIELD, 'solveParametricCalculus', 'Provide "expr" or "equation" in ParametricCalculusSpec.');
        }
        mode = options.mode ?? target.mode;
        direction = options.direction ?? target.direction ?? 'increasing';
        intervalInput = options.interval ?? target.interval;
        extremumCount = options.extremumCount ?? target.extremumCount;
        extremumKind = options.extremumKind ?? target.extremumKind ?? 'any';
        extremumAt = options.extremumAt ?? target.extremumAt;
        extremumCondition = options.extremumCondition ?? target.extremumCondition;
        rootCount = options.rootCount ?? target.rootCount;
        rootCountOp = options.rootCountOp ?? target.rootCountOp ?? '=';
    }
    const intervalSet = resolveParametricInterval(intervalInput);
    const sides = rawExpr.includes('=')
        ? splitEquationSides(rawExpr, 'solveParametricCalculus')
        : { lhs: rawExpr, rhs: '0' };
    const left = sides.lhs;
    const right = sides.rhs;
    const combinedExpr = rawExpr.includes('=') ? `(${left}) - (${right})` : rawExpr;
    const combinedAst = parseExpression(combinedExpr);
    const { variable, param } = detectVarAndParam([combinedAst], options.variable, options.param);
    // MODE 3: ROOT-COUNT
    if (mode === 'root-count') {
        const leftAst = parseExpression(left);
        const rightAst = parseExpression(right);
        const leftVars = extractVariables(leftAst);
        const rightVars = extractVariables(rightAst);
        // Try direct isolation if left only uses x and right only uses m (or vice versa)
        let fPartExpr = null;
        let gPartExpr = null;
        if (!leftVars.includes(param) && !rightVars.includes(variable)) {
            fPartExpr = left;
            gPartExpr = right;
        }
        else if (!rightVars.includes(param) && !leftVars.includes(variable)) {
            fPartExpr = right;
            gPartExpr = left;
        }
        else {
            // Try linear isolation in param from expanded polynomial/rational: P_m(x)*m + Q(x) = 0 -> ...
            const split = splitRationalWithParam(combinedAst, variable, param);
            if (split && split.denCoeffs.length === 1 && split.denCoeffs[0]?.length === 1) {
                // Check if equation is separable as f(x) = g(m) where m only appears in constant term in x
                const nonConstUsesM = split.numCoeffs
                    .slice(1)
                    .some((c) => paramPolyDegree(c) >= 1);
                if (!nonConstUsesM) {
                    // sum_{k>=1} a_k x^k = -a_0(m)
                    const fTerms = [];
                    for (let k = 1; k < split.numCoeffs.length; k += 1) {
                        const c0 = split.numCoeffs[k]?.[0];
                        if (!c0 || c0.num === 0n)
                            continue;
                        fTerms.push({
                            kind: 'binary',
                            op: '*',
                            left: ratToAstNode(c0),
                            right: { kind: 'binary', op: '^', left: { kind: 'ident', name: variable }, right: { kind: 'number', value: k } },
                        });
                    }
                    let fAcc = fTerms[0] ?? { kind: 'number', value: 0 };
                    for (let i = 1; i < fTerms.length; i += 1) {
                        fAcc = { kind: 'binary', op: '+', left: fAcc, right: fTerms[i] };
                    }
                    const gAst = simplifyAstNode({
                        kind: 'unary',
                        op: '-',
                        arg: astFromParamPolyCoeffs(split.numCoeffs[0] ?? [], param),
                    });
                    fPartExpr = formatAstExpr(simplifyCalculusAst(fAcc));
                    gPartExpr = formatAstExpr(gAst);
                }
            }
        }
        if (fPartExpr !== null && gPartExpr !== null) {
            const res = solveRootCountOnIsolatedEquation(fPartExpr, gPartExpr, variable, param, intervalSet, rootCount, rootCountOp);
            return deepFreeze({
                kind: 'parametric-calculus',
                mode,
                variable,
                param,
                expr: rawExpr,
                derivativeExpr: res.derivativeExpr,
                isExact: true,
                solutionSet: res.solutionSet,
                notation: res.solutionSet.notation,
                latex: res.solutionSet.latex,
                cases: res.cases,
                contains: res.solutionSet.contains,
            });
        }
        // Fallback: quadratic in x with parametric coefficients (on R)
        const { coeffsInVar } = polyMapDegreeIn(combinedAst, variable);
        if (coeffsInVar && coeffsInVar.length <= 3 && intervalSet.isAllReal) {
            const A = coeffsInVar[2] ?? [];
            const B = coeffsInVar[1] ?? [];
            const C = coeffsInVar[0] ?? [];
            const aExpr = paramPolyCoeffToExpr(A, param);
            const bExpr = paramPolyCoeffToExpr(B, param);
            const cExpr = paramPolyCoeffToExpr(C, param);
            const aNeq0 = complementIntervalSet(solveParamExprEq(aExpr, '0', param));
            const aEq0 = solveParamExprEq(aExpr, '0', param);
            const bNeq0 = complementIntervalSet(solveParamExprEq(bExpr, '0', param));
            const discExpr = `(${bExpr})^2 - 4*(${aExpr})*(${cExpr})`;
            const twoRoots = intersectIntervalSets([aNeq0, solveParamExprCondition(`${discExpr} > 0`, param)]);
            const oneRootQuad = intersectIntervalSets([aNeq0, solveParamExprEq(discExpr, '0', param)]);
            const oneRootLin = intersectIntervalSets([aEq0, bNeq0]);
            const oneRoot = unionIntervalSets([oneRootQuad, oneRootLin]);
            const zeroRoots = complementIntervalSet(unionIntervalSets([twoRoots, oneRoot]));
            const cases = [
                { label: '0 root(s)', count: 0, conditionSet: zeroRoots, notation: zeroRoots.notation, latex: zeroRoots.latex },
                { label: '1 root(s)', count: 1, conditionSet: oneRoot, notation: oneRoot.notation, latex: oneRoot.latex },
                { label: '2 root(s)', count: 2, conditionSet: twoRoots, notation: twoRoots.notation, latex: twoRoots.latex },
            ].filter((cs) => !cs.conditionSet.isEmpty);
            const pickSet = (cnt) => cnt === 0 ? zeroRoots : cnt === 1 ? oneRoot : cnt === 2 ? twoRoots : emptyIntervalSet();
            const matched = [];
            for (const cnt of [0, 1, 2]) {
                if (rootCount === undefined)
                    continue;
                const ok = rootCountOp === '='
                    ? cnt === rootCount
                    : rootCountOp === '>='
                        ? cnt >= rootCount
                        : rootCountOp === '<='
                            ? cnt <= rootCount
                            : rootCountOp === '>'
                                ? cnt > rootCount
                                : cnt < rootCount;
                if (ok)
                    matched.push(pickSet(cnt));
            }
            const solSet = rootCount !== undefined ? unionIntervalSets(matched) : allRealIntervalSet();
            return deepFreeze({
                kind: 'parametric-calculus',
                mode,
                variable,
                param,
                expr: rawExpr,
                derivativeExpr: null,
                isExact: true,
                solutionSet: solSet,
                notation: solSet.notation,
                latex: solSet.latex,
                cases,
                contains: solSet.contains,
            });
        }
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'solveParametricCalculus', `Could not analytically isolate parameter "${param}" for root counting in "${rawExpr}".`);
    }
    // MODE 1 & MODE 2: MONOTONICITY & EXTREMUM
    const split = splitRationalWithParam(combinedAst, variable, param);
    if (!split) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'solveParametricCalculus', `Analytical parametric analysis requires a polynomial or rational expression in "${variable}" and "${param}".`);
    }
    const isPurePoly = split.denCoeffs.length === 1 && paramPolyDegree(split.denCoeffs[0]) === 0;
    if (mode === 'monotonicity') {
        if (isPurePoly) {
            const den0 = split.denCoeffs[0][0];
            const pCoeffs = split.numCoeffs.map((arr) => arr.map((c) => ratDiv(c, den0)));
            if (pCoeffs.length > 4) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'solveParametricCalculus', 'Polynomial monotonicity supports up to degree 3.');
            }
            // f'(x) = A*x^2 + B*x + C
            const C = pCoeffs[1] ?? [];
            const B = (pCoeffs[2] ?? []).map((c) => ratMul(c, RAT_TWO));
            const A = (pCoeffs[3] ?? []).map((c) => ratMul(c, RAT_THREE));
            const dExpr = formatAstExpr(simplifyAstNode(parseExpression(`(${paramPolyCoeffToExpr(A, param)})*${variable}^2 + (${paramPolyCoeffToExpr(B, param)})*${variable} + (${paramPolyCoeffToExpr(C, param)})`)));
            let solSet;
            if (intervalSet.isAllReal) {
                solSet = solveQuadraticSignExactly(A, B, C, direction, param);
            }
            else {
                const perIv = intervalSet.intervals.map((iv) => solveQuadraticMonoOnSingleInterval(A, B, C, iv, direction, param));
                solSet = intersectIntervalSets(perIv);
            }
            return deepFreeze({
                kind: 'parametric-calculus',
                mode,
                variable,
                param,
                expr: rawExpr,
                derivativeExpr: dExpr,
                isExact: true,
                solutionSet: solSet,
                notation: solSet.notation,
                latex: solSet.latex,
                cases: [
                    {
                        label: `${direction} on ${intervalSet.notation}`,
                        count: null,
                        conditionSet: solSet,
                        notation: solSet.notation,
                        latex: solSet.latex,
                    },
                ],
                contains: solSet.contains,
            });
        }
        // Rational homographic: (a*x + b)/(c*x + d)
        if (split.numCoeffs.length <= 2 && split.denCoeffs.length === 2) {
            const aC = split.numCoeffs[1] ?? [];
            const bC = split.numCoeffs[0] ?? [];
            const cC = split.denCoeffs[1] ?? [];
            const dC = split.denCoeffs[0] ?? [];
            const aE = paramPolyCoeffToExpr(aC, param);
            const bE = paramPolyCoeffToExpr(bC, param);
            const cE = paramPolyCoeffToExpr(cC, param);
            const dE = paramPolyCoeffToExpr(dC, param);
            const detExpr = `(${aE})*(${dE}) - (${bE})*(${cE})`;
            const detOp = direction === 'increasing' ? '>' : '<';
            const detCond = solveParamExprCondition(`${detExpr} ${detOp} 0`, param);
            let poleExcluded = allRealIntervalSet();
            if (!intervalSet.isAllReal) {
                // Pole x_p = -d/c must NOT lie strictly inside any interval of intervalSet
                // (for open interval (alpha, beta): x_p <= alpha OR x_p >= beta; if closed endpoint, pole also cannot lie at closed endpoint!)
                const cZero = solveParamExprEq(cE, '0', param);
                const cNonZero = complementIntervalSet(cZero);
                const badPoleSets = [];
                for (const iv of intervalSet.intervals) {
                    const conds = [cNonZero];
                    if (Number.isFinite(iv.start)) {
                        const opL = iv.startOpen ? '>' : '>=';
                        conds.push(solveParamExprCondition(`-(${dE})/(${cE}) ${opL} ${iv.start}`, param));
                    }
                    if (Number.isFinite(iv.end)) {
                        const opR = iv.endOpen ? '<' : '<=';
                        conds.push(solveParamExprCondition(`-(${dE})/(${cE}) ${opR} ${iv.end}`, param));
                    }
                    badPoleSets.push(intersectIntervalSets(conds));
                }
                const badPoles = unionIntervalSets(badPoleSets);
                poleExcluded = complementIntervalSet(badPoles);
            }
            const solSet = intersectIntervalSets([detCond, poleExcluded]);
            return deepFreeze({
                kind: 'parametric-calculus',
                mode,
                variable,
                param,
                expr: rawExpr,
                derivativeExpr: `(${detExpr})/((${cE})*${variable} + (${dE}))^2`,
                isExact: true,
                solutionSet: solSet,
                notation: solSet.notation,
                latex: solSet.latex,
                cases: [
                    {
                        label: `${direction} on ${intervalSet.notation}`,
                        count: null,
                        conditionSet: solSet,
                        notation: solSet.notation,
                        latex: solSet.latex,
                    },
                ],
                contains: solSet.contains,
            });
        }
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'solveParametricCalculus', 'Rational monotonicity supports homographic functions (ax + b)/(cx + d).');
    }
    // MODE 2: EXTREMUM
    if (!isPurePoly) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'solveParametricCalculus', 'Parametric extremum analysis requires a polynomial in x.');
    }
    const den0 = split.denCoeffs[0][0];
    const pCoeffs = split.numCoeffs.map((arr) => arr.map((c) => ratDiv(c, den0)));
    const degX = pCoeffs.length - 1;
    // Quadratic or linear a2*x^2 + a1*x + a0
    if (degX <= 2) {
        const a2 = pCoeffs[2] ?? [];
        const a1 = pCoeffs[1] ?? [];
        const a2E = paramPolyCoeffToExpr(a2, param);
        const a1E = paramPolyCoeffToExpr(a1, param);
        const dExpr = `2*(${a2E})*${variable} + (${a1E})`;
        const a2Zero = solveParamExprEq(a2E, '0', param);
        const a2Neq0 = complementIntervalSet(a2Zero);
        let solSet;
        if (extremumAt !== undefined) {
            const x0 = validateFinite(extremumAt, 'solveParametricCalculus', 'extremumAt');
            const eqRes = solveEquation(`2*(${a2E})*(${x0}) + (${a1E}) = 0`, { variable: param });
            const pts = [];
            for (const sol of eqRes.solutions) {
                if (sol.rat === null)
                    continue;
                const a2Val = ratToNumber(evalParamPolyAtRat(a2, sol.rat));
                if (Math.abs(a2Val) < 1e-10)
                    continue;
                if (extremumKind === 'any' ||
                    (extremumKind === 'min' && a2Val > 0) ||
                    (extremumKind === 'max' && a2Val < 0)) {
                    pts.push({ start: sol.value, end: sol.value, startOpen: false, endOpen: false });
                }
            }
            solSet = buildIntervalEntity(normalizeIntervals(pts, 'solveParametricCalculus'), {}, 'solveParametricCalculus');
        }
        else if (extremumCount === 0) {
            solSet = a2Zero;
        }
        else if (extremumCount !== undefined && extremumCount > 1) {
            solSet = emptyIntervalSet();
        }
        else if (extremumKind === 'min') {
            solSet = solveParamExprCondition(`${a2E} > 0`, param);
        }
        else if (extremumKind === 'max') {
            solSet = solveParamExprCondition(`${a2E} < 0`, param);
        }
        else {
            solSet = a2Neq0;
        }
        return deepFreeze({
            kind: 'parametric-calculus',
            mode,
            variable,
            param,
            expr: rawExpr,
            derivativeExpr: dExpr,
            isExact: true,
            solutionSet: solSet,
            notation: solSet.notation,
            latex: solSet.latex,
            cases: [
                {
                    label: 'Quadratic extremum condition',
                    count: extremumCount ?? 1,
                    conditionSet: solSet,
                    notation: solSet.notation,
                    latex: solSet.latex,
                },
            ],
            contains: solSet.contains,
        });
    }
    // Cubic polynomial a3*x^3 + a2*x^2 + a1*x + a0
    if (degX === 3) {
        const C = pCoeffs[1] ?? [];
        const B = (pCoeffs[2] ?? []).map((c) => ratMul(c, RAT_TWO));
        const A = (pCoeffs[3] ?? []).map((c) => ratMul(c, RAT_THREE));
        const aE = paramPolyCoeffToExpr(A, param);
        const bE = paramPolyCoeffToExpr(B, param);
        const cE = paramPolyCoeffToExpr(C, param);
        const dExpr = `(${aE})*${variable}^2 + (${bE})*${variable} + (${cE})`;
        const discExpr = `(${bE})^2 - 4*(${aE})*(${cE})`;
        let solSet;
        if (extremumCondition !== undefined) {
            solSet = solveVietaCubicExtremumCondition(A, B, C, extremumCondition, param);
        }
        else if (extremumAt !== undefined) {
            const x0 = validateFinite(extremumAt, 'solveParametricCalculus', 'extremumAt');
            const eqRes = solveEquation(`(${aE})*(${x0})^2 + (${bE})*(${x0}) + (${cE}) = 0`, { variable: param });
            const validPts = [];
            for (const sol of eqRes.solutions) {
                if (sol.rat === null)
                    continue;
                const aVal = ratToNumber(evalParamPolyAtRat(A, sol.rat));
                const bVal = ratToNumber(evalParamPolyAtRat(B, sol.rat));
                const d2At = 2 * aVal * x0 + bVal;
                if (Math.abs(d2At) < 1e-10) {
                    continue;
                }
                const isMin = d2At > 0;
                if (extremumKind === 'any' ||
                    (extremumKind === 'min' && isMin) ||
                    (extremumKind === 'max' && !isMin)) {
                    validPts.push({ start: sol.value, end: sol.value, startOpen: false, endOpen: false });
                }
            }
            solSet = buildIntervalEntity(normalizeIntervals(validPts, 'solveParametricCalculus'), {}, 'solveParametricCalculus');
        }
        else if (extremumCount === 0) {
            const aZero = solveParamExprEq(aE, '0', param);
            const bZero = solveParamExprEq(bE, '0', param);
            const aNeq0 = complementIntervalSet(aZero);
            const discLe0 = solveParamExprCondition(`${discExpr} <= 0`, param);
            solSet = unionIntervalSets([
                intersectIntervalSets([aNeq0, discLe0]),
                intersectIntervalSets([aZero, bZero]),
            ]);
        }
        else if (extremumCount === 1) {
            // Degenerate cubic becoming quadratic: a3 = 0 and a2 != 0
            const aZero = solveParamExprEq(aE, '0', param);
            const bNeq0 = complementIntervalSet(solveParamExprEq(bE, '0', param));
            solSet = intersectIntervalSets([aZero, bNeq0]);
        }
        else {
            // Default: 2 extrema
            const aNeq0 = complementIntervalSet(solveParamExprEq(aE, '0', param));
            const discPos = solveParamExprCondition(`${discExpr} > 0`, param);
            solSet = intersectIntervalSets([aNeq0, discPos]);
        }
        return deepFreeze({
            kind: 'parametric-calculus',
            mode,
            variable,
            param,
            expr: rawExpr,
            derivativeExpr: dExpr,
            isExact: true,
            solutionSet: solSet,
            notation: solSet.notation,
            latex: solSet.latex,
            cases: [
                {
                    label: 'Extremum condition',
                    count: extremumCount ?? null,
                    conditionSet: solSet,
                    notation: solSet.notation,
                    latex: solSet.latex,
                },
            ],
            contains: solSet.contains,
        });
    }
    // Biquadratic a4*x^4 + a2*x^2 + a0 (with odd coefficients = 0)
    if (degX === 4 && (pCoeffs[3]?.length ?? 0) === 0 && (pCoeffs[1]?.length ?? 0) === 0) {
        const a4 = pCoeffs[4] ?? [];
        const a2 = pCoeffs[2] ?? [];
        const a4E = paramPolyCoeffToExpr(a4, param);
        const a2E = paramPolyCoeffToExpr(a2, param);
        const dExpr = `4*(${a4E})*${variable}^3 + 2*(${a2E})*${variable}`;
        let solSet;
        const a4Zero = solveParamExprEq(a4E, '0', param);
        const a4Neq0 = complementIntervalSet(a4Zero);
        const a2Zero = solveParamExprEq(a2E, '0', param);
        const a2Neq0 = complementIntervalSet(a2Zero);
        if (extremumCount === 1) {
            const sameSignOrZero = solveParamExprCondition(`(${a4E})*(${a2E}) >= 0`, param);
            solSet = unionIntervalSets([
                intersectIntervalSets([a4Neq0, sameSignOrZero]),
                intersectIntervalSets([a4Zero, a2Neq0]),
            ]);
        }
        else if (extremumCount === 0) {
            solSet = intersectIntervalSets([a4Zero, a2Zero]);
        }
        else {
            // 3 extrema (default)
            if (extremumKind === '1-max-2-min') {
                solSet = intersectIntervalSets([
                    solveParamExprCondition(`${a4E} > 0`, param),
                    solveParamExprCondition(`${a2E} < 0`, param),
                ]);
            }
            else if (extremumKind === '2-max-1-min') {
                solSet = intersectIntervalSets([
                    solveParamExprCondition(`${a4E} < 0`, param),
                    solveParamExprCondition(`${a2E} > 0`, param),
                ]);
            }
            else {
                solSet = solveParamExprCondition(`(${a4E})*(${a2E}) < 0`, param);
            }
        }
        return deepFreeze({
            kind: 'parametric-calculus',
            mode,
            variable,
            param,
            expr: rawExpr,
            derivativeExpr: dExpr,
            isExact: true,
            solutionSet: solSet,
            notation: solSet.notation,
            latex: solSet.latex,
            cases: [
                {
                    label: `Biquadratic extrema (${extremumCount ?? 3})`,
                    count: extremumCount ?? 3,
                    conditionSet: solSet,
                    notation: solSet.notation,
                    latex: solSet.latex,
                },
            ],
            contains: solSet.contains,
        });
    }
    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'solveParametricCalculus', `Unsupported polynomial degree (${degX}) for parametric extremum analysis.`);
}
