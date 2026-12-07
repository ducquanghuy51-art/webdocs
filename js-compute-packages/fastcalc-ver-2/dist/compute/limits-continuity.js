import { FastCalcError, FASTCALC_ERROR_CODES } from '../errors/index.js';
import { ratAdd, ratDiv, ratEquals, ratMul, ratNeg, ratNormalize, ratParse, ratPow, ratSub, ratToNumber, } from '../internal/math/index.js';
import { compileExpression, evaluateAst, extractVariables, getCallArgs, makeCallNode, parseExpression, } from '../internal/parser/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertPlainObject, checkAborted, enforceLimit, rejectUnknownKeys, validateFinite, validateId, validateRange, } from '../internal/validation/index.js';
import { formatAstExpr, polyCoeffsDiv, trimPolyCoeffs, } from './algebra.js';
import { differentiateAstNode, polyCoeffsToAst, simplifyCalculusAst, } from './calculus-analysis.js';
import { algFromRat, algToExactScalar, NonAlgebraicSignal, substituteAstVar, toRationalPoly, } from './equations.js';
import { evaluateExact } from './exact.js';
import { analyzeExactDomain, resolveTargetInfo, } from './general-functions.js';
import { buildIntervalEntity, intersectIntervals, normalizeIntervals, subtractIntervals, } from './intervals.js';
import { createSequence } from './sequences.js';
const RAT_ZERO = Object.freeze({ num: 0n, den: 1n });
const RAT_ONE = Object.freeze({ num: 1n, den: 1n });
const MAX_LIMIT_DEPTH = 8;
const MAX_LHOPITAL_ORDER = 6;
const MAX_STEPS = 100_000;
function makeExactFromRat(r) {
    return algToExactScalar(algFromRat(ratNormalize(r.num, r.den)));
}
function makeFiniteEval(value, exactValue, method, indeterminateForm = null) {
    const clean = Math.abs(value) < 1e-13 ? 0 : value;
    let ex = exactValue;
    if (!ex && clean === 0) {
        ex = makeExactFromRat(RAT_ZERO);
    }
    return {
        status: 'finite',
        value: clean,
        exactValue: ex,
        latex: ex ? ex.latex : null,
        method,
        indeterminateForm,
    };
}
function makeInfEval(sign, method, indeterminateForm = null) {
    return {
        status: 'infinite',
        value: sign > 0 ? Infinity : -Infinity,
        exactValue: null,
        latex: sign > 0 ? '+\\infty' : '-\\infty',
        method,
        indeterminateForm,
    };
}
function makeNonExistEval(status, method = 'symbolic', indeterminateForm = null) {
    return {
        status,
        value: null,
        exactValue: null,
        latex: null,
        method,
        indeterminateForm,
    };
}
// ============================================================================
// AST Helpers
// ============================================================================
function containsVar(node, variable) {
    return extractVariables(node).includes(variable);
}
function tryNodeRat(node) {
    if (node.kind === 'number') {
        try {
            return ratParse(node.value);
        }
        catch {
            return null;
        }
    }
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
    if (node.kind === 'binary' && node.op === '*') {
        const l = tryNodeRat(node.left);
        const r = tryNodeRat(node.right);
        if (l && r)
            return ratMul(l, r);
    }
    if (node.kind === 'binary' && node.op === '+') {
        const l = tryNodeRat(node.left);
        const r = tryNodeRat(node.right);
        if (l && r)
            return ratAdd(l, r);
    }
    if (node.kind === 'binary' && node.op === '-') {
        const l = tryNodeRat(node.left);
        const r = tryNodeRat(node.right);
        if (l && r)
            return ratSub(l, r);
    }
    if (node.kind === 'binary' && node.op === '^') {
        const l = tryNodeRat(node.left);
        const r = tryNodeRat(node.right);
        if (l && r && r.den === 1n && r.num >= -12n && r.num <= 12n) {
            if (l.num === 0n && r.num <= 0n)
                return null;
            return ratPow(l, r.num);
        }
    }
    return null;
}
function ratToAstNode(r) {
    const n = ratNormalize(r.num, r.den);
    if (n.den === 1n) {
        const v = Number(n.num);
        return n.num < 0n
            ? { kind: 'unary', op: '-', arg: { kind: 'number', value: Math.abs(v) } }
            : { kind: 'number', value: v };
    }
    const absN = Number(n.num < 0n ? -n.num : n.num);
    const denV = Number(n.den);
    const frac = {
        kind: 'binary',
        op: '/',
        left: { kind: 'number', value: absN },
        right: { kind: 'number', value: denV },
    };
    return n.num < 0n ? { kind: 'unary', op: '-', arg: frac } : frac;
}
function numberToAst(v) {
    if (!Number.isFinite(v)) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'computeLimit', 'Expected finite number.');
    }
    const clean = Math.abs(v) < 1e-15 ? 0 : v;
    try {
        return ratToAstNode(ratParse(clean));
    }
    catch {
        return clean < 0
            ? { kind: 'unary', op: '-', arg: { kind: 'number', value: Math.abs(clean) } }
            : { kind: 'number', value: clean };
    }
}
function mulAst(a, b) {
    return simplifyCalculusAst({ kind: 'binary', op: '*', left: a, right: b });
}
function divAst(a, b) {
    return simplifyCalculusAst({ kind: 'binary', op: '/', left: a, right: b });
}
function addAst(a, b) {
    return simplifyCalculusAst({ kind: 'binary', op: '+', left: a, right: b });
}
function subAst(a, b) {
    return simplifyCalculusAst({ kind: 'binary', op: '-', left: a, right: b });
}
function negAst(a) {
    return simplifyCalculusAst({ kind: 'unary', op: '-', arg: a });
}
function powAst(a, b) {
    return simplifyCalculusAst({ kind: 'binary', op: '^', left: a, right: b });
}
function astEquals(a, b) {
    if (a.kind !== b.kind)
        return false;
    switch (a.kind) {
        case 'number':
            return b.kind === 'number' && a.value === b.value;
        case 'ident':
            return b.kind === 'ident' && a.name === b.name;
        case 'unary':
            return b.kind === 'unary' && a.op === b.op && astEquals(a.arg, b.arg);
        case 'call': {
            if (b.kind !== 'call' || a.name !== b.name)
                return false;
            const argsA = getCallArgs(a);
            const argsB = getCallArgs(b);
            return argsA.length === argsB.length && argsA.every((arg, i) => astEquals(arg, argsB[i]));
        }
        case 'binary':
            return b.kind === 'binary' && a.op === b.op && astEquals(a.left, b.left) && astEquals(a.right, b.right);
    }
}
function sampleSignNear(ast, variable, at, dir) {
    try {
        const compiled = compileExpression(formatAstExpr(ast));
        if (at === Infinity || at === -Infinity) {
            const signInf = at === Infinity ? 1 : -1;
            const xs = [1e3, 1e4, 1e5];
            let lastSign = null;
            for (const x of xs) {
                const y = compiled({ [variable]: signInf * x });
                if (!Number.isFinite(y))
                    return null;
                const s = Math.abs(y) <= 1e-14 ? 0 : y > 0 ? 1 : -1;
                if (lastSign !== null && lastSign !== s)
                    return null;
                lastSign = s;
            }
            return lastSign;
        }
        const sign = dir === 'right' ? 1 : -1;
        const hs = [1e-3, 1e-4, 1e-5, 1e-6];
        let lastSign = null;
        for (const h of hs) {
            const y = compiled({ [variable]: at + sign * h });
            if (!Number.isFinite(y))
                return null;
            const s = Math.abs(y) <= 1e-15 ? 0 : y > 0 ? 1 : -1;
            if (lastSign !== null && lastSign !== s)
                return null;
            lastSign = s;
        }
        return lastSign;
    }
    catch {
        return null;
    }
}
function safeEvalAstScalar(ast, variable, x) {
    try {
        const xRat = ratParse(x);
        const sub = substituteAstVar(ast, variable, ratToAstNode(xRat));
        const ex = evaluateExact(sub, {});
        if (ex.isExact && ex.value !== null && Number.isFinite(ex.value)) {
            if (ex.rat)
                return algToExactScalar(algFromRat(ex.rat));
            return {
                exact: ex.exact ?? ex.display,
                latex: ex.exact ?? ex.display,
                value: ex.value,
                rat: null,
                isExact: true,
            };
        }
    }
    catch {
        // non-exact
    }
    return null;
}
const DISCONTINUOUS_CALLS = new Set(['floor', 'ceil', 'round', 'trunc', 'frac', 'sign']);
function checkDirectContinuousEval(node, variable, at, dir) {
    const evalAt = (n) => evaluateAst(n, { [variable]: at });
    switch (node.kind) {
        case 'number':
        case 'ident':
            return { ok: true };
        case 'unary':
            return checkDirectContinuousEval(node.arg, variable, at, dir);
        case 'binary': {
            const l = checkDirectContinuousEval(node.left, variable, at, dir);
            if (!l.ok)
                return l;
            const r = checkDirectContinuousEval(node.right, variable, at, dir);
            if (!r.ok)
                return r;
            if (node.op === '/') {
                const dv = evalAt(node.right);
                if (!Number.isFinite(dv) || Math.abs(dv) <= 1e-13) {
                    return { ok: false, reason: 'singularity' };
                }
            }
            else if (node.op === '^') {
                const bv = evalAt(node.left);
                const ev = evalAt(node.right);
                if (!Number.isFinite(bv) || !Number.isFinite(ev)) {
                    return { ok: false, reason: 'singularity' };
                }
                if (Math.abs(bv) <= 1e-13 && ev <= 0) {
                    return { ok: false, reason: 'singularity' };
                }
                if (bv < -1e-13 && !Number.isInteger(ev)) {
                    return { ok: false, reason: 'boundary-undef' };
                }
                if (Math.abs(bv) <= 1e-13 && Math.abs(ev - 1) > 1e-12 && containsVar(node.right, variable)) {
                    return { ok: false, reason: 'singularity' }; // 0^0 indeterminate potential
                }
                if (Math.abs(bv - 1) <= 1e-13 && containsVar(node.left, variable) && !Number.isFinite(ev)) {
                    return { ok: false, reason: 'singularity' };
                }
            }
            return { ok: true };
        }
        case 'call': {
            if (DISCONTINUOUS_CALLS.has(node.name)) {
                return { ok: false, reason: 'discontinuous' };
            }
            if (node.name === 'logBase') {
                const args = getCallArgs(node);
                if (args.length !== 2)
                    return { ok: false, reason: 'boundary-undef' };
                const innerBase = checkDirectContinuousEval(args[0], variable, at, dir);
                if (!innerBase.ok)
                    return innerBase;
                const innerArg = checkDirectContinuousEval(args[1], variable, at, dir);
                if (!innerArg.ok)
                    return innerArg;
                const bv = evalAt(args[0]);
                const av = evalAt(args[1]);
                if (!Number.isFinite(bv) || !Number.isFinite(av))
                    return { ok: false, reason: 'singularity' };
                if (bv <= -1e-12 || Math.abs(bv) <= 1e-12 || Math.abs(bv - 1) <= 1e-12 || av <= -1e-12) {
                    return { ok: false, reason: 'boundary-undef' };
                }
                if (Math.abs(av) <= 1e-12)
                    return { ok: false, reason: 'singularity' };
                return { ok: true };
            }
            const inner = checkDirectContinuousEval(node.arg, variable, at, dir);
            if (!inner.ok)
                return inner;
            const av = evalAt(node.arg);
            if (!Number.isFinite(av))
                return { ok: false, reason: 'singularity' };
            switch (node.name) {
                case 'ln':
                case 'log':
                case 'log2': {
                    if (av <= -1e-12)
                        return { ok: false, reason: 'boundary-undef' };
                    if (Math.abs(av) <= 1e-12)
                        return { ok: false, reason: 'singularity' };
                    return { ok: true };
                }
                case 'sqrt': {
                    if (av < -1e-12)
                        return { ok: false, reason: 'boundary-undef' };
                    if (Math.abs(av) <= 1e-12) {
                        // Check approach sign
                        const sgn = sampleSignNear(node.arg, variable, at, dir);
                        if (sgn === -1)
                            return { ok: false, reason: 'boundary-undef' };
                    }
                    return { ok: true };
                }
                case 'tan':
                case 'sec': {
                    if (Math.abs(Math.cos(av)) <= 1e-12)
                        return { ok: false, reason: 'singularity' };
                    return { ok: true };
                }
                case 'cot':
                case 'csc': {
                    if (Math.abs(Math.sin(av)) <= 1e-12)
                        return { ok: false, reason: 'singularity' };
                    return { ok: true };
                }
                case 'asin':
                case 'acos': {
                    if (av < -1 - 1e-12 || av > 1 + 1e-12)
                        return { ok: false, reason: 'boundary-undef' };
                    if (Math.abs(Math.abs(av) - 1) <= 1e-12) {
                        const diffNode = av > 0
                            ? subAst({ kind: 'number', value: 1 }, node.arg)
                            : addAst({ kind: 'number', value: 1 }, node.arg);
                        const sgn = sampleSignNear(diffNode, variable, at, dir);
                        if (sgn === -1)
                            return { ok: false, reason: 'boundary-undef' };
                    }
                    return { ok: true };
                }
                default:
                    return { ok: true };
            }
        }
    }
}
// ============================================================================
// Rational Polynomial Exact Limit
// ============================================================================
function tryRationalLimit(ast, variable, at, dir) {
    try {
        const rp = toRationalPoly(ast, variable, 'computeLimit');
        const num = trimPolyCoeffs(rp.num);
        const den = trimPolyCoeffs(rp.den);
        if (den.length === 0)
            return null;
        if (num.length === 0)
            return makeFiniteEval(0, makeExactFromRat(RAT_ZERO), 'symbolic');
        if (at === Infinity || at === -Infinity) {
            const degP = num.length - 1;
            const degQ = den.length - 1;
            if (degP < degQ) {
                return makeFiniteEval(0, makeExactFromRat(RAT_ZERO), 'symbolic', 'inf/inf');
            }
            const leadRatio = ratDiv(num[degP], den[degQ]);
            if (degP === degQ) {
                return makeFiniteEval(ratToNumber(leadRatio), makeExactFromRat(leadRatio), 'symbolic', degP > 0 ? 'inf/inf' : null);
            }
            const diffDeg = degP - degQ;
            const infSign = at === -Infinity && diffDeg % 2 === 1 ? -1 : 1;
            const totalSign = (leadRatio.num > 0n ? 1 : -1) * infSign > 0 ? 1 : -1;
            return makeInfEval(totalSign, 'symbolic', 'inf/inf');
        }
        let atRat = null;
        try {
            atRat = ratParse(at);
        }
        catch {
            return null;
        }
        const linFactor = [ratNeg(atRat), RAT_ONE];
        let curNum = num;
        let curDen = den;
        let hadZeroOverZero = false;
        const evalPolyRat = (coeffs, x) => {
            let acc = RAT_ZERO;
            for (let i = coeffs.length - 1; i >= 0; i -= 1) {
                acc = ratAdd(ratMul(acc, x), coeffs[i]);
            }
            return acc;
        };
        while (evalPolyRat(curNum, atRat).num === 0n &&
            evalPolyRat(curDen, atRat).num === 0n) {
            hadZeroOverZero = true;
            curNum = trimPolyCoeffs(polyCoeffsDiv(curNum, linFactor, 'computeLimit').quotient);
            curDen = trimPolyCoeffs(polyCoeffsDiv(curDen, linFactor, 'computeLimit').quotient);
            if (curNum.length === 0) {
                return makeFiniteEval(0, makeExactFromRat(RAT_ZERO), 'symbolic', '0/0');
            }
        }
        const pAt = evalPolyRat(curNum, atRat);
        let denZeroMult = 0;
        while (evalPolyRat(curDen, atRat).num === 0n) {
            denZeroMult += 1;
            curDen = trimPolyCoeffs(polyCoeffsDiv(curDen, linFactor, 'computeLimit').quotient);
        }
        const qRemAt = evalPolyRat(curDen, atRat);
        if (denZeroMult === 0) {
            const ratio = ratDiv(pAt, qRemAt);
            return makeFiniteEval(ratToNumber(ratio), makeExactFromRat(ratio), 'symbolic', hadZeroOverZero ? '0/0' : null);
        }
        // Nonzero constant / (x - at)^denZeroMult * Qrem(at)
        const dirSign = dir === 'right' ? 1 : -1;
        const hPowSign = denZeroMult % 2 === 0 ? 1 : dirSign;
        const baseRatio = ratDiv(pAt, qRemAt);
        const totalSign = (baseRatio.num > 0n ? 1 : -1) * hPowSign > 0 ? 1 : -1;
        return makeInfEval(totalSign, 'symbolic', hadZeroOverZero ? '0/0' : null);
    }
    catch (err) {
        if (err instanceof NonAlgebraicSignal)
            return null;
        throw err;
    }
}
// ============================================================================
// Infinity Substitution: x = ±1/t (t -> 0+) with sqrt/cbrt Extraction
// ============================================================================
function pullPositivePowerFromSqrtOrCbrt(node, tVar) {
    // Recursively normalize x = ±1/t expressions: if inside sqrt(...) or cbrt(...),
    // factor t^(-2k) or t^(-3k) out knowing t > 0!
    const mapChild = (n) => pullPositivePowerFromSqrtOrCbrt(n, tVar);
    if (node.kind === 'call' && (node.name === 'sqrt' || node.name === 'cbrt')) {
        const inner = mapChild(node.arg);
        const rootDeg = node.name === 'sqrt' ? 2 : 3;
        // Try expressing inner as P(t) / t^m where P(0) finite by converting polynomial in 1/t
        try {
            const rp = toRationalPoly(inner, tVar, 'computeLimit');
            // If den is c * t^k (pure monomial) and num has lowest non-zero power or overall denominator:
            // Express inner as (num(t) / den(t)) where smallest power factor in den is extracted if multiple of rootDeg.
            const den = trimPolyCoeffs(rp.den);
            const num = trimPolyCoeffs(rp.num);
            if (den.length > 1) {
                let denTz = 0;
                while (denTz < den.length && den[denTz].num === 0n)
                    denTz += 1;
                if (denTz === den.length - 1) {
                    // den = c * t^denTz
                    const cDen = den[denTz];
                    const numShift = 0;
                    // Choose even/triple k >= denTz so denTz + extra divisible by rootDeg
                    const rem = denTz % rootDeg;
                    const extra = rem === 0 ? 0 : rootDeg - rem;
                    const totalPow = denTz + extra;
                    const mOut = totalPow / rootDeg;
                    if (totalPow > 0 && mOut >= 1) {
                        const shiftedNum = Array(extra).fill(RAT_ZERO).concat(num).map((c) => ratDiv(c, cDen));
                        const numAst = polyCoeffsToAst(shiftedNum, tVar);
                        const tPowNode = mOut === 1
                            ? { kind: 'ident', name: tVar }
                            : { kind: 'binary', op: '^', left: { kind: 'ident', name: tVar }, right: { kind: 'number', value: mOut } };
                        void numShift;
                        return divAst({ kind: 'call', name: node.name, arg: numAst }, tPowNode);
                    }
                }
            }
        }
        catch {
            // non-rational inner of sqrt (e.g. nested sqrt)
        }
        return { kind: 'call', name: node.name, arg: inner };
    }
    if (node.kind === 'unary')
        return { kind: 'unary', op: node.op, arg: mapChild(node.arg) };
    if (node.kind === 'call')
        return makeCallNode(node.name, getCallArgs(node).map(mapChild));
    if (node.kind === 'binary') {
        return { kind: 'binary', op: node.op, left: mapChild(node.left), right: mapChild(node.right) };
    }
    return node;
}
function getVarPowerFactor(node, variable) {
    const s = simplifyCalculusAst(node);
    if (s.kind === 'ident' && s.name === variable)
        return 1;
    if (s.kind === 'unary')
        return getVarPowerFactor(s.arg, variable);
    if (s.kind === 'binary') {
        if (s.op === '^' && s.left.kind === 'ident' && s.left.name === variable) {
            const r = tryNodeRat(s.right);
            if (r && r.den === 1n && r.num >= 1n && r.num <= 20n) {
                return Number(r.num);
            }
        }
        if (s.op === '*') {
            return getVarPowerFactor(s.left, variable) + getVarPowerFactor(s.right, variable);
        }
        if (s.op === '+' || s.op === '-') {
            const pl = getVarPowerFactor(s.left, variable);
            const pr = getVarPowerFactor(s.right, variable);
            return Math.min(pl, pr);
        }
    }
    return 0;
}
function stripVarPowerFactor(node, variable, power) {
    if (power <= 0)
        return node;
    const s = simplifyCalculusAst(node);
    if (s.kind === 'ident' && s.name === variable && power === 1) {
        return { kind: 'number', value: 1 };
    }
    if (s.kind === 'unary' && s.op === '-') {
        return negAst(stripVarPowerFactor(s.arg, variable, power));
    }
    if (s.kind === 'binary') {
        if (s.op === '^' && s.left.kind === 'ident' && s.left.name === variable) {
            const r = tryNodeRat(s.right);
            if (r && r.den === 1n && Number(r.num) >= power) {
                const rem = Number(r.num) - power;
                if (rem === 0)
                    return { kind: 'number', value: 1 };
                if (rem === 1)
                    return { kind: 'ident', name: variable };
                return powAst({ kind: 'ident', name: variable }, { kind: 'number', value: rem });
            }
        }
        if (s.op === '*') {
            const pl = getVarPowerFactor(s.left, variable);
            if (pl >= power) {
                return mulAst(stripVarPowerFactor(s.left, variable, power), s.right);
            }
            const rem = power - pl;
            return mulAst(stripVarPowerFactor(s.left, variable, pl), stripVarPowerFactor(s.right, variable, rem));
        }
        if (s.op === '+' || s.op === '-') {
            const l = stripVarPowerFactor(s.left, variable, power);
            const r = stripVarPowerFactor(s.right, variable, power);
            return s.op === '+' ? addAst(l, r) : subAst(l, r);
        }
    }
    return divAst(s, power === 1 ? { kind: 'ident', name: variable } : powAst({ kind: 'ident', name: variable }, { kind: 'number', value: power }));
}
function combineSingleFrac(node, variable) {
    if (node.kind === 'binary' && node.op === '/') {
        const l = combineSingleFrac(node.left, variable);
        const r = combineSingleFrac(node.right, variable);
        return {
            num: mulAst(l.num, r.den),
            den: mulAst(l.den, r.num),
            hasFrac: true,
        };
    }
    if (node.kind === 'unary' && node.op === '-') {
        const inner = combineSingleFrac(node.arg, variable);
        return { num: negAst(inner.num), den: inner.den, hasFrac: inner.hasFrac };
    }
    if (node.kind === 'binary' && (node.op === '+' || node.op === '-')) {
        const l = combineSingleFrac(node.left, variable);
        const r = combineSingleFrac(node.right, variable);
        if (l.hasFrac || r.hasFrac) {
            if (astEquals(l.den, r.den)) {
                return {
                    num: node.op === '+' ? addAst(l.num, r.num) : subAst(l.num, r.num),
                    den: l.den,
                    hasFrac: true,
                };
            }
            const num = node.op === '+'
                ? addAst(mulAst(l.num, r.den), mulAst(r.num, l.den))
                : subAst(mulAst(l.num, r.den), mulAst(r.num, l.den));
            return { num, den: mulAst(l.den, r.den), hasFrac: true };
        }
    }
    if (node.kind === 'binary' && node.op === '*') {
        const l = combineSingleFrac(node.left, variable);
        const r = combineSingleFrac(node.right, variable);
        if (l.hasFrac || r.hasFrac) {
            return { num: mulAst(l.num, r.num), den: mulAst(l.den, r.den), hasFrac: true };
        }
    }
    return { num: node, den: { kind: 'number', value: 1 }, hasFrac: false };
}
function normalizeTransformedInfExpr(node, tVar) {
    if (node.kind !== 'binary' || (node.op !== '+' && node.op !== '-' && node.op !== '*' && node.op !== '/')) {
        return node;
    }
    const combined = combineSingleFrac(node, tVar);
    if (!combined.hasFrac)
        return node;
    const pNum = getVarPowerFactor(combined.num, tVar);
    const pDen = getVarPowerFactor(combined.den, tVar);
    const common = Math.min(pNum, pDen);
    const numClean = common > 0 ? stripVarPowerFactor(combined.num, tVar, common) : combined.num;
    const denClean = common > 0 ? stripVarPowerFactor(combined.den, tVar, common) : combined.den;
    return divAst(numClean, denClean);
}
function resolveAbsOneSided(node, variable, at, dir) {
    if (node.kind === 'call' && node.name === 'abs' && containsVar(node.arg, variable)) {
        const inner = resolveAbsOneSided(node.arg, variable, at, dir);
        const sgn = sampleSignNear(inner, variable, at, dir);
        if (sgn === 1)
            return inner;
        if (sgn === -1)
            return negAst(inner);
        return { kind: 'call', name: 'abs', arg: inner };
    }
    if (node.kind === 'unary') {
        return { kind: 'unary', op: node.op, arg: resolveAbsOneSided(node.arg, variable, at, dir) };
    }
    if (node.kind === 'call') {
        return makeCallNode(node.name, getCallArgs(node).map((a) => resolveAbsOneSided(a, variable, at, dir)));
    }
    if (node.kind === 'binary') {
        return {
            kind: 'binary',
            op: node.op,
            left: resolveAbsOneSided(node.left, variable, at, dir),
            right: resolveAbsOneSided(node.right, variable, at, dir),
        };
    }
    return node;
}
// ============================================================================
// Conjugate Rationalization for Radical Differences (∞ - ∞ and 0 / 0)
// ============================================================================
function hasRadicalNode(node) {
    if (node.kind === 'call' && (node.name === 'sqrt' || node.name === 'cbrt'))
        return true;
    if (node.kind === 'unary')
        return hasRadicalNode(node.arg);
    if (node.kind === 'call')
        return getCallArgs(node).some(hasRadicalNode);
    if (node.kind === 'binary')
        return hasRadicalNode(node.left) || hasRadicalNode(node.right);
    return false;
}
function tryRationalizeDiff(node) {
    const s = simplifyCalculusAst(node);
    if (s.kind !== 'binary' || (s.op !== '+' && s.op !== '-'))
        return null;
    // Represent sum as L - R if op === '-', or L + R
    let left = s.left;
    let right = s.right;
    const isAdd = s.op === '+';
    const isSqrtLike = (n) => {
        if (n.kind === 'call' && n.name === 'sqrt')
            return n.arg;
        if (n.kind === 'unary' && n.op === '-' && n.arg.kind === 'call' && n.arg.name === 'sqrt') {
            return n.arg.arg;
        }
        return null;
    };
    const isCbrtLike = (n) => {
        if (n.kind === 'call' && n.name === 'cbrt')
            return n.arg;
        return null;
    };
    if (hasRadicalNode(left) || hasRadicalNode(right)) {
        // Check cbrt identity first if top-level cbrt present
        const cl = isCbrtLike(left);
        const cr = isCbrtLike(right);
        if (cl || cr) {
            // A - B (where signed B = isAdd ? -right : right) -> (A^3 - B^3) / (A^2 + A*B + B^2)
            const A = left;
            const B = isAdd ? negAst(right) : right;
            const A3 = cl ? cl : powAst(A, { kind: 'number', value: 3 });
            const B3 = isAdd
                ? cr ? negAst(cr) : powAst(B, { kind: 'number', value: 3 })
                : cr ? cr : powAst(B, { kind: 'number', value: 3 });
            const numer = subAst(A3, B3);
            const denom = addAst(addAst(powAst(A, { kind: 'number', value: 2 }), mulAst(A, B)), powAst(B, { kind: 'number', value: 2 }));
            return divAst(numer, denom);
        }
        // Check sqrt rationalization: A op R -> multiply by conjugate
        if (isSqrtLike(left) || isSqrtLike(right)) {
            if (!isAdd) {
                // L - R => (L^2 - R^2) / (L + R)
                const L2 = left.kind === 'call' && left.name === 'sqrt' ? left.arg : powAst(left, { kind: 'number', value: 2 });
                const R2 = right.kind === 'call' && right.name === 'sqrt' ? right.arg : powAst(right, { kind: 'number', value: 2 });
                return divAst(subAst(L2, R2), addAst(left, right));
            }
            // L + R: useful when one is negative (e.g. sqrt(x^2+x) + x when x -> -inf, or -x + sqrt(...))
            // (L + R) = (L^2 - R^2) / (L - R)
            const L2 = left.kind === 'call' && left.name === 'sqrt' ? left.arg : powAst(left, { kind: 'number', value: 2 });
            const R2 = right.kind === 'call' && right.name === 'sqrt' ? right.arg : powAst(right, { kind: 'number', value: 2 });
            return divAst(subAst(L2, R2), subAst(left, right));
        }
    }
    return null;
}
function tryRationalizeQuotient(node) {
    if (node.kind !== 'binary' || node.op !== '/')
        return null;
    const ratNum = tryRationalizeDiff(node.left);
    if (ratNum && ratNum.kind === 'binary' && ratNum.op === '/') {
        return divAst(ratNum.left, mulAst(node.right, ratNum.right));
    }
    const ratDen = tryRationalizeDiff(node.right);
    if (ratDen && ratDen.kind === 'binary' && ratDen.op === '/') {
        return divAst(mulAst(node.left, ratDen.right), ratDen.left);
    }
    return null;
}
function estimateGrowthAtPosInf(node, variable) {
    const s = simplifyCalculusAst(node);
    if (!containsVar(s, variable))
        return { tier: 0 };
    if (s.kind === 'ident' && s.name === variable)
        return { tier: 2, power: 1 };
    if (s.kind === 'unary')
        return estimateGrowthAtPosInf(s.arg, variable);
    if (s.kind === 'call') {
        if (s.name === 'sin' || s.name === 'cos' || s.name === 'atan' || s.name === 'acot' || s.name === 'arccot') {
            return { tier: 0 };
        }
        if (s.name === 'ln' || s.name === 'log' || s.name === 'log2') {
            const inner = estimateGrowthAtPosInf(s.arg, variable);
            if (inner && inner.tier === 2)
                return { tier: 1, logPow: 1 };
            if (inner && inner.tier === 1)
                return { tier: 1, logPow: 0.5 };
            if (inner && inner.tier === 3)
                return { tier: 2, power: 1 };
        }
        if (s.name === 'logBase') {
            const args = getCallArgs(s);
            if (args.length === 2 && !containsVar(args[0], variable)) {
                const inner = estimateGrowthAtPosInf(args[1], variable);
                if (inner && inner.tier === 2)
                    return { tier: 1, logPow: 1 };
                if (inner && inner.tier === 1)
                    return { tier: 1, logPow: 0.5 };
                if (inner && inner.tier === 3)
                    return { tier: 2, power: 1 };
            }
        }
        if (s.name === 'sqrt') {
            const inner = estimateGrowthAtPosInf(s.arg, variable);
            if (inner && inner.tier === 2)
                return { tier: 2, power: inner.power * 0.5 };
            if (inner && inner.tier === 3)
                return { tier: 3, expBase: Math.sqrt(inner.expBase) };
        }
        if (s.name === 'cbrt') {
            const inner = estimateGrowthAtPosInf(s.arg, variable);
            if (inner && inner.tier === 2)
                return { tier: 2, power: inner.power / 3 };
        }
        if (s.name === 'exp') {
            const rp = tryPolynomialInVar(s.arg, variable);
            if (rp && rp.length === 2) {
                const a = ratToNumber(rp[1]);
                if (a > 0)
                    return { tier: 3, expBase: Math.exp(a) };
                if (a < 0)
                    return { tier: 0 };
            }
            if (rp && rp.length > 2) {
                const lead = ratToNumber(rp[rp.length - 1]);
                return lead > 0 ? { tier: 4 } : { tier: 0 };
            }
        }
    }
    if (s.kind === 'binary') {
        if (s.op === '+' || s.op === '-') {
            const gl = estimateGrowthAtPosInf(s.left, variable);
            const gr = estimateGrowthAtPosInf(s.right, variable);
            if (!gl || !gr)
                return null;
            return compareGrowth(gl, gr) >= 0 ? gl : gr;
        }
        if (s.op === '*') {
            const gl = estimateGrowthAtPosInf(s.left, variable);
            const gr = estimateGrowthAtPosInf(s.right, variable);
            if (!gl || !gr)
                return null;
            if (gl.tier === 0)
                return gr;
            if (gr.tier === 0)
                return gl;
            if (gl.tier === 2 && gr.tier === 2)
                return { tier: 2, power: gl.power + gr.power };
            if (gl.tier === 3 && gr.tier === 3)
                return { tier: 3, expBase: gl.expBase * gr.expBase };
            if (gl.tier === 1 && gr.tier === 1)
                return { tier: 1, logPow: gl.logPow + gr.logPow };
            return compareGrowth(gl, gr) >= 0 ? gl : gr;
        }
        if (s.op === '^') {
            if (!containsVar(s.right, variable)) {
                const g = estimateGrowthAtPosInf(s.left, variable);
                const r = tryNodeRat(s.right);
                const rv = r ? ratToNumber(r) : Number.NaN;
                if (g && Number.isFinite(rv)) {
                    if (rv <= 0)
                        return { tier: 0 };
                    if (g.tier === 1)
                        return { tier: 1, logPow: g.logPow * rv };
                    if (g.tier === 2)
                        return { tier: 2, power: g.power * rv };
                    if (g.tier === 3)
                        return { tier: 3, expBase: Math.pow(g.expBase, rv) };
                    if (g.tier === 4)
                        return { tier: 4 };
                }
            }
            if (!containsVar(s.left, variable)) {
                try {
                    const baseVal = evaluateAst(s.left, {});
                    const expPoly = tryPolynomialInVar(s.right, variable);
                    if (Number.isFinite(baseVal) && baseVal > 0 && expPoly && expPoly.length === 2) {
                        const slope = ratToNumber(expPoly[1]);
                        const effBase = Math.pow(baseVal, slope);
                        if (effBase > 1)
                            return { tier: 3, expBase: effBase };
                        return { tier: 0 };
                    }
                }
                catch {
                    // non-constant base
                }
            }
        }
    }
    return null;
}
function compareGrowth(a, b) {
    if (a.tier !== b.tier)
        return a.tier - b.tier;
    if (a.tier === 1 && b.tier === 1)
        return a.logPow - b.logPow;
    if (a.tier === 2 && b.tier === 2)
        return a.power - b.power;
    if (a.tier === 3 && b.tier === 3)
        return a.expBase - b.expBase;
    return 0;
}
function tryPolynomialInVar(node, variable) {
    try {
        const rp = toRationalPoly(node, variable, 'computeLimit');
        if (rp.den.length === 1) {
            const d0 = rp.den[0];
            return trimPolyCoeffs(rp.num.map((c) => ratDiv(c, d0)));
        }
    }
    catch (err) {
        if (err instanceof NonAlgebraicSignal)
            return null;
    }
    return null;
}
function isOscillatoryBoundedAst(node, variable, at) {
    const s = simplifyCalculusAst(node);
    if (s.kind === 'call' && (s.name === 'sin' || s.name === 'cos' || s.name === 'frac')) {
        if (at === Infinity || at === -Infinity) {
            return containsVar(s.arg, variable);
        }
        // Check if argument blows up at finite at (e.g. sin(1/x) at 0)
        try {
            const av = evaluateAst(s.arg, { [variable]: at });
            if (!Number.isFinite(av))
                return true;
        }
        catch {
            return true;
        }
    }
    if (s.kind === 'call' && s.name === 'atan')
        return true;
    if (s.kind === 'unary')
        return isOscillatoryBoundedAst(s.arg, variable, at);
    if (s.kind === 'binary' && (s.op === '+' || s.op === '-' || s.op === '*')) {
        return isBoundedAtLimitAst(s.left, variable, at) && isBoundedAtLimitAst(s.right, variable, at);
    }
    return false;
}
function isBoundedAtLimitAst(node, variable, at) {
    const s = simplifyCalculusAst(node);
    if (!containsVar(s, variable))
        return true;
    if (s.kind === 'call' && (s.name === 'sin' || s.name === 'cos' || s.name === 'atan' || s.name === 'acot' || s.name === 'arccot' || s.name === 'frac' || s.name === 'sign')) {
        return true;
    }
    if (s.kind === 'unary')
        return isBoundedAtLimitAst(s.arg, variable, at);
    if (s.kind === 'binary' && (s.op === '+' || s.op === '-' || s.op === '*')) {
        return isBoundedAtLimitAst(s.left, variable, at) && isBoundedAtLimitAst(s.right, variable, at);
    }
    return false;
}
function splitOscillatingTermCheck(node, variable, at, dir) {
    const s = simplifyCalculusAst(node);
    if (s.kind === 'call' && (s.name === 'sin' || s.name === 'cos')) {
        const subArg = solveLimitFromAst(s.arg, variable, at, dir, MAX_LIMIT_DEPTH - 1);
        if (subArg && subArg.status === 'infinite') {
            return true;
        }
    }
    return false;
}
function collectAdditiveExpTermsPosInf(node, variable, signMul = 1) {
    const s = simplifyCalculusAst(node);
    if (s.kind === 'unary' && s.op === '-') {
        return collectAdditiveExpTermsPosInf(s.arg, variable, -signMul);
    }
    if (s.kind === 'binary' && (s.op === '+' || s.op === '-')) {
        const l = collectAdditiveExpTermsPosInf(s.left, variable, signMul);
        const r = collectAdditiveExpTermsPosInf(s.right, variable, s.op === '+' ? signMul : -signMul);
        if (!l || !r)
            return null;
        return [...l, ...r];
    }
    if (!containsVar(s, variable)) {
        return [{ coeff: signMul < 0 ? negAst(s) : s, base: 1, baseExact: RAT_ONE }];
    }
    // Factor scalar * b^(a*x + c) or exp(a*x + c)
    const extractFactor = (n) => {
        if (n.kind === 'binary' && n.op === '*') {
            if (!containsVar(n.left, variable)) {
                const r = extractFactor(n.right);
                return r ? { ...r, coeff: mulAst(n.left, r.coeff) } : null;
            }
            if (!containsVar(n.right, variable)) {
                const l = extractFactor(n.left);
                return l ? { ...l, coeff: mulAst(n.right, l.coeff) } : null;
            }
            const l = extractFactor(n.left);
            const r = extractFactor(n.right);
            if (l && r) {
                return {
                    coeff: mulAst(l.coeff, r.coeff),
                    base: l.base * r.base,
                    baseExact: l.baseExact && r.baseExact ? ratMul(l.baseExact, r.baseExact) : null,
                };
            }
            return null;
        }
        if (n.kind === 'call' && n.name === 'exp') {
            const poly = tryPolynomialInVar(n.arg, variable);
            if (poly && poly.length <= 2) {
                const c0 = poly[0] ?? RAT_ZERO;
                const c1 = poly[1] ?? RAT_ZERO;
                const c0Num = ratToNumber(c0);
                const c1Num = ratToNumber(c1);
                return {
                    coeff: c0.num === 0n ? { kind: 'number', value: 1 } : { kind: 'call', name: 'exp', arg: ratToAstNode(c0) },
                    base: Math.exp(c1Num),
                    baseExact: c1.num === 0n ? RAT_ONE : null,
                };
            }
        }
        if (n.kind === 'binary' && n.op === '^' && !containsVar(n.left, variable)) {
            const bVal = evaluateAst(n.left, {});
            if (!Number.isFinite(bVal) || bVal <= 0)
                return null;
            const bRat = tryNodeRat(n.left);
            const poly = tryPolynomialInVar(n.right, variable);
            if (poly && poly.length <= 2) {
                const c0 = poly[0] ?? RAT_ZERO;
                const c1 = poly[1] ?? RAT_ZERO;
                const c1Num = ratToNumber(c1);
                const coeffAst = c0.num === 0n ? { kind: 'number', value: 1 } : powAst(n.left, ratToAstNode(c0));
                let bPowExact = null;
                if (bRat && c1.den === 1n && Math.abs(Number(c1.num)) <= 8) {
                    try {
                        bPowExact = ratPow(bRat, c1.num);
                    }
                    catch {
                        bPowExact = null;
                    }
                }
                return {
                    coeff: coeffAst,
                    base: Math.pow(bVal, c1Num),
                    baseExact: bPowExact,
                };
            }
        }
        return null;
    };
    const extracted = extractFactor(s);
    if (!extracted)
        return null;
    return [{
            coeff: signMul < 0 ? negAst(extracted.coeff) : extracted.coeff,
            base: extracted.base,
            baseExact: extracted.baseExact,
        }];
}
function tryExpRatioLimitAtPosInf(num, den, variable) {
    const numTerms = collectAdditiveExpTermsPosInf(num, variable);
    const denTerms = collectAdditiveExpTermsPosInf(den, variable);
    if (!numTerms || !denTerms)
        return null;
    // Require at least one genuine exponential term (base != 1)
    if (numTerms.every((t) => Math.abs(t.base - 1) < 1e-13) && denTerms.every((t) => Math.abs(t.base - 1) < 1e-13)) {
        return null;
    }
    const evalCoeff = (terms, targetBase) => {
        let sumNum = 0;
        let sumRat = RAT_ZERO;
        for (const t of terms) {
            if (Math.abs(t.base - targetBase) <= 1e-12 * Math.max(1, targetBase)) {
                const cv = evaluateAst(t.coeff, {});
                sumNum += cv;
                const cr = tryNodeRat(t.coeff);
                if (sumRat && cr)
                    sumRat = ratAdd(sumRat, cr);
                else
                    sumRat = null;
            }
        }
        return { val: sumNum, rat: sumRat };
    };
    // Pick dominant nonzero bases
    const nonZeroMaxBase = (terms) => {
        const distinctBases = Array.from(new Set(terms.map((t) => t.base))).sort((a, b) => b - a);
        for (const b of distinctBases) {
            if (Math.abs(evalCoeff(terms, b).val) > 1e-13)
                return b;
        }
        return 0;
    };
    const bNum = nonZeroMaxBase(numTerms);
    const bDen = nonZeroMaxBase(denTerms);
    if (bDen === 0)
        return null;
    if (bNum === 0)
        return makeFiniteEval(0, makeExactFromRat(RAT_ZERO), 'symbolic', 'inf/inf');
    const topLead = evalCoeff(numTerms, bNum);
    const botLead = evalCoeff(denTerms, bDen);
    if (Math.abs(bNum - bDen) <= 1e-12 * Math.max(1, bNum)) {
        const ratio = topLead.val / botLead.val;
        const ratExact = topLead.rat && botLead.rat && botLead.rat.num !== 0n ? makeExactFromRat(ratDiv(topLead.rat, botLead.rat)) : null;
        return makeFiniteEval(ratio, ratExact, 'symbolic', bNum > 1 ? 'inf/inf' : null);
    }
    if (bNum < bDen) {
        return makeFiniteEval(0, makeExactFromRat(RAT_ZERO), 'symbolic', bNum > 1 && bDen > 1 ? 'inf/inf' : null);
    }
    const sgn = topLead.val * botLead.val >= 0 ? 1 : -1;
    return makeInfEval(sgn, 'symbolic', 'inf/inf');
}
// ============================================================================
// Core Recursive Symbolic AST Limit Solver
// ============================================================================
function normalizeQuotientPair(num0, den0) {
    let num = simplifyCalculusAst(num0);
    let den = simplifyCalculusAst(den0);
    for (let i = 0; i < 4; i += 1) {
        if (num.kind === 'binary' && num.op === '/') {
            den = simplifyCalculusAst(mulAst(den, num.right));
            num = num.left;
            continue;
        }
        if (den.kind === 'binary' && den.op === '/') {
            num = simplifyCalculusAst(mulAst(num, den.right));
            den = den.left;
            continue;
        }
        break;
    }
    return { num, den };
}
function solveQuotientLimit(rawNum, rawDen, variable, at, dir, depth, lhopitalCount) {
    if (depth >= MAX_LIMIT_DEPTH)
        return null;
    // Only flatten nested quotients on L'Hopital derivative results (prevents undoing 0*inf -> A/(1/B))
    const { num, den } = lhopitalCount > 0
        ? normalizeQuotientPair(rawNum, rawDen)
        : { num: rawNum, den: rawDen };
    // 0. If algebraic/L'Hopital reduced the quotient to an exact rational P(x)/Q(x), solve directly
    const ratDirect = tryRationalLimit({ kind: 'binary', op: '/', left: num, right: den }, variable, at, dir);
    if (ratDirect)
        return ratDirect;
    // 1. Exponential sum ratio at Infinity
    if (at === Infinity) {
        const expRat = tryExpRatioLimitAtPosInf(num, den, variable);
        if (expRat)
            return expRat;
    }
    // 2. Growth dominance at +Infinity (saves 100-step L'Hopital for e^x / x^100!)
    if (at === Infinity) {
        const gNum = estimateGrowthAtPosInf(num, variable);
        const gDen = estimateGrowthAtPosInf(den, variable);
        if (gNum && gDen && gNum.tier !== gDen.tier && (gNum.tier >= 1 || gDen.tier >= 1)) {
            if (compareGrowth(gNum, gDen) < 0) {
                return makeFiniteEval(0, makeExactFromRat(RAT_ZERO), 'asymptotic', 'inf/inf');
            }
            // Compute sign at safe probe point without overflowing exp(1e6)
            try {
                const cNum = compileExpression(formatAstExpr(num));
                const cDen = compileExpression(formatAstExpr(den));
                for (const px of [10, 20, 5]) {
                    const nv = cNum({ [variable]: px });
                    const dv = cDen({ [variable]: px });
                    if (Number.isFinite(nv) && Number.isFinite(dv) && Math.abs(nv) > 1e-12 && Math.abs(dv) > 1e-12) {
                        return makeInfEval(nv * dv > 0 ? 1 : -1, 'asymptotic', 'inf/inf');
                    }
                }
            }
            catch {
                // fallback below
            }
        }
    }
    // 3. Radical conjugate rationalization for quotient
    const rationalized = tryRationalizeQuotient({ kind: 'binary', op: '/', left: num, right: den });
    if (rationalized) {
        const rRes = solveLimitFromAst(rationalized, variable, at, dir, depth + 1, lhopitalCount);
        if (rRes && (rRes.status === 'finite' || rRes.status === 'infinite')) {
            return {
                ...rRes,
                indeterminateForm: rRes.indeterminateForm ?? '0/0',
            };
        }
    }
    const limN = solveLimitFromAst(num, variable, at, dir, depth + 1, lhopitalCount);
    const limD = solveLimitFromAst(den, variable, at, dir, depth + 1, lhopitalCount);
    // Check Squeeze Theorem: bounded / infinity -> 0
    if (limD && limD.status === 'infinite') {
        if (isBoundedAtLimitAst(num, variable, at)) {
            return makeFiniteEval(0, makeExactFromRat(RAT_ZERO), 'symbolic');
        }
    }
    if (limN && limD) {
        if (limN.status === 'finite' && limD.status === 'finite') {
            const nv = limN.value;
            const dv = limD.value;
            if (Math.abs(dv) > 1e-13) {
                let ex = null;
                if (limN.exactValue?.rat && limD.exactValue?.rat && limD.exactValue.rat.num !== 0n) {
                    ex = makeExactFromRat(ratDiv(limN.exactValue.rat, limD.exactValue.rat));
                }
                return makeFiniteEval(nv / dv, ex, 'symbolic');
            }
            if (Math.abs(nv) > 1e-13) {
                // Nonzero / 0 -> inspect sign of denominator on approach
                const denSign = sampleSignNear(den, variable, at, dir);
                if (denSign !== null && denSign !== 0) {
                    return makeInfEval((nv > 0 ? 1 : -1) * denSign > 0 ? 1 : -1, 'symbolic');
                }
                return makeNonExistEval('does-not-exist', 'symbolic');
            }
        }
        if (limN.status === 'finite' && limD.status === 'infinite') {
            return makeFiniteEval(0, makeExactFromRat(RAT_ZERO), 'symbolic');
        }
        if (limN.status === 'infinite' && limD.status === 'finite') {
            const dv = limD.value;
            if (Math.abs(dv) > 1e-13) {
                return makeInfEval(((limN.value > 0 ? 1 : -1) * (dv > 0 ? 1 : -1)) > 0 ? 1 : -1, 'symbolic');
            }
            const denSign = sampleSignNear(den, variable, at, dir);
            if (denSign !== null && denSign !== 0) {
                return makeInfEval(((limN.value > 0 ? 1 : -1) * denSign) > 0 ? 1 : -1, 'symbolic');
            }
        }
        const isZeroOverZero = limN.status === 'finite' && limD.status === 'finite' && Math.abs(limN.value) <= 1e-13 && Math.abs(limD.value) <= 1e-13;
        const isInfOverInf = limN.status === 'infinite' && limD.status === 'infinite';
        if ((isZeroOverZero || isInfOverInf) && lhopitalCount < MAX_LHOPITAL_ORDER) {
            const formLabel = isZeroOverZero ? '0/0' : 'inf/inf';
            // Split additive numerator at infinity first (e.g. (x + sin(x))/x -> 1 + sin(x)/x)
            if (at === Infinity && num.kind === 'binary' && (num.op === '+' || num.op === '-')) {
                const t1 = solveQuotientLimit(num.left, den, variable, at, dir, depth + 1, lhopitalCount);
                const t2 = solveQuotientLimit(num.right, den, variable, at, dir, depth + 1, lhopitalCount);
                if (t1?.status === 'finite' && t2?.status === 'finite') {
                    const val = num.op === '+' ? t1.value + t2.value : t1.value - t2.value;
                    let ex = null;
                    if (t1.exactValue?.rat && t2.exactValue?.rat) {
                        ex = makeExactFromRat(num.op === '+' ? ratAdd(t1.exactValue.rat, t2.exactValue.rat) : ratSub(t1.exactValue.rat, t2.exactValue.rat));
                    }
                    return makeFiniteEval(val, ex, 'symbolic', formLabel);
                }
            }
            try {
                const dNum = simplifyCalculusAst(differentiateAstNode(num, variable));
                const dDen = simplifyCalculusAst(differentiateAstNode(den, variable));
                // Guard: avoid unhelpful infinite reciprocal growth like (sqrt/rational) if L'Hopital recurses deeply
                const lhopRes = solveQuotientLimit(dNum, dDen, variable, at, dir, depth + 1, lhopitalCount + 1);
                if (lhopRes && (lhopRes.status === 'finite' || lhopRes.status === 'infinite')) {
                    return {
                        ...lhopRes,
                        method: 'symbolic',
                        indeterminateForm: formLabel,
                    };
                }
            }
            catch {
                // cannot differentiate symbolically
            }
        }
    }
    return null;
}
function solveLimitFromAst(ast, variable, at, dir, depth = 0, lhopitalCount = 0) {
    if (depth >= MAX_LIMIT_DEPTH)
        return null;
    const rewriteLogBaseForLimit = (n) => {
        switch (n.kind) {
            case 'number':
            case 'ident':
                return n;
            case 'unary':
                return { kind: 'unary', op: n.op, arg: rewriteLogBaseForLimit(n.arg) };
            case 'binary':
                return {
                    kind: 'binary',
                    op: n.op,
                    left: rewriteLogBaseForLimit(n.left),
                    right: rewriteLogBaseForLimit(n.right),
                };
            case 'call': {
                const mapped = getCallArgs(n).map(rewriteLogBaseForLimit);
                if (n.name === 'logBase' && mapped.length === 2) {
                    return {
                        kind: 'binary',
                        op: '/',
                        left: { kind: 'call', name: 'ln', arg: mapped[1] },
                        right: { kind: 'call', name: 'ln', arg: mapped[0] },
                    };
                }
                return makeCallNode(n.name, mapped);
            }
        }
    };
    const absResolved = resolveAbsOneSided(rewriteLogBaseForLimit(ast), variable, at, dir);
    const s = simplifyCalculusAst(absResolved);
    // 0. Constant expression
    if (!containsVar(s, variable)) {
        const ex = safeEvalAstScalar(s, variable, 0);
        const val = evaluateAst(s, {});
        if (Number.isFinite(val))
            return makeFiniteEval(val, ex, 'symbolic');
        return makeNonExistEval('undefined', 'symbolic');
    }
    // 1. Exact rational P(x)/Q(x)
    const ratLim = tryRationalLimit(s, variable, at, dir);
    if (ratLim)
        return ratLim;
    // 2. Transform Infinity to t -> 0+ (with explicit sqrt/cbrt factoring) for non-rational ASTs
    if (at === Infinity || at === -Infinity) {
        // Check direct elementary calls at infinity first (atan, exp, ln, a^x)
        if (s.kind === 'call' && s.arg.kind === 'ident' && s.arg.name === variable) {
            if (s.name === 'atan') {
                const val = at === Infinity ? Math.PI / 2 : -Math.PI / 2;
                return {
                    status: 'finite',
                    value: val,
                    exactValue: {
                        exact: at === Infinity ? 'pi/2' : '-pi/2',
                        latex: at === Infinity ? '\\frac{\\pi}{2}' : '-\\frac{\\pi}{2}',
                        value: val,
                        rat: null,
                        isExact: true,
                    },
                    latex: at === Infinity ? '\\frac{\\pi}{2}' : '-\\frac{\\pi}{2}',
                    method: 'symbolic',
                    indeterminateForm: null,
                };
            }
            if (s.name === 'ln' || s.name === 'log' || s.name === 'log2' || s.name === 'sqrt') {
                return at === Infinity ? makeInfEval(1, 'symbolic') : makeNonExistEval('undefined', 'symbolic');
            }
            if (s.name === 'cbrt') {
                return makeInfEval(at === Infinity ? 1 : -1, 'symbolic');
            }
            if (s.name === 'exp') {
                return at === Infinity ? makeInfEval(1, 'symbolic') : makeFiniteEval(0, makeExactFromRat(RAT_ZERO), 'symbolic');
            }
            if (s.name === 'sin' || s.name === 'cos') {
                return makeNonExistEval('oscillating', 'symbolic');
            }
        }
        // Sub x = (±1)/t as t -> 0+ first when radicals appear in quotient/product without exp/ln dominance
        const tVar = '__lim_t';
        const invExpr = at === Infinity
            ? { kind: 'binary', op: '/', left: { kind: 'number', value: 1 }, right: { kind: 'ident', name: tVar } }
            : { kind: 'binary', op: '/', left: { kind: 'number', value: -1 }, right: { kind: 'ident', name: tVar } };
        const subbedRaw = pullPositivePowerFromSqrtOrCbrt(substituteAstVar(s, variable, invExpr), tVar);
        const subbedNorm = normalizeTransformedInfExpr(subbedRaw, tVar);
        if (s.kind === 'binary' && s.op === '/' && hasRadicalNode(s) && !astEquals(subbedNorm, subbedRaw)) {
            const normRes = solveLimitFromAst(subbedNorm, tVar, 0, 'right', depth + 1, lhopitalCount);
            if (normRes)
                return normRes;
        }
        // Check oscillation directly (e.g. sin(x)) or quotient with exp/dominance before t = ±1/x transform
        if (s.kind === 'binary' && s.op === '/') {
            const qInf = solveQuotientLimit(s.left, s.right, variable, at, dir, depth + 1, lhopitalCount);
            if (qInf)
                return qInf;
        }
        const subRes = solveLimitFromAst(!astEquals(subbedNorm, subbedRaw) ? subbedNorm : subbedRaw, tVar, 0, 'right', depth + 1, lhopitalCount);
        if (subRes)
            return subRes;
    }
    // 3. Direct continuous evaluation at finite `at`
    const check = checkDirectContinuousEval(s, variable, at, dir);
    if (check.ok) {
        try {
            const val = evaluateAst(s, { [variable]: at });
            if (Number.isFinite(val)) {
                const ex = safeEvalAstScalar(s, variable, at);
                return makeFiniteEval(val, ex, 'symbolic');
            }
        }
        catch {
            // fall through
        }
    }
    else if (check.reason === 'boundary-undef') {
        return makeNonExistEval('undefined', 'symbolic');
    }
    // 4. Unary negation
    if (s.kind === 'unary' && s.op === '-') {
        const inner = solveLimitFromAst(s.arg, variable, at, dir, depth + 1, lhopitalCount);
        if (!inner)
            return null;
        if (inner.status === 'finite') {
            const ex = inner.exactValue?.rat ? makeExactFromRat(ratNeg(inner.exactValue.rat)) : null;
            return makeFiniteEval(-inner.value, ex, inner.method, inner.indeterminateForm);
        }
        if (inner.status === 'infinite') {
            return makeInfEval(inner.value > 0 ? -1 : 1, inner.method, inner.indeterminateForm);
        }
        return inner;
    }
    // 5. Function calls at singularity/infinite inner arg
    if (s.kind === 'call') {
        if (DISCONTINUOUS_CALLS.has(s.name)) {
            return null;
        }
        if (splitOscillatingTermCheck(s, variable, at, dir)) {
            return makeNonExistEval('oscillating', 'symbolic');
        }
        const innerLim = solveLimitFromAst(s.arg, variable, at, dir, depth + 1, lhopitalCount);
        if (!innerLim)
            return null;
        if (innerLim.status === 'infinite') {
            const posInf = innerLim.value > 0;
            switch (s.name) {
                case 'ln':
                case 'log':
                case 'log2':
                    return posInf ? makeInfEval(1, 'symbolic') : makeNonExistEval('undefined', 'symbolic');
                case 'exp':
                    return posInf ? makeInfEval(1, 'symbolic') : makeFiniteEval(0, makeExactFromRat(RAT_ZERO), 'symbolic');
                case 'sqrt':
                    return posInf ? makeInfEval(1, 'symbolic') : makeNonExistEval('undefined', 'symbolic');
                case 'cbrt':
                    return makeInfEval(posInf ? 1 : -1, 'symbolic');
                case 'abs':
                    return makeInfEval(1, 'symbolic');
                case 'atan': {
                    const v = posInf ? Math.PI / 2 : -Math.PI / 2;
                    return makeFiniteEval(v, {
                        exact: posInf ? 'pi/2' : '-pi/2',
                        latex: posInf ? '\\frac{\\pi}{2}' : '-\\frac{\\pi}{2}',
                        value: v,
                        rat: null,
                        isExact: true,
                    }, 'symbolic');
                }
                case 'sin':
                case 'cos':
                    return makeNonExistEval('oscillating', 'symbolic');
                default:
                    return null;
            }
        }
        if (innerLim.status === 'finite') {
            const iv = innerLim.value;
            if (s.name === 'ln' || s.name === 'log' || s.name === 'log2') {
                if (Math.abs(iv) <= 1e-13) {
                    const argSign = sampleSignNear(s.arg, variable, at, dir);
                    return argSign === 1 ? makeInfEval(-1, 'symbolic') : makeNonExistEval('undefined', 'symbolic');
                }
            }
            if (s.name === 'tan' && Math.abs(Math.cos(iv)) <= 1e-12) {
                const cosSign = sampleSignNear({ kind: 'call', name: 'cos', arg: s.arg }, variable, at, dir);
                const sinVal = Math.sin(iv) >= 0 ? 1 : -1;
                if (cosSign !== null && cosSign !== 0) {
                    return makeInfEval((sinVal * cosSign) > 0 ? 1 : -1, 'symbolic');
                }
                return makeNonExistEval('does-not-exist', 'symbolic');
            }
            if (s.name === 'cot' && Math.abs(Math.sin(iv)) <= 1e-12) {
                const sinSign = sampleSignNear({ kind: 'call', name: 'sin', arg: s.arg }, variable, at, dir);
                const cosVal = Math.cos(iv) >= 0 ? 1 : -1;
                if (sinSign !== null && sinSign !== 0) {
                    return makeInfEval((cosVal * sinSign) > 0 ? 1 : -1, 'symbolic');
                }
                return makeNonExistEval('does-not-exist', 'symbolic');
            }
            if (s.name === 'abs') {
                return makeFiniteEval(Math.abs(iv), innerLim.exactValue?.rat ? makeExactFromRat({
                    num: innerLim.exactValue.rat.num < 0n ? -innerLim.exactValue.rat.num : innerLim.exactValue.rat.num,
                    den: innerLim.exactValue.rat.den,
                }) : null, 'symbolic', innerLim.indeterminateForm);
            }
            if (s.name === 'sqrt') {
                if (iv < -1e-12)
                    return makeNonExistEval('undefined', 'symbolic');
                if (Math.abs(iv) <= 1e-12) {
                    const sgn = sampleSignNear(s.arg, variable, at, dir);
                    return sgn === -1 ? makeNonExistEval('undefined', 'symbolic') : makeFiniteEval(0, makeExactFromRat(RAT_ZERO), 'symbolic');
                }
                return makeFiniteEval(Math.sqrt(iv), null, 'symbolic', innerLim.indeterminateForm);
            }
            try {
                const dummyNode = { kind: 'call', name: s.name, arg: numberToAst(iv) };
                const resVal = evaluateAst(dummyNode, {});
                if (Number.isFinite(resVal)) {
                    let ex = null;
                    if (innerLim.exactValue?.rat) {
                        try {
                            const ev = evaluateExact({ kind: 'call', name: s.name, arg: ratToAstNode(innerLim.exactValue.rat) }, {});
                            if (ev.isExact && ev.value !== null && Number.isFinite(ev.value)) {
                                ex = {
                                    exact: ev.exact ?? ev.display,
                                    latex: ev.exact ?? ev.display,
                                    value: ev.value,
                                    rat: ev.rat,
                                    isExact: true,
                                };
                            }
                        }
                        catch {
                            ex = null;
                        }
                    }
                    return makeFiniteEval(resVal, ex, 'symbolic', innerLim.indeterminateForm);
                }
            }
            catch {
                return null;
            }
        }
        return innerLim;
    }
    // 6. Binary operations
    if (s.kind === 'binary') {
        // Addition / Subtraction (handle inf - inf via rationalization or common fraction)
        if (s.op === '+' || s.op === '-') {
            // Combine fractions A/B ± C/D when encountered (inf - inf)
            if ((s.left.kind === 'binary' && s.left.op === '/') ||
                (s.right.kind === 'binary' && s.right.op === '/')) {
                const lNum = s.left.kind === 'binary' && s.left.op === '/' ? s.left.left : s.left;
                const lDen = s.left.kind === 'binary' && s.left.op === '/' ? s.left.right : { kind: 'number', value: 1 };
                const rNum = s.right.kind === 'binary' && s.right.op === '/' ? s.right.left : s.right;
                const rDen = s.right.kind === 'binary' && s.right.op === '/' ? s.right.right : { kind: 'number', value: 1 };
                const combinedNum = s.op === '+' ? addAst(mulAst(lNum, rDen), mulAst(rNum, lDen)) : subAst(mulAst(lNum, rDen), mulAst(rNum, lDen));
                const combinedDen = mulAst(lDen, rDen);
                const qRes = solveQuotientLimit(combinedNum, combinedDen, variable, at, dir, depth + 1, lhopitalCount);
                if (qRes)
                    return { ...qRes, indeterminateForm: qRes.indeterminateForm ?? 'inf-inf' };
            }
            // Radical conjugate rationalization for A ± B
            const rat = tryRationalizeDiff(s);
            if (rat) {
                const ratRes = solveLimitFromAst(rat, variable, at, dir, depth + 1, lhopitalCount);
                if (ratRes && (ratRes.status === 'finite' || ratRes.status === 'infinite')) {
                    return { ...ratRes, indeterminateForm: ratRes.indeterminateForm ?? 'inf-inf' };
                }
            }
            const l = solveLimitFromAst(s.left, variable, at, dir, depth + 1, lhopitalCount);
            const r = solveLimitFromAst(s.right, variable, at, dir, depth + 1, lhopitalCount);
            if (l && r) {
                if (l.status === 'finite' && r.status === 'finite') {
                    const val = s.op === '+' ? l.value + r.value : l.value - r.value;
                    let ex = null;
                    if (l.exactValue?.rat && r.exactValue?.rat) {
                        ex = makeExactFromRat(s.op === '+' ? ratAdd(l.exactValue.rat, r.exactValue.rat) : ratSub(l.exactValue.rat, r.exactValue.rat));
                    }
                    return makeFiniteEval(val, ex, 'symbolic');
                }
                if (l.status === 'infinite' && r.status === 'finite')
                    return l;
                if (l.status === 'finite' && r.status === 'infinite') {
                    const sign = (r.value > 0 ? 1 : -1) * (s.op === '+' ? 1 : -1);
                    return makeInfEval(sign > 0 ? 1 : -1, 'symbolic');
                }
                if (l.status === 'infinite' && r.status === 'infinite') {
                    const ls = l.value > 0 ? 1 : -1;
                    const rs = (r.value > 0 ? 1 : -1) * (s.op === '+' ? 1 : -1);
                    if (ls === rs)
                        return makeInfEval(ls, 'symbolic');
                    // True inf - inf fallback failed
                    return null;
                }
                if (l.status === 'oscillating' || r.status === 'oscillating') {
                    if (l.status !== 'infinite' && r.status !== 'infinite') {
                        return makeNonExistEval('oscillating', 'symbolic');
                    }
                }
            }
            return null;
        }
        // Multiplication (handle Squeeze Theorem & 0 * inf)
        if (s.op === '*') {
            const l = solveLimitFromAst(s.left, variable, at, dir, depth + 1, lhopitalCount);
            const r = solveLimitFromAst(s.right, variable, at, dir, depth + 1, lhopitalCount);
            if (l?.status === 'undefined' || r?.status === 'undefined') {
                return makeNonExistEval('undefined', 'symbolic');
            }
            if (l?.status === 'finite' && Math.abs(l.value) <= 1e-13 && isBoundedAtLimitAst(s.right, variable, at)) {
                return makeFiniteEval(0, makeExactFromRat(RAT_ZERO), 'symbolic');
            }
            if (r?.status === 'finite' && Math.abs(r.value) <= 1e-13 && isBoundedAtLimitAst(s.left, variable, at)) {
                return makeFiniteEval(0, makeExactFromRat(RAT_ZERO), 'symbolic');
            }
            if (l && r) {
                if (l.status === 'finite' && r.status === 'finite') {
                    let ex = null;
                    if (l.exactValue?.rat && r.exactValue?.rat) {
                        ex = makeExactFromRat(ratMul(l.exactValue.rat, r.exactValue.rat));
                    }
                    return makeFiniteEval(l.value * r.value, ex, 'symbolic');
                }
                if ((l.status === 'finite' && Math.abs(l.value) <= 1e-13 && r.status === 'infinite') ||
                    (r.status === 'finite' && Math.abs(r.value) <= 1e-13 && l.status === 'infinite')) {
                    // 0 * inf -> rewrite as quotient zeroFactor / (1 / infFactor), unless infFactor is ln/log/atan/asin/acos
                    const isLogOrInvTrig = (n) => n.kind === 'call' && (n.name === 'ln' || n.name === 'log' || n.name === 'log2' || n.name === 'atan' || n.name === 'asin' || n.name === 'acos');
                    const leftIsZero = l.status === 'finite';
                    const infNode = leftIsZero ? s.right : s.left;
                    const zeroNode = leftIsZero ? s.left : s.right;
                    const putInfOnTop = isLogOrInvTrig(infNode);
                    const top = putInfOnTop ? infNode : zeroNode;
                    const bot = putInfOnTop ? zeroNode : infNode;
                    const invBot = bot.kind === 'binary' && bot.op === '/'
                        ? divAst(bot.right, bot.left)
                        : divAst({ kind: 'number', value: 1 }, bot);
                    const qRes = solveQuotientLimit(top, invBot, variable, at, dir, depth + 1, lhopitalCount);
                    if (qRes)
                        return { ...qRes, indeterminateForm: '0*inf' };
                }
                if (l.status === 'infinite' && r.status === 'finite' && Math.abs(r.value) > 1e-13) {
                    return makeInfEval(((l.value > 0 ? 1 : -1) * (r.value > 0 ? 1 : -1)) > 0 ? 1 : -1, 'symbolic');
                }
                if (r.status === 'infinite' && l.status === 'finite' && Math.abs(l.value) > 1e-13) {
                    return makeInfEval(((r.value > 0 ? 1 : -1) * (l.value > 0 ? 1 : -1)) > 0 ? 1 : -1, 'symbolic');
                }
                if (l.status === 'infinite' && r.status === 'infinite') {
                    return makeInfEval(((l.value > 0 ? 1 : -1) * (r.value > 0 ? 1 : -1)) > 0 ? 1 : -1, 'symbolic');
                }
            }
            return null;
        }
        // Division
        if (s.op === '/') {
            return solveQuotientLimit(s.left, s.right, variable, at, dir, depth + 1, lhopitalCount);
        }
        // Exponentiation A^B (including 1^inf, 0^0, inf^0)
        if (s.op === '^') {
            const l = solveLimitFromAst(s.left, variable, at, dir, depth + 1, lhopitalCount);
            const r = solveLimitFromAst(s.right, variable, at, dir, depth + 1, lhopitalCount);
            if (l && r) {
                if (l.status === 'undefined' || r.status === 'undefined') {
                    return makeNonExistEval('undefined', 'symbolic');
                }
                // Indeterminate 1^inf, 0^0 (with variable exponent), inf^0 -> exp(B * ln(A))
                const isOneInf = l.status === 'finite' && Math.abs(l.value - 1) <= 1e-13 && r.status === 'infinite';
                const isInfZero = l.status === 'infinite' && l.value > 0 && r.status === 'finite' && Math.abs(r.value) <= 1e-13;
                const isZeroZero = l.status === 'finite' &&
                    Math.abs(l.value) <= 1e-13 &&
                    r.status === 'finite' &&
                    Math.abs(r.value) <= 1e-13 &&
                    containsVar(s.right, variable);
                if (isZeroZero) {
                    const baseSign = sampleSignNear(s.left, variable, at, dir);
                    if (baseSign === -1) {
                        return makeNonExistEval('undefined', 'symbolic', '0^0');
                    }
                }
                if (isOneInf || isInfZero || isZeroZero) {
                    const form = isOneInf ? '1^inf' : isInfZero ? 'inf^0' : '0^0';
                    const logExpr = mulAst(s.right, { kind: 'call', name: 'ln', arg: s.left });
                    const innerLim = solveLimitFromAst(logExpr, variable, at, dir, depth + 1, lhopitalCount);
                    if (innerLim?.status === 'undefined') {
                        return makeNonExistEval('undefined', 'symbolic', form);
                    }
                    if (innerLim?.status === 'finite') {
                        const L = innerLim.value;
                        const val = Math.exp(L);
                        let ex = null;
                        if (Math.abs(L) <= 1e-13) {
                            ex = makeExactFromRat(RAT_ONE);
                        }
                        else if (innerLim.exactValue?.rat) {
                            const rExp = innerLim.exactValue.rat;
                            const isOne = ratEquals(rExp, RAT_ONE);
                            const isNegOne = ratEquals(rExp, ratNeg(RAT_ONE));
                            const exactStr = isOne
                                ? 'e'
                                : isNegOne
                                    ? '1/e'
                                    : rExp.den === 1n
                                        ? `e^(${rExp.num.toString()})`
                                        : `exp(${rExp.num.toString()}/${rExp.den.toString()})`;
                            const latexStr = isOne
                                ? 'e'
                                : isNegOne
                                    ? 'e^{-1}'
                                    : rExp.den === 1n
                                        ? `e^{${rExp.num.toString()}}`
                                        : `e^{\\frac{${rExp.num.toString()}}{${rExp.den.toString()}}}`;
                            ex = { exact: exactStr, latex: latexStr, value: val, rat: null, isExact: true };
                        }
                        return makeFiniteEval(val, ex, 'symbolic', form);
                    }
                    if (innerLim?.status === 'infinite') {
                        return innerLim.value > 0
                            ? makeInfEval(1, 'symbolic', form)
                            : makeFiniteEval(0, makeExactFromRat(RAT_ZERO), 'symbolic', form);
                    }
                    return null;
                }
                // Non-indeterminate finite A^B and 0^(-k) poles
                if (l.status === 'finite' && r.status === 'finite') {
                    const lv = l.value;
                    const rv = r.value;
                    if (Math.abs(lv - 1) <= 1e-13 && Math.abs(rv) <= 1e-13) {
                        return makeFiniteEval(1, makeExactFromRat(RAT_ONE), 'symbolic');
                    }
                    if (Math.abs(lv) <= 1e-13 && rv < 0) {
                        const rInt = tryNodeRat(s.right);
                        if (rInt && rInt.den === 1n && rInt.num < 0n) {
                            const expInt = Number(-rInt.num);
                            const baseSign = sampleSignNear(s.left, variable, at, dir);
                            if (baseSign !== null && baseSign !== 0) {
                                const sgn = expInt % 2 === 0 ? 1 : baseSign;
                                return makeInfEval(sgn, 'symbolic');
                            }
                        }
                    }
                    if (lv > 1e-13 || Number.isInteger(rv)) {
                        const v = Math.pow(lv, rv);
                        if (Number.isFinite(v)) {
                            let ex = null;
                            if (l.exactValue?.rat && r.exactValue?.rat && r.exactValue.rat.den === 1n && Math.abs(Number(r.exactValue.rat.num)) <= 12) {
                                if (!(l.exactValue.rat.num === 0n && r.exactValue.rat.num <= 0n)) {
                                    ex = makeExactFromRat(ratPow(l.exactValue.rat, r.exactValue.rat.num));
                                }
                            }
                            return makeFiniteEval(v, ex, 'symbolic');
                        }
                    }
                }
                // Non-indeterminate infinities for A^B
                if (l.status === 'finite' && l.value > 0 && r.status === 'infinite') {
                    if (l.value > 1 + 1e-12) {
                        return r.value > 0 ? makeInfEval(1, 'symbolic') : makeFiniteEval(0, makeExactFromRat(RAT_ZERO), 'symbolic');
                    }
                    if (l.value < 1 - 1e-12) {
                        return r.value > 0 ? makeFiniteEval(0, makeExactFromRat(RAT_ZERO), 'symbolic') : makeInfEval(1, 'symbolic');
                    }
                }
                if (l.status === 'infinite' && l.value > 0 && r.status === 'finite') {
                    if (r.value > 1e-12)
                        return makeInfEval(1, 'symbolic');
                    if (r.value < -1e-12)
                        return makeFiniteEval(0, makeExactFromRat(RAT_ZERO), 'symbolic');
                }
            }
        }
    }
    return null;
}
// ============================================================================
// Improved Numeric Fallback (Richardson Extrapolation + Oscillation Check)
// ============================================================================
function numericOneSidedFallback(fn, at, dir, tol) {
    if (at === Infinity || at === -Infinity) {
        const sign = at === Infinity ? 1 : -1;
        const xs = [1e2, 1e3, 1e4, 1e5, 1e6];
        const ys = xs.map((v) => {
            try {
                return fn(sign * v);
            }
            catch {
                return Number.NaN;
            }
        });
        const last = ys[ys.length - 1];
        const prev = ys[ys.length - 2];
        const prev2 = ys[ys.length - 3];
        if (!Number.isFinite(last)) {
            return Number.isNaN(last)
                ? makeNonExistEval('does-not-exist', 'numeric')
                : makeInfEval(last > 0 ? 1 : -1, 'numeric');
        }
        if (Math.abs(last - prev) <= Math.max(tol, 1e-4 * Math.abs(last))) {
            return makeFiniteEval(last, null, 'numeric');
        }
        if (Math.abs(last) > Math.abs(prev) * 5 && Math.abs(last) > 10) {
            return makeInfEval(last > 0 ? 1 : -1, 'numeric');
        }
        if (Number.isFinite(prev) && Number.isFinite(prev2)) {
            const d1 = prev - prev2;
            const d2 = last - prev;
            if (d1 > 0.1 && d2 >= 0.8 * d1 && last > 0)
                return makeInfEval(1, 'numeric');
            if (d1 < -0.1 && d2 <= 0.8 * d1 && last < 0)
                return makeInfEval(-1, 'numeric');
        }
        // Check bounded oscillation across additional staggered points
        const oscVals = [];
        for (let k = 0; k < 8; k += 1) {
            try {
                const y = fn(sign * (1e3 + k * 1.37));
                if (Number.isFinite(y))
                    oscVals.push(y);
            }
            catch {
                // ignore
            }
        }
        if (oscVals.length >= 6) {
            const span = Math.max(...oscVals) - Math.min(...oscVals);
            if (span > Math.max(tol * 10, 1e-2)) {
                return makeNonExistEval('oscillating', 'numeric');
            }
        }
        return makeNonExistEval('does-not-exist', 'numeric');
    }
    const sign = dir === 'right' ? 1 : -1;
    const hs = [1e-2, 1e-3, 1e-4, 1e-5, 1e-6, 1e-7];
    const vals = [];
    for (const h of hs) {
        try {
            const y = fn(at + sign * h);
            if (Number.isFinite(y))
                vals.push(y);
        }
        catch {
            // ignore domain errors
        }
    }
    if (vals.length < 3) {
        try {
            const y1 = fn(at + sign * 1e-4);
            const y2 = fn(at + sign * 1e-6);
            if (Number.isFinite(y1) && Number.isFinite(y2) && Math.abs(y2) > 1e6 && Math.abs(y2) > Math.abs(y1) * 10) {
                return makeInfEval(y2 > 0 ? 1 : -1, 'numeric');
            }
        }
        catch {
            // ignore
        }
        return makeNonExistEval('undefined', 'numeric');
    }
    // Try Richardson extrapolation on geometric h ladder [1e-2, 5e-3, 2.5e-3, 1.25e-3]
    const richHs = [1e-2, 5e-3, 2.5e-3, 1.25e-3];
    const richYs = [];
    for (const h of richHs) {
        try {
            const y = fn(at + sign * h);
            if (Number.isFinite(y))
                richYs.push(y);
        }
        catch {
            break;
        }
    }
    if (richYs.length === 4) {
        const r1 = (2 * richYs[2] - richYs[1]);
        const r2 = (2 * richYs[3] - richYs[2]);
        if (Math.abs(r2 - r1) <= Math.max(tol * 0.1, 1e-6) && Math.abs(richYs[3] - richYs[2]) < 0.1) {
            return makeFiniteEval(r2, null, 'numeric');
        }
    }
    const last = vals[vals.length - 1];
    const prev = vals[vals.length - 2];
    if (Math.abs(last - prev) <= Math.max(tol, 1e-4)) {
        return makeFiniteEval(last, null, 'numeric');
    }
    if (Math.abs(last) > 1e6 && Math.abs(last) > Math.abs(prev) * 5) {
        return makeInfEval(last > 0 ? 1 : -1, 'numeric');
    }
    // Multi-frequency oscillation check for sin(1/x) etc.
    const oscProbes = [];
    for (const h of [1e-3, 7.1e-4, 4.3e-4, 2.7e-4, 1.9e-4, 1.1e-4, 6.3e-5, 3.1e-5]) {
        try {
            const y = fn(at + sign * h);
            if (Number.isFinite(y))
                oscProbes.push(y);
        }
        catch {
            // ignore
        }
    }
    if (oscProbes.length >= 6) {
        const span = Math.max(...oscProbes) - Math.min(...oscProbes);
        if (span > Math.max(tol * 10, 1e-2) && Math.max(...oscProbes.map(Math.abs)) < 1e4) {
            return makeNonExistEval('oscillating', 'numeric');
        }
    }
    return makeNonExistEval('does-not-exist', 'numeric');
}
function resolveBranchAtSide(pw, at, dir, variable) {
    const probeX = at === Infinity ? 1e4 : at === -Infinity ? -1e4 : at + (dir === 'right' ? 1e-4 : -1e-4);
    for (const br of pw.branches) {
        let matches = false;
        if (br.condition) {
            matches = Boolean(br.condition(probeX));
        }
        else if (br.range) {
            matches = probeX >= br.range[0] && probeX <= br.range[1];
        }
        if (matches) {
            let ast = null;
            if (br.expr) {
                try {
                    ast = parseExpression(br.expr);
                }
                catch {
                    ast = null;
                }
            }
            return { ast, fn: br.evaluate };
        }
    }
    void variable;
    return { ast: null, fn: pw.evaluate };
}
function computeOneSidedResolved(target, at, dir, tol, variableOpt) {
    const info = resolveTargetInfo(target, variableOpt, 'computeLimit');
    if (info.piecewise) {
        const branch = resolveBranchAtSide(info.piecewise, at, dir, info.variable);
        if (branch.ast) {
            const sym = solveLimitFromAst(branch.ast, info.variable, at, dir);
            if (sym)
                return sym;
        }
        return numericOneSidedFallback(branch.fn, at, dir, tol);
    }
    if (info.ast) {
        const sym = solveLimitFromAst(info.ast, info.variable, at, dir);
        if (sym)
            return sym;
    }
    return numericOneSidedFallback(info.fn, at, dir, tol);
}
// ============================================================================
// Public Limit & Point Continuity (Upgraded STT 50, 51, 52, 53)
// ============================================================================
export function computeLimit(target, options) {
    assertPlainObject(options, 'computeLimit');
    rejectUnknownKeys(options, ['at', 'direction', 'tolerance', 'variable'], 'computeLimit');
    if (typeof options.at !== 'number' || Number.isNaN(options.at)) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'computeLimit', 'Field "at" must be a number or ±Infinity.');
    }
    const direction = options.direction ?? 'both';
    if (direction !== 'both' && direction !== 'left' && direction !== 'right') {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, 'computeLimit', `Invalid direction "${String(direction)}".`);
    }
    const tol = options.tolerance !== undefined ? validateFinite(options.tolerance, 'computeLimit', 'tolerance') : 1e-6;
    const variableOpt = options.variable !== undefined ? validateId(options.variable, 'computeLimit') : undefined;
    if (options.at === Infinity || options.at === -Infinity) {
        const res = computeOneSidedResolved(target, options.at, 'right', tol, variableOpt);
        const val = res.value;
        return deepFreeze({
            exists: val !== null && Number.isFinite(val),
            value: val,
            left: val,
            right: val,
            at: options.at,
            direction,
            status: res.status,
            method: res.method,
            exactValue: res.exactValue,
            latex: res.latex,
            indeterminateForm: res.indeterminateForm,
        });
    }
    const leftEval = direction === 'right' ? null : computeOneSidedResolved(target, options.at, 'left', tol, variableOpt);
    const rightEval = direction === 'left' ? null : computeOneSidedResolved(target, options.at, 'right', tol, variableOpt);
    const left = leftEval ? leftEval.value : null;
    const right = rightEval ? rightEval.value : null;
    let value = null;
    let exists = false;
    let status = 'does-not-exist';
    let method = (leftEval?.method ?? rightEval?.method ?? 'numeric');
    let exactValue = null;
    let latex = null;
    let indeterminateForm = leftEval?.indeterminateForm ?? rightEval?.indeterminateForm ?? null;
    if (direction === 'left' && leftEval) {
        value = left;
        exists = left !== null;
        status = leftEval.status;
        exactValue = leftEval.exactValue;
        latex = leftEval.latex;
        method = leftEval.method;
    }
    else if (direction === 'right' && rightEval) {
        value = right;
        exists = right !== null;
        status = rightEval.status;
        exactValue = rightEval.exactValue;
        latex = rightEval.latex;
        method = rightEval.method;
    }
    else if (leftEval && rightEval) {
        if (left !== null && right !== null) {
            if (left === right ||
                (Number.isFinite(left) && Number.isFinite(right) && Math.abs(left - right) <= Math.max(tol, 1e-4))) {
                value = Number.isFinite(left) ? (left + right) / 2 : left;
                if (Number.isFinite(value) && Math.abs(value) < 1e-13)
                    value = 0;
                exists = true;
                status = Number.isFinite(value) ? 'finite' : 'infinite';
                exactValue = leftEval.exactValue ?? rightEval.exactValue;
                latex = leftEval.latex ?? rightEval.latex;
                method =
                    leftEval.method === 'symbolic' && rightEval.method === 'symbolic'
                        ? 'symbolic'
                        : leftEval.method === 'asymptotic' || rightEval.method === 'asymptotic'
                            ? 'asymptotic'
                            : 'numeric';
            }
            else {
                status = 'does-not-exist';
            }
        }
        else if (leftEval.status === 'oscillating' || rightEval.status === 'oscillating') {
            status = 'oscillating';
        }
        else if (leftEval.status === 'undefined' && rightEval.status === 'undefined') {
            status = 'undefined';
        }
        else {
            status = 'does-not-exist';
        }
    }
    return deepFreeze({
        exists,
        value,
        left,
        right,
        at: options.at,
        direction,
        status,
        method,
        exactValue,
        latex,
        indeterminateForm,
    });
}
export function computeContinuity(target, options) {
    assertPlainObject(options, 'computeContinuity');
    rejectUnknownKeys(options, ['at', 'tolerance', 'variable'], 'computeContinuity');
    const at = validateFinite(options.at, 'computeContinuity', 'at');
    const tol = options.tolerance !== undefined ? validateFinite(options.tolerance, 'computeContinuity', 'tolerance') : 1e-5;
    const variableOpt = options.variable !== undefined ? validateId(options.variable, 'computeContinuity') : undefined;
    const info = resolveTargetInfo(target, variableOpt, 'computeContinuity');
    let value = null;
    try {
        const rawVal = info.fn(at);
        value = Number.isFinite(rawVal) ? rawVal : null;
    }
    catch {
        value = null;
    }
    const lim = computeLimit(target, { at, tolerance: tol, ...(variableOpt ? { variable: variableOpt } : {}) });
    if (lim.left === Infinity || lim.left === -Infinity || lim.right === Infinity || lim.right === -Infinity) {
        return deepFreeze({
            continuous: false,
            at,
            value,
            leftLimit: lim.left,
            rightLimit: lim.right,
            discontinuityType: 'infinite',
        });
    }
    if (!lim.exists || lim.value === null) {
        return deepFreeze({
            continuous: false,
            at,
            value,
            leftLimit: lim.left,
            rightLimit: lim.right,
            discontinuityType: lim.left !== null && lim.right !== null ? 'jump' : 'missing',
        });
    }
    if (value === null || Math.abs(value - lim.value) > tol) {
        return deepFreeze({
            continuous: false,
            at,
            value,
            leftLimit: lim.left,
            rightLimit: lim.right,
            discontinuityType: 'removable',
        });
    }
    return deepFreeze({
        continuous: true,
        at,
        value,
        leftLimit: lim.left,
        rightLimit: lim.right,
        discontinuityType: 'none',
    });
}
// ============================================================================
// STT 49: Sequence Limits lim_{n -> +∞} u_n (Discrete Integer Semantics)
// ============================================================================
function isSequenceEntity(target) {
    return typeof target === 'object' && target !== null && 'kind' in target && target.kind === 'sequence';
}
function replaceDiscreteIntegerPatterns(node, variable) {
    let hasOsc = false;
    const transform = (n) => {
        if (n.kind === 'binary' && n.op === '^') {
            // (-1)^n or (-a)^n with n affine integer k*n + b -> split sign oscillation
            const baseRat = tryNodeRat(n.left);
            if (baseRat && baseRat.num < 0n && containsVar(n.right, variable)) {
                // Check affine exponent: a*n + b
                const absBase = ratToAstNode({ num: -baseRat.num, den: baseRat.den });
                hasOsc = true;
                // Replace (-a)^n with __seq_osc * a^n (where __seq_osc alternates ±1)
                const magPow = ratEquals({ num: -baseRat.num, den: baseRat.den }, RAT_ONE)
                    ? { kind: 'number', value: 1 }
                    : { kind: 'binary', op: '^', left: absBase, right: transform(n.right) };
                return { kind: 'binary', op: '*', left: { kind: 'ident', name: '__seq_osc' }, right: magPow };
            }
        }
        if (n.kind === 'call' && (n.name === 'sin' || n.name === 'cos')) {
            // Detect k * pi * n -> sin(k*pi*n) == 0; cos((2m+1)*pi*n) == (-1)^n; cos(2m*pi*n) == 1
            const arg = n.arg;
            const checkPiLinear = (a) => {
                // Return coefficient k of k*pi*n if arg == k * pi * variable
                try {
                    const withN1 = substituteAstVar(a, variable, { kind: 'number', value: 1 });
                    const withN2 = substituteAstVar(a, variable, { kind: 'number', value: 2 });
                    const v1 = evaluateAst(withN1, {});
                    const v2 = evaluateAst(withN2, {});
                    if (Math.abs(v2 - 2 * v1) < 1e-11 && Number.isFinite(v1)) {
                        return v1 / Math.PI;
                    }
                }
                catch {
                    // ignore
                }
                return null;
            };
            const kPi = checkPiLinear(arg);
            if (kPi !== null && Math.abs(kPi - Math.round(kPi)) < 1e-9) {
                const kInt = Math.round(kPi);
                if (n.name === 'sin') {
                    return { kind: 'number', value: 0 };
                }
                if (n.name === 'cos') {
                    if (Math.abs(kInt) % 2 === 0)
                        return { kind: 'number', value: 1 };
                    hasOsc = true;
                    return { kind: 'ident', name: '__seq_osc' };
                }
            }
        }
        if (n.kind === 'unary')
            return { kind: 'unary', op: n.op, arg: transform(n.arg) };
        if (n.kind === 'call')
            return makeCallNode(n.name, getCallArgs(n).map(transform));
        if (n.kind === 'binary') {
            return { kind: 'binary', op: n.op, left: transform(n.left), right: transform(n.right) };
        }
        return n;
    };
    return { replaced: simplifyCalculusAst(transform(node)), hasOscFactor: hasOsc };
}
function solveDiscreteSequenceAst(ast, variable) {
    const { replaced, hasOscFactor } = replaceDiscreteIntegerPatterns(ast, variable);
    if (!hasOscFactor) {
        const res = solveLimitFromAst(replaced, variable, Infinity, 'right');
        if (!res)
            return null;
        if (res.status === 'finite') {
            return {
                status: 'finite',
                value: res.value,
                exactValue: res.exactValue,
                latex: res.latex,
                method: res.method === 'asymptotic' ? 'asymptotic' : 'symbolic',
                indeterminateForm: res.indeterminateForm,
            };
        }
        if (res.status === 'infinite') {
            return {
                status: 'infinite',
                value: res.value,
                exactValue: null,
                latex: res.latex,
                method: res.method === 'asymptotic' ? 'asymptotic' : 'symbolic',
                indeterminateForm: res.indeterminateForm,
            };
        }
        if (res.status === 'oscillating') {
            return {
                status: 'oscillating',
                value: null,
                exactValue: null,
                latex: null,
                method: 'symbolic',
                indeterminateForm: null,
            };
        }
        return null;
    }
    // Evaluate branches with __seq_osc = +1 and __seq_osc = -1 (even vs odd n)!
    const astPos = substituteAstVar(replaced, '__seq_osc', { kind: 'number', value: 1 });
    const astNeg = substituteAstVar(replaced, '__seq_osc', { kind: 'unary', op: '-', arg: { kind: 'number', value: 1 } });
    const limPos = solveLimitFromAst(astPos, variable, Infinity, 'right');
    const limNeg = solveLimitFromAst(astNeg, variable, Infinity, 'right');
    if (!limPos || !limNeg)
        return null;
    if (limPos.status === 'finite' && limNeg.status === 'finite') {
        if (Math.abs(limPos.value - limNeg.value) <= 1e-11) {
            return {
                status: 'finite',
                value: limPos.value,
                exactValue: limPos.exactValue ?? limNeg.exactValue,
                latex: limPos.latex ?? limNeg.latex,
                method: 'symbolic',
                indeterminateForm: limPos.indeterminateForm ?? limNeg.indeterminateForm,
            };
        }
        return {
            status: 'oscillating',
            value: null,
            exactValue: null,
            latex: null,
            method: 'symbolic',
            indeterminateForm: null,
        };
    }
    if (limPos.status === 'infinite' || limNeg.status === 'infinite') {
        if (limPos.status === 'infinite' && limNeg.status === 'infinite' && limPos.value === limNeg.value) {
            return {
                status: 'infinite',
                value: limPos.value,
                exactValue: null,
                latex: limPos.latex,
                method: 'symbolic',
                indeterminateForm: null,
            };
        }
        return {
            status: 'oscillating',
            value: null,
            exactValue: null,
            latex: null,
            method: 'symbolic',
            indeterminateForm: null,
        };
    }
    return null;
}
/** Compute the discrete sequence limit lim_{n -> +∞} u_n using symbolic, asymptotic, and numeric analysis. */
export function computeSequenceLimit(target, options = {}) {
    const op = 'computeSequenceLimit';
    assertPlainObject(options, op);
    rejectUnknownKeys(options, ['variable', 'startIndex', 'maxSteps', 'tolerance', 'epsilon', 'signal'], op);
    const eps = options.epsilon !== undefined ? validateFinite(options.epsilon, op, 'epsilon') : undefined;
    if (eps !== undefined && eps <= 0) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'epsilon must be strictly positive.');
    }
    const { epsilon: _e, ...coreOpts } = options;
    const res = computeSequenceLimitCore(target, coreOpts);
    if (eps === undefined)
        return res;
    if (!res.exists || res.value === null || !Number.isFinite(res.value)) {
        return deepFreeze({ ...res, convergenceIndex: null });
    }
    const seq = isSequenceEntity(target)
        ? target
        : createSequence(target, {
            ...(options.variable !== undefined ? { variable: options.variable } : {}),
            ...(options.startIndex !== undefined ? { startIndex: options.startIndex } : {}),
        });
    const searchMax = Math.min(MAX_STEPS, Math.max(200, options.maxSteps ?? 1000));
    const vals = seq.terms(searchMax);
    let lastOutside = -1;
    for (let i = 0; i < vals.length; i += 1) {
        if (!Number.isFinite(vals[i]) || Math.abs(vals[i] - res.value) >= eps) {
            lastOutside = i;
        }
    }
    const convergenceIndex = lastOutside + 1 < vals.length ? seq.startIndex + lastOutside + 1 : null;
    return deepFreeze({ ...res, convergenceIndex });
}
function computeSequenceLimitCore(target, options = {}) {
    const op = 'computeSequenceLimit';
    assertPlainObject(options, op);
    rejectUnknownKeys(options, ['variable', 'startIndex', 'maxSteps', 'tolerance', 'signal'], op);
    checkAborted(options.signal, op);
    const tol = options.tolerance !== undefined ? validateFinite(options.tolerance, op, 'tolerance') : 1e-7;
    const maxSteps = options.maxSteps !== undefined ? Math.max(20, Math.round(validateFinite(options.maxSteps, op, 'maxSteps'))) : 500;
    enforceLimit(maxSteps, MAX_STEPS, op, 'maxSteps');
    const seq = isSequenceEntity(target)
        ? target
        : createSequence(target, {
            ...(options.variable !== undefined ? { variable: options.variable } : {}),
            ...(options.startIndex !== undefined ? { startIndex: options.startIndex } : {}),
        });
    const sampleWindow = [];
    const sampleStart = seq.startIndex;
    const sampleCount = Math.min(20, maxSteps);
    for (let i = 0; i < sampleCount; i += 1) {
        try {
            const v = seq.term(sampleStart + i);
            if (Number.isFinite(v))
                sampleWindow.push(v);
        }
        catch {
            break;
        }
    }
    // 1. Exact AP / GP progression closed cases
    if (seq.mode === 'arithmetic') {
        const u0 = seq.termExact(seq.startIndex);
        const u1 = seq.termExact(seq.startIndex + 1);
        const dVal = u1.value - u0.value;
        const dRat = u0.rat && u1.rat ? ratSub(u1.rat, u0.rat) : null;
        if (dRat ? dRat.num === 0n : Math.abs(dVal) <= 1e-12) {
            return deepFreeze({
                kind: 'sequence-limit',
                status: 'finite',
                exists: true,
                value: u0.value,
                exactValue: u0,
                latex: u0.latex,
                method: 'symbolic',
                indeterminateForm: null,
                expr: seq.generalTermExpr ?? seq.expr ?? null,
                tailTerms: sampleWindow.slice(-5),
            });
        }
        const infSign = (dRat ? dRat.num > 0n : dVal > 0) ? 1 : -1;
        return deepFreeze({
            kind: 'sequence-limit',
            status: 'infinite',
            exists: false,
            value: infSign > 0 ? Infinity : -Infinity,
            exactValue: null,
            latex: infSign > 0 ? '+\\infty' : '-\\infty',
            method: 'symbolic',
            indeterminateForm: null,
            expr: seq.generalTermExpr ?? seq.expr ?? null,
            tailTerms: sampleWindow.slice(-5),
        });
    }
    if (seq.mode === 'geometric') {
        const u0 = seq.termExact(seq.startIndex);
        const u1 = seq.termExact(seq.startIndex + 1);
        if (Math.abs(u0.value) <= 1e-13) {
            const zeroEx = makeExactFromRat(RAT_ZERO);
            return deepFreeze({
                kind: 'sequence-limit',
                status: 'finite',
                exists: true,
                value: 0,
                exactValue: zeroEx,
                latex: zeroEx.latex,
                method: 'symbolic',
                indeterminateForm: null,
                expr: seq.generalTermExpr ?? seq.expr ?? null,
                tailTerms: sampleWindow.slice(-5),
            });
        }
        const qVal = u1.value / u0.value;
        const qAbs = Math.abs(qVal);
        if (qAbs < 1 - 1e-12) {
            const zeroEx = makeExactFromRat(RAT_ZERO);
            return deepFreeze({
                kind: 'sequence-limit',
                status: 'finite',
                exists: true,
                value: 0,
                exactValue: zeroEx,
                latex: zeroEx.latex,
                method: 'symbolic',
                indeterminateForm: null,
                expr: seq.generalTermExpr ?? seq.expr ?? null,
                tailTerms: sampleWindow.slice(-5),
            });
        }
        if (Math.abs(qVal - 1) <= 1e-12) {
            return deepFreeze({
                kind: 'sequence-limit',
                status: 'finite',
                exists: true,
                value: u0.value,
                exactValue: u0,
                latex: u0.latex,
                method: 'symbolic',
                indeterminateForm: null,
                expr: seq.generalTermExpr ?? seq.expr ?? null,
                tailTerms: sampleWindow.slice(-5),
            });
        }
        if (qVal > 1 + 1e-12) {
            const infSign = u0.value > 0 ? 1 : -1;
            return deepFreeze({
                kind: 'sequence-limit',
                status: 'infinite',
                exists: false,
                value: infSign > 0 ? Infinity : -Infinity,
                exactValue: null,
                latex: infSign > 0 ? '+\\infty' : '-\\infty',
                method: 'symbolic',
                indeterminateForm: null,
                expr: seq.generalTermExpr ?? seq.expr ?? null,
                tailTerms: sampleWindow.slice(-5),
            });
        }
        return deepFreeze({
            kind: 'sequence-limit',
            status: 'oscillating',
            exists: false,
            value: null,
            exactValue: null,
            latex: null,
            method: 'symbolic',
            indeterminateForm: null,
            expr: seq.generalTermExpr ?? seq.expr ?? null,
            tailTerms: sampleWindow.slice(-5),
        });
    }
    // 2. Symbolic AST closed-form solving (explicit expressions or solved linear recurrences)
    const symExpr = seq.generalTermExpr ?? (seq.mode === 'explicit' ? seq.expr : undefined) ?? null;
    if (symExpr) {
        try {
            const ast = parseExpression(symExpr);
            const symRes = solveDiscreteSequenceAst(ast, seq.variable);
            if (symRes) {
                return deepFreeze({
                    kind: 'sequence-limit',
                    status: symRes.status,
                    exists: symRes.status === 'finite',
                    value: symRes.value,
                    exactValue: symRes.exactValue,
                    latex: symRes.latex,
                    method: symRes.method,
                    indeterminateForm: symRes.indeterminateForm,
                    expr: symExpr,
                    tailTerms: sampleWindow.slice(-5),
                });
            }
        }
        catch {
            // fall through to discrete tail evaluation
        }
    }
    // 3. Discrete n -> ∞ tail simulation & acceleration (recurrences or arbitrary callbacks)
    const terms = [];
    if (seq.mode === 'recurrence') {
        for (let k = 0; k < maxSteps; k += 1) {
            if (k % 200 === 0)
                checkAborted(options.signal, op);
            try {
                const v = seq.term(seq.startIndex + k);
                if (!Number.isFinite(v)) {
                    if (terms.length >= 2 && Math.abs(terms[terms.length - 1]) > 1e6) {
                        const sgn = terms[terms.length - 1] > 0 ? 1 : -1;
                        return deepFreeze({
                            kind: 'sequence-limit',
                            status: 'infinite',
                            exists: false,
                            value: sgn > 0 ? Infinity : -Infinity,
                            exactValue: null,
                            latex: sgn > 0 ? '+\\infty' : '-\\infty',
                            method: 'numeric',
                            indeterminateForm: null,
                            expr: symExpr,
                            tailTerms: terms.slice(-5),
                        });
                    }
                    break;
                }
                terms.push(v);
                if (terms.length >= 12) {
                    const tLast = terms[terms.length - 1];
                    const tPrev = terms[terms.length - 2];
                    const tPrev2 = terms[terms.length - 3];
                    if (Math.abs(tLast - tPrev) <= tol * Math.max(1, Math.abs(tLast)) &&
                        Math.abs(tPrev - tPrev2) <= tol * Math.max(1, Math.abs(tPrev))) {
                        const clean = Math.abs(tLast) < 1e-13 ? 0 : tLast;
                        return deepFreeze({
                            kind: 'sequence-limit',
                            status: 'finite',
                            exists: true,
                            value: clean,
                            exactValue: null,
                            latex: null,
                            method: 'numeric',
                            indeterminateForm: null,
                            expr: symExpr,
                            tailTerms: terms.slice(-5),
                        });
                    }
                }
            }
            catch {
                break;
            }
        }
    }
    else {
        // Explicit callback: probe geometric integer indices n = 10, 20, 50, 100, 500, 1000, 5000, 10000
        const probeIndices = [10, 20, 50, 100, 200, 500, 1000, 2500, 5000, 10_000].map((k) => seq.startIndex + k);
        for (const idx of probeIndices) {
            checkAborted(options.signal, op);
            try {
                const v = seq.term(idx);
                if (Number.isFinite(v))
                    terms.push(v);
            }
            catch {
                // ignore overflow at high n
            }
        }
        // Check adjacent parities at high n for discrete alternation
        const oddEvenTail = [];
        for (let k = 0; k < 6; k += 1) {
            try {
                const v = seq.term(seq.startIndex + 1000 + k);
                if (Number.isFinite(v))
                    oddEvenTail.push(v);
            }
            catch {
                // ignore
            }
        }
        if (oddEvenTail.length === 6) {
            const span = Math.max(...oddEvenTail) - Math.min(...oddEvenTail);
            const d0 = oddEvenTail[1] - oddEvenTail[0];
            const d1 = oddEvenTail[2] - oddEvenTail[1];
            const d2 = oddEvenTail[3] - oddEvenTail[2];
            const d3 = oddEvenTail[4] - oddEvenTail[3];
            const isAlternating = d0 * d1 < 0 || d1 * d2 < 0 || d2 * d3 < 0;
            if (isAlternating && span > Math.max(tol * 20, 1e-3)) {
                return deepFreeze({
                    kind: 'sequence-limit',
                    status: 'oscillating',
                    exists: false,
                    value: null,
                    exactValue: null,
                    latex: null,
                    method: 'numeric',
                    indeterminateForm: null,
                    expr: symExpr,
                    tailTerms: oddEvenTail.slice(-5),
                });
            }
        }
    }
    if (terms.length >= 4) {
        const tail = terms.slice(-5);
        const last = tail[tail.length - 1];
        const prev = tail[tail.length - 2];
        const prev2 = tail[tail.length - 3];
        const scale = Math.max(1, Math.abs(last));
        if (Math.abs(last - prev) <= Math.max(tol * scale, 1e-6 * scale)) {
            const clean = Math.abs(last) < 1e-13 ? 0 : last;
            return deepFreeze({
                kind: 'sequence-limit',
                status: 'finite',
                exists: true,
                value: clean,
                exactValue: null,
                latex: null,
                method: 'numeric',
                indeterminateForm: null,
                expr: symExpr,
                tailTerms: tail,
            });
        }
        // Aitken Δ² acceleration check on monotonic tail
        const d1 = prev - prev2;
        const d2 = last - prev;
        if (Math.abs(d1) > 0 && d1 * d2 > 0 && Math.abs(d2) < 0.9 * Math.abs(d1)) {
            const denom = d2 - d1;
            if (Math.abs(denom) > 1e-15) {
                const aitken = prev2 - (d1 * d1) / (last - 2 * prev + prev2);
                if (Number.isFinite(aitken) && Math.abs(aitken - last) <= Math.max(tol * 100, 1e-3)) {
                    const clean = Math.abs(aitken) < 1e-13 ? 0 : aitken;
                    return deepFreeze({
                        kind: 'sequence-limit',
                        status: 'finite',
                        exists: true,
                        value: clean,
                        exactValue: null,
                        latex: null,
                        method: 'asymptotic',
                        indeterminateForm: null,
                        expr: symExpr,
                        tailTerms: tail,
                    });
                }
            }
        }
        // Monotone unbounded growth check
        if (Math.abs(last) > 10 && Math.abs(last) > Math.abs(prev) * 1.15 && d1 * d2 > 0) {
            const infSign = last > 0 ? 1 : -1;
            return deepFreeze({
                kind: 'sequence-limit',
                status: 'infinite',
                exists: false,
                value: infSign > 0 ? Infinity : -Infinity,
                exactValue: null,
                latex: infSign > 0 ? '+\\infty' : '-\\infty',
                method: 'numeric',
                indeterminateForm: null,
                expr: symExpr,
                tailTerms: tail,
            });
        }
        // Period-2 oscillation check
        const tailLen = tail.length;
        if (tailLen >= 4) {
            const diffAlt = Math.abs(tail[tailLen - 1] - tail[tailLen - 3]);
            const diffAdj = Math.abs(tail[tailLen - 1] - tail[tailLen - 2]);
            if (diffAlt <= tol * 100 && diffAdj > tol * 100) {
                return deepFreeze({
                    kind: 'sequence-limit',
                    status: 'oscillating',
                    exists: false,
                    value: null,
                    exactValue: null,
                    latex: null,
                    method: 'numeric',
                    indeterminateForm: null,
                    expr: symExpr,
                    tailTerms: tail,
                });
            }
        }
    }
    return deepFreeze({
        kind: 'sequence-limit',
        status: 'indeterminate',
        exists: false,
        value: null,
        exactValue: null,
        latex: null,
        method: 'numeric',
        indeterminateForm: null,
        expr: symExpr,
        tailTerms: terms.slice(-5),
    });
}
// ============================================================================
// STT 54: Interval Continuity & Intermediate Value Theorem (Bolzano-Cauchy)
// ============================================================================
function collectAstStepJumpCandidates(node, variable, a, b, out) {
    const visit = (n) => {
        if (n.kind === 'call') {
            if (DISCONTINUOUS_CALLS.has(n.name)) {
                // Sample inside (a, b) to locate jumps of inner expression crossing integers or 0
                try {
                    const argC = compileExpression(formatAstExpr(n.arg));
                    const steps = 160;
                    const h = (b - a) / steps;
                    let prev = argC({ [variable]: a });
                    for (let i = 1; i <= steps; i += 1) {
                        const x = i === steps ? b : a + i * h;
                        const cur = argC({ [variable]: x });
                        if (Number.isFinite(prev) && Number.isFinite(cur)) {
                            const threshold = n.name === 'sign' ? [0] : [];
                            if (n.name !== 'sign') {
                                const loI = Math.ceil(Math.min(prev, cur));
                                const hiI = Math.floor(Math.max(prev, cur));
                                for (let m = loI; m <= hiI && m - loI < 20; m += 1) {
                                    threshold.push(m);
                                }
                            }
                            for (const kVal of threshold) {
                                if ((prev - kVal) * (cur - kVal) <= 0 && (prev !== cur || prev === kVal)) {
                                    // Bisect root arg(x) == kVal on [xPrev, x]
                                    let lo = a + (i - 1) * h;
                                    let hi = x;
                                    let fLo = prev - kVal;
                                    for (let it = 0; it < 40; it += 1) {
                                        const mid = 0.5 * (lo + hi);
                                        const fMid = argC({ [variable]: mid }) - kVal;
                                        if (Math.abs(fMid) <= 1e-11) {
                                            lo = mid;
                                            hi = mid;
                                            break;
                                        }
                                        if (fLo * fMid <= 0)
                                            hi = mid;
                                        else {
                                            lo = mid;
                                            fLo = fMid;
                                        }
                                    }
                                    const root = 0.5 * (lo + hi);
                                    if (root > a + 1e-9 && root < b - 1e-9)
                                        out.push(root);
                                }
                            }
                        }
                        prev = cur;
                    }
                }
                catch {
                    // ignore
                }
            }
            else if (n.name === 'tan' || n.name === 'sec' || n.name === 'cot' || n.name === 'csc') {
                try {
                    const argC = compileExpression(formatAstExpr(n.arg));
                    const targetFn = n.name === 'tan' || n.name === 'sec'
                        ? (x) => Math.cos(argC({ [variable]: x }))
                        : (x) => Math.sin(argC({ [variable]: x }));
                    const steps = 160;
                    const h = (b - a) / steps;
                    let prev = targetFn(a);
                    for (let i = 1; i <= steps; i += 1) {
                        const x = i === steps ? b : a + i * h;
                        const cur = targetFn(x);
                        if (Number.isFinite(prev) && Number.isFinite(cur) && prev * cur <= 0) {
                            let lo = a + (i - 1) * h;
                            let hi = x;
                            let fLo = prev;
                            for (let it = 0; it < 45; it += 1) {
                                const mid = 0.5 * (lo + hi);
                                const fMid = targetFn(mid);
                                if (Math.abs(fMid) <= 1e-12) {
                                    lo = mid;
                                    hi = mid;
                                    break;
                                }
                                if (fLo * fMid <= 0)
                                    hi = mid;
                                else {
                                    lo = mid;
                                    fLo = fMid;
                                }
                            }
                            const root = 0.5 * (lo + hi);
                            if (root > a + 1e-9 && root < b - 1e-9)
                                out.push(root);
                        }
                        prev = cur;
                    }
                }
                catch {
                    // ignore
                }
            }
            visit(n.arg);
        }
        else if (n.kind === 'unary') {
            visit(n.arg);
        }
        else if (n.kind === 'binary') {
            visit(n.left);
            visit(n.right);
        }
    };
    visit(node);
}
/**
 * Analyze whether a function is continuous on an open or closed interval (a, b) / [a, b],
 * identifying all interior discontinuities, domain gaps, and endpoint one-sided limits.
 */
export function computeIntervalContinuity(target, options) {
    const op = 'computeIntervalContinuity';
    assertPlainObject(options, op);
    rejectUnknownKeys(options, ['range', 'leftClosed', 'rightClosed', 'variable', 'samples', 'tolerance', 'signal'], op);
    checkAborted(options.signal, op);
    const [a, b] = validateRange(options.range, op);
    if (a >= b) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Interval must satisfy range[0] < range[1].');
    }
    const leftClosed = options.leftClosed ?? true;
    const rightClosed = options.rightClosed ?? true;
    const tol = options.tolerance !== undefined ? validateFinite(options.tolerance, op, 'tolerance') : 1e-5;
    const samples = options.samples !== undefined ? Math.max(40, Math.round(validateFinite(options.samples, op, 'samples'))) : 240;
    enforceLimit(samples, MAX_STEPS, op, 'samples');
    const variableOpt = options.variable !== undefined ? validateId(options.variable, op) : undefined;
    const info = resolveTargetInfo(target, variableOpt, op);
    const candidatePoints = [];
    const pushCandidate = (x, exact = null) => {
        if (!Number.isFinite(x) || x <= a + 1e-9 || x >= b - 1e-9)
            return;
        const clean = Math.abs(x) < 1e-12 ? 0 : x;
        const dupIdx = candidatePoints.findIndex((p) => Math.abs(p.at - clean) <= 1e-6);
        if (dupIdx === -1) {
            candidatePoints.push({ at: clean, exact });
        }
        else if (!candidatePoints[dupIdx].exact && exact) {
            candidatePoints[dupIdx] = { at: clean, exact };
        }
    };
    let isDefinedOnInterval = true;
    let method = info.ast ? 'symbolic-hybrid' : 'numeric';
    let baseIntervals = [
        { start: a, end: b, startOpen: !leftClosed, endOpen: !rightClosed },
    ];
    // 1. Symbolic exact domain analysis
    if (info.ast || info.piecewise) {
        try {
            const dom = analyzeExactDomain(target, { variable: info.variable, operation: op });
            for (const ex of dom.exactExcludedPoints) {
                pushCandidate(ex.value, ex);
            }
            const targetRangeList = [
                { start: a, end: b, startOpen: !leftClosed, endOpen: !rightClosed },
            ];
            const domIntervals = dom.domainSet ? dom.domainSet.intervals : targetRangeList;
            const cov = intersectIntervals(domIntervals, targetRangeList);
            baseIntervals = cov;
            // Check if domain covers all interior points up to discrete holes
            const diffGap = subtractIntervals([{ start: a, end: b, startOpen: true, endOpen: true }], domIntervals);
            if (diffGap.some((g) => g.end - g.start > 1e-9)) {
                isDefinedOnInterval = false;
            }
            // Record non-trivial domain boundary points inside (a, b)
            for (const g of diffGap) {
                if (g.start > a + 1e-9 && g.start < b - 1e-9)
                    pushCandidate(g.start);
                if (g.end > a + 1e-9 && g.end < b - 1e-9)
                    pushCandidate(g.end);
            }
        }
        catch {
            method = 'numeric';
        }
    }
    // 2. AST structural step/trig singularities inside (a, b)
    if (info.ast) {
        const astPts = [];
        collectAstStepJumpCandidates(info.ast, info.variable, a, b, astPts);
        for (const p of astPts)
            pushCandidate(p);
    }
    // 3. Piecewise explicit boundary ranges & condition switch scan
    if (info.piecewise) {
        method = 'symbolic-hybrid';
        for (const br of info.piecewise.branches) {
            if (br.range) {
                pushCandidate(br.range[0]);
                pushCandidate(br.range[1]);
            }
        }
    }
    // 4. Dense interior sampling for non-finite holes or sharp jumps (callbacks / piecewise conditions)
    const h = (b - a) / samples;
    let prevX = a + 1e-7 * (b - a);
    let prevY = Number.NaN;
    try {
        prevY = info.fn(prevX);
    }
    catch {
        prevY = Number.NaN;
    }
    const interiorYs = [];
    for (let i = 1; i < samples; i += 1) {
        if (i % 100 === 0)
            checkAborted(options.signal, op);
        const x = a + i * h;
        let y = Number.NaN;
        try {
            y = info.fn(x);
        }
        catch {
            y = Number.NaN;
        }
        if (Number.isFinite(y))
            interiorYs.push(y);
        else {
            isDefinedOnInterval = false;
            pushCandidate(x);
        }
        prevX = x;
        prevY = y;
    }
    // Detect jumps in piecewise or callbacks by comparing adjacent step slopes against median variation
    if (!info.ast || info.piecewise) {
        const diffs = [];
        const xsGrid = [];
        const ysGrid = [];
        for (let i = 1; i < samples; i += 1) {
            const x = a + i * h;
            let y = Number.NaN;
            try {
                y = info.fn(x);
            }
            catch {
                y = Number.NaN;
            }
            xsGrid.push(x);
            ysGrid.push(y);
            if (i > 1 && Number.isFinite(ysGrid[ysGrid.length - 1]) && Number.isFinite(ysGrid[ysGrid.length - 2])) {
                diffs.push(Math.abs(ysGrid[ysGrid.length - 1] - ysGrid[ysGrid.length - 2]));
            }
        }
        const sortedDiffs = [...diffs].sort((u, v) => u - v);
        const medDiff = sortedDiffs.length > 0 ? sortedDiffs[Math.floor(sortedDiffs.length * 0.5)] : 0;
        const spikeThresh = Math.max(0.05, medDiff * 15);
        for (let i = 1; i < ysGrid.length; i += 1) {
            const y0 = ysGrid[i - 1];
            const y1 = ysGrid[i];
            if (!Number.isFinite(y0) && Number.isFinite(y1)) {
                pushCandidate(0.5 * (xsGrid[i - 1] + xsGrid[i]));
            }
            else if (Number.isFinite(y0) && Number.isFinite(y1) && Math.abs(y1 - y0) > spikeThresh) {
                // Refine jump/pole location via bisection on max step gradient
                let lo = xsGrid[i - 1];
                let hi = xsGrid[i];
                for (let it = 0; it < 28; it += 1) {
                    const mid = 0.5 * (lo + hi);
                    const m1 = 0.5 * (lo + mid);
                    const m2 = 0.5 * (mid + hi);
                    let ym0 = Number.NaN;
                    let ymMid = Number.NaN;
                    let ymHi = Number.NaN;
                    try {
                        ym0 = info.fn(lo);
                    }
                    catch {
                        ym0 = Number.NaN;
                    }
                    try {
                        ymMid = info.fn(mid);
                    }
                    catch {
                        ymMid = Number.NaN;
                    }
                    try {
                        ymHi = info.fn(hi);
                    }
                    catch {
                        ymHi = Number.NaN;
                    }
                    void m1;
                    void m2;
                    const dLeft = !Number.isFinite(ym0) || !Number.isFinite(ymMid) ? Infinity : Math.abs(ymMid - ym0);
                    const dRight = !Number.isFinite(ymMid) || !Number.isFinite(ymHi) ? Infinity : Math.abs(ymHi - ymMid);
                    if (dLeft >= dRight)
                        hi = mid;
                    else
                        lo = mid;
                }
                pushCandidate(0.5 * (lo + hi));
            }
        }
    }
    void prevX;
    void prevY;
    void interiorYs;
    // Evaluate each candidate interior discontinuity using upgraded computeContinuity
    const discontinuities = [];
    candidatePoints.sort((p1, p2) => p1.at - p2.at);
    for (const cand of candidatePoints) {
        const cont = computeContinuity(target, { at: cand.at, tolerance: tol, variable: info.variable });
        if (!cont.continuous) {
            discontinuities.push({
                at: cand.at,
                exactAt: cand.exact,
                type: cont.discontinuityType === 'none' ? 'missing' : cont.discontinuityType,
                value: cont.value,
                leftLimit: cont.leftLimit,
                rightLimit: cont.rightLimit,
            });
        }
    }
    // Endpoint one-sided checks for closed endpoints
    let leftVal = null;
    let rightVal = null;
    try {
        const v = info.fn(a);
        leftVal = Number.isFinite(v) ? v : null;
    }
    catch {
        leftVal = null;
    }
    try {
        const v = info.fn(b);
        rightVal = Number.isFinite(v) ? v : null;
    }
    catch {
        rightVal = null;
    }
    const leftLimRes = computeLimit(target, {
        at: a,
        direction: 'right',
        tolerance: tol,
        variable: info.variable,
    });
    const rightLimRes = computeLimit(target, {
        at: b,
        direction: 'left',
        tolerance: tol,
        variable: info.variable,
    });
    if (leftClosed) {
        if (leftVal === null || leftLimRes.right === null || !Number.isFinite(leftLimRes.right) || Math.abs(leftVal - leftLimRes.right) > tol) {
            if (leftVal === null)
                isDefinedOnInterval = false;
            discontinuities.unshift({
                at: a,
                exactAt: safeEvalAstScalar({ kind: 'number', value: a }, info.variable, a),
                type: leftLimRes.right === Infinity || leftLimRes.right === -Infinity ? 'infinite' : leftVal === null ? 'missing' : 'jump',
                value: leftVal,
                leftLimit: null,
                rightLimit: leftLimRes.right,
            });
        }
    }
    if (rightClosed) {
        if (rightVal === null || rightLimRes.left === null || !Number.isFinite(rightLimRes.left) || Math.abs(rightVal - rightLimRes.left) > tol) {
            if (rightVal === null)
                isDefinedOnInterval = false;
            discontinuities.push({
                at: b,
                exactAt: safeEvalAstScalar({ kind: 'number', value: b }, info.variable, b),
                type: rightLimRes.left === Infinity || rightLimRes.left === -Infinity ? 'infinite' : rightVal === null ? 'missing' : 'jump',
                value: rightVal,
                leftLimit: rightLimRes.left,
                rightLimit: null,
            });
        }
    }
    // Build continuousIntervals by subtracting discrete discontinuity points from baseIntervals
    let continuousList = baseIntervals;
    if (discontinuities.length > 0) {
        const holes = discontinuities.map((d) => ({
            start: d.at,
            end: d.at,
            startOpen: false,
            endOpen: false,
        }));
        continuousList = subtractIntervals(baseIntervals, normalizeIntervals(holes, op));
    }
    const continuousIntervals = buildIntervalEntity(continuousList, {}, op);
    const continuous = isDefinedOnInterval && discontinuities.length === 0;
    return deepFreeze({
        kind: 'interval-continuity',
        continuous,
        range: [a, b],
        leftClosed,
        rightClosed,
        variable: info.variable,
        isDefinedOnInterval,
        discontinuities,
        continuousIntervals,
        leftEndpointValue: leftVal,
        rightEndpointValue: rightVal,
        leftEndpointRightLimit: leftLimRes.right,
        rightEndpointLeftLimit: rightLimRes.left,
        method,
    });
}
function bisectWitness(fn, lo0, hi0, tol, maxIter = 80) {
    let lo = lo0;
    let hi = hi0;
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
        if (Math.abs(fmid) <= tol || 0.5 * (hi - lo) <= tol * 0.1)
            return mid;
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
/**
 * Verify the Intermediate Value Theorem / Bolzano-Cauchy root-existence theorem
 * for f(x) = targetValue (or f(x) = rhs(x)) on closed interval [a, b].
 */
export function verifyIntermediateValue(target, options) {
    const op = 'verifyIntermediateValue';
    assertPlainObject(options, op);
    rejectUnknownKeys(options, ['range', 'targetValue', 'rhs', 'variable', 'samples', 'tolerance', 'maxWitnesses', 'signal'], op);
    checkAborted(options.signal, op);
    const [a, b] = validateRange(options.range, op);
    if (a >= b) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Interval must satisfy range[0] < range[1].');
    }
    const targetValue = options.targetValue !== undefined ? validateFinite(options.targetValue, op, 'targetValue') : 0;
    if (options.targetValue !== undefined && options.rhs !== undefined) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, op, 'Specify either "targetValue" or "rhs", not both.');
    }
    const tol = options.tolerance !== undefined ? validateFinite(options.tolerance, op, 'tolerance') : 1e-7;
    const samples = options.samples !== undefined ? Math.max(40, Math.round(validateFinite(options.samples, op, 'samples'))) : 240;
    const maxWitnesses = options.maxWitnesses !== undefined ? Math.max(1, Math.round(validateFinite(options.maxWitnesses, op, 'maxWitnesses'))) : 12;
    enforceLimit(samples, MAX_STEPS, op, 'samples');
    const variableOpt = options.variable !== undefined ? validateId(options.variable, op) : undefined;
    const fInfo = resolveTargetInfo(target, variableOpt, op);
    let diffTarget;
    let gFn;
    if (options.rhs !== undefined) {
        const rhsInfo = resolveTargetInfo(options.rhs, fInfo.variable, op);
        gFn = (x) => fInfo.fn(x) - rhsInfo.fn(x);
        if (fInfo.rawExpr && rhsInfo.rawExpr) {
            diffTarget = `(${fInfo.rawExpr}) - (${rhsInfo.rawExpr})`;
        }
        else {
            diffTarget = gFn;
        }
    }
    else {
        gFn = (x) => fInfo.fn(x) - targetValue;
        if (fInfo.rawExpr) {
            diffTarget = targetValue === 0 ? fInfo.rawExpr : `(${fInfo.rawExpr}) - (${targetValue})`;
        }
        else {
            diffTarget = gFn;
        }
    }
    // Verify continuity of g on [a, b]
    const continuity = computeIntervalContinuity(diffTarget, {
        range: [a, b],
        leftClosed: true,
        rightClosed: true,
        variable: fInfo.variable,
        samples,
        tolerance: Math.max(tol, 1e-5),
        signal: options.signal,
    });
    const evalSafe = (fn, x) => {
        try {
            const v = fn(x);
            return Number.isFinite(v) ? v : null;
        }
        catch {
            return null;
        }
    };
    const leftVal = evalSafe(fInfo.fn, a);
    const rightVal = evalSafe(fInfo.fn, b);
    const diffAtLeft = evalSafe(gFn, a);
    const diffAtRight = evalSafe(gFn, b);
    const continuousOnClosedInterval = continuity.continuous;
    const signChangeGuaranteed = continuousOnClosedInterval &&
        diffAtLeft !== null &&
        diffAtRight !== null &&
        diffAtLeft * diffAtRight <= 0;
    // Locate witness solutions inside continuous segments of [a, b]
    const witnesses = [];
    const residuals = [];
    const pushWitness = (c) => {
        const clean = Math.abs(c) < 1e-12 ? 0 : c;
        if (witnesses.some((w) => Math.abs(w - clean) <= 1e-6))
            return;
        if (witnesses.length >= maxWitnesses)
            return;
        const res = evalSafe(gFn, clean);
        if (res !== null && Math.abs(res) <= Math.max(tol * 100, 1e-4)) {
            witnesses.push(clean);
            residuals.push(Math.abs(res) < 1e-14 ? 0 : res);
        }
    };
    for (const iv of continuity.continuousIntervals.intervals) {
        if (witnesses.length >= maxWitnesses)
            break;
        const lo = iv.startOpen ? iv.start + 1e-7 * (iv.end - iv.start) : iv.start;
        const hi = iv.endOpen ? iv.end - 1e-7 * (iv.end - iv.start) : iv.end;
        if (hi <= lo)
            continue;
        const subSteps = Math.max(20, Math.round((samples * (hi - lo)) / (b - a)));
        const step = (hi - lo) / subSteps;
        let px = lo;
        let py = evalSafe(gFn, px);
        if (py !== null && Math.abs(py) <= tol)
            pushWitness(px);
        for (let i = 1; i <= subSteps; i += 1) {
            const cx = i === subSteps ? hi : lo + i * step;
            const cy = evalSafe(gFn, cx);
            if (cy !== null && Math.abs(cy) <= tol) {
                pushWitness(cx);
            }
            else if (py !== null && cy !== null && py * cy < 0) {
                const w = bisectWitness(gFn, px, cx, tol);
                if (w !== null)
                    pushWitness(w);
            }
            px = cx;
            py = cy;
        }
    }
    const holds = signChangeGuaranteed;
    const hasSolution = holds || witnesses.length > 0;
    let reason;
    if (!continuousOnClosedInterval) {
        reason = `Hàm không liên tục trên đoạn [${a}, ${b}] (${continuity.discontinuities.length} điểm gián đoạn), định lí Giá trị Trung gian (Bolzano-Cauchy) không áp dụng trực tiếp.`;
    }
    else if (holds) {
        reason = `Hàm liên tục trên [${a}, ${b}] và g(a)·g(b) ≤ 0, bảo đảm tồn tại ít nhất một nghiệm c ∈ [${a}, ${b}].`;
    }
    else {
        reason = `Hàm liên tục trên [${a}, ${b}] nhưng g(a) và g(b) cùng dấu (${diffAtLeft} và ${diffAtRight}), không thỏa giả thiết đổi dấu ở hai đầu mút.`;
    }
    return deepFreeze({
        kind: 'intermediate-value-theorem',
        holds,
        continuousOnClosedInterval,
        range: [a, b],
        targetValue,
        leftValue: leftVal,
        rightValue: rightVal,
        diffAtLeft,
        diffAtRight,
        signChangeGuaranteed,
        hasSolution,
        witnesses,
        residualAtWitnesses: residuals,
        continuity,
        reason,
    });
}
