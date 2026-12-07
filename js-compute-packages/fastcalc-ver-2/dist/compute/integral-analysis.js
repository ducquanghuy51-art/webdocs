import { createAccumulation, createFunction, } from '../core/factories.js';
import { FastCalcError, FASTCALC_ERROR_CODES } from '../errors/index.js';
import { gcdBigInt, kahanSum, lcmBigInt, ratAdd, ratDiv, ratEquals, ratMul, ratNeg, ratNormalize, ratParse, ratPow, ratSub, ratToNumber, } from '../internal/math/index.js';
import { compileExpression, evaluateAst, extractVariables, getCallArgs, makeCallNode, parseExpression, } from '../internal/parser/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertPlainObject, checkAborted, enforceLimit, rejectUnknownKeys, validateFinite, validateId, validateRange, } from '../internal/validation/index.js';
import { combineLikeAdditiveTerms, expandToPolyMap, formatAstExpr, formatAstLatex, polyCoeffsDiv, polyCoeffsMul, simplifyAstNode, trimPolyCoeffs, } from './algebra.js';
import { differentiateAstNode, polyCoeffsToAst, simplifyCalculusAst, } from './calculus-analysis.js';
import { algFromRat, algToExactScalar, NonAlgebraicSignal, splitEquationSides, substituteAstVar, toRationalPoly, } from './equations.js';
import { evaluateExact } from './exact.js';
import { resolveTargetInfo } from './general-functions.js';
import { transformTrig } from './trigonometry.js';
const RAT_ZERO = Object.freeze({ num: 0n, den: 1n });
const RAT_ONE = Object.freeze({ num: 1n, den: 1n });
const MAX_ANTIDERIV_DEPTH = 10;
const MAX_STEPS = 100_000;
function parsePoint2DInput(raw, operation, field = 'at') {
    if (Array.isArray(raw)) {
        if (raw.length !== 2) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, `Field "${field}" tuple must have length 2.`);
        }
        return [
            validateFinite(raw[0], operation, `${field}[0]`),
            validateFinite(raw[1], operation, `${field}[1]`),
        ];
    }
    assertPlainObject(raw, operation);
    rejectUnknownKeys(raw, ['x', 'y'], operation);
    const obj = raw;
    return [
        validateFinite(obj.x, operation, `${field}.x`),
        validateFinite(obj.y, operation, `${field}.y`),
    ];
}
// ============================================================================
// Internal Numeric Integration & RK4 Helpers (No Circular compute/index Import)
// ============================================================================
function simpsonIntegralLocal(fn, a, b, steps, signal, operation = 'computeIntegral') {
    if (a === b)
        return 0;
    const sign = a > b ? -1 : 1;
    const lo = Math.min(a, b);
    const hi = Math.max(a, b);
    const n = steps % 2 === 0 ? steps : steps + 1;
    const h = (hi - lo) / n;
    const yLo = fn(lo);
    const yHi = fn(hi);
    if (!Number.isFinite(yLo) || !Number.isFinite(yHi)) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, operation, `Integrand is non-finite at endpoint.`);
    }
    const terms = [yLo, yHi];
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
    return sign * ((kahanSum(terms) * h) / 3);
}
function solveScalarOdePointRk4(rhs, x0, y0, xEnd, steps = 200, operation = 'solveIntegralEquation') {
    if (xEnd === x0)
        return y0;
    const n = Math.max(20, Math.min(MAX_STEPS, steps));
    const h = (xEnd - x0) / n;
    let x = x0;
    let y = y0;
    for (let i = 0; i < n; i += 1) {
        const k1 = rhs(x, y);
        const k2 = rhs(x + 0.5 * h, y + 0.5 * h * k1);
        const k3 = rhs(x + 0.5 * h, y + 0.5 * h * k2);
        const k4 = rhs(x + h, y + h * k3);
        const yNext = y + (h / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
        if (!Number.isFinite(yNext)) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, operation, `ODE solution became non-finite near x = ${x}.`);
        }
        x = i + 1 === n ? xEnd : x0 + (i + 1) * h;
        y = yNext;
    }
    return y;
}
// ============================================================================
// AST & Exact Rational Helpers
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
function numToAstNode(v) {
    if (!Number.isFinite(v)) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'computeAntiderivative', 'Numeric value must be finite.');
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
function containsVar(node, variable) {
    return extractVariables(node).includes(variable);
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
            return (b.kind === 'binary' &&
                a.op === b.op &&
                astEquals(a.left, b.left) &&
                astEquals(a.right, b.right));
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
function absCallAst(arg) {
    if (arg.kind === 'call' && arg.name === 'abs')
        return arg;
    return { kind: 'call', name: 'abs', arg };
}
function lnAbsAst(arg) {
    // For clearly positive expressions like x^2 + 1 or exp(u), drop abs
    const s = simplifyCalculusAst(arg);
    if (isGuaranteedPositiveAst(s)) {
        return { kind: 'call', name: 'ln', arg: s };
    }
    return { kind: 'call', name: 'ln', arg: absCallAst(s) };
}
function isGuaranteedPositiveAst(node) {
    if (node.kind === 'number')
        return node.value > 0;
    if (node.kind === 'call' && node.name === 'exp')
        return true;
    if (node.kind === 'binary' && node.op === '^') {
        const r = tryNodeRat(node.right);
        if (r && r.den === 1n && r.num > 0n && r.num % 2n === 0n)
            return true;
        if (node.left.kind === 'ident' && (node.left.name === 'e' || node.left.name === 'E'))
            return true;
    }
    if (node.kind === 'binary' && node.op === '+') {
        const lr = tryNodeRat(node.left);
        const rr = tryNodeRat(node.right);
        if (lr && lr.num > 0n && isGuaranteedPositiveAst(node.right))
            return true;
        if (rr && rr.num > 0n && isGuaranteedPositiveAst(node.left))
            return true;
        if (isGuaranteedPositiveAst(node.left) && isGuaranteedPositiveAst(node.right))
            return true;
    }
    return false;
}
/** Match a*x + b where a, b are constant AST nodes wrt `variable`. Returns null if non-linear. */
function matchAffineAst(node, variable) {
    const s = simplifyCalculusAst(node);
    if (!containsVar(s, variable)) {
        return { a: { kind: 'number', value: 0 }, b: s };
    }
    if (s.kind === 'ident' && s.name === variable) {
        return { a: { kind: 'number', value: 1 }, b: { kind: 'number', value: 0 } };
    }
    if (s.kind === 'unary') {
        const inner = matchAffineAst(s.arg, variable);
        if (!inner)
            return null;
        return s.op === '-'
            ? { a: negAst(inner.a), b: negAst(inner.b) }
            : inner;
    }
    if (s.kind === 'binary') {
        if (s.op === '+' || s.op === '-') {
            const l = matchAffineAst(s.left, variable);
            const r = matchAffineAst(s.right, variable);
            if (!l || !r)
                return null;
            return s.op === '+'
                ? { a: addAst(l.a, r.a), b: addAst(l.b, r.b) }
                : { a: subAst(l.a, r.a), b: subAst(l.b, r.b) };
        }
        if (s.op === '*') {
            if (!containsVar(s.left, variable)) {
                const r = matchAffineAst(s.right, variable);
                return r ? { a: mulAst(s.left, r.a), b: mulAst(s.left, r.b) } : null;
            }
            if (!containsVar(s.right, variable)) {
                const l = matchAffineAst(s.left, variable);
                return l ? { a: mulAst(s.right, l.a), b: mulAst(s.right, l.b) } : null;
            }
            return null;
        }
        if (s.op === '/' && !containsVar(s.right, variable)) {
            const l = matchAffineAst(s.left, variable);
            return l ? { a: divAst(l.a, s.right), b: divAst(l.b, s.right) } : null;
        }
    }
    return null;
}
function isZeroAst(node) {
    const r = tryNodeRat(simplifyCalculusAst(node));
    return r !== null && r.num === 0n;
}
function isOneAst(node) {
    const r = tryNodeRat(simplifyCalculusAst(node));
    return r !== null && r.num === 1n && r.den === 1n;
}
function splitConstFactor(node, variable) {
    const s = simplifyCalculusAst(node);
    if (!containsVar(s, variable)) {
        return { constPart: s, varPart: { kind: 'number', value: 1 } };
    }
    if (s.kind === 'unary' && s.op === '-') {
        const inner = splitConstFactor(s.arg, variable);
        return { constPart: negAst(inner.constPart), varPart: inner.varPart };
    }
    if (s.kind === 'binary' && s.op === '*') {
        const l = splitConstFactor(s.left, variable);
        const r = splitConstFactor(s.right, variable);
        return {
            constPart: mulAst(l.constPart, r.constPart),
            varPart: mulAst(l.varPart, r.varPart),
        };
    }
    if (s.kind === 'binary' && s.op === '/') {
        const l = splitConstFactor(s.left, variable);
        if (!containsVar(s.right, variable)) {
            return {
                constPart: divAst(l.constPart, s.right),
                varPart: l.varPart,
            };
        }
        return {
            constPart: l.constPart,
            varPart: divAst(l.varPart, s.right),
        };
    }
    return { constPart: { kind: 'number', value: 1 }, varPart: s };
}
function isSimplePolyAst(node, variable) {
    try {
        const rp = toRationalPoly(node, variable, 'computeAntiderivative');
        if (rp.den.length === 1) {
            const den0 = rp.den[0];
            return trimPolyCoeffs(rp.num.map((c) => ratDiv(c, den0)));
        }
    }
    catch (err) {
        if (err instanceof NonAlgebraicSignal)
            return null;
        throw err;
    }
    return null;
}
// ============================================================================
// Rational Polynomial Partial Fractions Integration over Q[x]
// ============================================================================
function evalPolyRat(coeffs, x) {
    let acc = RAT_ZERO;
    for (let i = coeffs.length - 1; i >= 0; i -= 1) {
        acc = ratAdd(ratMul(acc, x), coeffs[i]);
    }
    return acc;
}
function positiveDivisorsSmall(nAbs) {
    if (nAbs === 0n)
        return [1n];
    if (nAbs > 100000000n)
        return [1n];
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
function exactIntSqrt(n) {
    if (n < 0n)
        return null;
    if (n === 0n)
        return 0n;
    let x = n;
    let y = (x + 1n) >> 1n;
    while (y < x) {
        x = y;
        y = (x + n / x) >> 1n;
    }
    return x * x === n ? x : null;
}
function sqrtRatExact(r) {
    const n = ratNormalize(r.num, r.den);
    if (n.num < 0n)
        return null;
    const sn = exactIntSqrt(n.num);
    const sd = exactIntSqrt(n.den);
    if (sn !== null && sd !== null)
        return ratNormalize(sn, sd);
    return null;
}
function sqrtPositiveRatToAst(r) {
    const n = ratNormalize(r.num, r.den);
    const sq = sqrtRatExact(n);
    if (sq)
        return ratToAstNode(sq);
    return { kind: 'call', name: 'sqrt', arg: ratToAstNode(n) };
}
function factorMonicDenominatorQ(monicQ) {
    let working = [...monicQ];
    const linearMap = new Map();
    const recordLinear = (root) => {
        const nr = ratNormalize(root.num, root.den);
        const key = `${nr.num}/${nr.den}`;
        const prev = linearMap.get(key);
        if (prev)
            prev.mult += 1;
        else
            linearMap.set(key, { root: nr, mult: 1 });
    };
    while (working.length > 1 && working[0].num === 0n) {
        recordLinear(RAT_ZERO);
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
                if (working.length <= 1)
                    break;
                if (gcdBigInt(p, q) !== 1n)
                    continue;
                for (const sgn of [1n, -1n]) {
                    const cand = ratNormalize(sgn * p, q);
                    while (working.length > 1 && evalPolyRat(working, cand).num === 0n) {
                        recordLinear(cand);
                        working = [...polyCoeffsDiv(working, [ratNeg(cand), RAT_ONE], 'computeAntiderivative').quotient];
                    }
                }
            }
            if (working.length <= 1)
                break;
        }
    }
    const out = [];
    for (const entry of linearMap.values()) {
        out.push({ kind: 'linear', root: entry.root, mult: entry.mult });
    }
    const remDeg = working.length - 1;
    if (remDeg === 0) {
        return out;
    }
    if (remDeg === 1) {
        const root = ratNeg(ratDiv(working[0], working[1]));
        out.push({ kind: 'linear', root, mult: 1 });
        return out;
    }
    if (remDeg === 2) {
        const q = ratDiv(working[0], working[2]);
        const p = ratDiv(working[1], working[2]);
        out.push({ kind: 'quadratic', p, q, mult: 1 });
        return out;
    }
    // Handle repeated quadratic or biquadratic (x^2 + p x + q)^2 or x^4 + a x^2 + b
    if (remDeg === 4 && working[1].num === 0n && working[3].num === 0n) {
        const b = ratDiv(working[0], working[4]);
        const a = ratDiv(working[2], working[4]);
        // t^2 + a t + b = 0 -> disc = a^2 - 4b
        const disc = ratSub(ratMul(a, a), ratMul({ num: 4n, den: 1n }, b));
        const sqDisc = sqrtRatExact(disc);
        if (sqDisc) {
            const t1 = ratDiv(ratSub(ratNeg(a), sqDisc), { num: 2n, den: 1n });
            const t2 = ratDiv(ratAdd(ratNeg(a), sqDisc), { num: 2n, den: 1n });
            const p1 = RAT_ZERO;
            const q1 = ratNeg(t1);
            const q2 = ratNeg(t2);
            if (ratEquals(q1, q2)) {
                out.push({ kind: 'quadratic', p: p1, q: q1, mult: 2 });
            }
            else {
                out.push({ kind: 'quadratic', p: p1, q: q1, mult: 1 });
                out.push({ kind: 'quadratic', p: p1, q: q2, mult: 1 });
            }
            return out;
        }
    }
    // Check exact square of irreducible quadratic: Q = (x^2 + p x + q)^2 (degree 4)
    if (remDeg === 4) {
        const mon = working.map((c) => ratDiv(c, working[4]));
        const p = ratDiv(mon[3], { num: 2n, den: 1n });
        const q = ratDiv(ratSub(mon[2], ratMul(p, p)), { num: 2n, den: 1n });
        const sqPoly = [q, p, RAT_ONE];
        const prod = polyCoeffsMul(sqPoly, sqPoly);
        if (prod.length === 5 && prod.every((c, i) => ratEquals(c, mon[i]))) {
            out.push({ kind: 'quadratic', p, q, mult: 2 });
            return out;
        }
    }
    return null;
}
function solveLinearSystemRatMatrix(A, b) {
    const n = b.length;
    const aug = A.map((row, i) => [...row, b[i]]);
    for (let col = 0; col < n; col += 1) {
        let pivot = -1;
        for (let r = col; r < n; r += 1) {
            if (aug[r][col].num !== 0n) {
                pivot = r;
                break;
            }
        }
        if (pivot === -1)
            return null;
        if (pivot !== col) {
            const tmp = aug[col];
            aug[col] = aug[pivot];
            aug[pivot] = tmp;
        }
        const pivVal = aug[col][col];
        for (let c = col; c <= n; c += 1) {
            aug[col][c] = ratDiv(aug[col][c], pivVal);
        }
        for (let r = 0; r < n; r += 1) {
            if (r === col)
                continue;
            const factor = aug[r][col];
            if (factor.num === 0n)
                continue;
            for (let c = col; c <= n; c += 1) {
                aug[r][c] = ratSub(aug[r][c], ratMul(factor, aug[col][c]));
            }
        }
    }
    return aug.map((row) => row[n]);
}
function factorCoeffsPow(factor, power) {
    const baseCoeffs = factor.kind === 'linear' ? [ratNeg(factor.root), RAT_ONE] : [factor.q, factor.p, RAT_ONE];
    let acc = [RAT_ONE];
    for (let k = 0; k < power; k += 1) {
        acc = polyCoeffsMul(acc, baseCoeffs);
    }
    return acc;
}
function integrateLinearPartialFraction(coeff, root, k, variable) {
    const inner = polyCoeffsToAst([ratNeg(root), RAT_ONE], variable);
    if (k === 1) {
        return mulAst(ratToAstNode(coeff), lnAbsAst(inner));
    }
    // ∫ coeff / (x - r)^k dx = -coeff / ((k - 1) * (x - r)^(k - 1))
    const scale = ratDiv(ratNeg(coeff), { num: BigInt(k - 1), den: 1n });
    const powDen = k - 1 === 1
        ? inner
        : { kind: 'binary', op: '^', left: inner, right: { kind: 'number', value: k - 1 } };
    return divAst(ratToAstNode(scale), powDen);
}
function integrateQuadraticPartialFraction(B, C, p, q, k, variable) {
    const quadAst = polyCoeffsToAst([q, p, RAT_ONE], variable);
    // Discriminant of x^2 + p x + q is disc = p^2 - 4q
    const disc = ratSub(ratMul(p, p), ratMul({ num: 4n, den: 1n }, q));
    const two = { num: 2n, den: 1n };
    if (k === 1) {
        const terms = [];
        // (B/2) * ln|x^2 + p x + q|
        if (B.num !== 0n) {
            const halfB = ratDiv(B, two);
            terms.push(mulAst(ratToAstNode(halfB), lnAbsAst(quadAst)));
        }
        // Remainder: R / (x^2 + p x + q) where R = C - B*p/2
        const remConst = ratSub(C, ratDiv(ratMul(B, p), two));
        if (remConst.num !== 0n) {
            const twoXPlusP = polyCoeffsToAst([p, two], variable);
            if (disc.num < 0n) {
                // Irreducible: ∫ R / ((x + p/2)^2 + (4q - p^2)/4) dx = (2R / sqrt(4q - p^2)) * atan((2x+p)/sqrt(4q - p^2))
                const negDisc = ratNeg(disc); // 4q - p^2 > 0
                const sqrtNegDisc = sqrtPositiveRatToAst(negDisc);
                const factor = divAst(ratToAstNode(ratMul(two, remConst)), sqrtNegDisc);
                const atanArg = divAst(twoXPlusP, sqrtNegDisc);
                terms.push(mulAst(factor, { kind: 'call', name: 'atan', arg: atanArg }));
            }
            else if (disc.num === 0n) {
                // x^2 + p x + q = (x + p/2)^2
                const halfP = ratDiv(p, two);
                const lin = polyCoeffsToAst([halfP, RAT_ONE], variable);
                terms.push(divAst(ratToAstNode(ratNeg(remConst)), lin));
            }
            else {
                // Real irrational roots: ∫ R / (x^2 + p x + q) dx = (R / sqrt(disc)) * ln|(2x + p - sqrt(disc)) / (2x + p + sqrt(disc))|
                const sqD = sqrtPositiveRatToAst(disc);
                const numRatio = subAst(twoXPlusP, sqD);
                const denRatio = addAst(twoXPlusP, sqD);
                terms.push(mulAst(divAst(ratToAstNode(remConst), sqD), lnAbsAst(divAst(numRatio, denRatio))));
            }
        }
        if (terms.length === 0)
            return { kind: 'number', value: 0 };
        return terms.reduce((acc, t) => addAst(acc, t));
    }
    // k >= 2 (completed square u = x + p/2, u^2 + a2 = x^2 + p x + q, a2 = q - p^2/4)
    const a2 = ratSub(q, ratDiv(ratMul(p, p), { num: 4n, den: 1n }));
    const terms = [];
    if (B.num !== 0n) {
        // ∫ B*(x + p/2) / (x^2+px+q)^k dx = -B / (2*(k-1)*(x^2+px+q)^(k-1))
        const scale = ratDiv(ratNeg(B), { num: BigInt(2 * (k - 1)), den: 1n });
        const denPow = k - 1 === 1
            ? quadAst
            : { kind: 'binary', op: '^', left: quadAst, right: { kind: 'number', value: k - 1 } };
        terms.push(divAst(ratToAstNode(scale), denPow));
    }
    const remConst = ratSub(C, ratDiv(ratMul(B, p), two));
    if (remConst.num !== 0n && a2.num !== 0n) {
        // Recursive reduction for I_k = ∫ 1 / (u^2 + a2)^k dx
        const uAst = polyCoeffsToAst([ratDiv(p, two), RAT_ONE], variable);
        let prevIk = integrateQuadraticPartialFraction(RAT_ZERO, RAT_ONE, p, q, 1, variable);
        for (let j = 2; j <= k; j += 1) {
            const denomCoeff = ratMul({ num: BigInt(2 * (j - 1)), den: 1n }, a2);
            const quadPowJ = j - 1 === 1
                ? quadAst
                : { kind: 'binary', op: '^', left: quadAst, right: { kind: 'number', value: j - 1 } };
            const term1 = divAst(uAst, mulAst(ratToAstNode(denomCoeff), quadPowJ));
            const recCoeff = ratDiv({ num: BigInt(2 * j - 3), den: 1n }, ratMul({ num: BigInt(2 * (j - 1)), den: 1n }, a2));
            prevIk = addAst(term1, mulAst(ratToAstNode(recCoeff), prevIk));
        }
        terms.push(mulAst(ratToAstNode(remConst), prevIk));
    }
    if (terms.length === 0)
        return { kind: 'number', value: 0 };
    return terms.reduce((acc, t) => addAst(acc, t));
}
function tryRationalAntiderivativeAst(node, variable) {
    try {
        const rp = toRationalPoly(node, variable, 'computeAntiderivative');
        if (rp.num.length === 0)
            return { kind: 'number', value: 0 };
        const leadQ = rp.den[rp.den.length - 1];
        const monicQ = rp.den.map((c) => ratDiv(c, leadQ));
        const scaledP = rp.num.map((c) => ratDiv(c, leadQ));
        const { quotient, remainder } = polyCoeffsDiv(scaledP, monicQ, 'computeAntiderivative');
        const parts = [];
        if (quotient.length > 0) {
            const antiPoly = [RAT_ZERO];
            for (let i = 0; i < quotient.length; i += 1) {
                antiPoly.push(ratDiv(quotient[i], { num: BigInt(i + 1), den: 1n }));
            }
            parts.push(polyCoeffsToAst(antiPoly, variable));
        }
        const rem = trimPolyCoeffs(remainder);
        if (rem.length > 0) {
            const factors = factorMonicDenominatorQ(monicQ);
            if (!factors)
                return null;
            // Single factor shortcut
            if (factors.length === 1) {
                const f0 = factors[0];
                if (f0.kind === 'linear' && f0.mult === 1) {
                    parts.push(integrateLinearPartialFraction(rem[0], f0.root, 1, variable));
                }
                else if (f0.kind === 'quadratic' && f0.mult === 1) {
                    const C = rem[0] ?? RAT_ZERO;
                    const B = rem[1] ?? RAT_ZERO;
                    parts.push(integrateQuadraticPartialFraction(B, C, f0.p, f0.q, 1, variable));
                }
                else {
                    // Solve linear system for general multi-term partial fractions
                    const degQ = monicQ.length - 1;
                    const basisPolys = [];
                    const basisMeta = [];
                    for (const f of factors) {
                        for (let k = 1; k <= f.mult; k += 1) {
                            const fPow = factorCoeffsPow(f, k);
                            const cof = polyCoeffsDiv(monicQ, fPow, 'computeAntiderivative').quotient;
                            if (f.kind === 'linear') {
                                basisPolys.push(cof);
                                basisMeta.push({ kind: 'linear', root: f.root, k });
                            }
                            else {
                                basisPolys.push(polyCoeffsMul([RAT_ZERO, RAT_ONE], cof)); // x * cof
                                basisMeta.push({ kind: 'quadB', p: f.p, q: f.q, k });
                                basisPolys.push(cof);
                                basisMeta.push({ kind: 'quadC', p: f.p, q: f.q, k });
                            }
                        }
                    }
                    if (basisPolys.length !== degQ)
                        return null;
                    const matrix = Array.from({ length: degQ }, () => Array.from({ length: degQ }, () => RAT_ZERO));
                    for (let col = 0; col < degQ; col += 1) {
                        const poly = basisPolys[col];
                        for (let row = 0; row < degQ; row += 1) {
                            matrix[row][col] = poly[row] ?? RAT_ZERO;
                        }
                    }
                    const rhsVec = Array.from({ length: degQ }, (_, i) => rem[i] ?? RAT_ZERO);
                    const solved = solveLinearSystemRatMatrix(matrix, rhsVec);
                    if (!solved)
                        return null;
                    for (let i = 0; i < basisMeta.length; i += 1) {
                        const meta = basisMeta[i];
                        const val = solved[i];
                        if (meta.kind === 'linear') {
                            if (val.num !== 0n) {
                                parts.push(integrateLinearPartialFraction(val, meta.root, meta.k, variable));
                            }
                        }
                        else if (meta.kind === 'quadB') {
                            const cVal = solved[i + 1];
                            if (val.num !== 0n || cVal.num !== 0n) {
                                parts.push(integrateQuadraticPartialFraction(val, cVal, meta.p, meta.q, meta.k, variable));
                            }
                            i += 1;
                        }
                    }
                }
            }
            else {
                const degQ = monicQ.length - 1;
                const basisPolys = [];
                const basisMeta = [];
                for (const f of factors) {
                    for (let k = 1; k <= f.mult; k += 1) {
                        const fPow = factorCoeffsPow(f, k);
                        const cof = polyCoeffsDiv(monicQ, fPow, 'computeAntiderivative').quotient;
                        if (f.kind === 'linear') {
                            basisPolys.push(cof);
                            basisMeta.push({ kind: 'linear', root: f.root, k });
                        }
                        else {
                            basisPolys.push(polyCoeffsMul([RAT_ZERO, RAT_ONE], cof));
                            basisMeta.push({ kind: 'quadB', p: f.p, q: f.q, k });
                            basisPolys.push(cof);
                            basisMeta.push({ kind: 'quadC', p: f.p, q: f.q, k });
                        }
                    }
                }
                if (basisPolys.length !== degQ)
                    return null;
                const matrix = Array.from({ length: degQ }, () => Array.from({ length: degQ }, () => RAT_ZERO));
                for (let col = 0; col < degQ; col += 1) {
                    const poly = basisPolys[col];
                    for (let row = 0; row < degQ; row += 1) {
                        matrix[row][col] = poly[row] ?? RAT_ZERO;
                    }
                }
                const rhsVec = Array.from({ length: degQ }, (_, i) => rem[i] ?? RAT_ZERO);
                const solved = solveLinearSystemRatMatrix(matrix, rhsVec);
                if (!solved)
                    return null;
                for (let i = 0; i < basisMeta.length; i += 1) {
                    const meta = basisMeta[i];
                    const val = solved[i];
                    if (meta.kind === 'linear') {
                        if (val.num !== 0n) {
                            parts.push(integrateLinearPartialFraction(val, meta.root, meta.k, variable));
                        }
                    }
                    else if (meta.kind === 'quadB') {
                        const cVal = solved[i + 1];
                        if (val.num !== 0n || cVal.num !== 0n) {
                            parts.push(integrateQuadraticPartialFraction(val, cVal, meta.p, meta.q, meta.k, variable));
                        }
                        i += 1;
                    }
                }
            }
        }
        if (parts.length === 0)
            return { kind: 'number', value: 0 };
        return simplifyCalculusAst(parts.reduce((acc, p) => addAst(acc, p)));
    }
    catch (err) {
        if (err instanceof NonAlgebraicSignal)
            return null;
        throw err;
    }
}
// ============================================================================
// Verification Helper: F'(x) == f(x) numerically across safe sample points
// ============================================================================
function findSafeInteriorSamples(fn, antiFn, count = 4) {
    const candidates = [];
    for (let i = -45; i <= 45; i += 1) {
        const x = i * 0.13 + 0.17;
        try {
            const fx = fn(x);
            const ax = antiFn(x);
            const axp = antiFn(x + 1e-4);
            const axm = antiFn(x - 1e-4);
            if (Number.isFinite(fx) &&
                Number.isFinite(ax) &&
                Number.isFinite(axp) &&
                Number.isFinite(axm) &&
                Math.abs(fx) < 1e6 &&
                Math.abs(ax) < 1e6) {
                candidates.push(x);
            }
        }
        catch {
            // skip out-of-domain point
        }
    }
    if (candidates.length <= count)
        return candidates;
    const picked = [];
    for (let k = 0; k < count; k += 1) {
        const idx = Math.floor(((k + 0.5) * candidates.length) / count);
        picked.push(candidates[idx]);
    }
    return picked;
}
function verifyAntiderivativeNumerically(integrandAst, antiderivAst, variable) {
    try {
        const fExpr = formatAstExpr(integrandAst);
        const aExpr = formatAstExpr(antiderivAst);
        const fCompiled = compileExpression(fExpr);
        const aCompiled = compileExpression(aExpr);
        const fn = (x) => fCompiled({ [variable]: x });
        const antiFn = (x) => aCompiled({ [variable]: x });
        const samples = findSafeInteriorSamples(fn, antiFn, 4);
        if (samples.length < 2)
            return true; // Narrow/untested domain; skip failing
        const h = 1e-5;
        let passed = 0;
        for (const x of samples) {
            const fVal = fn(x);
            const f1 = antiFn(x + h);
            const f2 = antiFn(x - h);
            const f3 = antiFn(x + 2 * h);
            const f4 = antiFn(x - 2 * h);
            if (!Number.isFinite(f1) || !Number.isFinite(f2) || !Number.isFinite(f3) || !Number.isFinite(f4)) {
                continue;
            }
            const derivEst = (-f3 + 8 * f1 - 8 * f2 + f4) / (12 * h);
            const tol = 5e-4 * Math.max(1, Math.abs(fVal));
            if (Math.abs(derivEst - fVal) <= tol) {
                passed += 1;
            }
            else {
                return false;
            }
        }
        return passed >= 1;
    }
    catch {
        return false;
    }
}
// ============================================================================
// Core Symbolic Integration Rules
// ============================================================================
function substituteAstSubexpr(node, targetSub, replacement) {
    if (astEquals(node, targetSub))
        return replacement;
    switch (node.kind) {
        case 'number':
        case 'ident':
            return node;
        case 'unary':
            return { kind: 'unary', op: node.op, arg: substituteAstSubexpr(node.arg, targetSub, replacement) };
        case 'call':
            return makeCallNode(node.name, getCallArgs(node).map((a) => substituteAstSubexpr(a, targetSub, replacement)));
        case 'binary':
            return {
                kind: 'binary',
                op: node.op,
                left: substituteAstSubexpr(node.left, targetSub, replacement),
                right: substituteAstSubexpr(node.right, targetSub, replacement),
            };
    }
}
function collectCandidateSubstitutions(node, variable) {
    const seen = new Set();
    const out = [];
    const push = (cand) => {
        const s = simplifyCalculusAst(cand);
        if (!containsVar(s, variable))
            return;
        if (s.kind === 'ident' && s.name === variable)
            return;
        const key = formatAstExpr(s);
        if (!seen.has(key)) {
            seen.add(key);
            out.push(s);
        }
    };
    const visit = (n) => {
        if (n.kind === 'unary') {
            visit(n.arg);
            return;
        }
        if (n.kind === 'call') {
            push(n);
            for (const a of getCallArgs(n)) {
                push(a);
                visit(a);
            }
            return;
        }
        if (n.kind === 'binary') {
            if (n.op === '^') {
                push(n.left);
                push(n.right);
            }
            else if (n.op === '/') {
                push(n.right);
            }
            visit(n.left);
            visit(n.right);
        }
    };
    visit(node);
    return out;
}
function tryCancelQuotientRatio(num, den, variable) {
    try {
        const numP = toRationalPoly(num, variable, 'computeAntiderivative');
        const denP = toRationalPoly(den, variable, 'computeAntiderivative');
        if (denP.den.length === 1 && numP.den.length === 1 && denP.num.length > 0) {
            const { quotient, remainder } = polyCoeffsDiv(numP.num, denP.num, 'computeAntiderivative');
            if (trimPolyCoeffs(remainder).length === 0) {
                const scale = ratDiv(denP.den[0], numP.den[0]);
                return polyCoeffsToAst(quotient.map((c) => ratMul(c, scale)), variable);
            }
        }
    }
    catch (err) {
        if (!(err instanceof NonAlgebraicSignal))
            throw err;
    }
    // Multiplicative factor cancellation when expression contains non-polynomial atoms
    const numFactors = [];
    const denFactors = [];
    const collectProd = (n, target, signRef) => {
        if (n.kind === 'unary' && n.op === '-') {
            signRef.neg = !signRef.neg;
            collectProd(n.arg, target, signRef);
            return;
        }
        if (n.kind === 'binary' && n.op === '*') {
            collectProd(n.left, target, signRef);
            collectProd(n.right, target, signRef);
            return;
        }
        if (n.kind === 'binary' && n.op === '/') {
            collectProd(n.left, target, signRef);
            const subSign = { neg: false };
            collectProd(n.right, target === numFactors ? denFactors : numFactors, subSign);
            if (subSign.neg)
                signRef.neg = !signRef.neg;
            return;
        }
        target.push(n);
    };
    const signRef = { neg: false };
    collectProd(num, numFactors, signRef);
    collectProd(den, denFactors, signRef);
    // Cancel identical factors between numFactors and denFactors
    const usedDen = new Set();
    const keptNum = [];
    for (const nf of numFactors) {
        let matched = false;
        for (let j = 0; j < denFactors.length; j += 1) {
            if (usedDen.has(j))
                continue;
            if (astEquals(nf, denFactors[j])) {
                usedDen.add(j);
                matched = true;
                break;
            }
        }
        if (!matched)
            keptNum.push(nf);
    }
    const keptDen = denFactors.filter((_, j) => !usedDen.has(j));
    // Separate out variable-free factors from variable-dependent factors
    const varNumFactors = [];
    const freeNumFactors = [];
    for (const nf of keptNum) {
        if (containsVar(nf, variable))
            varNumFactors.push(nf);
        else
            freeNumFactors.push(nf);
    }
    const varDenFactors = [];
    const freeDenFactors = [];
    for (const df of keptDen) {
        if (containsVar(df, variable))
            varDenFactors.push(df);
        else
            freeDenFactors.push(df);
    }
    let remVarNum = varNumFactors.length === 0 ? { kind: 'number', value: 1 } : varNumFactors.reduce((a, b) => mulAst(a, b));
    const remVarDen = varDenFactors.length === 0 ? { kind: 'number', value: 1 } : varDenFactors.reduce((a, b) => mulAst(a, b));
    if (signRef.neg)
        remVarNum = negAst(remVarNum);
    const freeNum = freeNumFactors.length === 0 ? { kind: 'number', value: 1 } : freeNumFactors.reduce((a, b) => mulAst(a, b));
    const freeDen = freeDenFactors.length === 0 ? { kind: 'number', value: 1 } : freeDenFactors.reduce((a, b) => mulAst(a, b));
    const freePart = simplifyCalculusAst(divAst(freeNum, freeDen));
    const varQuot = simplifyCalculusAst(divAst(remVarNum, remVarDen));
    if (!containsVar(varQuot, variable)) {
        return simplifyCalculusAst(mulAst(varQuot, freePart));
    }
    try {
        const nP = toRationalPoly(remVarNum, variable, 'computeAntiderivative');
        const dP = toRationalPoly(remVarDen, variable, 'computeAntiderivative');
        if (nP.den.length === 1 && dP.den.length === 1 && dP.num.length > 0) {
            const { quotient, remainder } = polyCoeffsDiv(nP.num, dP.num, 'computeAntiderivative');
            if (trimPolyCoeffs(remainder).length === 0) {
                const scale = ratDiv(dP.den[0], nP.den[0]);
                const qAst = polyCoeffsToAst(quotient.map((c) => ratMul(c, scale)), variable);
                if (!containsVar(qAst, variable)) {
                    return simplifyCalculusAst(mulAst(qAst, freePart));
                }
            }
        }
    }
    catch (err) {
        if (!(err instanceof NonAlgebraicSignal))
            throw err;
    }
    return null;
}
function tryIntegrationByParts(node, variable, depth) {
    if (depth >= MAX_ANTIDERIV_DEPTH)
        return null;
    const s = simplifyCalculusAst(node);
    // Direct log / inverse-trig: 1 * ln(ax+b), atan(ax+b), asin(ax+b), acos(ax+b)
    const checkSingleIbp = (pCoeffs, factor) => {
        // 1) P(x) * exp(ax+b) / c^(ax+b) / sin(ax+b) / cos(ax+b) via Tabular IBP
        if ((factor.kind === 'call' && (factor.name === 'exp' || factor.name === 'sin' || factor.name === 'cos')) ||
            (factor.kind === 'binary' && factor.op === '^' && !containsVar(factor.left, variable))) {
            let curPoly = pCoeffs;
            let curE = factor;
            let acc = { kind: 'number', value: 0 };
            let sign = 1;
            for (let k = 0; k < pCoeffs.length; k += 1) {
                if (!curE)
                    return null;
                const nextE = integrateAstCore(curE, variable, depth + 1);
                if (!nextE)
                    return null;
                const pNode = polyCoeffsToAst(curPoly, variable);
                const term = mulAst(pNode, nextE);
                acc = sign === 1 ? addAst(acc, term) : subAst(acc, term);
                sign = -sign;
                curE = nextE;
                const derivPoly = [];
                for (let i = 1; i < curPoly.length; i += 1) {
                    derivPoly.push(ratMul(curPoly[i], { num: BigInt(i), den: 1n }));
                }
                curPoly = trimPolyCoeffs(derivPoly);
                if (curPoly.length === 0)
                    break;
            }
            return simplifyCalculusAst(acc);
        }
        // 2) P(x) * ln(ax+b) or P(x) * atan(ax+b) or P(x) * asin(ax+b) or P(x) * acos(ax+b)
        if (factor.kind === 'call' &&
            (factor.name === 'ln' || factor.name === 'atan' || factor.name === 'asin' || factor.name === 'acos')) {
            const aff = matchAffineAst(factor.arg, variable);
            if (aff && !isZeroAst(aff.a)) {
                const antiPoly = [RAT_ZERO];
                for (let i = 0; i < pCoeffs.length; i += 1) {
                    antiPoly.push(ratDiv(pCoeffs[i], { num: BigInt(i + 1), den: 1n }));
                }
                const vNode = polyCoeffsToAst(antiPoly, variable);
                const du = simplifyCalculusAst(differentiateAstNode(factor, variable));
                const remIntegrand = simplifyCalculusAst(mulAst(vNode, du));
                const intRem = integrateAstCore(remIntegrand, variable, depth + 1);
                if (intRem) {
                    return simplifyCalculusAst(subAst(mulAst(factor, vNode), intRem));
                }
            }
        }
        return null;
    };
    if (s.kind === 'call') {
        const res = checkSingleIbp([RAT_ONE], s);
        if (res)
            return res;
    }
    if (s.kind === 'binary' && s.op === '*') {
        const lp = isSimplePolyAst(s.left, variable);
        if (lp && lp.length > 0) {
            const res = checkSingleIbp(lp, s.right);
            if (res)
                return res;
        }
        const rp = isSimplePolyAst(s.right, variable);
        if (rp && rp.length > 0) {
            const res = checkSingleIbp(rp, s.left);
            if (res)
                return res;
        }
        // Cyclic: exp(a*x + b) * sin(c*x + d) or cos(c*x + d)
        const tryExpTrig = (expNode, trigNode) => {
            let expArg = null;
            if (expNode.kind === 'call' && expNode.name === 'exp') {
                expArg = expNode.arg;
            }
            else if (expNode.kind === 'binary' &&
                expNode.op === '^' &&
                expNode.left.kind === 'ident' &&
                (expNode.left.name === 'e' || expNode.left.name === 'E')) {
                expArg = expNode.right;
            }
            if (!expArg)
                return null;
            if (trigNode.kind !== 'call' || (trigNode.name !== 'sin' && trigNode.name !== 'cos'))
                return null;
            const affE = matchAffineAst(expArg, variable);
            const affT = matchAffineAst(trigNode.arg, variable);
            if (!affE || !affT || isZeroAst(affE.a) || isZeroAst(affT.a))
                return null;
            const a = affE.a;
            const c = affT.a;
            const denom = addAst(powAst(a, { kind: 'number', value: 2 }), powAst(c, { kind: 'number', value: 2 }));
            const sinPart = { kind: 'call', name: 'sin', arg: trigNode.arg };
            const cosPart = { kind: 'call', name: 'cos', arg: trigNode.arg };
            const numer = trigNode.name === 'sin'
                ? subAst(mulAst(a, sinPart), mulAst(c, cosPart))
                : addAst(mulAst(a, cosPart), mulAst(c, sinPart));
            return simplifyCalculusAst(divAst(mulAst(expNode, numer), denom));
        };
        const cyc1 = tryExpTrig(s.left, s.right);
        if (cyc1)
            return cyc1;
        const cyc2 = tryExpTrig(s.right, s.left);
        if (cyc2)
            return cyc2;
    }
    return null;
}
function tryAlgebraicLinearRadicalSub(node, variable, depth) {
    if (depth >= MAX_ANTIDERIV_DEPTH)
        return null;
    // Look for affine linear base (a*x + b) inside sqrt / cbrt / fractional power
    const cands = collectCandidateSubstitutions(node, variable);
    for (const u of cands) {
        const aff = matchAffineAst(u, variable);
        if (!aff || isZeroAst(aff.a))
            continue;
        // Only beneficial if u actually shifts/scales inside a root or power (not just u = x)
        if (u.kind === 'ident' && u.name === variable)
            continue;
        const tempVar = '__lin_u';
        // x = (u - b) / a
        const xExpr = divAst(subAst({ kind: 'ident', name: tempVar }, aff.b), aff.a);
        // Replace u -> __lin_u first, then remaining x -> xExpr
        const withU = substituteAstSubexpr(node, u, { kind: 'ident', name: tempVar });
        const replaced = simplifyCalculusAst(divAst(substituteAstVar(withU, variable, xExpr), aff.a));
        if (containsVar(replaced, variable))
            continue;
        const intU = integrateAstCore(replaced, tempVar, depth + 1);
        if (intU) {
            return simplifyCalculusAst(substituteAstVar(intU, tempVar, u));
        }
    }
    return null;
}
function tryUSubstitution(node, variable, depth) {
    if (depth >= MAX_ANTIDERIV_DEPTH)
        return null;
    const cands = collectCandidateSubstitutions(node, variable);
    for (const u of cands) {
        let du;
        try {
            du = simplifyCalculusAst(differentiateAstNode(u, variable));
        }
        catch {
            continue;
        }
        if (isZeroAst(du))
            continue;
        // 1) Check exact logarithmic derivative: node / du == constant => c * ln|u| when node = N/u
        if (node.kind === 'binary' && node.op === '/' && astEquals(simplifyCalculusAst(node.right), u)) {
            const ratio = tryCancelQuotientRatio(node.left, du, variable);
            if (ratio && !containsVar(ratio, variable)) {
                return simplifyCalculusAst(mulAst(ratio, lnAbsAst(u)));
            }
        }
        // 2) Replace u with __sub_u and divide by du
        const tempVar = '__sub_u';
        const replaced = substituteAstSubexpr(node, u, { kind: 'ident', name: tempVar });
        // Simplify quotient replaced / du wrt `variable` (treating `__sub_u` as constant wrt `variable`)
        const reduced = tryCancelQuotientRatio(replaced, du, variable);
        if (reduced && !containsVar(reduced, variable)) {
            const intU = integrateAstCore(reduced, tempVar, depth + 1);
            if (intU) {
                const back = simplifyCalculusAst(substituteAstVar(intU, tempVar, u));
                if (verifyAntiderivativeNumerically(node, back, variable)) {
                    return back;
                }
            }
        }
    }
    return null;
}
function integrateElementaryDirect(node, variable) {
    const s = simplifyCalculusAst(node);
    // Constant wrt variable
    if (!containsVar(s, variable)) {
        return mulAst(s, { kind: 'ident', name: variable });
    }
    // Simple variable: x -> x^2 / 2
    if (s.kind === 'ident' && s.name === variable) {
        return divAst(powAst(s, { kind: 'number', value: 2 }), { kind: 'number', value: 2 });
    }
    // Call of affine (ax+b)
    if (s.kind === 'call') {
        const aff = matchAffineAst(s.arg, variable);
        if (aff && !isZeroAst(aff.a)) {
            const a = aff.a;
            const u = s.arg;
            switch (s.name) {
                case 'sin':
                    return divAst(negAst({ kind: 'call', name: 'cos', arg: u }), a);
                case 'cos':
                    return divAst({ kind: 'call', name: 'sin', arg: u }, a);
                case 'tan':
                    return divAst(negAst(lnAbsAst({ kind: 'call', name: 'cos', arg: u })), a);
                case 'cot':
                    return divAst(lnAbsAst({ kind: 'call', name: 'sin', arg: u }), a);
                case 'exp':
                    return divAst({ kind: 'call', name: 'exp', arg: u }, a);
                case 'sqrt':
                    // (2 / (3*a)) * u^(3/2)
                    return mulAst(divAst({ kind: 'number', value: 2 }, mulAst({ kind: 'number', value: 3 }, a)), powAst(u, { kind: 'binary', op: '/', left: { kind: 'number', value: 3 }, right: { kind: 'number', value: 2 } }));
                case 'cbrt':
                    // (3 / (4*a)) * u^(4/3)
                    return mulAst(divAst({ kind: 'number', value: 3 }, mulAst({ kind: 'number', value: 4 }, a)), powAst(u, { kind: 'binary', op: '/', left: { kind: 'number', value: 4 }, right: { kind: 'number', value: 3 } }));
                default:
                    break;
            }
        }
    }
    // Power u^r or base^u
    if (s.kind === 'binary' && s.op === '^') {
        // (ax+b)^r
        if (!containsVar(s.right, variable)) {
            const aff = matchAffineAst(s.left, variable);
            if (aff && !isZeroAst(aff.a)) {
                const r = simplifyCalculusAst(s.right);
                const rNum = tryNodeRat(r);
                if (rNum && rNum.num === -1n && rNum.den === 1n) {
                    return divAst(lnAbsAst(s.left), aff.a);
                }
                const rPlus1 = addAst(r, { kind: 'number', value: 1 });
                if (!isZeroAst(rPlus1)) {
                    return divAst(powAst(s.left, rPlus1), mulAst(aff.a, rPlus1));
                }
            }
        }
        // c^(ax+b)
        if (!containsVar(s.left, variable)) {
            const aff = matchAffineAst(s.right, variable);
            if (aff && !isZeroAst(aff.a)) {
                if (s.left.kind === 'ident' && (s.left.name === 'e' || s.left.name === 'E')) {
                    return divAst({ kind: 'call', name: 'exp', arg: s.right }, aff.a);
                }
                return divAst(s, mulAst(aff.a, { kind: 'call', name: 'ln', arg: s.left }));
            }
        }
        // sec^2(ax+b), csc^2(ax+b)
        if (s.left.kind === 'call' && isOneAst(subAst(s.right, { kind: 'number', value: 1 })) === false) {
            const expR = tryNodeRat(s.right);
            if (expR && expR.num === 2n && expR.den === 1n) {
                const aff = matchAffineAst(s.left.arg, variable);
                if (aff && !isZeroAst(aff.a)) {
                    if (s.left.name === 'sec') {
                        return divAst({ kind: 'call', name: 'tan', arg: s.left.arg }, aff.a);
                    }
                    if (s.left.name === 'csc') {
                        return divAst(negAst({ kind: 'call', name: 'cot', arg: s.left.arg }), aff.a);
                    }
                }
            }
        }
    }
    // Quotients: 1 / cos^2(ax+b), 1 / sin^2(ax+b), 1 / sqrt(k - u^2), 1 / sqrt(u^2 + k), 1 / sqrt(ax+b), 1 / (ax+b)^r
    if (s.kind === 'binary' && s.op === '/' && !containsVar(s.left, variable)) {
        const num = s.left;
        const den = simplifyCalculusAst(s.right);
        // 1 / cos(ax+b)^2 or 1 / sin(ax+b)^2
        if (den.kind === 'binary' &&
            den.op === '^' &&
            den.left.kind === 'call') {
            const expR = tryNodeRat(den.right);
            if (expR && expR.num === 2n && expR.den === 1n) {
                const aff = matchAffineAst(den.left.arg, variable);
                if (aff && !isZeroAst(aff.a)) {
                    if (den.left.name === 'cos') {
                        return mulAst(num, divAst({ kind: 'call', name: 'tan', arg: den.left.arg }, aff.a));
                    }
                    if (den.left.name === 'sin') {
                        return mulAst(num, divAst(negAst({ kind: 'call', name: 'cot', arg: den.left.arg }), aff.a));
                    }
                }
            }
        }
        // 1 / sqrt(...)
        if (den.kind === 'call' && den.name === 'sqrt') {
            const inner = simplifyCalculusAst(den.arg);
            // 1 / sqrt(ax + b) -> (2 / a) * sqrt(ax + b)
            const aff = matchAffineAst(inner, variable);
            if (aff && !isZeroAst(aff.a)) {
                return mulAst(num, divAst(mulAst({ kind: 'number', value: 2 }, den), aff.a));
            }
            // Quadratic inside sqrt: c_0 + c_1*x + c_2*x^2
            const quadPoly = isSimplePolyAst(inner, variable);
            if (quadPoly && quadPoly.length === 3) {
                const c0 = quadPoly[0];
                const c1 = quadPoly[1];
                const c2 = quadPoly[2];
                if (c2.num < 0n) {
                    // sqrt(k - |c2|*(x + c1/(2*c2))^2)
                    const absC2 = ratNeg(c2);
                    const sqAbsC2 = sqrtPositiveRatToAst(absC2);
                    const halfRatio = ratDiv(c1, ratMul({ num: 2n, den: 1n }, c2)); // x0 = -c1/(2*c2), so x - x0 = x + halfRatio
                    const kVal = ratSub(c0, ratDiv(ratMul(c1, c1), ratMul({ num: 4n, den: 1n }, c2)));
                    if (kVal.num > 0n) {
                        const sqrtK = sqrtPositiveRatToAst(kVal);
                        const uNode = mulAst(sqAbsC2, polyCoeffsToAst([halfRatio, RAT_ONE], variable));
                        return mulAst(num, divAst({ kind: 'call', name: 'asin', arg: divAst(uNode, sqrtK) }, sqAbsC2));
                    }
                }
                else if (c2.num > 0n) {
                    // 1 / sqrt(c2*x^2 + c1*x + c0) = (1/sqrt(c2)) * ln|u + sqrt(u^2 + k)|
                    const sqC2 = sqrtPositiveRatToAst(c2);
                    const halfRatio = ratDiv(c1, ratMul({ num: 2n, den: 1n }, c2));
                    const uLinear = polyCoeffsToAst([halfRatio, RAT_ONE], variable);
                    const sqrtScaled = divAst(den, sqC2);
                    return mulAst(num, divAst(lnAbsAst(addAst(uLinear, sqrtScaled)), sqC2));
                }
            }
        }
        // 1 / cbrt(ax+b) -> 3/(2a) * (ax+b)^(2/3)
        if (den.kind === 'call' && den.name === 'cbrt') {
            const aff = matchAffineAst(den.arg, variable);
            if (aff && !isZeroAst(aff.a)) {
                return mulAst(num, divAst(mulAst({ kind: 'binary', op: '/', left: { kind: 'number', value: 3 }, right: { kind: 'number', value: 2 } }, powAst(den.arg, { kind: 'binary', op: '/', left: { kind: 'number', value: 2 }, right: { kind: 'number', value: 3 } })), aff.a));
            }
        }
        // 1 / (ax+b)^r
        if (den.kind === 'binary' && den.op === '^' && !containsVar(den.right, variable)) {
            const aff = matchAffineAst(den.left, variable);
            if (aff && !isZeroAst(aff.a)) {
                const negExp = negAst(den.right);
                const res = integrateElementaryDirect(powAst(den.left, negExp), variable);
                if (res)
                    return mulAst(num, res);
            }
        }
    }
    return null;
}
function splitQuotientOverSum(node) {
    if (node.kind !== 'binary' || node.op !== '/')
        return null;
    const num = node.left;
    if (num.kind !== 'binary' || (num.op !== '+' && num.op !== '-'))
        return null;
    const collectAdd = (n, sign, out) => {
        if (n.kind === 'binary' && n.op === '+') {
            collectAdd(n.left, sign, out);
            collectAdd(n.right, sign, out);
        }
        else if (n.kind === 'binary' && n.op === '-') {
            collectAdd(n.left, sign, out);
            collectAdd(n.right, sign === 1 ? -1 : 1, out);
        }
        else {
            out.push(sign === 1 ? n : { kind: 'unary', op: '-', arg: n });
        }
    };
    const terms = [];
    collectAdd(num, 1, terms);
    if (terms.length <= 1)
        return null;
    return terms.map((t) => divAst(t, node.right));
}
function tryTrigIdentityIntegration(node, variable, depth) {
    if (depth >= MAX_ANTIDERIV_DEPTH)
        return null;
    const expr = formatAstExpr(node);
    if (!/(sin|cos|tan|cot|sec|csc)/.test(expr))
        return null;
    for (const mode of ['reduce-power', 'product-to-sum']) {
        try {
            const tr = transformTrig(expr, { mode, variable });
            if (tr.expr !== expr) {
                const trAst = parseExpression(tr.expr);
                const res = integrateAstCore(trAst, variable, depth + 1);
                if (res)
                    return res;
            }
        }
        catch {
            // ignore non-trig-polynomial
        }
    }
    return null;
}
function tryExpandAdditiveAst(node) {
    try {
        const atomReg = new Map();
        const polyMap = expandToPolyMap(node, atomReg);
        if (polyMap.size <= 1)
            return null;
        // Rebuild expanded AST from algebra helper indirectly by parsing expandExpression?
        // Even cleaner: import expandExpression if needed or avoid circular by formatting polyMap?
        return null;
    }
    catch {
        return null;
    }
}
void tryExpandAdditiveAst;
function expandAstIfProductOrPower(node) {
    if (node.kind !== 'binary')
        return null;
    if (node.op === '*') {
        // Expand (A + B) * C or A * (B + C)
        if (node.left.kind === 'binary' && (node.left.op === '+' || node.left.op === '-')) {
            return simplifyCalculusAst({
                kind: 'binary',
                op: node.left.op,
                left: mulAst(node.left.left, node.right),
                right: mulAst(node.left.right, node.right),
            });
        }
        if (node.right.kind === 'binary' && (node.right.op === '+' || node.right.op === '-')) {
            return simplifyCalculusAst({
                kind: 'binary',
                op: node.right.op,
                left: mulAst(node.left, node.right.left),
                right: mulAst(node.left, node.right.right),
            });
        }
    }
    if (node.op === '^' && node.left.kind === 'binary' && (node.left.op === '+' || node.left.op === '-')) {
        const expR = tryNodeRat(node.right);
        if (expR && expR.den === 1n && expR.num >= 2n && expR.num <= 6n) {
            let acc = node.left;
            const n = Number(expR.num);
            for (let i = 1; i < n; i += 1) {
                acc = mulAst(acc, node.left);
            }
            const expanded = expandAstIfProductOrPower(acc);
            return expanded ?? acc;
        }
    }
    return null;
}
function collapsePowerAndExpProducts(node, variable) {
    const s = simplifyCalculusAst(node);
    if (s.kind !== 'binary' || (s.op !== '*' && s.op !== '/' && s.op !== '^'))
        return null;
    let negSign = false;
    const constFactors = [];
    const expTerms = [];
    let expCount = 0;
    let expNormalized = false;
    const baseGroups = new Map();
    const nonPowerVarFactors = [];
    const addBasePower = (rawBase, expRat) => {
        const base = simplifyCalculusAst(rawBase);
        if (!containsVar(base, variable)) {
            constFactors.push(ratEquals(expRat, RAT_ONE) ? base : powAst(base, ratToAstNode(expRat)));
            return;
        }
        const key = formatAstExpr(base);
        const prev = baseGroups.get(key);
        if (prev) {
            prev.exp = ratAdd(prev.exp, expRat);
            prev.count += 1;
        }
        else {
            baseGroups.set(key, { base, exp: expRat, count: 1 });
        }
    };
    const pushFactor = (factor, sign) => {
        if (factor.kind === 'unary' && factor.op === '-') {
            negSign = !negSign;
            pushFactor(factor.arg, sign);
            return;
        }
        if (factor.kind === 'binary' && factor.op === '*') {
            pushFactor(factor.left, sign);
            pushFactor(factor.right, sign);
            return;
        }
        if (factor.kind === 'binary' && factor.op === '/') {
            pushFactor(factor.left, sign);
            pushFactor(factor.right, sign === 1 ? -1 : 1);
            return;
        }
        if (!containsVar(factor, variable)) {
            if (sign === 1) {
                constFactors.push(factor);
            }
            else {
                constFactors.push(divAst({ kind: 'number', value: 1 }, factor));
            }
            return;
        }
        if (factor.kind === 'call' && factor.name === 'exp') {
            expCount += 1;
            if (sign === -1)
                expNormalized = true;
            expTerms.push(sign === 1 ? factor.arg : negAst(factor.arg));
            return;
        }
        if (factor.kind === 'binary' &&
            factor.op === '^' &&
            factor.left.kind === 'ident' &&
            (factor.left.name === 'e' || factor.left.name === 'E')) {
            expCount += 1;
            expNormalized = true;
            expTerms.push(sign === 1 ? factor.right : negAst(factor.right));
            return;
        }
        if (factor.kind === 'call' && factor.name === 'sqrt') {
            addBasePower(factor.arg, { num: BigInt(sign), den: 2n });
            return;
        }
        if (factor.kind === 'call' && factor.name === 'cbrt') {
            addBasePower(factor.arg, { num: BigInt(sign), den: 3n });
            return;
        }
        if (factor.kind === 'binary' && factor.op === '^') {
            const r = tryNodeRat(factor.right);
            if (r) {
                if (factor.left.kind === 'call' && factor.left.name === 'exp') {
                    expCount += 1;
                    expNormalized = true;
                    const scaled = mulAst(ratToAstNode(sign === 1 ? r : ratNeg(r)), factor.left.arg);
                    expTerms.push(scaled);
                    return;
                }
                addBasePower(factor.left, sign === 1 ? r : ratNeg(r));
                return;
            }
            if (sign === 1) {
                nonPowerVarFactors.push(factor);
            }
            else {
                nonPowerVarFactors.push(divAst({ kind: 'number', value: 1 }, factor));
            }
            return;
        }
        addBasePower(factor, sign === 1 ? RAT_ONE : ratNeg(RAT_ONE));
    };
    pushFactor(s, 1);
    const hasRepeatedBase = Array.from(baseGroups.values()).some((g) => g.count >= 2);
    const hasCombinedExp = expCount >= 2 || (expCount >= 1 && expNormalized);
    if (!hasRepeatedBase && !hasCombinedExp)
        return null;
    const rebuiltFactors = [...constFactors, ...nonPowerVarFactors];
    for (const g of baseGroups.values()) {
        if (g.exp.num === 0n)
            continue;
        if (ratEquals(g.exp, RAT_ONE)) {
            rebuiltFactors.push(g.base);
        }
        else {
            rebuiltFactors.push(powAst(g.base, ratToAstNode(g.exp)));
        }
    }
    if (expTerms.length > 0) {
        const sumArg = simplifyCalculusAst(expTerms.reduce((a, b) => addAst(a, b)));
        if (!isZeroAst(sumArg)) {
            rebuiltFactors.push({ kind: 'call', name: 'exp', arg: sumArg });
        }
    }
    let res = rebuiltFactors.length === 0
        ? { kind: 'number', value: 1 }
        : rebuiltFactors.reduce((a, b) => mulAst(a, b));
    if (negSign)
        res = negAst(res);
    const simplified = simplifyCalculusAst(res);
    return astEquals(simplified, s) ? null : simplified;
}
export function integrateAstCore(node, variable, depth = 0) {
    if (depth >= MAX_ANTIDERIV_DEPTH)
        return null;
    const rewriteLogsForInt = (n) => {
        switch (n.kind) {
            case 'number':
            case 'ident':
                return n;
            case 'unary':
                return { kind: 'unary', op: n.op, arg: rewriteLogsForInt(n.arg) };
            case 'binary':
                return {
                    kind: 'binary',
                    op: n.op,
                    left: rewriteLogsForInt(n.left),
                    right: rewriteLogsForInt(n.right),
                };
            case 'call': {
                const mapped = getCallArgs(n).map(rewriteLogsForInt);
                if (n.name === 'logBase' && mapped.length === 2 && !containsVar(mapped[0], variable)) {
                    try {
                        const bVal = evaluateAst(mapped[0], {});
                        if (Number.isFinite(bVal) && bVal > 0 && bVal !== 1) {
                            return divAst({ kind: 'call', name: 'ln', arg: mapped[1] }, { kind: 'call', name: 'ln', arg: mapped[0] });
                        }
                    }
                    catch {
                        // keep
                    }
                }
                if (n.name === 'log' && mapped.length === 1) {
                    return divAst({ kind: 'call', name: 'ln', arg: mapped[0] }, { kind: 'call', name: 'ln', arg: { kind: 'number', value: 10 } });
                }
                if (n.name === 'log2' && mapped.length === 1) {
                    return divAst({ kind: 'call', name: 'ln', arg: mapped[0] }, { kind: 'call', name: 'ln', arg: { kind: 'number', value: 2 } });
                }
                return makeCallNode(n.name, mapped);
            }
        }
    };
    const s = simplifyCalculusAst(depth === 0 ? rewriteLogsForInt(node) : node);
    // 1. Constant
    if (!containsVar(s, variable)) {
        return mulAst(s, { kind: 'ident', name: variable });
    }
    // 2. Additive linearity
    if (s.kind === 'unary' && s.op === '-') {
        const inner = integrateAstCore(s.arg, variable, depth + 1);
        return inner ? negAst(inner) : null;
    }
    if (s.kind === 'binary' && (s.op === '+' || s.op === '-')) {
        const l = integrateAstCore(s.left, variable, depth + 1);
        const r = integrateAstCore(s.right, variable, depth + 1);
        if (l && r) {
            return s.op === '+' ? addAst(l, r) : subAst(l, r);
        }
    }
    // 3. Constant scalar multiple / divisor
    const { constPart, varPart } = splitConstFactor(s, variable);
    if (!isOneAst(constPart)) {
        const inner = integrateAstCore(varPart, variable, depth + 1);
        if (inner)
            return mulAst(constPart, inner);
    }
    // 3b. Collapse repeated power bases (e.g. x*sqrt(x), x/sqrt(x)) & exp products (exp(x)*exp(x))
    const collapsed = collapsePowerAndExpProducts(s, variable);
    if (collapsed) {
        const colRes = integrateAstCore(collapsed, variable, depth + 1);
        if (colRes)
            return colRes;
    }
    // 4. Rational function P(x)/Q(x) over Q
    const ratRes = tryRationalAntiderivativeAst(s, variable);
    if (ratRes)
        return ratRes;
    // 5. Direct elementary / affine inner function rules
    const direct = integrateElementaryDirect(s, variable);
    if (direct)
        return direct;
    // 6. u-Substitution (handles x*exp(x^2), sin^3(x)*cos(x), ln(x)/x, f'(x)/f(x), etc.)
    const subRes = tryUSubstitution(s, variable, depth);
    if (subRes)
        return subRes;
    // 7. Integration by parts (P(x)*exp(ax), P(x)*sin/cos, P(x)*ln, atan/asin/acos, exp*sin/cos)
    const ibpRes = tryIntegrationByParts(s, variable, depth);
    if (ibpRes)
        return ibpRes;
    // 8. Split quotient over sum: (A + B)/D -> A/D + B/D
    const splitTerms = splitQuotientOverSum(s);
    if (splitTerms) {
        const integratedTerms = [];
        let ok = true;
        for (const term of splitTerms) {
            const tInt = integrateAstCore(term, variable, depth + 1);
            if (!tInt) {
                ok = false;
                break;
            }
            integratedTerms.push(tInt);
        }
        if (ok && integratedTerms.length > 0) {
            return simplifyCalculusAst(integratedTerms.reduce((a, b) => addAst(a, b)));
        }
    }
    // 9. Trig power reduction & product-to-sum
    const trigRes = tryTrigIdentityIntegration(s, variable, depth);
    if (trigRes)
        return trigRes;
    // 10. Expand distributive products & small powers like (e^x + 1)^2, (x + sqrt(x))*(x - 1)
    const expanded = expandAstIfProductOrPower(s);
    if (expanded && !astEquals(expanded, s)) {
        const expRes = integrateAstCore(expanded, variable, depth + 1);
        if (expRes)
            return expRes;
    }
    // 11. Linear radical substitution u = ax+b for x*sqrt(ax+b) etc.
    const linRadRes = tryAlgebraicLinearRadicalSub(s, variable, depth);
    if (linRadRes)
        return linRadRes;
    // 12. Rewrite sqrt/cbrt & variable powers in products/quotients (e.g. x*sqrt(x) -> x^(3/2))
    const rewritePowers = (n) => {
        if (n.kind === 'call' && n.name === 'sqrt') {
            return {
                kind: 'binary',
                op: '^',
                left: rewritePowers(n.arg),
                right: { kind: 'binary', op: '/', left: { kind: 'number', value: 1 }, right: { kind: 'number', value: 2 } },
            };
        }
        if (n.kind === 'call' && n.name === 'cbrt') {
            return {
                kind: 'binary',
                op: '^',
                left: rewritePowers(n.arg),
                right: { kind: 'binary', op: '/', left: { kind: 'number', value: 1 }, right: { kind: 'number', value: 3 } },
            };
        }
        if (n.kind === 'binary' && n.op === '/' && containsVar(n.right, variable)) {
            return {
                kind: 'binary',
                op: '*',
                left: rewritePowers(n.left),
                right: { kind: 'binary', op: '^', left: rewritePowers(n.right), right: { kind: 'number', value: -1 } },
            };
        }
        if (n.kind === 'call') {
            return makeCallNode(n.name, getCallArgs(n).map(rewritePowers));
        }
        if (n.kind === 'binary') {
            return { kind: 'binary', op: n.op, left: rewritePowers(n.left), right: rewritePowers(n.right) };
        }
        if (n.kind === 'unary') {
            return { kind: 'unary', op: n.op, arg: rewritePowers(n.arg) };
        }
        return n;
    };
    const rewritten = simplifyCalculusAst(rewritePowers(s));
    if (!astEquals(rewritten, s)) {
        const rwRes = integrateAstCore(rewritten, variable, depth + 1);
        if (rwRes)
            return rwRes;
    }
    return null;
}
export function trySymbolicAntiderivativeAst(ast, variable) {
    try {
        const integrated = integrateAstCore(ast, variable, 0);
        if (!integrated)
            return null;
        const simplified = simplifyAstNode(combineLikeAdditiveTerms(simplifyCalculusAst(integrated)));
        const expr = formatAstExpr(simplified);
        parseExpression(expr);
        compileExpression(expr);
        const verified = verifyAntiderivativeNumerically(ast, simplified, variable);
        if (!verified)
            return null;
        return { ast: simplified, verified };
    }
    catch (err) {
        if (err instanceof FastCalcError && err.code === FASTCALC_ERROR_CODES.LIMIT_EXCEEDED) {
            return null;
        }
        return null;
    }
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
        // non-exact
    }
    return null;
}
// ============================================================================
// STT 74: computeAntiderivative & deriveAntiderivative
// ============================================================================
/** Compute the symbolic (or numeric accumulation fallback) antiderivative ∫ f(x) dx = F(x) + C. */
export function computeAntiderivative(target, options = {}) {
    assertPlainObject(options, 'computeAntiderivative');
    rejectUnknownKeys(options, ['variable', 'constant', 'at', 'lowerBound', 'steps', 'id', 'context'], 'computeAntiderivative');
    if (options.constant !== undefined && options.at !== undefined) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, 'computeAntiderivative', 'Specify either "constant" or initial condition "at", not both.');
    }
    let initialPoint = null;
    if (options.at !== undefined) {
        initialPoint = parsePoint2DInput(options.at, 'computeAntiderivative', 'at');
    }
    let explicitConstNum = null;
    let explicitConstRat = null;
    if (options.constant !== undefined) {
        try {
            explicitConstRat = ratParse(options.constant);
            explicitConstNum = ratToNumber(explicitConstRat);
        }
        catch {
            const n = validateFinite(Number(options.constant), 'computeAntiderivative', 'constant');
            explicitConstNum = n;
        }
    }
    const lowerBoundOpt = options.lowerBound !== undefined
        ? validateFinite(options.lowerBound, 'computeAntiderivative', 'lowerBound')
        : undefined;
    const stepsOpt = options.steps !== undefined
        ? Math.max(10, Math.round(validateFinite(options.steps, 'computeAntiderivative', 'steps')))
        : 200;
    enforceLimit(stepsOpt, MAX_STEPS, 'computeAntiderivative', 'steps');
    const resolved = resolveTargetInfo(target, options.variable, 'computeAntiderivative');
    const variable = resolved.variable;
    const integrandExpr = resolved.rawExpr ?? null;
    const sym = resolved.ast !== null ? trySymbolicAntiderivativeAst(resolved.ast, variable) : null;
    if (sym !== null) {
        const baseAst = sym.ast;
        const baseExpr = formatAstExpr(baseAst);
        const baseLatex = formatAstLatex(baseAst);
        const baseCompiled = compileExpression(baseExpr);
        const baseEval = (x, params) => baseCompiled(params ? { ...params, [variable]: x } : { [variable]: x });
        let constNum = 0;
        let exactConstant = null;
        if (explicitConstNum !== null) {
            constNum = explicitConstNum;
            if (explicitConstRat !== null) {
                exactConstant = algToExactScalar(algFromRat(explicitConstRat));
            }
        }
        else if (initialPoint !== null) {
            const f0AtX0 = baseEval(initialPoint[0]);
            if (!Number.isFinite(f0AtX0)) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, 'computeAntiderivative', `Antiderivative is not finite at ${variable} = ${initialPoint[0]}.`);
            }
            constNum = initialPoint[1] - f0AtX0;
            const exactF0 = tryExactScalarAtAst(baseAst, variable, initialPoint[0]);
            if (exactF0 && exactF0.rat !== null) {
                try {
                    const yRat = ratParse(initialPoint[1]);
                    const cRat = ratSub(yRat, exactF0.rat);
                    exactConstant = algToExactScalar(algFromRat(cRat));
                    constNum = ratToNumber(cRat);
                }
                catch {
                    exactConstant = null;
                }
            }
        }
        let finalAst = baseAst;
        if (exactConstant && exactConstant.rat !== null && exactConstant.rat.num !== 0n) {
            finalAst = simplifyAstNode(addAst(baseAst, ratToAstNode(exactConstant.rat)));
        }
        else if (Math.abs(constNum) > 1e-12) {
            finalAst = simplifyAstNode(addAst(baseAst, numToAstNode(constNum)));
        }
        const expr = formatAstExpr(finalAst);
        const latex = formatAstLatex(finalAst);
        const finalCompiled = compileExpression(expr);
        const evalFn = (x, params) => finalCompiled(params ? { ...params, [variable]: x } : { [variable]: x });
        const antiderivativeFunction = createFunction(expr, {
            variable,
            ...(options.id !== undefined ? { id: options.id } : {}),
            ...(options.context !== undefined ? { context: options.context } : {}),
            ...(resolved.boundedDomain ? { domain: resolved.boundedDomain } : {}),
        });
        const constantValue = explicitConstNum !== null || initialPoint !== null
            ? Math.abs(constNum) < 1e-12
                ? 0
                : constNum
            : null;
        if (constantValue === 0 && exactConstant === null && (explicitConstNum !== null || initialPoint !== null)) {
            exactConstant = algToExactScalar(algFromRat(RAT_ZERO));
        }
        return deepFreeze({
            kind: 'antiderivative-analysis',
            variable,
            isSymbolic: true,
            integrandExpr,
            expr,
            latex,
            generalExpr: `${baseExpr} + C`,
            generalLatex: `${baseLatex} + C`,
            constantValue,
            exactConstant,
            verifiedByDerivative: sym.verified,
            antiderivativeFunction,
            evaluate: evalFn,
        });
    }
    // Numeric accumulation fallback: A(x) = C + ∫_a^x f(t) dt
    const lowerBound = initialPoint !== null ? initialPoint[0] : (lowerBoundOpt ?? 0);
    const shift = initialPoint !== null ? initialPoint[1] : (explicitConstNum ?? 0);
    const baseAccum = createAccumulation((x, params) => resolved.fn(x, params), { lowerBound, steps: stepsOpt });
    const evalFn = (x, params) => shift + baseAccum.evaluate(x, params);
    const antiderivativeFunction = createFunction(evalFn, {
        variable,
        ...(options.id !== undefined ? { id: options.id } : {}),
        ...(options.context !== undefined ? { context: options.context } : {}),
        ...(resolved.boundedDomain ? { domain: resolved.boundedDomain } : {}),
    });
    const constantValue = explicitConstNum !== null || initialPoint !== null ? shift : null;
    const exactConstant = explicitConstRat !== null ? algToExactScalar(algFromRat(explicitConstRat)) : null;
    return deepFreeze({
        kind: 'antiderivative-analysis',
        variable,
        isSymbolic: false,
        integrandExpr,
        expr: null,
        latex: null,
        generalExpr: null,
        generalLatex: null,
        constantValue,
        exactConstant,
        verifiedByDerivative: true,
        antiderivativeFunction,
        evaluate: evalFn,
    });
}
/** Derive a new FunctionEntity representing an antiderivative F(x) = ∫ f(x) dx. */
export function deriveAntiderivative(target, options = {}) {
    assertPlainObject(options, 'deriveAntiderivative');
    rejectUnknownKeys(options, ['variable', 'constant', 'at', 'lowerBound', 'steps', 'id', 'context', 'meta'], 'deriveAntiderivative');
    const res = computeAntiderivative(target, {
        variable: options.variable,
        constant: options.constant,
        at: options.at,
        lowerBound: options.lowerBound,
        steps: options.steps,
        id: options.id,
        context: options.context,
    });
    if (options.meta === undefined) {
        return res.antiderivativeFunction;
    }
    return createFunction(res.expr ?? res.evaluate, {
        variable: res.variable,
        ...(options.id !== undefined ? { id: options.id } : {}),
        ...(options.context !== undefined ? { context: options.context } : {}),
        meta: options.meta,
    });
}
// ============================================================================
// STT 79: computeCrossSectionVolume
// ============================================================================
const CROSS_SECTION_SHAPES = new Set([
    'raw',
    'square',
    'equilateral-triangle',
    'semicircle',
    'circle',
]);
/** Compute the volume V = ∫_a^b S(x) dx of a solid with known cross-sectional area/dimension S(x). */
export function computeCrossSectionVolume(target, options) {
    assertPlainObject(options, 'computeCrossSectionVolume');
    rejectUnknownKeys(options, ['range', 'shape', 'steps', 'signal'], 'computeCrossSectionVolume');
    checkAborted(options.signal, 'computeCrossSectionVolume');
    const [a, b] = validateRange(options.range, 'computeCrossSectionVolume');
    const shape = options.shape ?? 'raw';
    if (!CROSS_SECTION_SHAPES.has(shape)) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, 'computeCrossSectionVolume', `Unsupported cross-section shape "${String(shape)}".`);
    }
    const steps = options.steps !== undefined
        ? Math.max(10, Math.round(validateFinite(options.steps, 'computeCrossSectionVolume', 'steps')))
        : 400;
    enforceLimit(steps, MAX_STEPS, 'computeCrossSectionVolume', 'steps');
    const resolved = resolveTargetInfo(target, undefined, 'computeCrossSectionVolume');
    const fn = resolved.fn;
    let minArea = Infinity;
    let maxArea = -Infinity;
    const sectionAreaFn = (x) => {
        const val = fn(x);
        if (!Number.isFinite(val)) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, 'computeCrossSectionVolume', `Cross-section input became non-finite at x = ${x}.`);
        }
        let area;
        switch (shape) {
            case 'raw':
                if (val < -1e-7) {
                    throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, 'computeCrossSectionVolume', `Cross-sectional area S(x) must be non-negative (got ${val} at x = ${x}).`);
                }
                area = Math.max(0, val);
                break;
            case 'square':
                area = val * val;
                break;
            case 'equilateral-triangle':
                area = (Math.sqrt(3) / 4) * val * val;
                break;
            case 'semicircle':
                area = (Math.PI / 8) * val * val;
                break;
            case 'circle':
                area = Math.PI * val * val;
                break;
        }
        if (area < minArea)
            minArea = area;
        if (area > maxArea)
            maxArea = area;
        return area;
    };
    const volume = simpsonIntegralLocal(sectionAreaFn, a, b, steps, options.signal, 'computeCrossSectionVolume');
    return deepFreeze({
        kind: 'cross-section-volume',
        volume: Math.abs(volume) < 1e-14 ? 0 : volume,
        range: [a, b],
        shape,
        steps,
        minSectionArea: Number.isFinite(minArea) ? minArea : 0,
        maxSectionArea: Number.isFinite(maxArea) ? maxArea : 0,
    });
}
// ============================================================================
// STT 80: solveIntegralEquation (Hidden-Function Integral & ODE Problems)
// ============================================================================
function findMatchingParen(s, openIdx) {
    let depth = 0;
    for (let i = openIdx; i < s.length; i += 1) {
        if (s[i] === '(')
            depth += 1;
        else if (s[i] === ')') {
            depth -= 1;
            if (depth === 0)
                return i;
        }
    }
    return -1;
}
function splitTopLevelCommas(s) {
    const parts = [];
    let depth = 0;
    let start = 0;
    for (let i = 0; i < s.length; i += 1) {
        const ch = s[i];
        if (ch === '(')
            depth += 1;
        else if (ch === ')')
            depth -= 1;
        else if (ch === ',' && depth === 0) {
            parts.push(s.slice(start, i).trim());
            start = i + 1;
        }
    }
    parts.push(s.slice(start).trim());
    return parts;
}
function extractIntegralCalls(eq) {
    const out = [];
    let idx = 0;
    while (idx < eq.length) {
        const pos = eq.indexOf('integral(', idx);
        if (pos === -1)
            break;
        const prev = pos > 0 ? eq[pos - 1] : '';
        if (/[a-zA-Z0-9_]/.test(prev)) {
            idx = pos + 9;
            continue;
        }
        const openIdx = pos + 'integral'.length;
        const closeIdx = findMatchingParen(eq, openIdx);
        if (closeIdx === -1)
            break;
        const inner = eq.slice(openIdx + 1, closeIdx);
        const args = splitTopLevelCommas(inner);
        if (args.length === 4) {
            out.push({
                full: eq.slice(pos, closeIdx + 1),
                integrand: args[0],
                dummyVar: args[1],
                lower: args[2],
                upper: args[3],
            });
        }
        idx = closeIdx + 1;
    }
    return out;
}
function extractFunctionCalls(expr, fnName = 'f') {
    const out = [];
    let idx = 0;
    while (idx < expr.length) {
        const pos = expr.indexOf(fnName, idx);
        if (pos === -1)
            break;
        const prev = pos > 0 ? expr[pos - 1] : '';
        if (/[a-zA-Z0-9_]/.test(prev)) {
            idx = pos + fnName.length;
            continue;
        }
        let cursor = pos + fnName.length;
        let isPrime = false;
        if (expr[cursor] === "'") {
            isPrime = true;
            cursor += 1;
        }
        while (expr[cursor] === ' ')
            cursor += 1;
        if (expr[cursor] === '(') {
            const closeIdx = findMatchingParen(expr, cursor);
            if (closeIdx !== -1) {
                out.push({
                    full: expr.slice(pos, closeIdx + 1),
                    isPrime,
                    arg: expr.slice(cursor + 1, closeIdx).trim(),
                });
                idx = closeIdx + 1;
                continue;
            }
        }
        idx = pos + 1;
    }
    return out;
}
function finalizeIntegralEqResult(mode, variable, solAst, solFnFallback, constNum, exactConst, evaluateAtNum, integralRangeOpt, stepsOpt, options, operation) {
    let expr = null;
    let latex = null;
    let evalFn;
    let solutionFunction;
    if (solAst !== null) {
        const cleanAst = simplifyAstNode(combineLikeAdditiveTerms(simplifyCalculusAst(solAst)));
        expr = formatAstExpr(cleanAst);
        latex = formatAstLatex(cleanAst);
        const compiled = compileExpression(expr);
        evalFn = (x, params) => compiled(params ? { ...params, [variable]: x } : { [variable]: x });
        solutionFunction = createFunction(expr, {
            variable,
            ...(options.id !== undefined ? { id: options.id } : {}),
            ...(options.context !== undefined ? { context: options.context } : {}),
        });
    }
    else if (solFnFallback !== null) {
        evalFn = solFnFallback;
        solutionFunction = createFunction(evalFn, {
            variable,
            ...(options.id !== undefined ? { id: options.id } : {}),
            ...(options.context !== undefined ? { context: options.context } : {}),
        });
    }
    else {
        throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, operation, 'Failed to obtain solution evaluator.');
    }
    let evaluatedAt = null;
    if (evaluateAtNum !== undefined) {
        const y = evalFn(evaluateAtNum);
        if (!Number.isFinite(y)) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, operation, `Solution is non-finite at ${variable} = ${evaluateAtNum}.`);
        }
        evaluatedAt = [evaluateAtNum, Math.abs(y) < 1e-12 ? 0 : y];
    }
    let integralRange = null;
    let integralValue = null;
    if (integralRangeOpt !== undefined) {
        const [a, b] = validateRange(integralRangeOpt, operation);
        integralRange = [a, b];
        // Try symbolic FTC first if symbolic
        let usedSymbolicFtc = false;
        if (solAst !== null) {
            const anti = trySymbolicAntiderivativeAst(solAst, variable);
            if (anti !== null) {
                try {
                    const aCompiled = compileExpression(formatAstExpr(anti.ast));
                    const fa = aCompiled({ [variable]: a });
                    const fb = aCompiled({ [variable]: b });
                    if (Number.isFinite(fa) && Number.isFinite(fb)) {
                        const diff = fb - fa;
                        integralValue = Math.abs(diff) < 1e-12 ? 0 : diff;
                        usedSymbolicFtc = true;
                    }
                }
                catch {
                    usedSymbolicFtc = false;
                }
            }
        }
        if (!usedSymbolicFtc) {
            const raw = simpsonIntegralLocal((x) => evalFn(x), a, b, stepsOpt, options.signal, operation);
            integralValue = Math.abs(raw) < 1e-12 ? 0 : raw;
        }
    }
    return deepFreeze({
        kind: 'integral-equation-solution',
        mode,
        variable,
        isSymbolic: solAst !== null,
        expr,
        latex,
        constantValue: constNum !== null ? (Math.abs(constNum) < 1e-12 ? 0 : constNum) : null,
        exactConstant: exactConst,
        solutionFunction,
        evaluate: evalFn,
        evaluatedAt,
        integralRange,
        integralValue,
    });
}
function solveLinearOdeHidden(p1Ast, p0Ast, qAst, variable, at, evaluateAtNum, integralRangeOpt, stepsOpt, options, operation) {
    // Check exact product rule: (p1 * f)' = p1*f' + p1'*f == q
    const p1Prime = simplifyCalculusAst(differentiateAstNode(p1Ast, variable));
    const diffCheck = simplifyCalculusAst(subAst(p0Ast, p1Prime));
    let isExactProductRule = isZeroAst(diffCheck);
    if (!isExactProductRule && !isZeroAst(p1Ast)) {
        try {
            const p1Expr = formatAstExpr(p1Ast);
            const p0Expr = formatAstExpr(p0Ast);
            const p1pExpr = formatAstExpr(p1Prime);
            const c1 = compileExpression(p1Expr);
            const c0 = compileExpression(p0Expr);
            const cp = compileExpression(p1pExpr);
            const xs = [0.37, 1.13, 2.41];
            isExactProductRule = xs.every((x) => Number.isFinite(c1({ [variable]: x })) && Math.abs(c0({ [variable]: x }) - cp({ [variable]: x })) < 1e-9);
        }
        catch {
            isExactProductRule = false;
        }
    }
    if (isExactProductRule) {
        // (p1(x) * f(x))' = q(x) => p1(x) * f(x) = ∫ q(x) dx + C
        const qInt = trySymbolicAntiderivativeAst(qAst, variable);
        if (qInt !== null) {
            const p1ValAtX0 = evaluateAst(p1Ast, { [variable]: at[0] });
            const qIntValAtX0 = evaluateAst(qInt.ast, { [variable]: at[0] });
            if (Number.isFinite(p1ValAtX0) && Number.isFinite(qIntValAtX0) && Math.abs(p1ValAtX0) > 1e-12) {
                const cNum = p1ValAtX0 * at[1] - qIntValAtX0;
                let exactConst = null;
                let cAst = numToAstNode(cNum);
                const exP1 = tryExactScalarAtAst(p1Ast, variable, at[0]);
                const exQ = tryExactScalarAtAst(qInt.ast, variable, at[0]);
                if (exP1 && exP1.rat && exQ && exQ.rat) {
                    try {
                        const yRat = ratParse(at[1]);
                        const cRat = ratSub(ratMul(exP1.rat, yRat), exQ.rat);
                        exactConst = algToExactScalar(algFromRat(cRat));
                        cAst = ratToAstNode(cRat);
                    }
                    catch {
                        // keep numeric
                    }
                }
                const fAst = simplifyCalculusAst(divAst(addAst(qInt.ast, cAst), p1Ast));
                return finalizeIntegralEqResult('linear-ode', variable, fAst, null, cNum, exactConst, evaluateAtNum, integralRangeOpt, stepsOpt, options, operation);
            }
        }
    }
    // Standard form: f'(x) + P(x) f(x) = Q(x), P = p0/p1, Q = q/p1
    const P = simplifyCalculusAst(divAst(p0Ast, p1Ast));
    const Q = simplifyCalculusAst(divAst(qAst, p1Ast));
    const intP = trySymbolicAntiderivativeAst(P, variable);
    if (intP !== null) {
        // Simplify μ(x) = exp(∫ P dx); unwrap exp(k * ln|g|) -> g^k (preserving sign away from singularity)
        let muAst = { kind: 'call', name: 'exp', arg: intP.ast };
        const unwrapLnExp = (n) => {
            if (n.kind === 'call' && n.name === 'ln') {
                const arg = n.arg.kind === 'call' && n.arg.name === 'abs' ? n.arg.arg : n.arg;
                return arg;
            }
            if (n.kind === 'binary' && n.op === '*') {
                if (!containsVar(n.left, variable)) {
                    const r = unwrapLnExp(n.right);
                    if (r)
                        return powAst(r, n.left);
                }
                if (!containsVar(n.right, variable)) {
                    const l = unwrapLnExp(n.left);
                    if (l)
                        return powAst(l, n.right);
                }
            }
            if (n.kind === 'unary' && n.op === '-') {
                const inner = unwrapLnExp(n.arg);
                if (inner)
                    return powAst(inner, { kind: 'number', value: -1 });
            }
            return null;
        };
        const unwrapped = unwrapLnExp(intP.ast);
        if (unwrapped)
            muAst = simplifyCalculusAst(unwrapped);
        const muQ = simplifyCalculusAst(mulAst(muAst, Q));
        const intMuQ = trySymbolicAntiderivativeAst(muQ, variable);
        if (intMuQ !== null) {
            const muAtX0 = evaluateAst(muAst, { [variable]: at[0] });
            const intAtX0 = evaluateAst(intMuQ.ast, { [variable]: at[0] });
            if (Number.isFinite(muAtX0) && Number.isFinite(intAtX0) && Math.abs(muAtX0) > 1e-12) {
                const cNum = muAtX0 * at[1] - intAtX0;
                let exactConst = null;
                let cAst = numToAstNode(cNum);
                const exMu = tryExactScalarAtAst(muAst, variable, at[0]);
                const exInt = tryExactScalarAtAst(intMuQ.ast, variable, at[0]);
                if (exMu && exMu.rat && exInt && exInt.rat) {
                    try {
                        const yRat = ratParse(at[1]);
                        const cRat = ratSub(ratMul(exMu.rat, yRat), exInt.rat);
                        exactConst = algToExactScalar(algFromRat(cRat));
                        cAst = ratToAstNode(cRat);
                    }
                    catch {
                        // keep numeric
                    }
                }
                let fAst;
                if (muAst.kind === 'call' && muAst.name === 'exp') {
                    fAst = simplifyCalculusAst(mulAst(addAst(intMuQ.ast, cAst), { kind: 'call', name: 'exp', arg: negAst(muAst.arg) }));
                }
                else {
                    fAst = simplifyCalculusAst(divAst(addAst(intMuQ.ast, cAst), muAst));
                }
                return finalizeIntegralEqResult('linear-ode', variable, fAst, null, cNum, exactConst, evaluateAtNum, integralRangeOpt, stepsOpt, options, operation);
            }
        }
    }
    // Numeric RK4 fallback: y' = (q(x) - p0(x)*y) / p1(x)
    const p1C = compileExpression(formatAstExpr(p1Ast));
    const p0C = compileExpression(formatAstExpr(p0Ast));
    const qC = compileExpression(formatAstExpr(qAst));
    const rhsNumeric = (x, y) => {
        const p1v = p1C({ [variable]: x });
        if (Math.abs(p1v) < 1e-14) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, operation, `Leading coefficient vanishes at ${variable} = ${x}.`);
        }
        return (qC({ [variable]: x }) - p0C({ [variable]: x }) * y) / p1v;
    };
    const fallbackFn = (x) => solveScalarOdePointRk4(rhsNumeric, at[0], at[1], x, Math.max(200, stepsOpt), operation);
    return finalizeIntegralEqResult('linear-ode', variable, null, fallbackFn, null, null, evaluateAtNum, integralRangeOpt, stepsOpt, options, operation);
}
/** Solve Grade-12 hidden-function integral/differential equations and functional relations. */
export function solveIntegralEquation(specOrEquation, optionsArg) {
    const op = 'solveIntegralEquation';
    let spec;
    if (typeof specOrEquation === 'string') {
        const opts = optionsArg ?? {};
        assertPlainObject(opts, op);
        rejectUnknownKeys(opts, [
            'mode',
            'derivative',
            'coeffDerivative',
            'coeffFunction',
            'rhs',
            'at',
            'evaluateAt',
            'integralRange',
            'variable',
            'steps',
            'id',
            'context',
            'signal',
        ], op);
        spec = { ...opts, equation: specOrEquation };
    }
    else {
        assertPlainObject(specOrEquation, op);
        if (optionsArg !== undefined) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, op, 'Second options argument is only allowed when the first argument is an equation string.');
        }
        rejectUnknownKeys(specOrEquation, [
            'equation',
            'mode',
            'derivative',
            'coeffDerivative',
            'coeffFunction',
            'rhs',
            'at',
            'evaluateAt',
            'integralRange',
            'variable',
            'steps',
            'id',
            'context',
            'signal',
        ], op);
        spec = specOrEquation;
    }
    checkAborted(spec.signal, op);
    const variable = spec.variable !== undefined ? validateId(spec.variable, op) : 'x';
    const steps = spec.steps !== undefined
        ? Math.max(20, Math.round(validateFinite(spec.steps, op, 'steps')))
        : 400;
    enforceLimit(steps, MAX_STEPS, op, 'steps');
    const evaluateAt = spec.evaluateAt !== undefined ? validateFinite(spec.evaluateAt, op, 'evaluateAt') : undefined;
    const atPoint = spec.at
        ? parsePoint2DInput(spec.at, op, 'at')
        : undefined;
    const commonOpts = { id: spec.id, context: spec.context, signal: spec.signal };
    // Structured IVP mode: derivative given directly
    if (spec.derivative !== undefined || spec.mode === 'ivp') {
        const derivTarget = spec.derivative;
        if (derivTarget === undefined && !spec.equation) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.MISSING_FIELD, op, 'IVP mode requires "derivative" or "equation".');
        }
        let targetForAnti = derivTarget;
        if (targetForAnti === undefined && spec.equation) {
            const { lhs, rhs } = splitEquationSides(spec.equation, op);
            if (/f'\s*\(/.test(lhs) && !rhs.includes('f(')) {
                targetForAnti = rhs;
            }
            else {
                targetForAnti = lhs;
            }
        }
        const anti = computeAntiderivative(targetForAnti, {
            variable,
            ...(atPoint ? { at: atPoint } : {}),
            steps,
        });
        const ast = anti.expr !== null ? parseExpression(anti.expr) : null;
        return finalizeIntegralEqResult('ivp', variable, ast, anti.evaluate, anti.constantValue, anti.exactConstant, evaluateAt, spec.integralRange, steps, commonOpts, op);
    }
    // Structured Linear ODE mode: coeffDerivative * f'(x) + coeffFunction * f(x) = rhs
    if (spec.coeffDerivative !== undefined || spec.coeffFunction !== undefined || spec.rhs !== undefined) {
        if (!atPoint) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.MISSING_FIELD, op, 'Linear ODE mode requires initial condition "at: { x, y }".');
        }
        const p1Ast = parseExpression(spec.coeffDerivative ?? '1');
        const p0Ast = parseExpression(spec.coeffFunction ?? '0');
        const qAst = parseExpression(spec.rhs ?? '0');
        return solveLinearOdeHidden(p1Ast, p0Ast, qAst, variable, atPoint, evaluateAt, spec.integralRange, steps, commonOpts, op);
    }
    // Equation-string driven modes
    const eq = spec.equation?.trim();
    if (!eq) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.MISSING_FIELD, op, 'Expected an "equation" string or structured differential/integral specification.');
    }
    const { lhs, rhs } = splitEquationSides(eq, op);
    // 1) Integral calls inside equation: Volterra or Fredholm definite-integral-param
    const allIntegrals = extractIntegralCalls(eq);
    if (allIntegrals.length > 0) {
        const lhsIntegrals = extractIntegralCalls(lhs);
        const rhsCalls = extractFunctionCalls(rhs, 'f');
        const lhsCallsOutsideInt = extractFunctionCalls(lhs.replace(lhsIntegrals[0]?.full ?? '', ''), 'f');
        // Case A: Volterra: integral(f(t), t, a, v(x)) = G(x)
        if ((spec.mode === 'volterra-derivative' ||
            (lhsIntegrals.length === 1 && rhsCalls.length === 0 && lhsCallsOutsideInt.length === 0)) &&
            lhsIntegrals.length === 1) {
            const ic = lhsIntegrals[0];
            const dummy = validateId(ic.dummyVar, op);
            const integrandNorm = ic.integrand.replace(/\s+/g, '');
            if (integrandNorm !== `f(${dummy})`) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, `Volterra equation currently expects integrand "f(${dummy})".`);
            }
            const lowerAst = parseExpression(ic.lower);
            const upperAst = parseExpression(ic.upper);
            if (containsVar(lowerAst, variable)) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Volterra lower bound must be constant.');
            }
            const gAst = parseExpression(rhs);
            const gPrimeAst = simplifyCalculusAst(differentiateAstNode(gAst, variable));
            const vAff = matchAffineAst(upperAst, variable);
            if (!vAff || isZeroAst(vAff.a)) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Volterra upper limit must be an affine expression in the active variable.');
            }
            // f(a*x + b) * a = G'(x) => x = (t - b)/a => f(t) = G'((t - b)/a) / a
            const tempVar = '__vt';
            const invArg = divAst(subAst({ kind: 'ident', name: tempVar }, vAff.b), vAff.a);
            const fInT = simplifyCalculusAst(divAst(substituteAstVar(gPrimeAst, variable, invArg), vAff.a));
            const fAst = simplifyCalculusAst(substituteAstVar(fInT, tempVar, { kind: 'ident', name: variable }));
            return finalizeIntegralEqResult('volterra-derivative', variable, fAst, null, null, null, evaluateAt, spec.integralRange, steps, commonOpts, op);
        }
        // Case B: Fredholm definite-integral parameter: alpha*f(x) + ... + integral(kernel*f(t), t, a, b) = ...
        // Replace f(x) -> __fx and each integral(...) -> __Ik
        let rewrittenEq = `(${lhs}) - (${rhs})`;
        const intVarMap = [];
        allIntegrals.forEach((ic, idx) => {
            const sym = `__int_c${idx}`;
            rewrittenEq = rewrittenEq.replace(ic.full, sym);
            const dummy = validateId(ic.dummyVar, op);
            // Extract kernel(t) from ic.integrand = kernel(t)*f(t) or f(t)
            const fToken = `f(${dummy})`;
            let kernelExpr = '1';
            if (ic.integrand.replace(/\s+/g, '') !== fToken) {
                const placeholder = '__fdum';
                const replaced = ic.integrand.replace(new RegExp(`f\\(\\s*${dummy}\\s*\\)`, 'g'), placeholder);
                const rAst = parseExpression(replaced);
                const aff = matchAffineAst(rAst, placeholder);
                if (!aff || !isZeroAst(aff.b)) {
                    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, `Definite-integral parameter integrand "${ic.integrand}" must be linear in f(${dummy}).`);
                }
                kernelExpr = formatAstExpr(aff.a);
            }
            const aVal = evaluateAst(parseExpression(ic.lower), {});
            const bVal = evaluateAst(parseExpression(ic.upper), {});
            if (!Number.isFinite(aVal) || !Number.isFinite(bVal)) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Definite-integral bounds must evaluate to finite numbers.');
            }
            intVarMap.push({ sym, kernelExpr, dummy, a: aVal, b: bVal });
        });
        if (intVarMap.length !== 1) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Expected a single definite integral parameter in equation.');
        }
        const intSpec = intVarMap[0];
        rewrittenEq = rewrittenEq.replace(new RegExp(`f\\(\\s*${variable}\\s*\\)`, 'g'), '__fx');
        const eqAst = parseExpression(rewrittenEq);
        // Express linear equation: A_fx * __fx + B_int * __int_c0 + C_g = 0 -> f(x) = g(x) + lambda * I
        const fxAff = matchAffineAst(eqAst, '__fx');
        if (!fxAff || isZeroAst(fxAff.a)) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Equation must be linear in f(x).');
        }
        const rhsOfFx = simplifyCalculusAst(divAst(negAst(fxAff.b), fxAff.a)); // g(x) + lambda * I
        const intAff = matchAffineAst(rhsOfFx, intSpec.sym);
        if (!intAff || containsVar(intAff.a, variable)) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Integral coefficient must be independent of x.');
        }
        const lambdaAst = intAff.a;
        const gAst = intAff.b;
        const lambdaVal = evaluateAst(lambdaAst, {});
        // I = ∫_a^b k(t) f(t) dt = ∫_a^b k(t) g(t) dt + lambda * I * ∫_a^b k(t) dt
        const kAstVar = substituteAstVar(parseExpression(intSpec.kernelExpr), intSpec.dummy, { kind: 'ident', name: variable });
        const kgAst = simplifyCalculusAst(mulAst(kAstVar, gAst));
        const definiteIntegralHelper = (integrandAst) => {
            const anti = trySymbolicAntiderivativeAst(integrandAst, variable);
            if (anti !== null) {
                const exA = tryExactScalarAtAst(anti.ast, variable, intSpec.a);
                const exB = tryExactScalarAtAst(anti.ast, variable, intSpec.b);
                if (exA && exA.rat && exB && exB.rat) {
                    const diff = ratSub(exB.rat, exA.rat);
                    return { num: ratToNumber(diff), rat: diff };
                }
                const c = compileExpression(formatAstExpr(anti.ast));
                const va = c({ [variable]: intSpec.a });
                const vb = c({ [variable]: intSpec.b });
                if (Number.isFinite(va) && Number.isFinite(vb)) {
                    return { num: vb - va, rat: null };
                }
            }
            const c = compileExpression(formatAstExpr(integrandAst));
            return {
                num: simpsonIntegralLocal((t) => c({ [variable]: t }), intSpec.a, intSpec.b, steps, spec.signal, op),
                rat: null,
            };
        };
        const intKG = definiteIntegralHelper(kgAst);
        const intK = definiteIntegralHelper(kAstVar);
        const denomVal = 1 - lambdaVal * intK.num;
        if (!Number.isFinite(denomVal) || Math.abs(denomVal) < 1e-12) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, op, 'Fredholm integral parameter equation is singular (1 - lambda * ∫ k(t) dt = 0).');
        }
        const cVal = intKG.num / denomVal;
        let exactConst = null;
        let cAst = numToAstNode(cVal);
        const lamRat = tryNodeRat(lambdaAst);
        if (lamRat && intKG.rat && intK.rat) {
            const denomRat = ratSub(RAT_ONE, ratMul(lamRat, intK.rat));
            if (denomRat.num !== 0n) {
                const cRat = ratDiv(intKG.rat, denomRat);
                exactConst = algToExactScalar(algFromRat(cRat));
                cAst = ratToAstNode(cRat);
            }
        }
        const fAst = simplifyCalculusAst(addAst(gAst, mulAst(lambdaAst, cAst)));
        return finalizeIntegralEqResult('definite-integral-param', variable, fAst, null, cVal, exactConst, evaluateAt, spec.integralRange, steps, commonOpts, op);
    }
    // 2) Derivative present -> IVP, Linear ODE, or Separable ODE
    const fCalls = extractFunctionCalls(eq, 'f');
    const hasPrime = fCalls.some((c) => c.isPrime);
    const hasFnVal = fCalls.some((c) => !c.isPrime);
    if (hasPrime) {
        if (!hasFnVal) {
            // Pure f'(x) = rhs(x)
            if (!fCalls.every((c) => c.arg.replace(/\s+/g, '') === variable)) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Derivative argument must match active variable.');
            }
            let rhsExpr = rhs;
            if (fCalls.some((c) => rhs.includes(c.full))) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Expected f\'(x) = g(x) form.');
            }
            const lhsNorm = lhs.replace(/\s+/g, '');
            if (lhsNorm !== `f'(${variable})`) {
                // Rewrite lhs - rhs = 0 solving linearly for f'(x)
                const rw = `(${lhs}) - (${rhs})`.replace(/f'\s*\([^)]+\)/g, '__fp');
                const rwAst = parseExpression(rw);
                const aff = matchAffineAst(rwAst, '__fp');
                if (!aff || isZeroAst(aff.a)) {
                    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Equation must be linear in f\'(x).');
                }
                rhsExpr = formatAstExpr(divAst(negAst(aff.b), aff.a));
            }
            const anti = computeAntiderivative(rhsExpr, {
                variable,
                ...(atPoint ? { at: atPoint } : {}),
                steps,
            });
            return finalizeIntegralEqResult('ivp', variable, anti.expr !== null ? parseExpression(anti.expr) : null, anti.evaluate, anti.constantValue, anti.exactConstant, evaluateAt, spec.integralRange, steps, commonOpts, op);
        }
        if (!atPoint) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.MISSING_FIELD, op, 'Differential equation with f(x) and f\'(x) requires initial condition "at: { x, y }".');
        }
        // Rewrite equation LHS - RHS = 0 replacing f'(x) -> __fp and f(x) -> __fy
        const rw = `(${lhs}) - (${rhs})`
            .replace(new RegExp(`f'\\(\\s*${variable}\\s*\\)`, 'g'), '__fp')
            .replace(new RegExp(`f\\(\\s*${variable}\\s*\\)`, 'g'), '__fy');
        const rwAst = parseExpression(rw);
        // Check linear in __fp AND linear in __fy
        const fpAff = matchAffineAst(rwAst, '__fp');
        if (fpAff && !isZeroAst(fpAff.a) && !containsVar(fpAff.a, '__fy')) {
            const fyAff = matchAffineAst(fpAff.b, '__fy');
            if (fyAff) {
                // p1 * f'(x) + p0 * f(x) + rest = 0 => p1*f' + p0*f = -rest
                const p1Ast = fpAff.a;
                const p0Ast = fyAff.a;
                const qAst = negAst(fyAff.b);
                return solveLinearOdeHidden(p1Ast, p0Ast, qAst, variable, atPoint, evaluateAt, spec.integralRange, steps, commonOpts, op);
            }
        }
        // Separable ODE check: a(x, __fy) * __fp + b(x, __fy) = 0 -> __fp = -b / a = h(x) * phi(__fy)
        if (fpAff && !isZeroAst(fpAff.a)) {
            const slopeExpr = simplifyCalculusAst(divAst(negAst(fpAff.b), fpAff.a)); // y' = F(x, y)
            // Attempt variable separation: split slopeExpr = h(x) * psi(y)
            const splitSep = (n) => {
                const s = simplifyCalculusAst(n);
                const hasX = containsVar(s, variable);
                const hasY = containsVar(s, '__fy');
                if (!hasX)
                    return { xPart: { kind: 'number', value: 1 }, yPart: s };
                if (!hasY)
                    return { xPart: s, yPart: { kind: 'number', value: 1 } };
                if (s.kind === 'unary' && s.op === '-') {
                    const inner = splitSep(s.arg);
                    return inner ? { xPart: negAst(inner.xPart), yPart: inner.yPart } : null;
                }
                if (s.kind === 'binary' && s.op === '*') {
                    const l = splitSep(s.left);
                    const r = splitSep(s.right);
                    if (l && r) {
                        return { xPart: mulAst(l.xPart, r.xPart), yPart: mulAst(l.yPart, r.yPart) };
                    }
                }
                if (s.kind === 'binary' && s.op === '/') {
                    const l = splitSep(s.left);
                    const r = splitSep(s.right);
                    if (l && r) {
                        return { xPart: divAst(l.xPart, r.xPart), yPart: divAst(l.yPart, r.yPart) };
                    }
                }
                return null;
            };
            const sep = splitSep(slopeExpr);
            if (sep !== null && !isZeroAst(sep.yPart)) {
                // ∫ (1 / psi(y)) dy = ∫ h(x) dx
                const invPsi = simplifyCalculusAst(divAst({ kind: 'number', value: 1 }, sep.yPart));
                const phiInt = trySymbolicAntiderivativeAst(invPsi, '__fy');
                const hInt = trySymbolicAntiderivativeAst(sep.xPart, variable);
                if (phiInt && hInt) {
                    const phiAtY0 = evaluateAst(phiInt.ast, { __fy: atPoint[1] });
                    const hAtX0 = evaluateAst(hInt.ast, { [variable]: atPoint[0] });
                    if (Number.isFinite(phiAtY0) && Number.isFinite(hAtX0)) {
                        const cNum = phiAtY0 - hAtX0;
                        const rhsTotal = addAst(hInt.ast, numToAstNode(cNum));
                        // Solve simple invertible Φ(y) = rhsTotal for y:
                        // (a) -1/y or k/y^p or c*y^p or ln|y|
                        let solvedYAst = null;
                        const p = phiInt.ast;
                        // Case: c * y^r = R
                        const { constPart: cPhi, varPart: vPhi } = splitConstFactor(p, '__fy');
                        if (vPhi.kind === 'binary' && vPhi.op === '/' && !containsVar(vPhi.left, '__fy')) {
                            const effectiveC = mulAst(cPhi, vPhi.left);
                            if (vPhi.right.kind === 'ident' && vPhi.right.name === '__fy') {
                                // effectiveC / y = rhsTotal => y = effectiveC / rhsTotal
                                solvedYAst = divAst(effectiveC, rhsTotal);
                            }
                            else if (vPhi.right.kind === 'binary' &&
                                vPhi.right.op === '^' &&
                                vPhi.right.left.kind === 'ident' &&
                                vPhi.right.left.name === '__fy') {
                                const rRat = tryNodeRat(vPhi.right.right);
                                if (rRat && rRat.den === 1n && rRat.num === 1n) {
                                    solvedYAst = divAst(effectiveC, rhsTotal);
                                }
                            }
                        }
                        else if (vPhi.kind === 'binary' &&
                            vPhi.op === '^' &&
                            vPhi.left.kind === 'ident' &&
                            vPhi.left.name === '__fy') {
                            const rRat = tryNodeRat(vPhi.right);
                            if (rRat && rRat.num !== 0n && rRat.den === 1n && rRat.num === -1n) {
                                // cPhi / y = rhsTotal => y = cPhi / rhsTotal
                                solvedYAst = divAst(cPhi, rhsTotal);
                            }
                            else if (rRat && rRat.num === 1n && rRat.den === 2n) {
                                // cPhi * sqrt(y) = rhsTotal => y = (rhsTotal / cPhi)^2
                                solvedYAst = powAst(divAst(rhsTotal, cPhi), { kind: 'number', value: 2 });
                            }
                        }
                        else if (vPhi.kind === 'ident' && vPhi.name === '__fy') {
                            solvedYAst = divAst(rhsTotal, cPhi);
                        }
                        else if (vPhi.kind === 'call' && vPhi.name === 'ln') {
                            const targetExp = { kind: 'call', name: 'exp', arg: divAst(rhsTotal, cPhi) };
                            solvedYAst = atPoint[1] < 0 ? negAst(targetExp) : targetExp;
                        }
                        if (solvedYAst) {
                            return finalizeIntegralEqResult('separable-ode', variable, solvedYAst, null, cNum, null, evaluateAt, spec.integralRange, steps, commonOpts, op);
                        }
                    }
                }
            }
            // Numeric RK4 fallback for general f'(x) = F(x, f(x))
            const fC = compileExpression(formatAstExpr(slopeExpr));
            const rhsNum = (x, y) => fC({ [variable]: x, __fy: y });
            const fallbackFn = (x) => solveScalarOdePointRk4(rhsNum, atPoint[0], atPoint[1], x, Math.max(200, steps), op);
            return finalizeIntegralEqResult('separable-ode', variable, null, fallbackFn, null, null, evaluateAt, spec.integralRange, steps, commonOpts, op);
        }
    }
    // 3) Functional Symmetry involution: a*f(x) + b*f(sigma(x)) = g(x) where sigma(sigma(x)) == x
    if (!hasPrime && hasFnVal) {
        const uniqueArgs = [];
        for (const c of fCalls) {
            if (!uniqueArgs.includes(c.arg))
                uniqueArgs.push(c.arg);
        }
        if (uniqueArgs.length === 2 && uniqueArgs.includes(variable)) {
            const otherArg = uniqueArgs.find((a) => a !== variable);
            const sigmaAst = parseExpression(otherArg);
            // Verify sigma(sigma(x)) == x numerically
            const sigmaComp = compileExpression(formatAstExpr(sigmaAst));
            const xs = [0.43, 1.37, 2.19];
            const isInvolution = xs.every((x) => {
                const sx = sigmaComp({ [variable]: x });
                const ssx = sigmaComp({ [variable]: sx });
                return Number.isFinite(ssx) && Math.abs(ssx - x) < 1e-8;
            });
            if (!isInvolution) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, `Functional argument "${otherArg}" is not an involution (sigma(sigma(x)) != x).`);
            }
            // Rewrite LHS - RHS replacing f(x) -> __fa and f(sigma(x)) -> __fb
            let rw = `(${lhs}) - (${rhs})`;
            for (const c of fCalls) {
                const rep = c.arg === variable ? '__fa' : '__fb';
                rw = rw.replace(c.full, rep);
            }
            const rwAst = parseExpression(rw);
            const affA = matchAffineAst(rwAst, '__fa');
            if (!affA) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Functional equation must be linear in f(x).');
            }
            const affB = matchAffineAst(affA.b, '__fb');
            if (!affB) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Functional equation must be linear in f(sigma(x)).');
            }
            // a * f(x) + b * f(sigma(x)) = g(x), where a = affA.a, b = affB.a, g(x) = -affB.b
            const aNode = affA.a;
            const bNode = affB.a;
            const gNode = negAst(affB.b);
            if (containsVar(aNode, variable) || containsVar(bNode, variable)) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Functional symmetry solver expects constant coefficients a, b.');
            }
            const detAst = simplifyCalculusAst(subAst(powAst(aNode, { kind: 'number', value: 2 }), powAst(bNode, { kind: 'number', value: 2 })));
            if (isZeroAst(detAst)) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, op, 'System is degenerate (a^2 - b^2 = 0); f(x) is not uniquely determined pointwise.');
            }
            const gSigma = substituteAstVar(gNode, variable, sigmaAst);
            const solAst = simplifyCalculusAst(divAst(subAst(mulAst(aNode, gNode), mulAst(bNode, gSigma)), detAst));
            return finalizeIntegralEqResult('functional-symmetry', variable, solAst, null, null, null, evaluateAt, spec.integralRange, steps, commonOpts, op);
        }
    }
    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, `Unsupported integral/functional equation format: "${eq}".`);
}
