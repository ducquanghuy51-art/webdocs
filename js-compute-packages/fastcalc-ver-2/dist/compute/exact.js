import { FastCalcError, FASTCALC_ERROR_CODES } from '../errors/index.js';
import { gcdBigInt, kahanSum, lcmBigInt, ratAbs, ratAdd, ratCompare, ratDiv, ratEquals, ratMul, ratNeg, ratNormalize, ratParse, ratPow, ratSub, ratToMixed, ratToNumber, ratToString, welfordStats, } from '../internal/math/index.js';
import { evaluateAst, getCallArgs, parseExpression } from '../internal/parser/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertPlainObject, rejectUnknownKeys } from '../internal/validation/index.js';
/** Public exact rational & numerically compensated math namespace. */
export const BigRatMath = deepFreeze({
    parse: ratParse,
    normalize: ratNormalize,
    add: ratAdd,
    sub: ratSub,
    mul: ratMul,
    div: ratDiv,
    pow: ratPow,
    abs: ratAbs,
    neg: ratNeg,
    compare: ratCompare,
    equals: ratEquals,
    gcd: gcdBigInt,
    lcm: lcmBigInt,
    toNumber: ratToNumber,
    toString: ratToString,
    toMixed: ratToMixed,
    kahanSum,
    welfordStats,
});
function bigintSqrtFloor(n) {
    if (n < 0n) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, 'bigintSqrtFloor', 'Cannot take square root of negative integer.');
    }
    if (n < 2n)
        return n;
    let x = n;
    let y = (x + 1n) >> 1n;
    while (y < x) {
        x = y;
        y = (x + n / x) >> 1n;
    }
    return x;
}
function bigintNthRootExact(n, k) {
    if (k <= 0n)
        return null;
    if (n === 0n)
        return 0n;
    if (n === 1n)
        return 1n;
    if (k === 1n)
        return n;
    if (n < 0n) {
        if (k % 2n === 0n)
            return null;
        const pos = bigintNthRootExact(-n, k);
        return pos === null ? null : -pos;
    }
    let lo = 1n;
    let hi = n;
    while (lo <= hi) {
        const mid = (lo + hi) >> 1n;
        const p = mid ** k;
        if (p === n)
            return mid;
        if (p < n)
            lo = mid + 1n;
        else
            hi = mid - 1n;
    }
    return null;
}
function modPowBigInt(base, exp, mod) {
    let result = 1n;
    let b = ((base % mod) + mod) % mod;
    let e = exp;
    while (e > 0n) {
        if ((e & 1n) === 1n)
            result = (result * b) % mod;
        e >>= 1n;
        b = (b * b) % mod;
    }
    return result;
}
function isPrimeBigInt(n) {
    if (n < 2n)
        return false;
    const smallPrimes = [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n];
    for (const p of smallPrimes) {
        if (n === p)
            return true;
        if (n % p === 0n)
            return false;
    }
    let d = n - 1n;
    let s = 0;
    while ((d & 1n) === 0n) {
        d >>= 1n;
        s += 1;
    }
    for (const a of smallPrimes) {
        if (a >= n)
            continue;
        let x = modPowBigInt(a, d, n);
        if (x === 1n || x === n - 1n)
            continue;
        let composite = true;
        for (let r = 1; r < s; r += 1) {
            x = (x * x) % n;
            if (x === n - 1n) {
                composite = false;
                break;
            }
        }
        if (composite)
            return false;
    }
    return true;
}
class NonExactSignal {
}
function ratToExactPow(base, exp, operation) {
    const b = ratNormalize(base.num, base.den);
    const e = ratNormalize(exp.num, exp.den);
    if (e.den === 1n) {
        return ratPow(b, e.num);
    }
    if (e.den > 64n) {
        throw new NonExactSignal();
    }
    if (b.num === 0n) {
        if (e.num < 0n) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, operation, 'Zero cannot be raised to a negative power.', { reason: 'division-by-zero' });
        }
        return Object.freeze({ num: 0n, den: 1n });
    }
    const numRoot = bigintNthRootExact(b.num, e.den);
    const denRoot = bigintNthRootExact(b.den, e.den);
    if (numRoot === null || denRoot === null) {
        throw new NonExactSignal();
    }
    return ratPow(ratNormalize(numRoot, denRoot), e.num);
}
function tryExactRatLog(base, val) {
    const b = ratNormalize(base.num, base.den);
    const v = ratNormalize(val.num, val.den);
    if (b.num <= 0n || v.num <= 0n)
        return null;
    if (b.num === 1n && b.den === 1n)
        return null;
    if (v.num === 1n && v.den === 1n)
        return { num: 0n, den: 1n };
    // Solve b^(p/q) = v <=> b^p = v^q with gcd(|p|, q) = 1
    for (let q = 1n; q <= 16n; q += 1n) {
        const vPowQ = ratPow(v, q);
        if (vPowQ.num > 10n ** 36n || vPowQ.den > 10n ** 36n)
            break;
        // Check positive p
        for (let p = 1n; p <= 48n; p += 1n) {
            if (gcdBigInt(p, q) !== 1n)
                continue;
            const bPowP = ratPow(b, p);
            if (ratEquals(bPowP, vPowQ)) {
                return ratNormalize(p, q);
            }
            if (bPowP.num > 10n ** 36n || bPowP.den > 10n ** 36n)
                break;
        }
        // Check negative p
        const bInv = ratDiv({ num: 1n, den: 1n }, b);
        for (let p = 1n; p <= 48n; p += 1n) {
            if (gcdBigInt(p, q) !== 1n)
                continue;
            const bPowNegP = ratPow(bInv, p);
            if (ratEquals(bPowNegP, vPowQ)) {
                return ratNormalize(-p, q);
            }
            if (bPowNegP.num > 10n ** 36n || bPowNegP.den > 10n ** 36n)
                break;
        }
    }
    return null;
}
function evalNodeExact(node, vars, operation) {
    switch (node.kind) {
        case 'number':
            return ratParse(node.value);
        case 'ident': {
            if (Object.prototype.hasOwnProperty.call(vars, node.name)) {
                const val = vars[node.name];
                if (val !== undefined)
                    return val;
            }
            if (node.name === 'pi' || node.name === 'PI' || node.name === 'e' || node.name === 'E') {
                throw new NonExactSignal();
            }
            throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, operation, `Unbound identifier "${node.name}".`, { identifier: node.name });
        }
        case 'unary': {
            const v = evalNodeExact(node.arg, vars, operation);
            return node.op === '-' ? ratNeg(v) : v;
        }
        case 'binary': {
            const l = evalNodeExact(node.left, vars, operation);
            const r = evalNodeExact(node.right, vars, operation);
            switch (node.op) {
                case '+':
                    return ratAdd(l, r);
                case '-':
                    return ratSub(l, r);
                case '*':
                    return ratMul(l, r);
                case '/':
                    return ratDiv(l, r);
                case '^':
                    return ratToExactPow(l, r, operation);
            }
        }
        case 'call': {
            const args = getCallArgs(node);
            if (node.name === 'logBase') {
                if (args.length !== 2)
                    throw new NonExactSignal();
                const baseVal = evalNodeExact(args[0], vars, operation);
                const xVal = evalNodeExact(args[1], vars, operation);
                const exactLog = tryExactRatLog(baseVal, xVal);
                if (exactLog)
                    return exactLog;
                throw new NonExactSignal();
            }
            const arg = evalNodeExact(args[0], vars, operation);
            switch (node.name) {
                case 'abs':
                    return ratAbs(arg);
                case 'sign':
                    return ratNormalize(arg.num === 0n ? 0n : arg.num > 0n ? 1n : -1n, 1n);
                case 'floor': {
                    if (arg.den === 1n)
                        return arg;
                    const q = arg.num / arg.den;
                    return ratNormalize(arg.num < 0n ? q - 1n : q, 1n);
                }
                case 'ceil': {
                    if (arg.den === 1n)
                        return arg;
                    const q = arg.num / arg.den;
                    return ratNormalize(arg.num > 0n ? q + 1n : q, 1n);
                }
                case 'trunc':
                    return ratNormalize(arg.num / arg.den, 1n);
                case 'frac': {
                    const fl = arg.den === 1n ? arg.num : arg.num < 0n ? arg.num / arg.den - 1n : arg.num / arg.den;
                    return ratSub(arg, ratNormalize(fl, 1n));
                }
                case 'round': {
                    if (arg.den === 1n)
                        return arg;
                    // Match JS Math.round (half towards +Infinity)
                    const doubled = arg.num * 2n;
                    const floorHalf = (doubled + arg.den) / (2n * arg.den);
                    if (doubled + arg.den < 0n && (doubled + arg.den) % (2n * arg.den) !== 0n) {
                        return ratNormalize(floorHalf - 1n, 1n);
                    }
                    return ratNormalize(floorHalf, 1n);
                }
                case 'sqrt':
                    return ratToExactPow(arg, { num: 1n, den: 2n }, operation);
                case 'cbrt':
                    return ratToExactPow(arg, { num: 1n, den: 3n }, operation);
                case 'log2': {
                    const exactLog = tryExactRatLog({ num: 2n, den: 1n }, arg);
                    if (exactLog)
                        return exactLog;
                    throw new NonExactSignal();
                }
                case 'log': {
                    const exactLog = tryExactRatLog({ num: 10n, den: 1n }, arg);
                    if (exactLog)
                        return exactLog;
                    throw new NonExactSignal();
                }
                case 'ln': {
                    if (arg.num === 1n && arg.den === 1n)
                        return ratNormalize(0n, 1n);
                    throw new NonExactSignal();
                }
                case 'exp': {
                    if (arg.num === 0n)
                        return ratNormalize(1n, 1n);
                    throw new NonExactSignal();
                }
                default:
                    throw new NonExactSignal();
            }
        }
    }
}
function isAstNode(input) {
    return (typeof input === 'object' &&
        input !== null &&
        'kind' in input &&
        typeof input.kind === 'string' &&
        ['number', 'ident', 'unary', 'binary', 'call'].includes(input.kind));
}
/** Evaluate an expression using exact BigRat rational arithmetic when possible. */
export function evaluateExact(exprOrAst, vars = {}) {
    assertPlainObject(vars, 'evaluateExact');
    const ast = typeof exprOrAst === 'string' ? parseExpression(exprOrAst) : exprOrAst;
    if (!isAstNode(ast)) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'evaluateExact', 'Expected an expression string or ExprNode AST.');
    }
    const ratVars = {};
    const numVars = {};
    for (const [k, v] of Object.entries(vars)) {
        const r = ratParse(v);
        ratVars[k] = r;
        numVars[k] = ratToNumber(r);
    }
    try {
        const rat = evalNodeExact(ast, ratVars, 'evaluateExact');
        const exact = ratToString(rat);
        const val = ratToNumber(rat);
        return deepFreeze({
            kind: 'exact-eval',
            value: Number.isFinite(val) ? val : null,
            exact,
            display: exact,
            rat,
            isExact: true,
        });
    }
    catch (err) {
        if (err instanceof NonExactSignal) {
            const val = evaluateAst(ast, numVars);
            const finite = Number.isFinite(val);
            return deepFreeze({
                kind: 'exact-eval',
                value: finite ? val : null,
                exact: undefined,
                display: finite ? String(val) : String(val),
                rat: null,
                isExact: false,
            });
        }
        throw err;
    }
}
/** Simplify a square root or cube root of an integer or rational number, rationalizing denominators. */
export function simplifyRadical(radicand, options = {}) {
    assertPlainObject(options, 'simplifyRadical');
    rejectUnknownKeys(options, ['index', 'coeff'], 'simplifyRadical');
    const index = options.index ?? 2;
    if (index !== 2 && index !== 3) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, 'simplifyRadical', `Radical index must be 2 or 3 (received ${String(index)}).`);
    }
    let coeff = options.coeff !== undefined ? ratParse(options.coeff) : ratNormalize(1n, 1n);
    let rad = ratParse(radicand);
    if (rad.num === 0n || coeff.num === 0n) {
        return deepFreeze({
            kind: 'radical',
            index,
            coeff: ratNormalize(0n, 1n),
            radicand: 1n,
            isRational: true,
            exact: '0',
            latex: '0',
            value: 0,
        });
    }
    if (rad.num < 0n) {
        if (index === 2) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, 'simplifyRadical', 'Square root of a negative number is not real.', { reason: 'negative-even-radicand' });
        }
        coeff = ratNeg(coeff);
        rad = ratAbs(rad);
    }
    // Rationalize denominator: num/den = (num * den^(index - 1)) / den^index
    const denFactor = rad.den;
    const scaledInt = rad.num * denFactor ** BigInt(index - 1);
    coeff = ratDiv(coeff, ratNormalize(denFactor, 1n));
    let rem = scaledInt;
    let extracted = 1n;
    const idxBig = BigInt(index);
    // Factor out 2^index
    const pow2 = 2n ** idxBig;
    while (rem % pow2 === 0n) {
        rem /= pow2;
        extracted *= 2n;
    }
    // Factor out odd primes^index
    let p = 3n;
    let steps = 0;
    const maxSteps = 100_000;
    while (p ** idxBig <= rem) {
        steps += 1;
        if (steps > maxSteps) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.LIMIT_EXCEEDED, 'simplifyRadical', 'Radicand is too large for exact factor extraction.');
        }
        const pk = p ** idxBig;
        while (rem % pk === 0n) {
            rem /= pk;
            extracted *= p;
        }
        p += 2n;
    }
    coeff = ratMul(coeff, ratNormalize(extracted, 1n));
    const isRational = rem === 1n;
    const coeffStr = ratToString(coeff);
    const coeffLatex = coeff.den === 1n
        ? coeff.num.toString()
        : `${coeff.num < 0n ? '-' : ''}\\frac{${(coeff.num < 0n ? -coeff.num : coeff.num).toString()}}{${coeff.den.toString()}}`;
    let exact;
    let latex;
    const fnName = index === 2 ? 'sqrt' : 'cbrt';
    const radLatex = index === 2 ? `\\sqrt{${rem.toString()}}` : `\\sqrt[3]{${rem.toString()}}`;
    if (isRational) {
        exact = coeffStr;
        latex = coeffLatex;
    }
    else if (coeff.num === 1n && coeff.den === 1n) {
        exact = `${fnName}(${rem.toString()})`;
        latex = radLatex;
    }
    else if (coeff.num === -1n && coeff.den === 1n) {
        exact = `-${fnName}(${rem.toString()})`;
        latex = `-${radLatex}`;
    }
    else if (coeff.den === 1n) {
        exact = `${coeffStr}*${fnName}(${rem.toString()})`;
        latex = `${coeffLatex}${radLatex}`;
    }
    else {
        exact = `(${coeffStr})*${fnName}(${rem.toString()})`;
        const sign = coeff.num < 0n ? '-' : '';
        const absNum = coeff.num < 0n ? -coeff.num : coeff.num;
        const numPart = absNum === 1n ? '' : absNum.toString();
        latex = `${sign}\\frac{${numPart}${radLatex}}{${coeff.den.toString()}}`;
    }
    const value = ratToNumber(coeff) * (isRational ? 1 : index === 2 ? Math.sqrt(Number(rem)) : Math.cbrt(Number(rem)));
    return deepFreeze({
        kind: 'radical',
        index,
        coeff,
        radicand: rem,
        isRational,
        exact,
        latex,
        value,
    });
}
function isSimpleLiteral(s) {
    const t = s.trim();
    if (/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(t))
        return true;
    if (/^[+-]?(\d+(\.\d*)?|\.\d+)\s*\/\s*[+-]?(\d+(\.\d*)?|\.\d+)$/.test(t))
        return true;
    return false;
}
/** Classify a number or numeric expression across standard number sets (N, N*, Z, Q, R, I). */
export function classifyNumber(input) {
    if (typeof input === 'number') {
        if (Number.isNaN(input)) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'classifyNumber', 'NaN is not a valid number.');
        }
        if (!Number.isFinite(input)) {
            return deepFreeze({
                kind: 'number-classification',
                value: input,
                inN: false,
                inNStar: false,
                inZ: false,
                inQ: false,
                inR: false,
                isIrrational: false,
                isEven: null,
                isOdd: null,
                isPrime: null,
                isPerfectSquare: null,
                sets: [],
            });
        }
    }
    let rat = null;
    let value;
    let exact;
    if (typeof input === 'string' && !isSimpleLiteral(input)) {
        const evalRes = evaluateExact(input);
        if (evalRes.value === null) {
            return deepFreeze({
                kind: 'number-classification',
                value: Number.NaN,
                inN: false,
                inNStar: false,
                inZ: false,
                inQ: false,
                inR: false,
                isIrrational: false,
                isEven: null,
                isOdd: null,
                isPrime: null,
                isPerfectSquare: null,
                sets: [],
            });
        }
        value = evalRes.value;
        rat = evalRes.rat;
        exact = evalRes.exact;
    }
    else {
        rat = ratParse(input);
        value = ratToNumber(rat);
        exact = ratToString(rat);
    }
    const inR = Number.isFinite(value);
    const inQ = inR && rat !== null;
    const isIrrational = inR && !inQ;
    const inZ = inQ && rat !== null && rat.den === 1n;
    const intVal = inZ && rat !== null ? rat.num : null;
    const inN = intVal !== null && intVal >= 0n;
    const inNStar = intVal !== null && intVal > 0n;
    let isEven = null;
    let isOdd = null;
    let isPrime = null;
    let isPerfectSquare = null;
    if (intVal !== null) {
        isEven = intVal % 2n === 0n;
        isOdd = !isEven;
        isPrime = intVal >= 2n ? isPrimeBigInt(intVal) : false;
        if (intVal >= 0n) {
            const r = bigintSqrtFloor(intVal);
            isPerfectSquare = r * r === intVal;
        }
        else {
            isPerfectSquare = false;
        }
    }
    const sets = [];
    if (inNStar)
        sets.push('N*');
    if (inN)
        sets.push('N');
    if (inZ)
        sets.push('Z');
    if (inQ)
        sets.push('Q');
    if (isIrrational)
        sets.push('I');
    if (inR)
        sets.push('R');
    return deepFreeze({
        kind: 'number-classification',
        value,
        exact,
        inN,
        inNStar,
        inZ,
        inQ,
        inR,
        isIrrational,
        isEven,
        isOdd,
        isPrime,
        isPerfectSquare,
        sets,
    });
}
const VALID_SETS = ['N', 'N*', 'Z', 'Q', 'R', 'I'];
/** Check whether a number or numeric expression belongs to a given number set (N, N*, Z, Q, R, I). */
export function isInNumberSet(input, set) {
    if (!VALID_SETS.includes(set)) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, 'isInNumberSet', `Unknown number set "${String(set)}". Expected one of N, N*, Z, Q, R, I.`);
    }
    const info = classifyNumber(input);
    switch (set) {
        case 'N':
            return info.inN;
        case 'N*':
            return info.inNStar;
        case 'Z':
            return info.inZ;
        case 'Q':
            return info.inQ;
        case 'R':
            return info.inR;
        case 'I':
            return info.isIrrational;
    }
}
