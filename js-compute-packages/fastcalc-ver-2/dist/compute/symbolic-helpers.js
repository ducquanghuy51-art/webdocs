import { parseExpression } from '../internal/parser/index.js';
// ============================================================================
// Rational Polynomial Extraction & Division (for computeAsymptotes)
// ============================================================================
function trimPoly(p) {
    const out = [...p];
    while (out.length > 1 && Math.abs(out[out.length - 1]) < 1e-12) {
        out.pop();
    }
    return out;
}
function addPoly(a, b, sign = 1) {
    const len = Math.max(a.length, b.length);
    const out = new Array(len).fill(0);
    for (let i = 0; i < len; i += 1) {
        out[i] = (a[i] ?? 0) + sign * (b[i] ?? 0);
    }
    return trimPoly(out);
}
function mulPoly(a, b) {
    const out = new Array(a.length + b.length - 1).fill(0);
    for (let i = 0; i < a.length; i += 1) {
        for (let j = 0; j < b.length; j += 1) {
            out[i + j] += a[i] * b[j];
        }
    }
    return trimPoly(out);
}
export function extractUnivariatePoly(node, variable) {
    switch (node.kind) {
        case 'number':
            return Number.isFinite(node.value) ? [node.value] : null;
        case 'ident':
            if (node.name === variable)
                return [0, 1];
            if (node.name === 'pi')
                return [Math.PI];
            if (node.name === 'e')
                return [Math.E];
            return null;
        case 'unary': {
            const inner = extractUnivariatePoly(node.arg, variable);
            if (!inner)
                return null;
            return node.op === '-' ? inner.map((c) => -c) : inner;
        }
        case 'binary': {
            const l = extractUnivariatePoly(node.left, variable);
            if (!l)
                return null;
            if (node.op === '^') {
                if (node.right.kind === 'number' && Number.isInteger(node.right.value) && node.right.value >= 0 && node.right.value <= 12) {
                    let res = [1];
                    for (let k = 0; k < node.right.value; k += 1)
                        res = mulPoly(res, l);
                    return res;
                }
                return null;
            }
            const r = extractUnivariatePoly(node.right, variable);
            if (!r)
                return null;
            if (node.op === '+')
                return addPoly(l, r, 1);
            if (node.op === '-')
                return addPoly(l, r, -1);
            if (node.op === '*')
                return mulPoly(l, r);
            if (node.op === '/' && r.length === 1 && Math.abs(r[0]) > 1e-12) {
                return l.map((c) => c / r[0]);
            }
            return null;
        }
        default:
            return null;
    }
}
export function extractRationalPolynomials(node, variable) {
    if (node.kind === 'unary') {
        const inner = extractRationalPolynomials(node.arg, variable);
        if (!inner)
            return null;
        return node.op === '-'
            ? { num: inner.num.map((c) => -c), den: inner.den }
            : inner;
    }
    if (node.kind === 'binary' && node.op === '/') {
        const num = extractUnivariatePoly(node.left, variable);
        const den = extractUnivariatePoly(node.right, variable);
        if (num && den && den.length >= 2) {
            return { num, den };
        }
    }
    return null;
}
export function snapNiceNumber(val, tol = 5e-4) {
    if (!Number.isFinite(val))
        return val;
    if (Math.abs(val) < 1e-9)
        return 0;
    const nearestInt = Math.round(val);
    if (Math.abs(val - nearestInt) < tol)
        return nearestInt;
    for (let q = 2; q <= 20; q += 1) {
        const p = Math.round(val * q);
        if (Math.abs(val - p / q) < tol) {
            return Number((p / q).toFixed(8));
        }
    }
    return val;
}
export function computeRationalEndAsymptote(num, den) {
    const degN = num.length - 1;
    const degD = den.length - 1;
    const lcD = den[degD];
    if (degN < degD) {
        return { horizontal: 0 };
    }
    if (degN === degD) {
        return { horizontal: snapNiceNumber(num[degN] / lcD, 1e-9) };
    }
    if (degN === degD + 1) {
        const m = num[degN] / lcD;
        const remLead = num[degN - 1] - m * den[degD - 1];
        const b = remLead / lcD;
        return {
            oblique: {
                slope: snapNiceNumber(m, 1e-9),
                intercept: snapNiceNumber(b, 1e-9),
            },
        };
    }
    return {};
}
function gcdBig(x, y) {
    let a = x < 0n ? -x : x;
    let b = y < 0n ? -y : y;
    while (b !== 0n) {
        const t = a % b;
        a = b;
        b = t;
    }
    return a === 0n ? 1n : a;
}
function frac(n, d = 1n) {
    if (d === 0n)
        throw new Error('Division by zero in BigFrac');
    if (n === 0n)
        return { n: 0n, d: 1n };
    const sign = d < 0n ? -1n : 1n;
    const nn = n * sign;
    const dd = d * sign;
    const g = gcdBig(nn, dd);
    return { n: nn / g, d: dd / g };
}
function fracFromNumber(v) {
    if (!Number.isFinite(v))
        return null;
    if (Number.isInteger(v))
        return frac(BigInt(v), 1n);
    // Support finite decimals up to 6 digits
    const scaled = Math.round(v * 1e6);
    if (Math.abs(v - scaled / 1e6) < 1e-11) {
        return frac(BigInt(scaled), 1000000n);
    }
    return null;
}
const fAdd = (x, y) => frac(x.n * y.d + y.n * x.d, x.d * y.d);
const fSub = (x, y) => frac(x.n * y.d - y.n * x.d, x.d * y.d);
const fMul = (x, y) => frac(x.n * y.n, x.d * y.d);
const fDiv = (x, y) => (y.n === 0n ? null : frac(x.n * y.d, x.d * y.n));
function simplifySqrtInt(n) {
    if (n === 0n)
        return { k: 0n, rad: 0n };
    let outK = 1n;
    let rem = n;
    for (let p = 2n; p * p <= rem; p += p === 2n ? 1n : 2n) {
        while (rem % (p * p) === 0n) {
            outK *= p;
            rem /= p * p;
        }
    }
    return { k: outK, rad: rem };
}
function normQuad(a, b, d) {
    if (b.n === 0n || d === 0n)
        return { a, b: frac(0n), d: 0n };
    if (d === 1n)
        return { a: fAdd(a, b), b: frac(0n), d: 0n };
    return { a, b, d };
}
function qAdd(x, y) {
    if (x.d !== 0n && y.d !== 0n && x.d !== y.d)
        return null;
    const d = x.d !== 0n ? x.d : y.d;
    return normQuad(fAdd(x.a, y.a), fAdd(x.b, y.b), d);
}
function qSub(x, y) {
    return qAdd(x, { a: frac(-y.a.n, y.a.d), b: frac(-y.b.n, y.b.d), d: y.d });
}
function qMul(x, y) {
    if (x.d !== 0n && y.d !== 0n && x.d !== y.d)
        return null;
    const d = x.d !== 0n ? x.d : y.d;
    // (a1 + b1 sqrt(d)) * (a2 + b2 sqrt(d)) = (a1*a2 + b1*b2*d) + (a1*b2 + b1*a2) sqrt(d)
    const aPart = fAdd(fMul(x.a, y.a), fMul(fMul(x.b, y.b), frac(d)));
    const bPart = fAdd(fMul(x.a, y.b), fMul(x.b, y.a));
    return normQuad(aPart, bPart, d);
}
function qDiv(x, y) {
    if (y.d === 0n) {
        const a = fDiv(x.a, y.a);
        const b = fDiv(x.b, y.a);
        return a && b ? normQuad(a, b, x.d) : null;
    }
    if (x.d !== 0n && x.d !== y.d)
        return null;
    // (y.a)^2 - d*(y.b)^2
    const denom = fSub(fMul(y.a, y.a), fMul(fMul(y.b, y.b), frac(y.d)));
    if (denom.n === 0n)
        return null;
    const conj = { a: y.a, b: frac(-y.b.n, y.b.d), d: y.d };
    const num = qMul(x, conj);
    if (!num)
        return null;
    const a = fDiv(num.a, denom);
    const b = fDiv(num.b, denom);
    return a && b ? normQuad(a, b, num.d) : null;
}
export function evalAstInQuadField(node, variable, xVal) {
    switch (node.kind) {
        case 'number': {
            const f = fracFromNumber(node.value);
            return f ? { a: f, b: frac(0n), d: 0n } : null;
        }
        case 'ident':
            return node.name === variable ? xVal : null;
        case 'unary': {
            const inner = evalAstInQuadField(node.arg, variable, xVal);
            if (!inner)
                return null;
            return node.op === '-'
                ? { a: frac(-inner.a.n, inner.a.d), b: frac(-inner.b.n, inner.b.d), d: inner.d }
                : inner;
        }
        case 'binary': {
            const l = evalAstInQuadField(node.left, variable, xVal);
            if (!l)
                return null;
            if (node.op === '^') {
                if (node.right.kind === 'number' && Number.isInteger(node.right.value) && node.right.value >= -8 && node.right.value <= 8) {
                    const exp = node.right.value;
                    let acc = { a: frac(1n), b: frac(0n), d: 0n };
                    const absExp = Math.abs(exp);
                    for (let i = 0; i < absExp; i += 1) {
                        const next = qMul(acc, l);
                        if (!next)
                            return null;
                        acc = next;
                    }
                    if (exp < 0) {
                        return qDiv({ a: frac(1n), b: frac(0n), d: 0n }, acc);
                    }
                    return acc;
                }
                return null;
            }
            const r = evalAstInQuadField(node.right, variable, xVal);
            if (!r)
                return null;
            if (node.op === '+')
                return qAdd(l, r);
            if (node.op === '-')
                return qSub(l, r);
            if (node.op === '*')
                return qMul(l, r);
            if (node.op === '/')
                return qDiv(l, r);
            return null;
        }
        case 'call': {
            if (node.name === 'sqrt') {
                const argNode = node.args?.[0] ?? node.arg;
                const inner = evalAstInQuadField(argNode, variable, xVal);
                if (!inner || inner.d !== 0n || inner.a.n < 0n)
                    return null;
                const { k: kn, rad: rn } = simplifySqrtInt(inner.a.n);
                const { k: kd, rad: rd } = simplifySqrtInt(inner.a.d);
                if (rn === 0n)
                    return { a: frac(0n), b: frac(0n), d: 0n };
                // sqrt(n/d) = (kn / (kd * rd)) * sqrt(rn * rd)
                const rad = rn * rd;
                const coeff = frac(kn, kd * rd);
                return normQuad(frac(0n), coeff, rad);
            }
            return null;
        }
        default:
            return null;
    }
}
export function parseQuadSurdFromExact(exactExpr) {
    try {
        const ast = parseExpression(exactExpr);
        return evalAstInQuadField(ast, '__unused__', { a: frac(0n), b: frac(0n), d: 0n });
    }
    catch {
        return null;
    }
}
export function computeRationalLimitAtInfExact(num, den) {
    const degN = num.length - 1;
    const degD = den.length - 1;
    if (degN !== degD)
        return null;
    const a = fracFromNumber(num[degN]);
    const b = fracFromNumber(den[degD]);
    if (!a || !b)
        return null;
    const ratio = fDiv(a, b);
    if (!ratio)
        return null;
    return formatQuadSurdLatex({ a: ratio, b: frac(0n), d: 0n });
}
export function formatQuadSurdLatex(q) {
    if (q.d === 0n || q.b.n === 0n) {
        if (q.a.d === 1n) {
            return null;
        }
        if (q.a.n < 0n) {
            return `-\\frac{${-q.a.n}}{${q.a.d}}`;
        }
        return `\\frac{${q.a.n}}{${q.a.d}}`;
    }
    // Common denominator L = lcm(a.d, b.d)
    const gDen = gcdBig(q.a.d, q.b.d);
    const L = (q.a.d / gDen) * q.b.d;
    const A = q.a.n * (L / q.a.d);
    const B = q.b.n * (L / q.b.d);
    const absB = B < 0n ? -B : B;
    const sqrtStr = `\\sqrt{${q.d}}`;
    const bMagStr = absB === 1n ? sqrtStr : `${absB}${sqrtStr}`;
    let numStr;
    if (A === 0n) {
        numStr = B < 0n ? `-${bMagStr}` : bMagStr;
    }
    else {
        const sign = B < 0n ? ' - ' : ' + ';
        numStr = `${A}${sign}${bMagStr}`;
    }
    if (L === 1n) {
        return numStr;
    }
    return `\\frac{${numStr}}{${L}}`;
}
