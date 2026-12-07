import { FastCalcError, FASTCALC_ERROR_CODES } from '../errors/index.js';
import { ratAbs, ratAdd, ratDiv, ratMul, ratNeg, ratNormalize, ratParse, ratSub, ratToNumber, } from '../internal/math/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertPlainObject, checkAborted, enforceLimit, rejectUnknownKeys, validateFinite, } from '../internal/validation/index.js';
import { algFromQuad, algFromRat, algToExactScalar } from './equations.js';
import { simplifyRadical } from './exact.js';
const MAX_COMPLEX_EXPR_LEN = 512;
const MAX_COMPLEX_DEPTH = 48;
const MAX_ROOT_ORDER = 100;
const EPS = 1e-11;
const RAT_ZERO = Object.freeze({ num: 0n, den: 1n });
const RAT_ONE = Object.freeze({ num: 1n, den: 1n });
const RAT_NEG_ONE = Object.freeze({ num: -1n, den: 1n });
function cleanFloat(x) {
    if (!Number.isFinite(x))
        return x;
    return Math.abs(x) < 1e-12 ? 0 : x;
}
function makeCVal(re, im, ratRe = null, ratIm = null) {
    return {
        re: cleanFloat(re),
        im: cleanFloat(im),
        ratRe,
        ratIm,
    };
}
function cFromRat(re, im = RAT_ZERO) {
    return makeCVal(ratToNumber(re), ratToNumber(im), re, im);
}
function tryRatFromNumber(x) {
    if (!Number.isFinite(x))
        return null;
    if (Math.abs(x) < 1e-12)
        return RAT_ZERO;
    if (Number.isSafeInteger(x))
        return ratNormalize(BigInt(x), 1n);
    return null;
}
function cAdd(a, b) {
    const ratRe = a.ratRe && b.ratRe ? ratAdd(a.ratRe, b.ratRe) : null;
    const ratIm = a.ratIm && b.ratIm ? ratAdd(a.ratIm, b.ratIm) : null;
    return makeCVal(a.re + b.re, a.im + b.im, ratRe, ratIm);
}
function cSub(a, b) {
    const ratRe = a.ratRe && b.ratRe ? ratSub(a.ratRe, b.ratRe) : null;
    const ratIm = a.ratIm && b.ratIm ? ratSub(a.ratIm, b.ratIm) : null;
    return makeCVal(a.re - b.re, a.im - b.im, ratRe, ratIm);
}
function cNeg(a) {
    return makeCVal(-a.re, -a.im, a.ratRe ? ratNeg(a.ratRe) : null, a.ratIm ? ratNeg(a.ratIm) : null);
}
function cConj(a) {
    return makeCVal(a.re, -a.im, a.ratRe, a.ratIm ? ratNeg(a.ratIm) : null);
}
function cMul(a, b) {
    let ratRe = null;
    let ratIm = null;
    if (a.ratRe && a.ratIm && b.ratRe && b.ratIm) {
        ratRe = ratSub(ratMul(a.ratRe, b.ratRe), ratMul(a.ratIm, b.ratIm));
        ratIm = ratAdd(ratMul(a.ratRe, b.ratIm), ratMul(a.ratIm, b.ratRe));
    }
    return makeCVal(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re, ratRe, ratIm);
}
function cDiv(a, b, operation) {
    const denom = b.re * b.re + b.im * b.im;
    if (denom <= 1e-28) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, operation, 'Division by zero in complex arithmetic.');
    }
    let ratRe = null;
    let ratIm = null;
    if (a.ratRe && a.ratIm && b.ratRe && b.ratIm) {
        const ratDen = ratAdd(ratMul(b.ratRe, b.ratRe), ratMul(b.ratIm, b.ratIm));
        if (ratDen.num !== 0n) {
            ratRe = ratDiv(ratAdd(ratMul(a.ratRe, b.ratRe), ratMul(a.ratIm, b.ratIm)), ratDen);
            ratIm = ratDiv(ratSub(ratMul(a.ratIm, b.ratRe), ratMul(a.ratRe, b.ratIm)), ratDen);
        }
    }
    return makeCVal((a.re * b.re + a.im * b.im) / denom, (a.im * b.re - a.re * b.im) / denom, ratRe, ratIm);
}
function cPowInt(base, exp, operation) {
    if (!Number.isSafeInteger(exp)) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, 'Integer exponent required.');
    }
    if (exp === 0) {
        return cFromRat(RAT_ONE, RAT_ZERO);
    }
    // Exact shortcut for powers of i or -i (even huge exponents like i^2025)
    if (Math.abs(base.re) < EPS && Math.abs(Math.abs(base.im) - 1) < EPS) {
        const s = base.im > 0 ? 1 : -1;
        const mod4 = ((exp % 4) + 4) % 4;
        let out;
        if (mod4 === 0)
            out = cFromRat(RAT_ONE, RAT_ZERO);
        else if (mod4 === 1)
            out = cFromRat(RAT_ZERO, RAT_ONE);
        else if (mod4 === 2)
            out = cFromRat(RAT_NEG_ONE, RAT_ZERO);
        else
            out = cFromRat(RAT_ZERO, RAT_NEG_ONE);
        if (s === -1 && Math.abs(exp % 2) === 1) {
            out = cNeg(out);
        }
        return out;
    }
    let cur = base;
    let e = exp;
    if (e < 0) {
        cur = cDiv(cFromRat(RAT_ONE, RAT_ZERO), cur, operation);
        e = -e;
    }
    if (cur.ratRe && cur.ratIm && e <= 40) {
        let res = cFromRat(RAT_ONE, RAT_ZERO);
        let p = cur;
        let k = e;
        while (k > 0) {
            if ((k & 1) === 1)
                res = cMul(res, p);
            k >>= 1;
            if (k > 0) {
                p = cMul(p, p);
                // Guard against BigInt blowup
                if (p.ratRe &&
                    p.ratIm &&
                    (p.ratRe.num.toString().length > 80 || p.ratIm.den.toString().length > 80)) {
                    return cPowDeMoivre(base, exp, operation);
                }
            }
        }
        return res;
    }
    return cPowDeMoivre(base, exp, operation);
}
function cPowDeMoivre(base, exp, operation) {
    const r = Math.hypot(base.re, base.im);
    if (r < EPS) {
        if (exp < 0) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, operation, 'Zero cannot be raised to a negative power.');
        }
        return exp === 0 ? cFromRat(RAT_ONE, RAT_ZERO) : cFromRat(RAT_ZERO, RAT_ZERO);
    }
    const theta = Math.atan2(base.im, base.re);
    const rn = Math.pow(r, exp);
    const angle = exp * theta;
    const re = cleanFloat(rn * Math.cos(angle));
    const im = cleanFloat(rn * Math.sin(angle));
    const rRe = Number.isInteger(Math.round(re)) && Math.abs(re - Math.round(re)) < 1e-9
        ? ratNormalize(BigInt(Math.round(re)), 1n)
        : null;
    const rIm = Number.isInteger(Math.round(im)) && Math.abs(im - Math.round(im)) < 1e-9
        ? ratNormalize(BigInt(Math.round(im)), 1n)
        : null;
    return makeCVal(rRe ? ratToNumber(rRe) : re, rIm ? ratToNumber(rIm) : im, rRe, rIm);
}
function cExp(z) {
    const ea = Math.exp(z.re);
    return makeCVal(ea * Math.cos(z.im), ea * Math.sin(z.im));
}
function cLn(z, operation) {
    const r = Math.hypot(z.re, z.im);
    if (r < EPS) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, operation, 'Complex logarithm is undefined at z = 0.');
    }
    return makeCVal(Math.log(r), Math.atan2(z.im, z.re));
}
function cPow(base, exp, operation) {
    if (Math.abs(exp.im) < EPS && Math.abs(exp.re - Math.round(exp.re)) < EPS) {
        return cPowInt(base, Math.round(exp.re), operation);
    }
    if (Math.hypot(base.re, base.im) < EPS) {
        if (exp.re <= 0) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, operation, 'Zero cannot be raised to a non-positive power.');
        }
        return cFromRat(RAT_ZERO, RAT_ZERO);
    }
    return cExp(cMul(exp, cLn(base, operation)));
}
function cSqrt(z) {
    const r = Math.hypot(z.re, z.im);
    if (r < EPS)
        return cFromRat(RAT_ZERO, RAT_ZERO);
    if (Math.abs(z.im) < EPS) {
        if (z.re >= 0) {
            if (z.ratRe) {
                try {
                    const rad = simplifyRadical(z.ratRe);
                    if (rad.isRational)
                        return cFromRat(rad.coeff, RAT_ZERO);
                }
                catch {
                    // fallback numeric
                }
            }
            return makeCVal(Math.sqrt(z.re), 0);
        }
        if (z.ratRe) {
            try {
                const rad = simplifyRadical(ratNeg(z.ratRe));
                if (rad.isRational)
                    return cFromRat(RAT_ZERO, rad.coeff);
            }
            catch {
                // fallback numeric
            }
        }
        return makeCVal(0, Math.sqrt(-z.re));
    }
    const u = Math.sqrt(Math.max(0, 0.5 * (r + z.re)));
    const vMag = Math.sqrt(Math.max(0, 0.5 * (r - z.re)));
    const v = z.im >= 0 ? vMag : -vMag;
    const rU = Math.abs(u - Math.round(u)) < 1e-10 ? ratNormalize(BigInt(Math.round(u)), 1n) : null;
    const rV = Math.abs(v - Math.round(v)) < 1e-10 ? ratNormalize(BigInt(Math.round(v)), 1n) : null;
    return makeCVal(rU ? ratToNumber(rU) : u, rV ? ratToNumber(rV) : v, rU, rV);
}
// ============================================================================
// Formatting Helpers (Cartesian, LaTeX, Polar Form & ExactScalar)
// ============================================================================
function formatRealPart(val, exact) {
    if (exact && exact.rat !== null) {
        return { str: exact.exact, tex: exact.latex };
    }
    const clean = cleanFloat(val);
    const rounded = Number(clean.toFixed(8));
    return { str: String(rounded), tex: String(rounded) };
}
function formatComplexStrings(re, im, exactRe, exactIm) {
    const cRe = cleanFloat(re);
    const cIm = cleanFloat(im);
    const isReal = Math.abs(cIm) < 1e-11;
    const isPureImag = Math.abs(cRe) < 1e-11;
    if (isReal && isPureImag) {
        return { cartesian: '0', latex: '0' };
    }
    if (isReal) {
        const r = formatRealPart(cRe, exactRe);
        return { cartesian: r.str, latex: r.tex };
    }
    const absIm = Math.abs(cIm);
    const absExactIm = exactIm && exactIm.rat !== null ? algToExactScalar(algFromRat(ratAbs(exactIm.rat))) : null;
    const imPart = formatRealPart(absIm, absExactIm);
    const imCoeffStr = Math.abs(absIm - 1) < 1e-11 ? '' : imPart.str;
    const imCoeffTex = Math.abs(absIm - 1) < 1e-11 ? '' : imPart.tex;
    if (isPureImag) {
        const sign = cIm < 0 ? '-' : '';
        return {
            cartesian: `${sign}${imCoeffStr}i`,
            latex: `${sign}${imCoeffTex}i`,
        };
    }
    const r = formatRealPart(cRe, exactRe);
    const sign = cIm < 0 ? ' - ' : ' + ';
    return {
        cartesian: `${r.str}${sign}${imCoeffStr}i`,
        latex: `${r.tex}${sign}${imCoeffTex}i`,
    };
}
function formatPiAngle(theta) {
    if (Math.abs(theta) < 1e-10)
        return { str: '0', tex: '0' };
    const ratio = theta / Math.PI;
    for (let q = 1; q <= 12; q += 1) {
        const p = Math.round(ratio * q);
        if (Math.abs(ratio - p / q) < 1e-8) {
            if (p === 0)
                return { str: '0', tex: '0' };
            const absP = Math.abs(p);
            const sign = p < 0 ? '-' : '';
            if (q === 1) {
                return {
                    str: absP === 1 ? `${sign}pi` : `${sign}${absP}*pi`,
                    tex: absP === 1 ? `${sign}\\pi` : `${sign}${absP}\\pi`,
                };
            }
            const numStr = absP === 1 ? 'pi' : `${absP}*pi`;
            const numTex = absP === 1 ? '\\pi' : `${absP}\\pi`;
            return {
                str: `${sign}${numStr}/${q}`,
                tex: `${sign}\\frac{${numTex}}{${q}}`,
            };
        }
    }
    const num = String(Number(theta.toFixed(6)));
    return { str: num, tex: num };
}
function cValToResult(val) {
    const re = cleanFloat(val.re);
    const im = cleanFloat(val.im);
    const exactRe = val.ratRe ? algToExactScalar(algFromRat(val.ratRe)) : null;
    const exactIm = val.ratIm ? algToExactScalar(algFromRat(val.ratIm)) : null;
    const modulus = cleanFloat(Math.hypot(re, im));
    let exactModulus = null;
    if (val.ratRe && val.ratIm) {
        const modSq = ratAdd(ratMul(val.ratRe, val.ratRe), ratMul(val.ratIm, val.ratIm));
        try {
            const rad = simplifyRadical(modSq);
            if (rad.isRational) {
                exactModulus = algToExactScalar(algFromRat(rad.coeff));
            }
            else {
                exactModulus = algToExactScalar(algFromQuad(RAT_ZERO, rad.coeff, rad.radicand));
            }
        }
        catch {
            exactModulus = null;
        }
    }
    const isZero = Math.abs(re) < 1e-11 && Math.abs(im) < 1e-11;
    const argument = isZero ? 0 : cleanFloat(Math.atan2(im, re));
    const argumentDeg = cleanFloat((argument * 180) / Math.PI);
    const mainFmt = formatComplexStrings(re, im, exactRe, exactIm);
    const conjExactIm = val.ratIm ? algToExactScalar(algFromRat(ratNeg(val.ratIm))) : null;
    const conjFmt = formatComplexStrings(re, -im, exactRe, conjExactIm);
    const rStr = exactModulus !== null
        ? { str: exactModulus.exact, tex: exactModulus.latex }
        : formatRealPart(modulus, null);
    const angFmt = formatPiAngle(argument);
    const polarStr = isZero
        ? '0'
        : `${rStr.str}*(cos(${angFmt.str}) + i*sin(${angFmt.str}))`;
    const polarTex = isZero
        ? '0'
        : `${rStr.tex}\\left(\\cos\\left(${angFmt.tex}\\right) + i\\sin\\left(${angFmt.tex}\\right)\\right)`;
    return deepFreeze({
        kind: 'complex-number',
        re,
        im,
        exactRe,
        exactIm,
        modulus,
        exactModulus,
        argument,
        argumentDeg,
        conjugate: {
            re,
            im: cleanFloat(-im),
            cartesian: conjFmt.cartesian,
            latex: conjFmt.latex,
        },
        polarForm: {
            r: modulus,
            theta: argument,
            cartesian: polarStr,
            latex: polarTex,
        },
        cartesian: mainFmt.cartesian,
        latex: mainFmt.latex,
        isReal: Math.abs(im) < 1e-11,
        isPureImaginary: !isZero && Math.abs(re) < 1e-11,
        isZero,
    });
}
const COMPLEX_FUNCS = new Set([
    'abs',
    'conj',
    'arg',
    'Re',
    're',
    'Im',
    'im',
    'sqrt',
    'exp',
    'ln',
    'log',
    'sin',
    'cos',
    'tan',
]);
function tokenizeComplex(input, operation) {
    const tokens = [];
    let i = 0;
    const n = input.length;
    while (i < n) {
        const ch = input[i];
        if (ch === undefined)
            break;
        if (ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r') {
            i += 1;
            continue;
        }
        if ((ch >= '0' && ch <= '9') || ch === '.') {
            const start = i;
            let hasDot = ch === '.';
            i += 1;
            while (i < n) {
                const c = input[i];
                if (c === undefined)
                    break;
                if (c >= '0' && c <= '9')
                    i += 1;
                else if (c === '.' && !hasDot) {
                    hasDot = true;
                    i += 1;
                }
                else
                    break;
            }
            if (i < n && (input[i] === 'e' || input[i] === 'E')) {
                const next = input[i + 1];
                const next2 = input[i + 2];
                if ((next !== undefined && next >= '0' && next <= '9') ||
                    ((next === '+' || next === '-') && next2 !== undefined && next2 >= '0' && next2 <= '9')) {
                    i += 1;
                    if (input[i] === '+' || input[i] === '-')
                        i += 1;
                    while (i < n && input[i] >= '0' && input[i] <= '9')
                        i += 1;
                }
            }
            const raw = input.slice(start, i);
            const val = Number(raw);
            if (!Number.isFinite(val) || raw === '.') {
                throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, operation, `Invalid numeric literal "${raw}" at position ${start}.`);
            }
            tokens.push({ type: 'number', value: val, pos: start });
            continue;
        }
        if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z') || ch === '_') {
            const start = i;
            i += 1;
            while (i < n) {
                const c = input[i];
                if (c !== undefined &&
                    ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || (c >= '0' && c <= '9') || c === '_')) {
                    i += 1;
                }
                else
                    break;
            }
            tokens.push({ type: 'ident', value: input.slice(start, i), pos: start });
            continue;
        }
        if (ch === '+' || ch === '-' || ch === '*' || ch === '/' || ch === '^') {
            tokens.push({ type: 'op', value: ch, pos: i });
            i += 1;
            continue;
        }
        if (ch === '(') {
            tokens.push({ type: 'lparen', pos: i });
            i += 1;
            continue;
        }
        if (ch === ')') {
            tokens.push({ type: 'rparen', pos: i });
            i += 1;
            continue;
        }
        if (ch === '|') {
            tokens.push({ type: 'bar', pos: i });
            i += 1;
            continue;
        }
        throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, operation, `Unexpected character "${ch}" in complex expression at position ${i}.`);
    }
    return tokens;
}
class ComplexParser {
    #tokens;
    #operation;
    #pos = 0;
    #barDepth = 0;
    constructor(tokens, operation) {
        this.#tokens = tokens;
        this.#operation = operation;
    }
    #peek() {
        return this.#tokens[this.#pos];
    }
    #consume() {
        const t = this.#tokens[this.#pos];
        this.#pos += 1;
        return t;
    }
    parse() {
        if (this.#tokens.length === 0) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, this.#operation, 'Complex expression cannot be empty.');
        }
        const node = this.#parseAddSub(1);
        if (this.#pos < this.#tokens.length) {
            const extra = this.#peek();
            throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, this.#operation, `Unexpected token at position ${extra?.pos ?? this.#pos}.`);
        }
        return node;
    }
    #depthGuard(d) {
        enforceLimit(d, MAX_COMPLEX_DEPTH, this.#operation, 'AST depth');
    }
    #parseAddSub(d) {
        this.#depthGuard(d);
        let left = this.#parseMulDiv(d + 1);
        while (true) {
            const t = this.#peek();
            if (t && t.type === 'op' && (t.value === '+' || t.value === '-')) {
                this.#consume();
                const right = this.#parseMulDiv(d + 1);
                left = { kind: 'binary', op: t.value, left, right };
            }
            else {
                break;
            }
        }
        return left;
    }
    #isImplicitMul(t) {
        if (!t)
            return false;
        if (t.type === 'lparen' || t.type === 'ident' || t.type === 'number')
            return true;
        if (t.type === 'bar' && this.#barDepth === 0)
            return true;
        return false;
    }
    #parseMulDiv(d) {
        this.#depthGuard(d);
        let left = this.#parseUnary(d + 1);
        while (true) {
            const t = this.#peek();
            if (t && t.type === 'op' && (t.value === '*' || t.value === '/')) {
                this.#consume();
                const right = this.#parseUnary(d + 1);
                left = { kind: 'binary', op: t.value, left, right };
            }
            else if (this.#isImplicitMul(t)) {
                const right = this.#parseUnary(d + 1);
                left = { kind: 'binary', op: '*', left, right };
            }
            else {
                break;
            }
        }
        return left;
    }
    #parseUnary(d) {
        this.#depthGuard(d);
        const t = this.#peek();
        if (t && t.type === 'op' && (t.value === '+' || t.value === '-')) {
            this.#consume();
            const arg = this.#parseUnary(d + 1);
            return { kind: 'unary', op: t.value, arg };
        }
        return this.#parsePower(d + 1);
    }
    #parsePower(d) {
        this.#depthGuard(d);
        const base = this.#parsePrimary(d + 1);
        const t = this.#peek();
        if (t && t.type === 'op' && t.value === '^') {
            this.#consume();
            const exp = this.#parseUnary(d + 1);
            return { kind: 'binary', op: '^', left: base, right: exp };
        }
        return base;
    }
    #parsePrimary(d) {
        this.#depthGuard(d);
        const t = this.#peek();
        if (!t) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, this.#operation, 'Unexpected end of complex expression.');
        }
        if (t.type === 'number') {
            this.#consume();
            return { kind: 'number', value: t.value };
        }
        if (t.type === 'ident') {
            this.#consume();
            const next = this.#peek();
            if (next && next.type === 'lparen') {
                if (!COMPLEX_FUNCS.has(t.value)) {
                    throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, this.#operation, `Unknown complex function "${t.value}".`);
                }
                this.#consume();
                const inner = this.#parseAddSub(d + 1);
                const close = this.#peek();
                if (!close || close.type !== 'rparen') {
                    throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, this.#operation, `Expected closing ")" after ${t.value}(...).`);
                }
                this.#consume();
                return { kind: 'call', name: t.value, arg: inner };
            }
            return { kind: 'ident', name: t.value };
        }
        if (t.type === 'lparen') {
            this.#consume();
            const inner = this.#parseAddSub(d + 1);
            const close = this.#peek();
            if (!close || close.type !== 'rparen') {
                throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, this.#operation, 'Expected closing ")".');
            }
            this.#consume();
            return inner;
        }
        if (t.type === 'bar') {
            this.#consume();
            this.#barDepth += 1;
            const inner = this.#parseAddSub(d + 1);
            this.#barDepth -= 1;
            const close = this.#peek();
            if (!close || close.type !== 'bar') {
                throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, this.#operation, 'Expected closing "|".');
            }
            this.#consume();
            return { kind: 'call', name: 'abs', arg: inner };
        }
        throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, this.#operation, `Unexpected token at position ${t.pos}.`);
    }
}
function parseComplexExpr(expr, operation) {
    const trimmed = expr.trim();
    enforceLimit(trimmed.length, MAX_COMPLEX_EXPR_LEN, operation, 'expression length');
    const tokens = tokenizeComplex(trimmed, operation);
    return new ComplexParser(tokens, operation).parse();
}
function evalComplexAst(node, vars, operation) {
    switch (node.kind) {
        case 'number': {
            let rat = null;
            try {
                rat = ratParse(node.value);
            }
            catch {
                rat = tryRatFromNumber(node.value);
            }
            return makeCVal(node.value, 0, rat, RAT_ZERO);
        }
        case 'ident': {
            if (Object.prototype.hasOwnProperty.call(vars, node.name)) {
                const v = vars[node.name];
                if (v)
                    return v;
            }
            if (node.name === 'i')
                return cFromRat(RAT_ZERO, RAT_ONE);
            if (node.name === 'pi' || node.name === 'PI')
                return makeCVal(Math.PI, 0);
            if (node.name === 'e' || node.name === 'E')
                return makeCVal(Math.E, 0);
            throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, operation, `Unbound variable "${node.name}" in complex expression.`);
        }
        case 'unary': {
            const v = evalComplexAst(node.arg, vars, operation);
            return node.op === '-' ? cNeg(v) : v;
        }
        case 'binary': {
            const l = evalComplexAst(node.left, vars, operation);
            const r = evalComplexAst(node.right, vars, operation);
            switch (node.op) {
                case '+':
                    return cAdd(l, r);
                case '-':
                    return cSub(l, r);
                case '*':
                    return cMul(l, r);
                case '/':
                    return cDiv(l, r, operation);
                case '^':
                    return cPow(l, r, operation);
            }
        }
        case 'call': {
            const v = evalComplexAst(node.arg, vars, operation);
            switch (node.name) {
                case 'abs': {
                    const modSq = v.ratRe && v.ratIm
                        ? ratAdd(ratMul(v.ratRe, v.ratRe), ratMul(v.ratIm, v.ratIm))
                        : null;
                    if (modSq) {
                        try {
                            const rad = simplifyRadical(modSq);
                            if (rad.isRational)
                                return cFromRat(rad.coeff, RAT_ZERO);
                        }
                        catch {
                            // ignore
                        }
                    }
                    return makeCVal(Math.hypot(v.re, v.im), 0);
                }
                case 'conj':
                    return cConj(v);
                case 'arg':
                    return makeCVal(Math.hypot(v.re, v.im) < EPS ? 0 : Math.atan2(v.im, v.re), 0);
                case 'Re':
                case 're':
                    return makeCVal(v.re, 0, v.ratRe, RAT_ZERO);
                case 'Im':
                case 'im':
                    return makeCVal(v.im, 0, v.ratIm, RAT_ZERO);
                case 'sqrt':
                    return cSqrt(v);
                case 'exp':
                    return cExp(v);
                case 'ln':
                    return cLn(v, operation);
                case 'log': {
                    const lnv = cLn(v, operation);
                    return cDiv(lnv, makeCVal(Math.LN10, 0), operation);
                }
                case 'sin': {
                    // sin(a + bi) = sin(a)cosh(b) + i*cos(a)sinh(b)
                    return makeCVal(Math.sin(v.re) * Math.cosh(v.im), Math.cos(v.re) * Math.sinh(v.im));
                }
                case 'cos': {
                    // cos(a + bi) = cos(a)cosh(b) - i*sin(a)sinh(b)
                    return makeCVal(Math.cos(v.re) * Math.cosh(v.im), -Math.sin(v.re) * Math.sinh(v.im));
                }
                case 'tan': {
                    const s = makeCVal(Math.sin(v.re) * Math.cosh(v.im), Math.cos(v.re) * Math.sinh(v.im));
                    const c = makeCVal(Math.cos(v.re) * Math.cosh(v.im), -Math.sin(v.re) * Math.sinh(v.im));
                    return cDiv(s, c, operation);
                }
                default:
                    throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, operation, `Unsupported function "${node.name}".`);
            }
        }
    }
}
function parseComplexInput(input, operation, vars = {}) {
    if (typeof input === 'number') {
        validateFinite(input, operation, 'input');
        return parseComplexInput([input, 0], operation, vars);
    }
    if (typeof input === 'string') {
        const ast = parseComplexExpr(input, operation);
        return evalComplexAst(ast, vars, operation);
    }
    if (Array.isArray(input) && input.length === 2) {
        const parseNumOrRat = (n, field) => {
            if (typeof n === 'number') {
                validateFinite(n, operation, field);
                let rat = null;
                try {
                    rat = ratParse(n);
                }
                catch {
                    rat = tryRatFromNumber(n);
                }
                return { num: n, rat };
            }
            if (typeof n === 'bigint') {
                const rat = ratNormalize(n, 1n);
                return { num: ratToNumber(rat), rat };
            }
            if (typeof n === 'object' && n !== null && 'num' in n && 'den' in n) {
                const rat = ratNormalize(n.num, n.den);
                return { num: ratToNumber(rat), rat };
            }
            if (typeof n === 'string') {
                const rat = ratParse(n);
                return { num: ratToNumber(rat), rat };
            }
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, `Invalid ${field}.`);
        };
        const rPart = parseNumOrRat(input[0], 'complex[0]');
        const iPart = parseNumOrRat(input[1], 'complex[1]');
        return makeCVal(rPart.num, iPart.num, rPart.rat, iPart.rat);
    }
    if (typeof input === 'object' && input !== null && !Array.isArray(input)) {
        assertPlainObject(input, operation);
        rejectUnknownKeys(input, ['re', 'im', 'r', 'theta'], operation);
        const obj = input;
        if (obj.r !== undefined || obj.theta !== undefined) {
            const r = validateFinite(obj.r ?? 0, operation, 'r');
            if (r < 0) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, 'Polar modulus r must be >= 0.');
            }
            const theta = validateFinite(obj.theta ?? 0, operation, 'theta');
            return makeCVal(r * Math.cos(theta), r * Math.sin(theta));
        }
        const reInput = obj.re ?? 0;
        const imInput = obj.im ?? 0;
        return parseComplexInput([reInput, imInput], operation, vars);
    }
    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, 'Expected a complex string, [re, im] tuple, or { re, im } / { r, theta } object.');
}
// ============================================================================
// Complex Polynomial Extraction & Root Finding (STT 81)
// ============================================================================
function polyAdd(a, b) {
    const len = Math.max(a.length, b.length);
    const out = [];
    for (let i = 0; i < len; i += 1) {
        out.push(cAdd(a[i] ?? cFromRat(RAT_ZERO), b[i] ?? cFromRat(RAT_ZERO)));
    }
    return trimComplexPoly(out);
}
function polySub(a, b) {
    const len = Math.max(a.length, b.length);
    const out = [];
    for (let i = 0; i < len; i += 1) {
        out.push(cSub(a[i] ?? cFromRat(RAT_ZERO), b[i] ?? cFromRat(RAT_ZERO)));
    }
    return trimComplexPoly(out);
}
function polyMul(a, b) {
    if (a.length === 0 || b.length === 0)
        return [];
    const out = Array.from({ length: a.length + b.length - 1 }, () => cFromRat(RAT_ZERO));
    for (let i = 0; i < a.length; i += 1) {
        for (let j = 0; j < b.length; j += 1) {
            out[i + j] = cAdd(out[i + j], cMul(a[i], b[j]));
        }
    }
    return trimComplexPoly(out);
}
function trimComplexPoly(p) {
    let end = p.length;
    while (end > 0) {
        const c = p[end - 1];
        if (Math.hypot(c.re, c.im) > 1e-12)
            break;
        end -= 1;
    }
    return p.slice(0, end);
}
class NonPolyComplexSignal {
}
function evalComplexPolyAst(node, variable, vars, operation) {
    switch (node.kind) {
        case 'number':
            return trimComplexPoly([evalComplexAst(node, vars, operation)]);
        case 'ident':
            if (node.name === variable)
                return [cFromRat(RAT_ZERO), cFromRat(RAT_ONE)];
            return trimComplexPoly([evalComplexAst(node, vars, operation)]);
        case 'unary': {
            const inner = evalComplexPolyAst(node.arg, variable, vars, operation);
            return node.op === '-' ? inner.map(cNeg) : inner;
        }
        case 'binary': {
            if (node.op === '+') {
                return polyAdd(evalComplexPolyAst(node.left, variable, vars, operation), evalComplexPolyAst(node.right, variable, vars, operation));
            }
            if (node.op === '-') {
                return polySub(evalComplexPolyAst(node.left, variable, vars, operation), evalComplexPolyAst(node.right, variable, vars, operation));
            }
            if (node.op === '*') {
                return polyMul(evalComplexPolyAst(node.left, variable, vars, operation), evalComplexPolyAst(node.right, variable, vars, operation));
            }
            if (node.op === '/') {
                const num = evalComplexPolyAst(node.left, variable, vars, operation);
                const den = evalComplexPolyAst(node.right, variable, vars, operation);
                if (den.length !== 1)
                    throw new NonPolyComplexSignal();
                const d0 = den[0];
                return trimComplexPoly(num.map((c) => cDiv(c, d0, operation)));
            }
            // '^'
            const base = evalComplexPolyAst(node.left, variable, vars, operation);
            const expP = evalComplexPolyAst(node.right, variable, vars, operation);
            if (expP.length > 1)
                throw new NonPolyComplexSignal();
            const expVal = expP[0] ?? cFromRat(RAT_ZERO);
            if (Math.abs(expVal.im) > EPS || Math.abs(expVal.re - Math.round(expVal.re)) > EPS || expVal.re < 0) {
                throw new NonPolyComplexSignal();
            }
            const n = Math.round(expVal.re);
            if (n > 20)
                throw new NonPolyComplexSignal();
            let res = [cFromRat(RAT_ONE)];
            for (let i = 0; i < n; i += 1)
                res = polyMul(res, base);
            return res;
        }
        case 'call': {
            const inner = evalComplexPolyAst(node.arg, variable, vars, operation);
            if (inner.length > 1)
                throw new NonPolyComplexSignal();
            const val = inner.length === 0 ? cFromRat(RAT_ZERO) : inner[0];
            const constAst = {
                kind: 'call',
                name: node.name,
                arg: { kind: 'ident', name: '__cval__' },
            };
            return trimComplexPoly([evalComplexAst(constAst, { ...vars, __cval__: val }, operation)]);
        }
    }
}
function evalPolyHorner(coeffsAsc, z) {
    let acc = cFromRat(RAT_ZERO);
    for (let i = coeffsAsc.length - 1; i >= 0; i -= 1) {
        acc = cAdd(cMul(acc, z), coeffsAsc[i]);
    }
    return acc;
}
function complexNthRoots(z, n, operation) {
    if (!Number.isSafeInteger(n) || n < 1 || n > MAX_ROOT_ORDER) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, `rootOrder must be an integer between 1 and ${MAX_ROOT_ORDER}.`);
    }
    const r = Math.hypot(z.re, z.im);
    if (r < EPS) {
        return Array.from({ length: n }, () => cFromRat(RAT_ZERO, RAT_ZERO));
    }
    const theta = Math.atan2(z.im, z.re);
    const rootR = Math.pow(r, 1 / n);
    const out = [];
    for (let k = 0; k < n; k += 1) {
        const phi = (theta + 2 * Math.PI * k) / n;
        const re = cleanFloat(rootR * Math.cos(phi));
        const im = cleanFloat(rootR * Math.sin(phi));
        const rRe = Math.abs(re - Math.round(re)) < 1e-9 ? ratNormalize(BigInt(Math.round(re)), 1n) : null;
        const rIm = Math.abs(im - Math.round(im)) < 1e-9 ? ratNormalize(BigInt(Math.round(im)), 1n) : null;
        out.push(makeCVal(rRe ? ratToNumber(rRe) : re, rIm ? ratToNumber(rIm) : im, rRe, rIm));
    }
    return out;
}
function durandKernerRoots(coeffsAsc, operation) {
    const deg = coeffsAsc.length - 1;
    if (deg <= 0)
        return [];
    const lead = coeffsAsc[deg];
    const monic = coeffsAsc.map((c) => cDiv(c, lead, operation));
    // Initial estimates distributed cleanly on a circle
    let maxOther = 1;
    for (let i = 0; i < deg; i += 1) {
        maxOther = Math.max(maxOther, Math.hypot(monic[i].re, monic[i].im));
    }
    const radius = 1 + maxOther * 0.35;
    const roots = [];
    for (let k = 0; k < deg; k += 1) {
        const angle = (2 * Math.PI * k) / deg + 0.17;
        roots.push(makeCVal(radius * Math.cos(angle), radius * Math.sin(angle)));
    }
    for (let iter = 0; iter < 150; iter += 1) {
        let maxStep = 0;
        for (let k = 0; k < deg; k += 1) {
            const zk = roots[k];
            const pVal = evalPolyHorner(monic, zk);
            let denom = cFromRat(RAT_ONE, RAT_ZERO);
            for (let j = 0; j < deg; j += 1) {
                if (j === k)
                    continue;
                denom = cMul(denom, cSub(zk, roots[j]));
            }
            if (Math.hypot(denom.re, denom.im) < 1e-18)
                continue;
            const delta = cDiv(pVal, denom, operation);
            roots[k] = cSub(zk, delta);
            maxStep = Math.max(maxStep, Math.hypot(delta.re, delta.im));
        }
        if (maxStep < 1e-12)
            break;
    }
    return roots.map((r) => {
        const re = cleanFloat(r.re);
        const im = cleanFloat(r.im);
        const rRe = Math.abs(re - Math.round(re)) < 1e-8 ? ratNormalize(BigInt(Math.round(re)), 1n) : null;
        const rIm = Math.abs(im - Math.round(im)) < 1e-8 ? ratNormalize(BigInt(Math.round(im)), 1n) : null;
        return makeCVal(rRe ? ratToNumber(rRe) : re, rIm ? ratToNumber(rIm) : im, rRe, rIm);
    });
}
function solveComplexEquationInternal(eqStr, variable, vars, operation) {
    const parts = eqStr.split('=');
    if (parts.length !== 2 || !parts[0].trim() || !parts[1].trim()) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, operation, 'Complex equation must contain exactly one "=" separating LHS and RHS.');
    }
    const diffExpr = `(${parts[0]}) - (${parts[1]})`;
    const ast = parseComplexExpr(diffExpr, operation);
    // 1) Try polynomial in `variable`
    try {
        const coeffs = evalComplexPolyAst(ast, variable, vars, operation);
        const deg = coeffs.length - 1;
        if (deg < 0) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, operation, 'Equation is identically 0 = 0.');
        }
        if (deg === 0) {
            return { solutions: [], coeffs, discriminant: null, vieta: null };
        }
        if (deg === 1) {
            const root = cDiv(cNeg(coeffs[0]), coeffs[1], operation);
            return {
                solutions: [root],
                coeffs,
                discriminant: null,
                vieta: null,
            };
        }
        if (deg === 2) {
            const c = coeffs[0];
            const b = coeffs[1];
            const a = coeffs[2];
            const four = cFromRat({ num: 4n, den: 1n });
            const two = cFromRat({ num: 2n, den: 1n });
            const disc = cSub(cMul(b, b), cMul(four, cMul(a, c)));
            const sqrtD = cSqrt(disc);
            const twoA = cMul(two, a);
            const z1 = cDiv(cAdd(cNeg(b), sqrtD), twoA, operation);
            const z2 = cDiv(cSub(cNeg(b), sqrtD), twoA, operation);
            const sum = cDiv(cNeg(b), a, operation);
            const product = cDiv(c, a, operation);
            return {
                solutions: [z1, z2],
                coeffs,
                discriminant: disc,
                vieta: { sum, product },
            };
        }
        // Check binomial a*z^n + c = 0
        const middleAllZero = coeffs.slice(1, deg).every((c) => Math.hypot(c.re, c.im) < 1e-12);
        let solutions;
        if (middleAllZero) {
            const rhs = cDiv(cNeg(coeffs[0]), coeffs[deg], operation);
            solutions = complexNthRoots(rhs, deg, operation);
        }
        else {
            solutions = durandKernerRoots(coeffs, operation);
        }
        const sum = cDiv(cNeg(coeffs[deg - 1]), coeffs[deg], operation);
        const signFactor = deg % 2 === 0 ? cFromRat(RAT_ONE) : cFromRat(RAT_NEG_ONE);
        const product = cMul(signFactor, cDiv(coeffs[0], coeffs[deg], operation));
        return { solutions, coeffs, discriminant: null, vieta: { sum, product } };
    }
    catch (err) {
        if (!(err instanceof NonPolyComplexSignal))
            throw err;
    }
    // 2) Fallback: general real-linear equation in x = Re(z), y = Im(z), e.g. (1+i)z + 2*conj(z) = 5 - i
    const evalAt = (x, y, rX, rY) => evalComplexAst(ast, { ...vars, [variable]: makeCVal(x, y, rX, rY) }, operation);
    const f00 = evalAt(0, 0, RAT_ZERO, RAT_ZERO);
    const f10 = evalAt(1, 0, RAT_ONE, RAT_ZERO);
    const f01 = evalAt(0, 1, RAT_ZERO, RAT_ONE);
    const duDx = cSub(f10, f00); // real/imag response to Re(z)
    const duDy = cSub(f01, f00); // real/imag response to Im(z)
    // Verify linearity at probe (2, -3)
    const probe = evalAt(2, -3, { num: 2n, den: 1n }, { num: -3n, den: 1n });
    const expectedProbe = cAdd(f00, cAdd(cMul(makeCVal(2, 0, { num: 2n, den: 1n }, RAT_ZERO), duDx), cMul(makeCVal(-3, 0, { num: -3n, den: 1n }, RAT_ZERO), duDy)));
    if (Math.hypot(probe.re - expectedProbe.re, probe.im - expectedProbe.im) > 1e-6) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, operation, 'Non-polynomial non-linear complex equation cannot be solved analytically.');
    }
    // Solve 2x2 real system:
    // [duDx.re  duDy.re] [x] = [-f00.re]
    // [duDx.im  duDy.im] [y] = [-f00.im]
    const det = duDx.re * duDy.im - duDy.re * duDx.im;
    if (Math.abs(det) < 1e-12) {
        return { solutions: [], coeffs: [], discriminant: null, vieta: null };
    }
    const dx = -f00.re * duDy.im - duDy.re * -f00.im;
    const dy = duDx.re * -f00.im - -f00.re * duDx.im;
    let xRat = null;
    let yRat = null;
    if (f00.ratRe && f00.ratIm && duDx.ratRe && duDx.ratIm && duDy.ratRe && duDy.ratIm) {
        const rDet = ratSub(ratMul(duDx.ratRe, duDy.ratIm), ratMul(duDy.ratRe, duDx.ratIm));
        if (rDet.num !== 0n) {
            const rDx = ratSub(ratMul(ratNeg(f00.ratRe), duDy.ratIm), ratMul(duDy.ratRe, ratNeg(f00.ratIm)));
            const rDy = ratSub(ratMul(duDx.ratRe, ratNeg(f00.ratIm)), ratMul(ratNeg(f00.ratRe), duDx.ratIm));
            xRat = ratDiv(rDx, rDet);
            yRat = ratDiv(rDy, rDet);
        }
    }
    const sol = makeCVal(dx / det, dy / det, xRat, yRat);
    return { solutions: [sol], coeffs: [], discriminant: null, vieta: null };
}
// ============================================================================
// Public Function 1 (STT 81): computeComplex
// ============================================================================
export function computeComplex(input, options = {}) {
    assertPlainObject(options, 'computeComplex');
    rejectUnknownKeys(options, ['op', 'other', 'power', 'rootOrder', 'at', 'variable', 'equation', 'vars', 'signal'], 'computeComplex');
    checkAborted(options.signal, 'computeComplex');
    const variable = options.variable ?? 'z';
    const varMap = {};
    if (options.vars) {
        assertPlainObject(options.vars, 'computeComplex');
        for (const [k, v] of Object.entries(options.vars)) {
            varMap[k] = parseComplexInput(v, 'computeComplex');
        }
    }
    if (options.at !== undefined) {
        varMap[variable] = parseComplexInput(options.at, 'computeComplex', varMap);
    }
    const eqString = options.equation ??
        (typeof input === 'string' && input.includes('=') ? input : undefined);
    const op = options.op ??
        (eqString !== undefined
            ? 'solve'
            : options.rootOrder !== undefined
                ? 'roots'
                : options.power !== undefined
                    ? 'pow'
                    : 'evaluate');
    if (op === 'solve') {
        const eq = eqString ?? (typeof input === 'string' ? input : '');
        if (!eq.includes('=')) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'computeComplex', 'Solve mode requires an equation string with "=".');
        }
        const solved = solveComplexEquationInternal(eq, variable, varMap, 'computeComplex');
        const primary = solved.solutions[0] ?? cFromRat(RAT_ZERO, RAT_ZERO);
        return deepFreeze({
            kind: 'complex-analysis',
            operation: 'solve',
            value: cValToResult(primary),
            roots: [],
            solutions: solved.solutions.map(cValToResult),
            polynomialCoeffs: solved.coeffs.map(cValToResult),
            discriminant: solved.discriminant ? cValToResult(solved.discriminant) : null,
            vieta: solved.vieta
                ? {
                    sum: cValToResult(solved.vieta.sum),
                    product: cValToResult(solved.vieta.product),
                }
                : null,
        });
    }
    const primaryVal = parseComplexInput(input, 'computeComplex', varMap);
    let outVal = primaryVal;
    let roots = [];
    if (op === 'add' || op === 'sub' || op === 'mul' || op === 'div') {
        if (options.other === undefined) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.MISSING_FIELD, 'computeComplex', `Operation "${op}" requires options.other.`);
        }
        const rhs = parseComplexInput(options.other, 'computeComplex', varMap);
        if (op === 'add')
            outVal = cAdd(primaryVal, rhs);
        else if (op === 'sub')
            outVal = cSub(primaryVal, rhs);
        else if (op === 'mul')
            outVal = cMul(primaryVal, rhs);
        else
            outVal = cDiv(primaryVal, rhs, 'computeComplex');
    }
    else if (op === 'pow') {
        const exp = options.power !== undefined ? validateFinite(options.power, 'computeComplex', 'power') : 1;
        outVal = cPow(primaryVal, makeCVal(exp, 0), 'computeComplex');
    }
    else if (op === 'roots') {
        const order = options.rootOrder !== undefined ? Math.round(validateFinite(options.rootOrder, 'computeComplex', 'rootOrder')) : 2;
        const allRoots = complexNthRoots(primaryVal, order, 'computeComplex');
        roots = allRoots.map(cValToResult);
        outVal = allRoots[0] ?? cFromRat(RAT_ZERO);
    }
    else if (op !== 'evaluate') {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, 'computeComplex', `Unsupported complex operation "${String(op)}".`);
    }
    return deepFreeze({
        kind: 'complex-analysis',
        operation: op,
        value: cValToResult(outVal),
        roots,
        solutions: [],
        polynomialCoeffs: [],
        discriminant: null,
        vieta: null,
    });
}
function formatLineStrings2D(a, b, c) {
    const ca = cleanFloat(a);
    const cb = cleanFloat(b);
    const cc = cleanFloat(c);
    const parts = [];
    const pushTerm = (coeff, sym) => {
        if (Math.abs(coeff) < 1e-10)
            return;
        const num = Number(Math.abs(coeff).toFixed(6));
        const mag = sym && Math.abs(num - 1) < 1e-9 ? '' : `${num}${sym ? '*' : ''}`;
        if (parts.length === 0) {
            parts.push(`${coeff < 0 ? '-' : ''}${mag}${sym}`);
        }
        else {
            parts.push(`${coeff < 0 ? ' - ' : ' + '}${mag}${sym}`);
        }
    };
    pushTerm(ca, 'x');
    pushTerm(cb, 'y');
    pushTerm(cc, '');
    const eq = parts.length > 0 ? `${parts.join('')} = 0` : '0 = 0';
    const tex = eq.replace(/\*/g, '');
    return { equation: eq, latex: tex };
}
function tryExtractLinearZ(node, operation) {
    // Check if node is alpha * z + beta (no conj, Re, Im, abs, non-linear z)
    const evalAtZ = (zVal) => {
        try {
            return evalComplexAst(node, { z: zVal }, operation);
        }
        catch {
            return null;
        }
    };
    const v0 = evalAtZ(cFromRat(RAT_ZERO));
    const v1 = evalAtZ(cFromRat(RAT_ONE));
    const vi = evalAtZ(cFromRat(RAT_ZERO, RAT_ONE));
    const vp = evalAtZ(makeCVal(2, -3));
    if (!v0 || !v1 || !vi || !vp)
        return null;
    const alpha = cSub(v1, v0);
    // Check C-linearity at i and at 2-3i
    const expI = cAdd(v0, cMul(alpha, cFromRat(RAT_ZERO, RAT_ONE)));
    const expP = cAdd(v0, cMul(alpha, makeCVal(2, -3)));
    if (Math.hypot(vi.re - expI.re, vi.im - expI.im) > 1e-7 ||
        Math.hypot(vp.re - expP.re, vp.im - expP.im) > 1e-7) {
        return null;
    }
    return { alpha, beta: v0 };
}
function tryAbsTerm(node, operation) {
    if (node.kind === 'call' && node.name === 'abs') {
        const lin = tryExtractLinearZ(node.arg, operation);
        if (!lin)
            return null;
        return { coeff: 1, alpha: lin.alpha, beta: lin.beta };
    }
    if (node.kind === 'binary' && node.op === '*') {
        const lAbs = tryAbsTerm(node.left, operation);
        if (lAbs) {
            try {
                const k = evalComplexAst(node.right, {}, operation);
                if (Math.abs(k.im) < 1e-10 && k.re > 0) {
                    return { coeff: lAbs.coeff * k.re, alpha: lAbs.alpha, beta: lAbs.beta };
                }
            }
            catch {
                return null;
            }
        }
        const rAbs = tryAbsTerm(node.right, operation);
        if (rAbs) {
            try {
                const k = evalComplexAst(node.left, {}, operation);
                if (Math.abs(k.im) < 1e-10 && k.re > 0) {
                    return { coeff: rAbs.coeff * k.re, alpha: rAbs.alpha, beta: rAbs.beta };
                }
            }
            catch {
                return null;
            }
        }
    }
    return null;
}
function parseLocusString(input, operation) {
    const parts = input.split('=');
    if (parts.length !== 2 || !parts[0].trim() || !parts[1].trim()) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, operation, 'Complex locus equation must have exactly one "=".');
    }
    const lhsNode = parseComplexExpr(parts[0], operation);
    const rhsNode = parseComplexExpr(parts[1], operation);
    // 1) |a*z + b| = R
    const lhsAbs = tryAbsTerm(lhsNode, operation);
    const rhsAbs = tryAbsTerm(rhsNode, operation);
    if (lhsAbs && !rhsAbs) {
        try {
            const rVal = evalComplexAst(rhsNode, {}, operation);
            if (Math.abs(rVal.im) < 1e-10) {
                const aMod = Math.hypot(lhsAbs.alpha.re, lhsAbs.alpha.im);
                if (aMod > EPS) {
                    const center = cDiv(cNeg(lhsAbs.beta), lhsAbs.alpha, operation);
                    const radius = rVal.re / (lhsAbs.coeff * aMod);
                    if (radius < -1e-10) {
                        return { locusType: 'empty', center: null, radius: null, line: null, ellipse: null };
                    }
                    if (Math.abs(radius) <= 1e-10) {
                        return { locusType: 'point', center, radius: 0, line: null, ellipse: null };
                    }
                    return { locusType: 'circle', center, radius, line: null, ellipse: null };
                }
            }
        }
        catch {
            // continue to general handlers
        }
    }
    // 2) k1*|a1*z + b1| = k2*|a2*z + b2| -> line (bisector) or Apollonius circle
    if (lhsAbs && rhsAbs) {
        const k1 = lhsAbs.coeff * Math.hypot(lhsAbs.alpha.re, lhsAbs.alpha.im);
        const k2 = rhsAbs.coeff * Math.hypot(rhsAbs.alpha.re, rhsAbs.alpha.im);
        if (k1 > EPS && k2 > EPS) {
            const z1 = cDiv(cNeg(lhsAbs.beta), lhsAbs.alpha, operation);
            const z2 = cDiv(cNeg(rhsAbs.beta), rhsAbs.alpha, operation);
            const diff = k1 * k1 - k2 * k2;
            if (Math.abs(diff) < 1e-10) {
                // |z - z1| = |z - z2| => 2(x2-x1)x + 2(y2-y1)y + (x1^2+y1^2 - x2^2-y2^2) = 0
                const a = 2 * (z2.re - z1.re);
                const b = 2 * (z2.im - z1.im);
                const c = z1.re * z1.re + z1.im * z1.im - (z2.re * z2.re + z2.im * z2.im);
                return { locusType: 'line', center: null, radius: null, line: { a, b, c }, ellipse: null };
            }
            // Circle: k1^2((x-x1)^2+(y-y1)^2) - k2^2((x-x2)^2+(y-y2)^2) = 0
            const A = diff;
            const D = -2 * (k1 * k1 * z1.re - k2 * k2 * z2.re);
            const E = -2 * (k1 * k1 * z1.im - k2 * k2 * z2.im);
            const F = k1 * k1 * (z1.re * z1.re + z1.im * z1.im) -
                k2 * k2 * (z2.re * z2.re + z2.im * z2.im);
            const cx = -D / (2 * A);
            const cy = -E / (2 * A);
            const rSq = cx * cx + cy * cy - F / A;
            const center = makeCVal(cx, cy);
            if (rSq < -1e-10) {
                return { locusType: 'empty', center: null, radius: null, line: null, ellipse: null };
            }
            if (Math.abs(rSq) <= 1e-10) {
                return { locusType: 'point', center, radius: 0, line: null, ellipse: null };
            }
            return {
                locusType: 'circle',
                center,
                radius: Math.sqrt(rSq),
                line: null,
                ellipse: null,
            };
        }
    }
    // 3) |z - z1| + |z - z2| = 2a -> Ellipse
    if (lhsNode.kind === 'binary' && lhsNode.op === '+') {
        const t1 = tryAbsTerm(lhsNode.left, operation);
        const t2 = tryAbsTerm(lhsNode.right, operation);
        if (t1 && t2) {
            const k1 = t1.coeff * Math.hypot(t1.alpha.re, t1.alpha.im);
            const k2 = t2.coeff * Math.hypot(t2.alpha.re, t2.alpha.im);
            if (Math.abs(k1 - k2) < 1e-9 && k1 > EPS) {
                const sVal = evalComplexAst(rhsNode, {}, operation);
                if (Math.abs(sVal.im) < 1e-10) {
                    const z1 = cDiv(cNeg(t1.beta), t1.alpha, operation);
                    const z2 = cDiv(cNeg(t2.beta), t2.alpha, operation);
                    const sumDist = sVal.re / k1;
                    const a = sumDist / 2;
                    const cDist = 0.5 * Math.hypot(z1.re - z2.re, z1.im - z2.im);
                    const center = makeCVal(0.5 * (z1.re + z2.re), 0.5 * (z1.im + z2.im));
                    if (a < cDist - 1e-10) {
                        return { locusType: 'empty', center: null, radius: null, line: null, ellipse: null };
                    }
                    if (Math.abs(cDist) < 1e-10) {
                        return { locusType: 'circle', center, radius: a, line: null, ellipse: null };
                    }
                    const b = Math.sqrt(Math.max(0, a * a - cDist * cDist));
                    return {
                        locusType: 'ellipse',
                        center,
                        radius: null,
                        line: null,
                        ellipse: { f1: z1, f2: z2, a, b, c: cDist },
                    };
                }
            }
        }
    }
    // 4) General real linear/circular quadratic condition in x = Re(z), y = Im(z)
    const diffNode = { kind: 'binary', op: '-', left: lhsNode, right: rhsNode };
    const f = (x, y) => {
        const val = evalComplexAst(diffNode, { z: makeCVal(x, y) }, operation);
        if (Math.abs(val.im) > 1e-6) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, 'Complex locus condition must reduce to a real-valued scalar equation.');
        }
        return val.re;
    };
    // Sample to distinguish affine linear vs quadratic circle
    const f00 = f(0, 0);
    const f10 = f(1, 0);
    const fm10 = f(-1, 0);
    const f01 = f(0, 1);
    const f0m1 = f(0, -1);
    const f11 = f(1, 1);
    const A = 0.5 * (f10 + fm10 - 2 * f00);
    const C = 0.5 * (f01 + f0m1 - 2 * f00);
    const D = 0.5 * (f10 - fm10);
    const E = 0.5 * (f01 - f0m1);
    const F = f00;
    const B = f11 - (A + C + D + E + F);
    const quadPred = (x, y) => A * x * x + B * x * y + C * y * y + D * x + E * y + F;
    if (Math.abs(f(2.3, -1.7) - quadPred(2.3, -1.7)) < 1e-5 &&
        Math.abs(f(-1.9, 3.1) - quadPred(-1.9, 3.1)) < 1e-5) {
        if (Math.abs(A) < 1e-10 && Math.abs(B) < 1e-10 && Math.abs(C) < 1e-10) {
            if (Math.abs(D) < 1e-10 && Math.abs(E) < 1e-10) {
                return { locusType: 'empty', center: null, radius: null, line: null, ellipse: null };
            }
            return {
                locusType: 'line',
                center: null,
                radius: null,
                line: { a: D, b: E, c: F },
                ellipse: null,
            };
        }
        if (Math.abs(B) < 1e-10 && Math.abs(A - C) < 1e-10 && Math.abs(A) > 1e-10) {
            const cx = -D / (2 * A);
            const cy = -E / (2 * A);
            const rSq = cx * cx + cy * cy - F / A;
            const center = makeCVal(cx, cy);
            if (rSq < -1e-10) {
                return { locusType: 'empty', center: null, radius: null, line: null, ellipse: null };
            }
            if (Math.abs(rSq) <= 1e-10) {
                return { locusType: 'point', center, radius: 0, line: null, ellipse: null };
            }
            return { locusType: 'circle', center, radius: Math.sqrt(rSq), line: null, ellipse: null };
        }
    }
    throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, operation, 'Could not classify complex locus into a circle, line, or ellipse.');
}
function goldenOptimize1D(fn, lo, hi, minimize) {
    const phi = (Math.sqrt(5) - 1) / 2;
    let a = lo;
    let b = hi;
    let c = b - phi * (b - a);
    let d = a + phi * (b - a);
    const evalObj = (t) => (minimize ? fn(t) : -fn(t));
    let fc = evalObj(c);
    let fd = evalObj(d);
    for (let i = 0; i < 65 && Math.abs(b - a) > 1e-11; i += 1) {
        if (fc < fd) {
            b = d;
            d = c;
            fd = fc;
            c = b - phi * (b - a);
            fc = evalObj(c);
        }
        else {
            a = c;
            c = d;
            fc = fd;
            d = a + phi * (b - a);
            fd = evalObj(d);
        }
    }
    const t = 0.5 * (a + b);
    return { t, val: fn(t) };
}
function toExtremumItem(val, z) {
    const cleanVal = cleanFloat(val);
    let exact = null;
    if (Math.abs(cleanVal - Math.round(cleanVal)) < 1e-9) {
        exact = algToExactScalar(algFromRat(ratNormalize(BigInt(Math.round(cleanVal)), 1n)));
    }
    return {
        value: cleanVal,
        exact,
        z: cValToResult(z),
        point: [cleanFloat(z.re), cleanFloat(z.im)],
    };
}
export function computeComplexLocus(locusInput, options = {}) {
    assertPlainObject(options, 'computeComplexLocus');
    rejectUnknownKeys(options, ['extremum', 'kind', 'samples', 'signal'], 'computeComplexLocus');
    checkAborted(options.signal, 'computeComplexLocus');
    let parsed;
    if (typeof locusInput === 'string') {
        parsed = parseLocusString(locusInput, 'computeComplexLocus');
    }
    else if (typeof locusInput === 'object' && locusInput !== null && !Array.isArray(locusInput)) {
        assertPlainObject(locusInput, 'computeComplexLocus');
        if (locusInput.type === 'circle') {
            const center = parseComplexInput(locusInput.center, 'computeComplexLocus');
            const r = validateFinite(locusInput.radius, 'computeComplexLocus', 'radius');
            if (r < 0) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'computeComplexLocus', 'Circle radius must be >= 0.');
            }
            parsed = {
                locusType: r === 0 ? 'point' : 'circle',
                center,
                radius: r,
                line: null,
                ellipse: null,
            };
        }
        else if (locusInput.type === 'line') {
            const a = validateFinite(locusInput.a, 'computeComplexLocus', 'a');
            const b = validateFinite(locusInput.b, 'computeComplexLocus', 'b');
            const c = validateFinite(locusInput.c, 'computeComplexLocus', 'c');
            if (Math.abs(a) < EPS && Math.abs(b) < EPS) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'computeComplexLocus', 'Line coefficients a, b cannot both be 0.');
            }
            parsed = { locusType: 'line', center: null, radius: null, line: { a, b, c }, ellipse: null };
        }
        else if (locusInput.type === 'ellipse') {
            const f1 = parseComplexInput(locusInput.foci[0], 'computeComplexLocus');
            const f2 = parseComplexInput(locusInput.foci[1], 'computeComplexLocus');
            const majorSum = validateFinite(locusInput.majorSum, 'computeComplexLocus', 'majorSum');
            const a = 0.5 * majorSum;
            const c = 0.5 * Math.hypot(f1.re - f2.re, f1.im - f2.im);
            const center = makeCVal(0.5 * (f1.re + f2.re), 0.5 * (f1.im + f2.im));
            if (a < c - 1e-10) {
                parsed = { locusType: 'empty', center: null, radius: null, line: null, ellipse: null };
            }
            else {
                parsed = {
                    locusType: 'ellipse',
                    center,
                    radius: null,
                    line: null,
                    ellipse: { f1, f2, a, b: Math.sqrt(Math.max(0, a * a - c * c)), c },
                };
            }
        }
        else {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, 'computeComplexLocus', 'Unsupported locus type.');
        }
    }
    else {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'computeComplexLocus', 'Invalid locus input.');
    }
    let equation = '';
    let latex = '';
    if (parsed.locusType === 'circle' && parsed.center && parsed.radius !== null) {
        const cx = Number(cleanFloat(parsed.center.re).toFixed(6));
        const cy = Number(cleanFloat(parsed.center.im).toFixed(6));
        const r = Number(cleanFloat(parsed.radius).toFixed(6));
        const xPart = cx === 0 ? 'x^2' : `(x ${cx > 0 ? '-' : '+'} ${Math.abs(cx)})^2`;
        const yPart = cy === 0 ? 'y^2' : `(y ${cy > 0 ? '-' : '+'} ${Math.abs(cy)})^2`;
        equation = `${xPart} + ${yPart} = ${Number((r * r).toFixed(6))}`;
        latex = `${xPart} + ${yPart} = ${Number((r * r).toFixed(6))}`;
    }
    else if (parsed.locusType === 'line' && parsed.line) {
        const fmt = formatLineStrings2D(parsed.line.a, parsed.line.b, parsed.line.c);
        equation = fmt.equation;
        latex = fmt.latex;
    }
    else if (parsed.locusType === 'ellipse' && parsed.ellipse) {
        const { f1, f2, a } = parsed.ellipse;
        const s1 = cValToResult(f1);
        const s2 = cValToResult(f2);
        equation = `|z - (${s1.cartesian})| + |z - (${s2.cartesian})| = ${Number((2 * a).toFixed(6))}`;
        latex = `|z - (${s1.latex})| + |z - (${s2.latex})| = ${Number((2 * a).toFixed(6))}`;
    }
    else if (parsed.locusType === 'point' && parsed.center) {
        const cRes = cValToResult(parsed.center);
        equation = `z = ${cRes.cartesian}`;
        latex = `z = ${cRes.latex}`;
    }
    else {
        equation = '∅';
        latex = '\\emptyset';
    }
    // Extremum optimization
    let minItem = null;
    let maxItem = null;
    let extremumTarget = null;
    if (options.extremum !== undefined && parsed.locusType !== 'empty') {
        const spec = typeof options.extremum === 'string'
            ? (() => {
                const prefixMatch = options.extremum.trim().match(/^(min|max)\s*:\s*(.+)$/i);
                return prefixMatch
                    ? {
                        target: prefixMatch[2].trim(),
                        kind: options.kind ?? prefixMatch[1].toLowerCase(),
                    }
                    : { target: options.extremum, kind: options.kind ?? 'both' };
            })()
            : (() => {
                assertPlainObject(options.extremum, 'computeComplexLocus');
                rejectUnknownKeys(options.extremum, ['target', 'kind'], 'computeComplexLocus');
                return {
                    target: options.extremum.target,
                    kind: options.extremum.kind ?? options.kind ?? 'both',
                };
            })();
        extremumTarget = spec.target;
        const objNode = parseComplexExpr(spec.target, 'computeComplexLocus');
        const objAbs = tryAbsTerm(objNode, 'computeComplexLocus');
        const samples = options.samples !== undefined
            ? Math.max(64, Math.round(validateFinite(options.samples, 'computeComplexLocus', 'samples')))
            : 720;
        const evalScalar = (z) => {
            const val = evalComplexAst(objNode, { z }, 'computeComplexLocus');
            if (Math.abs(val.im) > 1e-6) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'computeComplexLocus', 'Extremum objective must evaluate to a real scalar.');
            }
            return val.re;
        };
        const wantMin = spec.kind === 'min' || spec.kind === 'both';
        const wantMax = spec.kind === 'max' || spec.kind === 'both';
        if (parsed.locusType === 'point' && parsed.center) {
            const val = evalScalar(parsed.center);
            if (wantMin)
                minItem = toExtremumItem(val, parsed.center);
            if (wantMax)
                maxItem = toExtremumItem(val, parsed.center);
        }
        else if (parsed.locusType === 'circle' && parsed.center && parsed.radius !== null) {
            const C = parsed.center;
            const R = parsed.radius;
            if (objAbs) {
                const k = objAbs.coeff * Math.hypot(objAbs.alpha.re, objAbs.alpha.im);
                const w = cDiv(cNeg(objAbs.beta), objAbs.alpha, 'computeComplexLocus');
                const dx = w.re - C.re;
                const dy = w.im - C.im;
                const d = Math.hypot(dx, dy);
                if (d < 1e-12) {
                    const val = k * R;
                    const zPt = makeCVal(C.re + R, C.im);
                    if (wantMin)
                        minItem = toExtremumItem(val, zPt);
                    if (wantMax)
                        maxItem = toExtremumItem(val, zPt);
                }
                else {
                    const ux = dx / d;
                    const uy = dy / d;
                    const zMin = makeCVal(C.re + R * ux, C.im + R * uy);
                    const zMax = makeCVal(C.re - R * ux, C.im - R * uy);
                    if (wantMin)
                        minItem = toExtremumItem(k * Math.abs(d - R), zMin);
                    if (wantMax)
                        maxItem = toExtremumItem(k * (d + R), zMax);
                }
            }
            else {
                const paramFn = (theta) => evalScalar(makeCVal(C.re + R * Math.cos(theta), C.im + R * Math.sin(theta)));
                let bestMinT = 0;
                let bestMinV = Infinity;
                let bestMaxT = 0;
                let bestMaxV = -Infinity;
                for (let i = 0; i < samples; i += 1) {
                    if (i % 250 === 0)
                        checkAborted(options.signal, 'computeComplexLocus');
                    const th = (2 * Math.PI * i) / samples;
                    const v = paramFn(th);
                    if (v < bestMinV) {
                        bestMinV = v;
                        bestMinT = th;
                    }
                    if (v > bestMaxV) {
                        bestMaxV = v;
                        bestMaxT = th;
                    }
                }
                const span = (2 * Math.PI) / samples;
                if (wantMin) {
                    const ref = goldenOptimize1D(paramFn, bestMinT - span, bestMinT + span, true);
                    minItem = toExtremumItem(ref.val, makeCVal(C.re + R * Math.cos(ref.t), C.im + R * Math.sin(ref.t)));
                }
                if (wantMax) {
                    const ref = goldenOptimize1D(paramFn, bestMaxT - span, bestMaxT + span, false);
                    maxItem = toExtremumItem(ref.val, makeCVal(C.re + R * Math.cos(ref.t), C.im + R * Math.sin(ref.t)));
                }
            }
        }
        else if (parsed.locusType === 'line' && parsed.line) {
            const { a, b, c } = parsed.line;
            const denom = a * a + b * b;
            if (objAbs) {
                const k = objAbs.coeff * Math.hypot(objAbs.alpha.re, objAbs.alpha.im);
                const w = cDiv(cNeg(objAbs.beta), objAbs.alpha, 'computeComplexLocus');
                const dist = Math.abs(a * w.re + b * w.im + c) / Math.sqrt(denom);
                const projFactor = (a * w.re + b * w.im + c) / denom;
                const zStar = makeCVal(w.re - a * projFactor, w.im - b * projFactor);
                if (wantMin)
                    minItem = toExtremumItem(k * dist, zStar);
                maxItem = null;
            }
            else {
                const len = Math.sqrt(denom);
                const p0x = (-a * c) / denom;
                const p0y = (-b * c) / denom;
                const ux = -b / len;
                const uy = a / len;
                const paramFn = (t) => evalScalar(makeCVal(p0x + t * ux, p0y + t * uy));
                let bestMinT = 0;
                let bestMinV = Infinity;
                for (let i = -samples; i <= samples; i += 1) {
                    if (i % 250 === 0)
                        checkAborted(options.signal, 'computeComplexLocus');
                    const t = (200 * i) / samples;
                    const v = paramFn(t);
                    if (v < bestMinV) {
                        bestMinV = v;
                        bestMinT = t;
                    }
                }
                const span = 200 / samples;
                if (wantMin) {
                    const ref = goldenOptimize1D(paramFn, bestMinT - span, bestMinT + span, true);
                    minItem = toExtremumItem(ref.val, makeCVal(p0x + ref.t * ux, p0y + ref.t * uy));
                }
                maxItem = null;
            }
        }
        else if (parsed.locusType === 'ellipse' && parsed.ellipse && parsed.center) {
            const { f1, f2, a, b } = parsed.ellipse;
            const C = parsed.center;
            const angle = Math.atan2(f2.im - f1.im, f2.re - f1.re);
            const cosA = Math.cos(angle);
            const sinA = Math.sin(angle);
            const pointAt = (t) => {
                const lx = a * Math.cos(t);
                const ly = b * Math.sin(t);
                return makeCVal(C.re + lx * cosA - ly * sinA, C.im + lx * sinA + ly * cosA);
            };
            const paramFn = (t) => evalScalar(pointAt(t));
            let bestMinT = 0;
            let bestMinV = Infinity;
            let bestMaxT = 0;
            let bestMaxV = -Infinity;
            for (let i = 0; i < samples; i += 1) {
                if (i % 250 === 0)
                    checkAborted(options.signal, 'computeComplexLocus');
                const th = (2 * Math.PI * i) / samples;
                const v = paramFn(th);
                if (v < bestMinV) {
                    bestMinV = v;
                    bestMinT = th;
                }
                if (v > bestMaxV) {
                    bestMaxV = v;
                    bestMaxT = th;
                }
            }
            const span = (2 * Math.PI) / samples;
            if (wantMin) {
                const ref = goldenOptimize1D(paramFn, bestMinT - span, bestMinT + span, true);
                minItem = toExtremumItem(ref.val, pointAt(ref.t));
            }
            if (wantMax) {
                const ref = goldenOptimize1D(paramFn, bestMaxT - span, bestMaxT + span, false);
                maxItem = toExtremumItem(ref.val, pointAt(ref.t));
            }
        }
    }
    let exactRadius = null;
    if (parsed.radius !== null && Math.abs(parsed.radius - Math.round(parsed.radius)) < 1e-9) {
        exactRadius = algToExactScalar(algFromRat(ratNormalize(BigInt(Math.round(parsed.radius)), 1n)));
    }
    const lineSummary = parsed.line
        ? {
            a: cleanFloat(parsed.line.a),
            b: cleanFloat(parsed.line.b),
            c: cleanFloat(parsed.line.c),
            ...formatLineStrings2D(parsed.line.a, parsed.line.b, parsed.line.c),
        }
        : null;
    return deepFreeze({
        kind: 'complex-locus',
        locusType: parsed.locusType,
        equation,
        latex,
        center: parsed.center ? cValToResult(parsed.center) : null,
        radius: parsed.radius !== null ? cleanFloat(parsed.radius) : null,
        exactRadius,
        line: lineSummary,
        ellipse: parsed.ellipse
            ? {
                foci: [cValToResult(parsed.ellipse.f1), cValToResult(parsed.ellipse.f2)],
                majorRadius: cleanFloat(parsed.ellipse.a),
                minorRadius: cleanFloat(parsed.ellipse.b),
                focalHalfDistance: cleanFloat(parsed.ellipse.c),
                eccentricity: parsed.ellipse.a > EPS ? cleanFloat(parsed.ellipse.c / parsed.ellipse.a) : 0,
            }
            : null,
        extremumTarget,
        min: minItem,
        max: maxItem,
    });
}
