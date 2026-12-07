import { FastCalcError, FASTCALC_ERROR_CODES } from '../errors/index.js';
import { gcdBigInt, lcmBigInt, ratAbs, ratAdd, ratCompare, ratDiv, ratMul, ratNeg, ratNormalize, ratParse, ratSub, ratToNumber, ratToString, } from '../internal/math/index.js';
import { compileExpression, evaluateAst, extractVariables, getCallArgs, makeCallNode, parseExpression, } from '../internal/parser/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertPlainObject, checkAborted, enforceLimit, rejectUnknownKeys, validateFinite, validateId, validateRange, } from '../internal/validation/index.js';
import { combineLikeAdditiveTerms, expandToPolyMap, formatAstExpr, formatAstLatex, simplifyAstNode, } from './algebra.js';
import { resolveTargetInfo } from './general-functions.js';
import { algFromNumber, algFromQuad, algFromRat, algToExactScalar, ratToLatex, solveEquation, } from './equations.js';
import { evaluateExact } from './exact.js';
const RAT_ZERO = Object.freeze({ num: 0n, den: 1n });
const RAT_ONE = Object.freeze({ num: 1n, den: 1n });
const RAT_TWO = Object.freeze({ num: 2n, den: 1n });
const RAT_HALF = Object.freeze({ num: 1n, den: 2n });
const RAT_NEG_ONE = Object.freeze({ num: -1n, den: 1n });
// ============================================================================
// Exact pi-Multiple & Exact Algebraic Surd Helpers
// ============================================================================
function formatPiMultipleExpr(r) {
    const n = ratNormalize(r.num, r.den);
    if (n.num === 0n)
        return '0';
    const sign = n.num < 0n ? '-' : '';
    const absNum = n.num < 0n ? -n.num : n.num;
    if (n.den === 1n) {
        return absNum === 1n ? `${sign}pi` : `${sign}${absNum.toString()}*pi`;
    }
    const numPart = absNum === 1n ? 'pi' : `${absNum.toString()}*pi`;
    return `${sign}${numPart}/${n.den.toString()}`;
}
function formatPiMultipleLatex(r) {
    const n = ratNormalize(r.num, r.den);
    if (n.num === 0n)
        return '0';
    const sign = n.num < 0n ? '-' : '';
    const absNum = n.num < 0n ? -n.num : n.num;
    if (n.den === 1n) {
        return absNum === 1n ? `${sign}\\pi` : `${sign}${absNum.toString()}\\pi`;
    }
    const numPart = absNum === 1n ? '\\pi' : `${absNum.toString()}\\pi`;
    return `${sign}\\frac{${numPart}}{${n.den.toString()}}`;
}
function makePiMultipleScalar(r) {
    const n = ratNormalize(r.num, r.den);
    const val = ratToNumber(n) * Math.PI;
    if (n.num === 0n)
        return algToExactScalar(algFromRat(RAT_ZERO));
    return deepFreeze({
        exact: formatPiMultipleExpr(n),
        latex: formatPiMultipleLatex(n),
        value: val,
        rat: null,
        isExact: true,
    });
}
function tryExactPiMultipleFromAst(node) {
    switch (node.kind) {
        case 'number':
            return node.value === 0 ? RAT_ZERO : null;
        case 'ident':
            return node.name === 'pi' || node.name === 'PI' ? RAT_ONE : null;
        case 'unary': {
            const inner = tryExactPiMultipleFromAst(node.arg);
            if (!inner)
                return null;
            return node.op === '-' ? ratNeg(inner) : inner;
        }
        case 'binary': {
            if (node.op === '+' || node.op === '-') {
                const l = tryExactPiMultipleFromAst(node.left);
                const r = tryExactPiMultipleFromAst(node.right);
                if (!l || !r)
                    return null;
                return node.op === '+' ? ratAdd(l, r) : ratSub(l, r);
            }
            if (node.op === '*') {
                const lPi = tryExactPiMultipleFromAst(node.left);
                const rPi = tryExactPiMultipleFromAst(node.right);
                if (lPi !== null && !containsPi(node.right)) {
                    const rRat = tryAstAsBigRat(node.right);
                    return rRat ? ratMul(lPi, rRat) : null;
                }
                if (rPi !== null && !containsPi(node.left)) {
                    const lRat = tryAstAsBigRat(node.left);
                    return lRat ? ratMul(lRat, rPi) : null;
                }
                return null;
            }
            if (node.op === '/') {
                const lPi = tryExactPiMultipleFromAst(node.left);
                if (lPi === null || containsPi(node.right))
                    return null;
                const rRat = tryAstAsBigRat(node.right);
                if (!rRat || rRat.num === 0n)
                    return null;
                return ratDiv(lPi, rRat);
            }
            return null;
        }
        case 'call':
            return null;
    }
}
function containsPi(node) {
    switch (node.kind) {
        case 'number':
            return false;
        case 'ident':
            return node.name === 'pi' || node.name === 'PI';
        case 'unary':
            return containsPi(node.arg);
        case 'call':
            return getCallArgs(node).some(containsPi);
        case 'binary':
            return containsPi(node.left) || containsPi(node.right);
    }
}
function tryAstAsBigRat(node) {
    if (containsPi(node))
        return null;
    try {
        const vars = extractVariables(node);
        if (vars.length > 0)
            return null;
        const ev = evaluateExact(formatAstExpr(node));
        return ev.isExact ? ev.rat : null;
    }
    catch {
        return null;
    }
}
function tryAstLinearInVar(node, varName) {
    // Check if node is a*x + b where b may be rational or rational multiple of pi, and a may be rational or rational*pi
    const vars = extractVariables(node);
    if (vars.some((v) => v !== varName))
        return null;
    try {
        const atomReg = new Map();
        const expanded = expandToPolyMap(simplifyAstNode(node), atomReg);
        let a = RAT_ZERO;
        let aPi = RAT_ZERO;
        let b = RAT_ZERO;
        let bPi = RAT_ZERO;
        for (const term of expanded.values()) {
            let xDeg = 0;
            let piDeg = 0;
            let valid = true;
            for (const [k, exp] of Object.entries(term.factors)) {
                if (k === `id:${varName}`)
                    xDeg += exp;
                else if (k === 'id:pi' || k === 'id:PI')
                    piDeg += exp;
                else {
                    valid = false;
                    break;
                }
            }
            if (!valid || xDeg > 1 || piDeg > 1)
                return null;
            if (xDeg === 1 && piDeg === 0)
                a = ratAdd(a, term.coeff);
            else if (xDeg === 1 && piDeg === 1)
                aPi = ratAdd(aPi, term.coeff);
            else if (xDeg === 0 && piDeg === 0)
                b = ratAdd(b, term.coeff);
            else if (xDeg === 0 && piDeg === 1)
                bPi = ratAdd(bPi, term.coeff);
        }
        if (a.num !== 0n && aPi.num !== 0n)
            return null;
        if (b.num !== 0n && bPi.num !== 0n)
            return null;
        const aHasPi = aPi.num !== 0n;
        const bIsPi = bPi.num !== 0n || b.num === 0n;
        return {
            a: aHasPi ? aPi : a,
            b,
            bPi: bIsPi ? bPi : null,
            aHasPi,
            aPi: aHasPi ? aPi : null,
        };
    }
    catch {
        return null;
    }
}
// ============================================================================
// Exact Special Trig Value Table for multiples of pi/12 (every 15 degrees)
// ============================================================================
const SQRT6_MINUS_SQRT2_OVER_4 = deepFreeze({
    exact: '(sqrt(6) - sqrt(2))/4',
    latex: '\\frac{\\sqrt{6} - \\sqrt{2}}{4}',
    value: (Math.SQRT2 * (Math.sqrt(3) - 1)) / 4,
    rat: null,
    isExact: true,
});
const NEG_SQRT6_MINUS_SQRT2_OVER_4 = deepFreeze({
    exact: '-(sqrt(6) - sqrt(2))/4',
    latex: '-\\frac{\\sqrt{6} - \\sqrt{2}}{4}',
    value: -(Math.SQRT2 * (Math.sqrt(3) - 1)) / 4,
    rat: null,
    isExact: true,
});
const SQRT6_PLUS_SQRT2_OVER_4 = deepFreeze({
    exact: '(sqrt(6) + sqrt(2))/4',
    latex: '\\frac{\\sqrt{6} + \\sqrt{2}}{4}',
    value: (Math.SQRT2 * (Math.sqrt(3) + 1)) / 4,
    rat: null,
    isExact: true,
});
const NEG_SQRT6_PLUS_SQRT2_OVER_4 = deepFreeze({
    exact: '-(sqrt(6) + sqrt(2))/4',
    latex: '-\\frac{\\sqrt{6} + \\sqrt{2}}{4}',
    value: -(Math.SQRT2 * (Math.sqrt(3) + 1)) / 4,
    rat: null,
    isExact: true,
});
const TWO_MINUS_SQRT3 = deepFreeze({
    exact: '2 - sqrt(3)',
    latex: '2 - \\sqrt{3}',
    value: 2 - Math.sqrt(3),
    rat: null,
    isExact: true,
});
const NEG_TWO_MINUS_SQRT3 = deepFreeze({
    exact: '-(2 - sqrt(3))',
    latex: '-(2 - \\sqrt{3})',
    value: -(2 - Math.sqrt(3)),
    rat: null,
    isExact: true,
});
const TWO_PLUS_SQRT3 = deepFreeze({
    exact: '2 + sqrt(3)',
    latex: '2 + \\sqrt{3}',
    value: 2 + Math.sqrt(3),
    rat: null,
    isExact: true,
});
const NEG_TWO_PLUS_SQRT3 = deepFreeze({
    exact: '-(2 + sqrt(3))',
    latex: '-(2 + \\sqrt{3})',
    value: -(2 + Math.sqrt(3)),
    rat: null,
    isExact: true,
});
function scalarFromAlgQuad(p, q, m) {
    return algToExactScalar(algFromQuad(p, q, m));
}
function exactSinOfPiRat(piMult) {
    const r = ratNormalize(piMult.num, piMult.den);
    // Check if r is an integer multiple of 1/12 (i.e. den divides 12)
    if (12n % r.den !== 0n)
        return null;
    let k = Number((r.num * (12n / r.den)) % 24n);
    if (k < 0)
        k += 24;
    switch (k) {
        case 0:
        case 12:
            return algToExactScalar(algFromRat(RAT_ZERO));
        case 1:
        case 11:
            return SQRT6_MINUS_SQRT2_OVER_4;
        case 2:
        case 10:
            return scalarFromAlgQuad(RAT_ZERO, RAT_HALF, 1n);
        case 3:
        case 9:
            return scalarFromAlgQuad(RAT_ZERO, RAT_HALF, 2n);
        case 4:
        case 8:
            return scalarFromAlgQuad(RAT_ZERO, RAT_HALF, 3n);
        case 5:
        case 7:
            return SQRT6_PLUS_SQRT2_OVER_4;
        case 6:
            return algToExactScalar(algFromRat(RAT_ONE));
        case 13:
        case 23:
            return NEG_SQRT6_MINUS_SQRT2_OVER_4;
        case 14:
        case 22:
            return scalarFromAlgQuad(RAT_ZERO, ratNeg(RAT_HALF), 1n);
        case 15:
        case 21:
            return scalarFromAlgQuad(RAT_ZERO, ratNeg(RAT_HALF), 2n);
        case 16:
        case 20:
            return scalarFromAlgQuad(RAT_ZERO, ratNeg(RAT_HALF), 3n);
        case 17:
        case 19:
            return NEG_SQRT6_PLUS_SQRT2_OVER_4;
        case 18:
            return algToExactScalar(algFromRat(RAT_NEG_ONE));
        default:
            return null;
    }
}
function exactCosOfPiRat(piMult) {
    // cos(x) = sin(pi/2 - x)
    return exactSinOfPiRat(ratSub(RAT_HALF, piMult));
}
function exactTanOfPiRat(piMult) {
    const r = ratNormalize(piMult.num, piMult.den);
    if (12n % r.den !== 0n)
        return null;
    let k = Number((r.num * (12n / r.den)) % 12n);
    if (k < 0)
        k += 12;
    switch (k) {
        case 0:
            return algToExactScalar(algFromRat(RAT_ZERO));
        case 1:
            return TWO_MINUS_SQRT3;
        case 2:
            return scalarFromAlgQuad(RAT_ZERO, { num: 1n, den: 3n }, 3n);
        case 3:
            return algToExactScalar(algFromRat(RAT_ONE));
        case 4:
            return scalarFromAlgQuad(RAT_ZERO, RAT_ONE, 3n);
        case 5:
            return TWO_PLUS_SQRT3;
        case 6:
            return 'undefined';
        case 7:
            return NEG_TWO_PLUS_SQRT3;
        case 8:
            return scalarFromAlgQuad(RAT_ZERO, RAT_NEG_ONE, 3n);
        case 9:
            return algToExactScalar(algFromRat(RAT_NEG_ONE));
        case 10:
            return scalarFromAlgQuad(RAT_ZERO, { num: -1n, den: 3n }, 3n);
        case 11:
            return NEG_TWO_MINUS_SQRT3;
        default:
            return null;
    }
}
function exactCotOfPiRat(piMult) {
    // cot(x) = tan(pi/2 - x)
    return exactTanOfPiRat(ratSub(RAT_HALF, piMult));
}
// ============================================================================
// STT 39: Angle Unit Conversion (rad <-> deg <-> grad, DMS, quadrant, exact values)
// ============================================================================
function validateConversionUnit(unit, operation, field) {
    if (unit !== 'rad' && unit !== 'deg' && unit !== 'grad') {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, operation, `Invalid ${field} "${String(unit)}". Expected "rad", "deg", or "grad".`);
    }
    return unit;
}
function parseDmsOrUnitString(raw, operation) {
    const s = raw.trim();
    if (!s) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, operation, 'Angle string cannot be empty.');
    }
    // DMS format like 30° 15' 30" or -45deg 30'
    const dmsRe = /^([+-]?)\s*(\d+(?:\.\d+)?)\s*(?:°|deg)\s*(?:(\d+(?:\.\d+)?)\s*['′]\s*)?(?:(\d+(?:\.\d+)?)\s*(?:"|″)\s*)?$/i;
    const dmsMatch = s.match(dmsRe);
    if (dmsMatch) {
        const sign = dmsMatch[1] === '-' ? -1 : 1;
        const d = Number(dmsMatch[2]);
        const m = dmsMatch[3] !== undefined ? Number(dmsMatch[3]) : 0;
        const sec = dmsMatch[4] !== undefined ? Number(dmsMatch[4]) : 0;
        const degVal = sign * (d + m / 60 + sec / 3600);
        let exactRat = null;
        if (Number.isInteger(d) && Number.isInteger(m) && Number.isInteger(sec)) {
            const totalSec = BigInt(sign) * (BigInt(d) * 3600n + BigInt(m) * 60n + BigInt(sec));
            exactRat = ratNormalize(totalSec, 3600n);
        }
        return { detectedUnit: 'deg', numValue: degVal, exactRat, piMult: null };
    }
    let detectedUnit = null;
    let body = s;
    if (/(?:°|deg)$/i.test(body)) {
        detectedUnit = 'deg';
        body = body.replace(/(?:°|deg)$/i, '').trim();
    }
    else if (/(?:grad|gon)$/i.test(body)) {
        detectedUnit = 'grad';
        body = body.replace(/(?:grad|gon)$/i, '').trim();
    }
    else if (/rad$/i.test(body)) {
        detectedUnit = 'rad';
        body = body.replace(/rad$/i, '').trim();
    }
    const normalizedBody = body.replace(/π/g, 'pi');
    const ast = parseExpression(normalizedBody);
    const vars = extractVariables(ast);
    if (vars.length > 0) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, `Angle expression cannot contain variables (${vars.join(', ')}).`);
    }
    const numValue = evaluateAst(ast, {});
    if (!Number.isFinite(numValue)) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, `Non-finite angle value "${raw}".`);
    }
    if (containsPi(ast)) {
        const piMult = tryExactPiMultipleFromAst(ast);
        return { detectedUnit: detectedUnit ?? 'rad', numValue, exactRat: null, piMult };
    }
    const exactRat = tryAstAsBigRat(ast);
    return { detectedUnit, numValue, exactRat, piMult: null };
}
function buildDms(degrees) {
    const sign = degrees < 0 ? -1 : 1;
    const absDeg = Math.abs(degrees);
    let d = Math.floor(absDeg + 1e-11);
    const remMin = (absDeg - d) * 60;
    let m = Math.floor(Math.max(0, remMin) + 1e-9);
    let sec = Number(((remMin - m) * 60).toFixed(4));
    if (sec >= 60) {
        sec = 0;
        m += 1;
    }
    if (m >= 60) {
        m = 0;
        d += 1;
    }
    const cleanSec = Object.is(sec, -0) ? 0 : sec;
    const signStr = sign < 0 && (d > 0 || m > 0 || cleanSec > 0) ? '-' : '';
    return deepFreeze({
        sign,
        degrees: d,
        minutes: m,
        seconds: cleanSec,
        formatted: `${signStr}${d}° ${m}' ${cleanSec}"`,
    });
}
function classifyQuadrant(normDeg) {
    const eps = 1e-9;
    if (Math.abs(normDeg) < eps || Math.abs(normDeg - 360) < eps)
        return 'axis-positive-x';
    if (Math.abs(normDeg - 90) < eps)
        return 'axis-positive-y';
    if (Math.abs(normDeg - 180) < eps)
        return 'axis-negative-x';
    if (Math.abs(normDeg - 270) < eps)
        return 'axis-negative-y';
    if (normDeg < 90)
        return 1;
    if (normDeg < 180)
        return 2;
    if (normDeg < 270)
        return 3;
    return 4;
}
/**
 * Convert between radians, degrees, and gradians with exact pi-multiple form,
 * DMS breakdown, principal-angle normalization, quadrant classification, and exact trig values.
 */
export function convertAngle(input, options = {}) {
    const op = 'convertAngle';
    assertPlainObject(options, op);
    rejectUnknownKeys(options, ['from', 'to', 'normalize'], op);
    let fromUnit = options.from !== undefined ? validateConversionUnit(options.from, op, 'options.from') : undefined;
    let rawNum;
    let exactRat = null;
    let piMultInput = null;
    if (typeof input === 'string') {
        const parsed = parseDmsOrUnitString(input, op);
        rawNum = parsed.numValue;
        exactRat = parsed.exactRat;
        piMultInput = parsed.piMult;
        if (fromUnit === undefined && parsed.detectedUnit) {
            fromUnit = parsed.detectedUnit;
        }
    }
    else if (typeof input === 'number' || typeof input === 'bigint') {
        exactRat = ratParse(input);
        rawNum = ratToNumber(exactRat);
    }
    else if (input && typeof input === 'object' && 'num' in input && 'den' in input) {
        exactRat = ratNormalize(input.num, input.den);
        rawNum = ratToNumber(exactRat);
    }
    else {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Expected numeric angle, BigRat, or angle string.');
    }
    const resolvedFrom = fromUnit ?? (options.to === 'deg' ? 'rad' : 'deg');
    const resolvedTo = options.to !== undefined
        ? validateConversionUnit(options.to, op, 'options.to')
        : resolvedFrom === 'deg'
            ? 'rad'
            : 'deg';
    const normalize = Boolean(options.normalize ?? false);
    // Convert input to radians, degrees, gradians, and exact piMultiple if rational
    let radians;
    let degrees;
    let gradians;
    let piMult = null;
    let degRat = null;
    let gradRat = null;
    if (resolvedFrom === 'rad') {
        radians = rawNum;
        degrees = (rawNum * 180) / Math.PI;
        gradians = (rawNum * 200) / Math.PI;
        if (piMultInput) {
            piMult = piMultInput;
            degRat = ratMul(piMult, { num: 180n, den: 1n });
            gradRat = ratMul(piMult, { num: 200n, den: 1n });
        }
        else if (exactRat && exactRat.num === 0n) {
            piMult = RAT_ZERO;
            degRat = RAT_ZERO;
            gradRat = RAT_ZERO;
        }
    }
    else if (resolvedFrom === 'deg') {
        degrees = rawNum;
        radians = (rawNum * Math.PI) / 180;
        gradians = (rawNum * 10) / 9;
        if (exactRat) {
            degRat = exactRat;
            piMult = ratDiv(exactRat, { num: 180n, den: 1n });
            gradRat = ratMul(exactRat, { num: 10n, den: 9n });
        }
    }
    else {
        gradians = rawNum;
        degrees = (rawNum * 9) / 10;
        radians = (rawNum * Math.PI) / 200;
        if (exactRat) {
            gradRat = exactRat;
            piMult = ratDiv(exactRat, { num: 200n, den: 1n });
            degRat = ratMul(exactRat, { num: 9n, den: 10n });
        }
    }
    let normalizedDegrees = ((degrees % 360) + 360) % 360;
    if (Math.abs(normalizedDegrees - 360) < 1e-11 || Object.is(normalizedDegrees, -0)) {
        normalizedDegrees = 0;
    }
    const normalizedRadians = (normalizedDegrees * Math.PI) / 180;
    if (normalize) {
        degrees = normalizedDegrees;
        radians = normalizedRadians;
        gradians = (normalizedDegrees * 10) / 9;
        if (piMult) {
            // mod 2
            const mod2 = ratNormalize(((piMult.num % (2n * piMult.den)) + 2n * piMult.den) % (2n * piMult.den), piMult.den);
            piMult = mod2;
            degRat = ratMul(mod2, { num: 180n, den: 1n });
            gradRat = ratMul(mod2, { num: 200n, den: 1n });
        }
    }
    const outValue = resolvedTo === 'rad' ? radians : resolvedTo === 'deg' ? degrees : gradians;
    let exact = String(Number(outValue.toFixed(12)));
    let latex = exact;
    if (resolvedTo === 'rad' && piMult) {
        exact = formatPiMultipleExpr(piMult);
        latex = formatPiMultipleLatex(piMult);
    }
    else if (resolvedTo === 'deg' && degRat) {
        exact = `${ratToString(degRat)}°`;
        latex = `${ratToLatex(degRat)}^{\\circ}`;
    }
    else if (resolvedTo === 'grad' && gradRat) {
        exact = `${ratToString(gradRat)} grad`;
        latex = `${ratToLatex(gradRat)}\\,\\text{grad}`;
    }
    else if (resolvedTo === 'deg') {
        exact = `${Number(degrees.toFixed(10))}°`;
        latex = `${Number(degrees.toFixed(10))}^{\\circ}`;
    }
    const sinExact = piMult ? exactSinOfPiRat(piMult) : null;
    const cosExact = piMult ? exactCosOfPiRat(piMult) : null;
    const tanExactRaw = piMult ? exactTanOfPiRat(piMult) : null;
    const cotExactRaw = piMult ? exactCotOfPiRat(piMult) : null;
    const sinScalar = sinExact ?? algToExactScalar(algFromNumber(Math.sin(radians)));
    const cosScalar = cosExact ?? algToExactScalar(algFromNumber(Math.cos(radians)));
    const cosNum = Math.cos(radians);
    const sinNum = Math.sin(radians);
    const tanScalar = tanExactRaw === 'undefined'
        ? null
        : tanExactRaw !== null
            ? tanExactRaw
            : Math.abs(cosNum) < 1e-11
                ? null
                : algToExactScalar(algFromNumber(sinNum / cosNum));
    const cotScalar = cotExactRaw === 'undefined'
        ? null
        : cotExactRaw !== null
            ? cotExactRaw
            : Math.abs(sinNum) < 1e-11
                ? null
                : algToExactScalar(algFromNumber(cosNum / sinNum));
    const trigValues = deepFreeze({
        sin: sinScalar,
        cos: cosScalar,
        tan: tanScalar,
        cot: cotScalar,
    });
    return deepFreeze({
        kind: 'angle-conversion',
        from: resolvedFrom,
        to: resolvedTo,
        value: outValue,
        radians,
        degrees,
        gradians,
        normalizedRadians,
        normalizedDegrees,
        piMultiple: piMult ? algToExactScalar(algFromRat(piMult)) : null,
        exact,
        latex,
        dms: buildDms(degrees),
        quadrant: classifyQuadrant(normalizedDegrees),
        trigValues,
    });
}
function lcmBigRat(a, b) {
    const an = ratNormalize(a.num, a.den);
    const bn = ratNormalize(b.num, b.den);
    const absNumA = an.num < 0n ? -an.num : an.num;
    const absNumB = bn.num < 0n ? -bn.num : bn.num;
    return ratNormalize(lcmBigInt(absNumA, absNumB), gcdBigInt(an.den, bn.den));
}
function combineExactPeriodBases(p1, p2) {
    if (p1.hasPi !== p2.hasPi)
        return null;
    return { ratio: lcmBigRat(p1.ratio, p2.ratio), hasPi: p1.hasPi };
}
function formatPeriodRatio(ratio, hasPi) {
    const n = ratNormalize(ratio.num, ratio.den);
    if (!hasPi) {
        return { exact: ratToString(n), latex: ratToLatex(n), value: ratToNumber(n) };
    }
    return { exact: formatPiMultipleExpr(n), latex: formatPiMultipleLatex(n), value: ratToNumber(n) * Math.PI };
}
function astDependsOnVar(node, varName) {
    return extractVariables(node).includes(varName);
}
function extractSymbolicPeriodBases(node, varName, bases, allowEvenHalfPower = false) {
    if (!astDependsOnVar(node, varName))
        return true;
    switch (node.kind) {
        case 'number':
            return true;
        case 'ident':
            // Unwrapped x cannot be periodic unless cancelled (handled by numeric/trig canonicalizer)
            return false;
        case 'unary':
            return extractSymbolicPeriodBases(node.arg, varName, bases, allowEvenHalfPower);
        case 'binary': {
            if (node.op === '^') {
                const expRat = tryAstAsBigRat(node.right);
                const isEvenInt = expRat !== null && expRat.den === 1n && expRat.num % 2n === 0n && expRat.num > 0n;
                // Check direct sin(u)^(2m) or cos(u)^(2m)
                if (isEvenInt && (node.left.kind === 'call') && (node.left.name === 'sin' || node.left.name === 'cos' || node.left.name === 'sec' || node.left.name === 'csc')) {
                    return extractSymbolicPeriodBases(node.left, varName, bases, true);
                }
                return (extractSymbolicPeriodBases(node.left, varName, bases, false) &&
                    extractSymbolicPeriodBases(node.right, varName, bases, false));
            }
            return (extractSymbolicPeriodBases(node.left, varName, bases, false) &&
                extractSymbolicPeriodBases(node.right, varName, bases, false));
        }
        case 'call': {
            if (node.name === 'abs') {
                if (node.arg.kind === 'call' && (node.arg.name === 'sin' || node.arg.name === 'cos' || node.arg.name === 'sec' || node.arg.name === 'csc')) {
                    return extractSymbolicPeriodBases(node.arg, varName, bases, true);
                }
                return extractSymbolicPeriodBases(node.arg, varName, bases, false);
            }
            if (node.name === 'sin' || node.name === 'cos' || node.name === 'sec' || node.name === 'csc' || node.name === 'tan' || node.name === 'cot') {
                const lin = tryAstLinearInVar(node.arg, varName);
                if (!lin || lin.a.num === 0n) {
                    // Maybe nested periodic argument like sin(cos(x))
                    return extractSymbolicPeriodBases(node.arg, varName, bases, false);
                }
                const absK = ratAbs(lin.a);
                const baseCoeff = node.name === 'tan' || node.name === 'cot' || allowEvenHalfPower ? RAT_ONE : RAT_TWO;
                const ratio = ratDiv(baseCoeff, absK);
                const hasPi = !lin.aHasPi;
                bases.push({ ratio, hasPi, termExpr: formatAstExpr(node) });
                return true;
            }
            // Outer non-periodic function applied to periodic argument (e.g. exp(sin(x)))
            return extractSymbolicPeriodBases(node.arg, varName, bases, false);
        }
    }
}
function isPeriodicNumericShift(fn, period, lo, hi) {
    if (!Number.isFinite(period) || period <= 1e-7)
        return false;
    const checks = 17;
    let validCount = 0;
    for (let i = 0; i < checks; i += 1) {
        const x = lo + ((i + 0.37) / checks) * (hi - lo);
        const y1 = fn(x);
        const y2 = fn(x + period);
        const y3 = fn(x + 2 * period);
        if (Number.isFinite(y1) && Number.isFinite(y2) && Number.isFinite(y3)) {
            validCount += 1;
            const scale = Math.max(1, Math.abs(y1), Math.abs(y2));
            if (Math.abs(y1 - y2) > 1e-6 * scale || Math.abs(y1 - y3) > 1e-6 * scale) {
                return false;
            }
        }
    }
    return validCount >= 8;
}
function isFunctionConstant(fn, lo, hi) {
    const vals = [];
    for (let i = 0; i < 19; i += 1) {
        const x = lo + ((i + 0.19) / 19) * (hi - lo);
        const y = fn(x);
        if (Number.isFinite(y))
            vals.push(y);
    }
    if (vals.length < 6)
        return false;
    const first = vals[0];
    const scale = Math.max(1, Math.abs(first));
    return vals.every((v) => Math.abs(v - first) <= 1e-7 * scale);
}
/**
 * Determine the exact fundamental period of a trigonometric or periodic function.
 */
export function computePeriod(target, options = {}) {
    const op = 'computePeriod';
    assertPlainObject(options, op);
    rejectUnknownKeys(options, ['variable', 'range', 'samples', 'signal'], op);
    checkAborted(options.signal, op);
    const range = options.range !== undefined ? validateRange(options.range, op) : [-2 * Math.PI, 2 * Math.PI];
    const samples = options.samples !== undefined ? validateFinite(options.samples, op, 'samples') : 240;
    enforceLimit(samples, 10_000, op, 'samples');
    const resolved = resolveTargetInfo(target, options.variable, op);
    const fn = (x) => resolved.fn(x);
    // Constant check
    if (isFunctionConstant(fn, range[0], range[1])) {
        return deepFreeze({
            kind: 'period-analysis',
            isPeriodic: false,
            isConstant: true,
            isExact: true,
            period: null,
            piMultiple: null,
            exact: null,
            latex: null,
            componentPeriods: [],
        });
    }
    if (resolved.ast) {
        const bases = [];
        const ok = extractSymbolicPeriodBases(resolved.ast, resolved.variable, bases, false);
        if (ok && bases.length > 0) {
            let combined = {
                ratio: bases[0].ratio,
                hasPi: bases[0].hasPi,
            };
            for (let i = 1; i < bases.length; i += 1) {
                if (!combined)
                    break;
                combined = combineExactPeriodBases(combined, bases[i]);
            }
            if (combined) {
                // Reduce harmonic cancellations (e.g. sin^4(x) + cos^4(x) has period pi/2, not pi)
                let finalRatio = combined.ratio;
                const factors = [6n, 4n, 3n, 2n];
                let reduced = true;
                while (reduced) {
                    reduced = false;
                    for (const d of factors) {
                        const candidate = ratDiv(finalRatio, { num: d, den: 1n });
                        const pNum = combined.hasPi ? ratToNumber(candidate) * Math.PI : ratToNumber(candidate);
                        if (isPeriodicNumericShift(fn, pNum, range[0], range[1])) {
                            finalRatio = candidate;
                            reduced = true;
                            break;
                        }
                    }
                }
                const formatted = formatPeriodRatio(finalRatio, combined.hasPi);
                const componentPeriods = bases.map((b) => {
                    const info = formatPeriodRatio(b.ratio, b.hasPi);
                    return deepFreeze({ termExpr: b.termExpr, period: info.value, exact: info.exact });
                });
                return deepFreeze({
                    kind: 'period-analysis',
                    isPeriodic: true,
                    isConstant: false,
                    isExact: true,
                    period: formatted.value,
                    piMultiple: combined.hasPi ? finalRatio : null,
                    exact: formatted.exact,
                    latex: formatted.latex,
                    componentPeriods,
                });
            }
        }
    }
    // Numeric fallback period scan for callback functions
    const lo = range[0];
    const span = range[1] - lo;
    const probeCount = 12;
    const probeOffsets = Array.from({ length: probeCount }, (_, i) => lo + ((i + 0.23) / probeCount) * (span * 0.4));
    const stepN = Math.max(80, Math.round(samples));
    const candidates = [];
    for (let i = 4; i <= stepN; i += 1) {
        if (i % 50 === 0)
            checkAborted(options.signal, op);
        const tCand = (i / stepN) * span;
        if (tCand <= 0.05)
            continue;
        let maxErr = 0;
        let valid = 0;
        for (const px of probeOffsets) {
            const y1 = fn(px);
            const y2 = fn(px + tCand);
            if (Number.isFinite(y1) && Number.isFinite(y2)) {
                valid += 1;
                const scale = Math.max(1, Math.abs(y1), Math.abs(y2));
                maxErr = Math.max(maxErr, Math.abs(y1 - y2) / scale);
            }
        }
        if (valid >= 8 && maxErr < 1e-3) {
            candidates.push(tCand);
            break;
        }
    }
    if (candidates.length > 0) {
        // Refine first candidate via golden-section / secant minimization of shift error
        const t0 = candidates[0];
        let a = Math.max(1e-4, t0 - span / stepN);
        let b = t0 + span / stepN;
        const phi = (Math.sqrt(5) - 1) / 2;
        const errOf = (t) => {
            let s = 0;
            for (const px of probeOffsets) {
                const y1 = fn(px);
                const y2 = fn(px + t);
                if (Number.isFinite(y1) && Number.isFinite(y2)) {
                    const d = y1 - y2;
                    s += d * d;
                }
            }
            return s;
        };
        let c = b - phi * (b - a);
        let d = a + phi * (b - a);
        let fc = errOf(c);
        let fd = errOf(d);
        for (let iter = 0; iter < 40; iter += 1) {
            if (fc < fd) {
                b = d;
                d = c;
                fd = fc;
                c = b - phi * (b - a);
                fc = errOf(c);
            }
            else {
                a = c;
                c = d;
                fc = fd;
                d = a + phi * (b - a);
                fd = errOf(d);
            }
        }
        const refined = (a + b) / 2;
        if (isPeriodicNumericShift(fn, refined, lo, range[1])) {
            const rounded = Number(refined.toFixed(6));
            return deepFreeze({
                kind: 'period-analysis',
                isPeriodic: true,
                isConstant: false,
                isExact: false,
                period: rounded,
                piMultiple: null,
                exact: null,
                latex: null,
                componentPeriods: [],
            });
        }
    }
    return deepFreeze({
        kind: 'period-analysis',
        isPeriodic: false,
        isConstant: false,
        isExact: false,
        period: null,
        piMultiple: null,
        exact: null,
        latex: null,
        componentPeriods: [],
    });
}
// ============================================================================
// STT 41: Symbolic Trig Identities & Fourier Harmonic Canonicalizer
// ============================================================================
const ZERO_NODE = { kind: 'number', value: 0 };
const ONE_NODE = { kind: 'number', value: 1 };
const TWO_NODE = { kind: 'number', value: 2 };
function makeRatAstNode(r) {
    const n = ratNormalize(r.num, r.den);
    if (n.num === 0n)
        return ZERO_NODE;
    const absNum = n.num < 0n ? -n.num : n.num;
    const mag = n.den === 1n
        ? { kind: 'number', value: Number(absNum) }
        : {
            kind: 'binary',
            op: '/',
            left: { kind: 'number', value: Number(absNum) },
            right: { kind: 'number', value: Number(n.den) },
        };
    return n.num < 0n ? { kind: 'unary', op: '-', arg: mag } : mag;
}
function addAst(l, r) {
    return { kind: 'binary', op: '+', left: l, right: r };
}
function subAst(l, r) {
    return { kind: 'binary', op: '-', left: l, right: r };
}
function mulAst(l, r) {
    return { kind: 'binary', op: '*', left: l, right: r };
}
function divAst(l, r) {
    return { kind: 'binary', op: '/', left: l, right: r };
}
function callAst(name, arg) {
    return { kind: 'call', name, arg };
}
function halveAst(arg) {
    return simplifyAstNode(divAst(arg, TWO_NODE));
}
function rewriteSpecialTrigAst(node, rules) {
    const recur = (n) => {
        switch (n.kind) {
            case 'number':
            case 'ident':
                return n;
            case 'unary':
                return simplifyAstNode({ kind: 'unary', op: n.op, arg: recur(n.arg) });
            case 'binary':
                return simplifyAstNode({ kind: 'binary', op: n.op, left: recur(n.left), right: recur(n.right) });
            case 'call': {
                const mappedArgs = getCallArgs(n).map(recur);
                const inner = mappedArgs[0];
                if (!['sin', 'cos', 'tan', 'cot', 'sec', 'csc'].includes(n.name)) {
                    return makeCallNode(n.name, mappedArgs);
                }
                // Check exact constant angle multiple of pi
                const piMult = tryExactPiMultipleFromAst(inner);
                if (piMult !== null) {
                    let exactScalar = null;
                    if (n.name === 'sin')
                        exactScalar = exactSinOfPiRat(piMult);
                    else if (n.name === 'cos')
                        exactScalar = exactCosOfPiRat(piMult);
                    else if (n.name === 'tan') {
                        const t = exactTanOfPiRat(piMult);
                        if (t && t !== 'undefined')
                            exactScalar = t;
                    }
                    else if (n.name === 'cot') {
                        const c = exactCotOfPiRat(piMult);
                        if (c && c !== 'undefined')
                            exactScalar = c;
                    }
                    if (exactScalar) {
                        rules.push('special-angle-exact');
                        return parseExpression(exactScalar.exact);
                    }
                }
                // Negative argument parity: sin(-u) = -sin(u), cos(-u) = cos(u)
                if (inner.kind === 'unary' && inner.op === '-') {
                    rules.push('trig-parity');
                    if (n.name === 'cos' || n.name === 'sec')
                        return { kind: 'call', name: n.name, arg: inner.arg };
                    return { kind: 'unary', op: '-', arg: { kind: 'call', name: n.name, arg: inner.arg } };
                }
                // Shift by k*pi/2: write inner = u + shiftPi*pi
                const vars = extractVariables(inner);
                if (vars.length === 1) {
                    const v = vars[0];
                    const lin = tryAstLinearInVar(inner, v);
                    if (lin && lin.bPi !== null && !lin.aHasPi) {
                        // u = a*x, shift = bPi * pi. Normalize shift mod 2
                        const quarters = ratMul(lin.bPi, { num: 2n, den: 1n });
                        if (quarters.den === 1n) {
                            const qMod4 = Number(((quarters.num % 4n) + 4n) % 4n);
                            const baseArg = simplifyAstNode(mulAst(makeRatAstNode(lin.a), { kind: 'ident', name: v }));
                            if (qMod4 === 0 && lin.bPi.num !== 0n) {
                                rules.push('period-2pi-reduction');
                                return callAst(n.name, baseArg);
                            }
                            if (qMod4 === 2) {
                                // + pi
                                rules.push('shift-pi-reduction');
                                if (n.name === 'sin' || n.name === 'cos') {
                                    return simplifyAstNode({ kind: 'unary', op: '-', arg: callAst(n.name, baseArg) });
                                }
                                if (n.name === 'tan' || n.name === 'cot') {
                                    return callAst(n.name, baseArg);
                                }
                            }
                            if (qMod4 === 1) {
                                // + pi/2
                                rules.push('shift-half-pi-reduction');
                                if (n.name === 'sin')
                                    return callAst('cos', baseArg);
                                if (n.name === 'cos')
                                    return simplifyAstNode({ kind: 'unary', op: '-', arg: callAst('sin', baseArg) });
                                if (n.name === 'tan')
                                    return simplifyAstNode({ kind: 'unary', op: '-', arg: callAst('cot', baseArg) });
                                if (n.name === 'cot')
                                    return simplifyAstNode({ kind: 'unary', op: '-', arg: callAst('tan', baseArg) });
                            }
                            if (qMod4 === 3) {
                                // - pi/2
                                rules.push('shift-half-pi-reduction');
                                if (n.name === 'sin')
                                    return simplifyAstNode({ kind: 'unary', op: '-', arg: callAst('cos', baseArg) });
                                if (n.name === 'cos')
                                    return callAst('sin', baseArg);
                                if (n.name === 'tan')
                                    return simplifyAstNode({ kind: 'unary', op: '-', arg: callAst('cot', baseArg) });
                                if (n.name === 'cot')
                                    return simplifyAstNode({ kind: 'unary', op: '-', arg: callAst('tan', baseArg) });
                            }
                        }
                    }
                    // Check pi/2 - u or pi - u when lin.a < 0 and lin.bPi !== null
                    if (lin && lin.a.num < 0n && lin.bPi !== null && !lin.aHasPi) {
                        const quarters = ratMul(lin.bPi, { num: 2n, den: 1n });
                        if (quarters.den === 1n) {
                            const qMod4 = Number(((quarters.num % 4n) + 4n) % 4n);
                            const baseArg = simplifyAstNode(mulAst(makeRatAstNode(ratNeg(lin.a)), { kind: 'ident', name: v }));
                            if (qMod4 === 1) {
                                rules.push('complementary-angle');
                                if (n.name === 'sin')
                                    return callAst('cos', baseArg);
                                if (n.name === 'cos')
                                    return callAst('sin', baseArg);
                                if (n.name === 'tan')
                                    return callAst('cot', baseArg);
                                if (n.name === 'cot')
                                    return callAst('tan', baseArg);
                            }
                            if (qMod4 === 2) {
                                rules.push('supplementary-angle');
                                if (n.name === 'sin')
                                    return callAst('sin', baseArg);
                                if (n.name === 'cos' || n.name === 'tan' || n.name === 'cot') {
                                    return simplifyAstNode({ kind: 'unary', op: '-', arg: callAst(n.name, baseArg) });
                                }
                            }
                        }
                    }
                }
                return { kind: 'call', name: n.name, arg: inner };
            }
        }
    };
    return combineLikeAdditiveTerms(recur(node));
}
function splitBinaryTopSum(node) {
    if (node.kind === 'binary' && (node.op === '+' || node.op === '-')) {
        return { left: node.left, op: node.op, right: node.right };
    }
    return null;
}
function expandTrigAst(node, rules) {
    const recur = (n) => {
        if (n.kind === 'unary')
            return simplifyAstNode({ kind: 'unary', op: n.op, arg: recur(n.arg) });
        if (n.kind === 'binary')
            return simplifyAstNode({ kind: 'binary', op: n.op, left: recur(n.left), right: recur(n.right) });
        if (n.kind !== 'call')
            return n;
        const arg = recur(n.arg);
        // Addition formula sin(A +/- B), cos(A +/- B), tan(A +/- B), cot(A +/- B)
        const sum = splitBinaryTopSum(arg);
        if (sum && (n.name === 'sin' || n.name === 'cos' || n.name === 'tan' || n.name === 'cot')) {
            const A = sum.left;
            const B = sum.right;
            const isAdd = sum.op === '+';
            if (n.name === 'sin') {
                rules.push('angle-addition-sin');
                const t1 = mulAst(callAst('sin', A), callAst('cos', B));
                const t2 = mulAst(callAst('cos', A), callAst('sin', B));
                return simplifyAstNode(isAdd ? addAst(t1, t2) : subAst(t1, t2));
            }
            if (n.name === 'cos') {
                rules.push('angle-addition-cos');
                const t1 = mulAst(callAst('cos', A), callAst('cos', B));
                const t2 = mulAst(callAst('sin', A), callAst('sin', B));
                return simplifyAstNode(isAdd ? subAst(t1, t2) : addAst(t1, t2));
            }
            if (n.name === 'tan') {
                rules.push('angle-addition-tan');
                const num = isAdd ? addAst(callAst('tan', A), callAst('tan', B)) : subAst(callAst('tan', A), callAst('tan', B));
                const prod = mulAst(callAst('tan', A), callAst('tan', B));
                const den = isAdd ? subAst(ONE_NODE, prod) : addAst(ONE_NODE, prod);
                return simplifyAstNode(divAst(num, den));
            }
            if (n.name === 'cot') {
                rules.push('angle-addition-cot');
                const prod = mulAst(callAst('cot', A), callAst('cot', B));
                const num = isAdd ? subAst(prod, ONE_NODE) : addAst(prod, ONE_NODE);
                const den = isAdd ? addAst(callAst('cot', B), callAst('cot', A)) : subAst(callAst('cot', B), callAst('cot', A));
                return simplifyAstNode(divAst(num, den));
            }
        }
        // Multiple-angle 2*u or 3*u
        if (arg.kind === 'binary' && arg.op === '*' && arg.left.kind === 'number') {
            const k = arg.left.value;
            const u = arg.right;
            if (k === 2) {
                if (n.name === 'sin') {
                    rules.push('double-angle-sin');
                    return simplifyAstNode(mulAst(TWO_NODE, mulAst(callAst('sin', u), callAst('cos', u))));
                }
                if (n.name === 'cos') {
                    rules.push('double-angle-cos');
                    return simplifyAstNode(subAst({ kind: 'binary', op: '^', left: callAst('cos', u), right: TWO_NODE }, { kind: 'binary', op: '^', left: callAst('sin', u), right: TWO_NODE }));
                }
                if (n.name === 'tan') {
                    rules.push('double-angle-tan');
                    return simplifyAstNode(divAst(mulAst(TWO_NODE, callAst('tan', u)), subAst(ONE_NODE, { kind: 'binary', op: '^', left: callAst('tan', u), right: TWO_NODE })));
                }
            }
            if (k === 3) {
                if (n.name === 'sin') {
                    rules.push('triple-angle-sin');
                    return simplifyAstNode(subAst(mulAst({ kind: 'number', value: 3 }, callAst('sin', u)), mulAst({ kind: 'number', value: 4 }, { kind: 'binary', op: '^', left: callAst('sin', u), right: { kind: 'number', value: 3 } })));
                }
                if (n.name === 'cos') {
                    rules.push('triple-angle-cos');
                    return simplifyAstNode(subAst(mulAst({ kind: 'number', value: 4 }, { kind: 'binary', op: '^', left: callAst('cos', u), right: { kind: 'number', value: 3 } }), mulAst({ kind: 'number', value: 3 }, callAst('cos', u))));
                }
            }
        }
        return { kind: 'call', name: n.name, arg };
    };
    return rewriteSpecialTrigAst(combineLikeAdditiveTerms(recur(node)), rules);
}
function reducePowerAst(node, rules) {
    const recur = (n) => {
        if (n.kind === 'unary')
            return simplifyAstNode({ kind: 'unary', op: n.op, arg: recur(n.arg) });
        if (n.kind === 'call')
            return makeCallNode(n.name, getCallArgs(n).map(recur));
        if (n.kind !== 'binary')
            return n;
        const left = recur(n.left);
        const right = recur(n.right);
        if (n.op === '^' && right.kind === 'number' && left.kind === 'call') {
            const p = right.value;
            const u = left.arg;
            const u2 = simplifyAstNode(mulAst(TWO_NODE, u));
            const u3 = simplifyAstNode(mulAst({ kind: 'number', value: 3 }, u));
            const u4 = simplifyAstNode(mulAst({ kind: 'number', value: 4 }, u));
            if (p === 2) {
                if (left.name === 'sin') {
                    rules.push('power-reduction-sin2');
                    return divAst(subAst(ONE_NODE, callAst('cos', u2)), TWO_NODE);
                }
                if (left.name === 'cos') {
                    rules.push('power-reduction-cos2');
                    return divAst(addAst(ONE_NODE, callAst('cos', u2)), TWO_NODE);
                }
                if (left.name === 'tan') {
                    rules.push('power-reduction-tan2');
                    return divAst(subAst(ONE_NODE, callAst('cos', u2)), addAst(ONE_NODE, callAst('cos', u2)));
                }
                if (left.name === 'cot') {
                    rules.push('power-reduction-cot2');
                    return divAst(addAst(ONE_NODE, callAst('cos', u2)), subAst(ONE_NODE, callAst('cos', u2)));
                }
            }
            if (p === 3) {
                if (left.name === 'sin') {
                    rules.push('power-reduction-sin3');
                    return divAst(subAst(mulAst({ kind: 'number', value: 3 }, callAst('sin', u)), callAst('sin', u3)), { kind: 'number', value: 4 });
                }
                if (left.name === 'cos') {
                    rules.push('power-reduction-cos3');
                    return divAst(addAst(mulAst({ kind: 'number', value: 3 }, callAst('cos', u)), callAst('cos', u3)), { kind: 'number', value: 4 });
                }
            }
            if (p === 4) {
                if (left.name === 'sin') {
                    rules.push('power-reduction-sin4');
                    return divAst(addAst(subAst({ kind: 'number', value: 3 }, mulAst({ kind: 'number', value: 4 }, callAst('cos', u2))), callAst('cos', u4)), { kind: 'number', value: 8 });
                }
                if (left.name === 'cos') {
                    rules.push('power-reduction-cos4');
                    return divAst(addAst(addAst({ kind: 'number', value: 3 }, mulAst({ kind: 'number', value: 4 }, callAst('cos', u2))), callAst('cos', u4)), { kind: 'number', value: 8 });
                }
            }
        }
        return simplifyAstNode({ kind: 'binary', op: n.op, left, right });
    };
    return combineLikeAdditiveTerms(recur(node));
}
function flattenMulFactors(node) {
    if (node.kind === 'binary' && node.op === '*') {
        return [...flattenMulFactors(node.left), ...flattenMulFactors(node.right)];
    }
    return [node];
}
function productToSumAst(node, rules) {
    const applyOnProd = (n) => {
        if (n.kind === 'unary')
            return simplifyAstNode({ kind: 'unary', op: n.op, arg: applyOnProd(n.arg) });
        if (n.kind === 'call')
            return makeCallNode(n.name, getCallArgs(n).map(applyOnProd));
        if (n.kind !== 'binary')
            return n;
        if (n.op !== '*') {
            return simplifyAstNode({ kind: 'binary', op: n.op, left: applyOnProd(n.left), right: applyOnProd(n.right) });
        }
        const factors = flattenMulFactors(n).map(applyOnProd);
        const trigIndices = [];
        for (let i = 0; i < factors.length; i += 1) {
            const f = factors[i];
            if (f.kind === 'call' && (f.name === 'sin' || f.name === 'cos')) {
                trigIndices.push(i);
            }
        }
        if (trigIndices.length >= 2) {
            const i1 = trigIndices[0];
            const i2 = trigIndices[1];
            const f1 = factors[i1];
            const f2 = factors[i2];
            const A = f1.arg;
            const B = f2.arg;
            const aPlusB = simplifyAstNode(addAst(A, B));
            const aMinusB = simplifyAstNode(subAst(A, B));
            let replaced;
            if (f1.name === 'sin' && f2.name === 'cos') {
                rules.push('product-to-sum-sin-cos');
                replaced = divAst(addAst(callAst('sin', aPlusB), callAst('sin', aMinusB)), TWO_NODE);
            }
            else if (f1.name === 'cos' && f2.name === 'sin') {
                rules.push('product-to-sum-cos-sin');
                replaced = divAst(subAst(callAst('sin', aPlusB), callAst('sin', aMinusB)), TWO_NODE);
            }
            else if (f1.name === 'cos' && f2.name === 'cos') {
                rules.push('product-to-sum-cos-cos');
                replaced = divAst(addAst(callAst('cos', aMinusB), callAst('cos', aPlusB)), TWO_NODE);
            }
            else {
                rules.push('product-to-sum-sin-sin');
                replaced = divAst(subAst(callAst('cos', aMinusB), callAst('cos', aPlusB)), TWO_NODE);
            }
            const rest = factors.filter((_, idx) => idx !== i1 && idx !== i2);
            const combined = rest.reduce((acc, cur) => mulAst(acc, cur), replaced);
            return simplifyAstNode(combined);
        }
        return simplifyAstNode(factors.reduce((acc, cur) => mulAst(acc, cur)));
    };
    return rewriteSpecialTrigAst(combineLikeAdditiveTerms(applyOnProd(node)), rules);
}
function sumToProductAst(node, rules) {
    const unwrapTerm = (n) => {
        let sign = 1;
        let cur = n;
        while (cur.kind === 'unary' && cur.op === '-') {
            sign = sign === 1 ? -1 : 1;
            cur = cur.arg;
        }
        let coeff = RAT_ONE;
        if (cur.kind === 'binary' && cur.op === '*') {
            const lr = tryAstAsBigRat(cur.left);
            if (lr) {
                coeff = lr;
                cur = cur.right;
            }
            else {
                const rr = tryAstAsBigRat(cur.right);
                if (rr) {
                    coeff = rr;
                    cur = cur.left;
                }
            }
        }
        if (cur.kind === 'call' && (cur.name === 'sin' || cur.name === 'cos' || cur.name === 'tan' || cur.name === 'cot')) {
            return { sign, coeff, call: cur };
        }
        return null;
    };
    const recur = (n) => {
        if (n.kind === 'binary' && (n.op === '+' || n.op === '-')) {
            const l = recur(n.left);
            const r = recur(n.right);
            const t1 = unwrapTerm(l);
            const t2Raw = unwrapTerm(r);
            if (t1 && t2Raw) {
                const effSign2 = n.op === '+' ? t2Raw.sign : (t2Raw.sign === 1 ? -1 : 1);
                const c1 = t1.sign === 1 ? t1.coeff : ratNeg(t1.coeff);
                const c2 = effSign2 === 1 ? t2Raw.coeff : ratNeg(t2Raw.coeff);
                const A = t1.call.arg;
                const B = t2Raw.call.arg;
                const sameAbsCoeff = ratCompare(ratAbs(c1), ratAbs(c2)) === 0;
                if (sameAbsCoeff && t1.call.name === t2Raw.call.name && (t1.call.name === 'sin' || t1.call.name === 'cos')) {
                    const sameSign = c1.num * c2.num > 0n;
                    const halfSum = halveAst(combineLikeAdditiveTerms(addAst(A, B)));
                    const halfDiff = halveAst(combineLikeAdditiveTerms(subAst(A, B)));
                    let prodNode;
                    if (t1.call.name === 'sin') {
                        if (sameSign) {
                            rules.push('sum-to-product-sin-add');
                            prodNode = mulAst(TWO_NODE, mulAst(callAst('sin', halfSum), callAst('cos', halfDiff)));
                        }
                        else {
                            rules.push('sum-to-product-sin-sub');
                            const firstIsPos = c1.num > 0n;
                            prodNode = mulAst(firstIsPos ? TWO_NODE : { kind: 'number', value: -2 }, mulAst(callAst('cos', halfSum), callAst('sin', halfDiff)));
                        }
                    }
                    else {
                        if (sameSign) {
                            rules.push('sum-to-product-cos-add');
                            prodNode = mulAst(TWO_NODE, mulAst(callAst('cos', halfSum), callAst('cos', halfDiff)));
                        }
                        else {
                            rules.push('sum-to-product-cos-sub');
                            const firstIsPos = c1.num > 0n;
                            prodNode = mulAst(firstIsPos ? { kind: 'number', value: -2 } : TWO_NODE, mulAst(callAst('sin', halfSum), callAst('sin', halfDiff)));
                        }
                    }
                    const outerCoeff = makeRatAstNode(t1.call.name === 'sin' && !sameSign ? ratAbs(c1) : t1.call.name === 'cos' && !sameSign ? ratAbs(c1) : c1);
                    return simplifyAstNode(mulAst(outerCoeff, prodNode));
                }
                if (sameAbsCoeff && t1.call.name === 'tan' && t2Raw.call.name === 'tan') {
                    rules.push('sum-to-product-tan');
                    const sameSign = c1.num * c2.num > 0n;
                    const num = callAst('sin', combineLikeAdditiveTerms(sameSign ? addAst(A, B) : subAst(A, B)));
                    const den = mulAst(callAst('cos', A), callAst('cos', B));
                    return simplifyAstNode(mulAst(makeRatAstNode(c1), divAst(num, den)));
                }
                // sin(A) + cos(A) = sqrt(2)*sin(A + pi/4)
                if (sameAbsCoeff && formatAstExpr(A) === formatAstExpr(B) && ((t1.call.name === 'sin' && t2Raw.call.name === 'cos') || (t1.call.name === 'cos' && t2Raw.call.name === 'sin'))) {
                    rules.push('sum-to-product-sin-cos-same-arg');
                    const isAdd = (c1.num > 0n && c2.num > 0n) || (c1.num < 0n && c2.num < 0n);
                    const signFactor = (t1.call.name === 'sin' ? c1 : c2);
                    const shift = isAdd ? parseExpression('pi/4') : parseExpression('-pi/4');
                    const shifted = combineLikeAdditiveTerms(addAst(A, shift));
                    return simplifyAstNode(mulAst(makeRatAstNode(signFactor), mulAst(parseExpression('sqrt(2)'), callAst('sin', shifted))));
                }
            }
            return simplifyAstNode({ kind: 'binary', op: n.op, left: l, right: r });
        }
        if (n.kind === 'binary')
            return simplifyAstNode({ kind: 'binary', op: n.op, left: recur(n.left), right: recur(n.right) });
        if (n.kind === 'unary')
            return simplifyAstNode({ kind: 'unary', op: n.op, arg: recur(n.arg) });
        return n;
    };
    return combineLikeAdditiveTerms(recur(node));
}
function toSinCosAst(node) {
    const recur = (n) => {
        if (n.kind === 'number' || n.kind === 'ident')
            return n;
        if (n.kind === 'unary')
            return simplifyAstNode({ kind: 'unary', op: n.op, arg: recur(n.arg) });
        if (n.kind === 'binary')
            return simplifyAstNode({ kind: 'binary', op: n.op, left: recur(n.left), right: recur(n.right) });
        const arg = recur(n.arg);
        switch (n.name) {
            case 'tan':
                return divAst(callAst('sin', arg), callAst('cos', arg));
            case 'cot':
                return divAst(callAst('cos', arg), callAst('sin', arg));
            case 'sec':
                return divAst(ONE_NODE, callAst('cos', arg));
            case 'csc':
                return divAst(ONE_NODE, callAst('sin', arg));
            default:
                return callAst(n.name, arg);
        }
    };
    return combineLikeAdditiveTerms(recur(node));
}
function coeffFromRat(r) {
    const n = ratNormalize(r.num, r.den);
    return { rat: n, val: ratToNumber(n) };
}
function coeffAdd(a, b) {
    if (a.rat && b.rat)
        return coeffFromRat(ratAdd(a.rat, b.rat));
    const v = a.val + b.val;
    return Math.abs(v) < 1e-12 ? coeffFromRat(RAT_ZERO) : { rat: null, val: v };
}
function coeffMul(a, b) {
    if ((a.rat && a.rat.num === 0n) || (b.rat && b.rat.num === 0n))
        return coeffFromRat(RAT_ZERO);
    if (a.rat && b.rat)
        return coeffFromRat(ratMul(a.rat, b.rat));
    const v = a.val * b.val;
    return Math.abs(v) < 1e-12 ? coeffFromRat(RAT_ZERO) : { rat: null, val: v };
}
function makeEmptyFourier(c0 = coeffFromRat(RAT_ZERO)) {
    return { c0, cosTerms: new Map(), sinTerms: new Map() };
}
function freqKey(f) {
    const n = ratNormalize(f.num, f.den);
    return `${n.num.toString()}/${n.den.toString()}`;
}
function addCosTerm(s, freq, coeff) {
    if (Math.abs(coeff.val) < 1e-12)
        return;
    const f = ratAbs(freq);
    if (f.num === 0n) {
        s.c0 = coeffAdd(s.c0, coeff);
        return;
    }
    const key = freqKey(f);
    const existing = s.cosTerms.get(key);
    if (existing) {
        existing.coeff = coeffAdd(existing.coeff, coeff);
        if (Math.abs(existing.coeff.val) < 1e-12)
            s.cosTerms.delete(key);
    }
    else {
        s.cosTerms.set(key, { freq: f, coeff });
    }
}
function addSinTerm(s, freq, coeff, signedFreq = freq) {
    if (Math.abs(coeff.val) < 1e-12)
        return;
    const n = ratNormalize(signedFreq.num, signedFreq.den);
    if (n.num === 0n)
        return;
    const effCoeff = n.num < 0n ? coeffMul(coeff, coeffFromRat(RAT_NEG_ONE)) : coeff;
    const f = ratAbs(n);
    const key = freqKey(f);
    const existing = s.sinTerms.get(key);
    if (existing) {
        existing.coeff = coeffAdd(existing.coeff, effCoeff);
        if (Math.abs(existing.coeff.val) < 1e-12)
            s.sinTerms.delete(key);
    }
    else {
        s.sinTerms.set(key, { freq: f, coeff: effCoeff });
    }
}
function addFourier(a, b, sign = 1) {
    const signC = coeffFromRat(sign === 1 ? RAT_ONE : RAT_NEG_ONE);
    const out = makeEmptyFourier(coeffAdd(a.c0, coeffMul(b.c0, signC)));
    for (const t of a.cosTerms.values())
        addCosTerm(out, t.freq, t.coeff);
    for (const t of a.sinTerms.values())
        addSinTerm(out, t.freq, t.coeff);
    for (const t of b.cosTerms.values())
        addCosTerm(out, t.freq, coeffMul(t.coeff, signC));
    for (const t of b.sinTerms.values())
        addSinTerm(out, t.freq, coeffMul(t.coeff, signC));
    return out;
}
function mulFourier(a, b) {
    const out = makeEmptyFourier(coeffMul(a.c0, b.c0));
    const half = coeffFromRat(RAT_HALF);
    const negHalf = coeffFromRat({ num: -1n, den: 2n });
    if (Math.abs(a.c0.val) > 1e-12) {
        for (const t of b.cosTerms.values())
            addCosTerm(out, t.freq, coeffMul(a.c0, t.coeff));
        for (const t of b.sinTerms.values())
            addSinTerm(out, t.freq, coeffMul(a.c0, t.coeff));
    }
    if (Math.abs(b.c0.val) > 1e-12) {
        for (const t of a.cosTerms.values())
            addCosTerm(out, t.freq, coeffMul(b.c0, t.coeff));
        for (const t of a.sinTerms.values())
            addSinTerm(out, t.freq, coeffMul(b.c0, t.coeff));
    }
    for (const ta of a.cosTerms.values()) {
        for (const tb of b.cosTerms.values()) {
            const c = coeffMul(half, coeffMul(ta.coeff, tb.coeff));
            addCosTerm(out, ratSub(ta.freq, tb.freq), c);
            addCosTerm(out, ratAdd(ta.freq, tb.freq), c);
        }
        for (const tb of b.sinTerms.values()) {
            const c = coeffMul(half, coeffMul(ta.coeff, tb.coeff));
            addSinTerm(out, ratAdd(tb.freq, ta.freq), c, ratAdd(tb.freq, ta.freq));
            addSinTerm(out, ratSub(tb.freq, ta.freq), c, ratSub(tb.freq, ta.freq));
        }
    }
    for (const ta of a.sinTerms.values()) {
        for (const tb of b.cosTerms.values()) {
            const c = coeffMul(half, coeffMul(ta.coeff, tb.coeff));
            addSinTerm(out, ratAdd(ta.freq, tb.freq), c, ratAdd(ta.freq, tb.freq));
            addSinTerm(out, ratSub(ta.freq, tb.freq), c, ratSub(ta.freq, tb.freq));
        }
        for (const tb of b.sinTerms.values()) {
            const prod = coeffMul(ta.coeff, tb.coeff);
            addCosTerm(out, ratSub(ta.freq, tb.freq), coeffMul(half, prod));
            addCosTerm(out, ratAdd(ta.freq, tb.freq), coeffMul(negHalf, prod));
        }
    }
    return out;
}
function exactFourierCoeffFromScalar(s) {
    return { rat: s.rat, val: s.value };
}
function tryAstToFourier(node, varName) {
    switch (node.kind) {
        case 'number':
            return makeEmptyFourier(coeffFromRat(ratParse(node.value)));
        case 'ident': {
            if (node.name === varName)
                return null;
            if (node.name === 'pi' || node.name === 'PI')
                return null; // avoid mixing pi into polynomial constants outside trig
            return null;
        }
        case 'unary': {
            const inner = tryAstToFourier(node.arg, varName);
            if (!inner)
                return null;
            return node.op === '-' ? addFourier(makeEmptyFourier(), inner, -1) : inner;
        }
        case 'binary': {
            if (node.op === '+' || node.op === '-') {
                const l = tryAstToFourier(node.left, varName);
                const r = tryAstToFourier(node.right, varName);
                if (!l || !r)
                    return null;
                return addFourier(l, r, node.op === '+' ? 1 : -1);
            }
            if (node.op === '*') {
                const l = tryAstToFourier(node.left, varName);
                const r = tryAstToFourier(node.right, varName);
                if (!l || !r)
                    return null;
                return mulFourier(l, r);
            }
            if (node.op === '/') {
                const rRat = tryAstAsBigRat(node.right);
                if (!rRat || rRat.num === 0n)
                    return null;
                const l = tryAstToFourier(node.left, varName);
                if (!l)
                    return null;
                return mulFourier(l, makeEmptyFourier(coeffFromRat(ratDiv(RAT_ONE, rRat))));
            }
            if (node.op === '^') {
                const expRat = tryAstAsBigRat(node.right);
                if (!expRat || expRat.den !== 1n || expRat.num < 0n || expRat.num > 12n)
                    return null;
                const base = tryAstToFourier(node.left, varName);
                if (!base)
                    return null;
                let acc = makeEmptyFourier(coeffFromRat(RAT_ONE));
                for (let k = 0n; k < expRat.num; k += 1n) {
                    acc = mulFourier(acc, base);
                }
                return acc;
            }
            return null;
        }
        case 'call': {
            if (node.name !== 'sin' && node.name !== 'cos')
                return null;
            // Check constant special angle
            if (!astDependsOnVar(node.arg, varName)) {
                const piMult = tryExactPiMultipleFromAst(node.arg);
                if (!piMult)
                    return null;
                const s = node.name === 'sin' ? exactSinOfPiRat(piMult) : exactCosOfPiRat(piMult);
                return s ? makeEmptyFourier(exactFourierCoeffFromScalar(s)) : null;
            }
            const lin = tryAstLinearInVar(node.arg, varName);
            if (!lin || lin.aHasPi || lin.a.num === 0n)
                return null;
            const phiPi = lin.bPi ?? RAT_ZERO;
            if (lin.bPi === null)
                return null; // shift must be exact rational pi multiple
            const cosPhi = exactCosOfPiRat(phiPi);
            const sinPhi = exactSinOfPiRat(phiPi);
            if (!cosPhi || !sinPhi)
                return null;
            const out = makeEmptyFourier();
            if (node.name === 'sin') {
                // sin(a*x + phi) = sin(a*x)*cos(phi) + cos(a*x)*sin(phi)
                addSinTerm(out, lin.a, exactFourierCoeffFromScalar(cosPhi), lin.a);
                addCosTerm(out, lin.a, exactFourierCoeffFromScalar(sinPhi));
            }
            else {
                // cos(a*x + phi) = cos(a*x)*cos(phi) - sin(a*x)*sin(phi)
                addCosTerm(out, lin.a, exactFourierCoeffFromScalar(cosPhi));
                addSinTerm(out, lin.a, coeffMul(exactFourierCoeffFromScalar(sinPhi), coeffFromRat(RAT_NEG_ONE)), lin.a);
            }
            return out;
        }
    }
}
function trySnapCleanNumberToAst(v, r) {
    if (r !== null)
        return makeRatAstNode(r);
    if (Math.abs(v) < 1e-12)
        return ZERO_NODE;
    // Check rational or simple surd k*sqrt(2)/d, k*sqrt(3)/d
    const roundedRat = ratParse(Number(v.toFixed(12)));
    if (Math.abs(ratToNumber(roundedRat) - v) < 1e-11 && roundedRat.den <= 1000n) {
        return makeRatAstNode(roundedRat);
    }
    for (const rad of [2n, 3n, 6n]) {
        const qApprox = v / Math.sqrt(Number(rad));
        const qRat = ratParse(Number(qApprox.toFixed(12)));
        if (Math.abs(ratToNumber(qRat) * Math.sqrt(Number(rad)) - v) < 1e-10 && qRat.den <= 24n) {
            const sc = scalarFromAlgQuad(RAT_ZERO, qRat, rad);
            return parseExpression(sc.exact);
        }
    }
    return { kind: 'number', value: Number(v.toFixed(10)) };
}
function fourierSeriesToAst(s, varName) {
    const xNode = { kind: 'ident', name: varName };
    const parts = [];
    if (Math.abs(s.c0.val) > 1e-12) {
        parts.push(trySnapCleanNumberToAst(s.c0.val, s.c0.rat));
    }
    const sortedCos = [...s.cosTerms.values()].sort((a, b) => ratCompare(a.freq, b.freq));
    const sortedSin = [...s.sinTerms.values()].sort((a, b) => ratCompare(a.freq, b.freq));
    for (const t of sortedCos) {
        const arg = simplifyAstNode(mulAst(makeRatAstNode(t.freq), xNode));
        parts.push(simplifyAstNode(mulAst(trySnapCleanNumberToAst(t.coeff.val, t.coeff.rat), callAst('cos', arg))));
    }
    for (const t of sortedSin) {
        const arg = simplifyAstNode(mulAst(makeRatAstNode(t.freq), xNode));
        parts.push(simplifyAstNode(mulAst(trySnapCleanNumberToAst(t.coeff.val, t.coeff.rat), callAst('sin', arg))));
    }
    if (parts.length === 0)
        return ZERO_NODE;
    return combineLikeAdditiveTerms(simplifyAstNode(parts.reduce((acc, cur) => addAst(acc, cur))));
}
function applyMultivariatePythagorean(node, rules) {
    const simplified = combineLikeAdditiveTerms(simplifyAstNode(node));
    // Detect a*sin(u)^2 + a*cos(u)^2 inside top-level additive sum
    const items = [];
    const collect = (n, sign) => {
        if (n.kind === 'binary' && n.op === '+') {
            collect(n.left, sign);
            collect(n.right, sign);
        }
        else if (n.kind === 'binary' && n.op === '-') {
            collect(n.left, sign);
            collect(n.right, sign === 1 ? -1 : 1);
        }
        else if (n.kind === 'unary' && n.op === '-') {
            collect(n.arg, sign === 1 ? -1 : 1);
        }
        else {
            items.push({ sign, node: n });
        }
    };
    collect(simplified, 1);
    const matchSq = (item) => {
        let cur = item.node;
        let coeff = item.sign === 1 ? RAT_ONE : RAT_NEG_ONE;
        if (cur.kind === 'binary' && cur.op === '*') {
            const lr = tryAstAsBigRat(cur.left);
            if (lr) {
                coeff = ratMul(coeff, lr);
                cur = cur.right;
            }
            else {
                const rr = tryAstAsBigRat(cur.right);
                if (rr) {
                    coeff = ratMul(coeff, rr);
                    cur = cur.left;
                }
            }
        }
        if (cur.kind === 'binary' && cur.op === '^' && cur.right.kind === 'number' && cur.right.value === 2 && cur.left.kind === 'call' && (cur.left.name === 'sin' || cur.left.name === 'cos')) {
            return { coeff, fn: cur.left.name, argExpr: formatAstExpr(cur.left.arg), argNode: cur.left.arg };
        }
        return null;
    };
    const sinMap = new Map();
    const cosMap = new Map();
    const parsed = items.map(matchSq);
    for (let i = 0; i < parsed.length; i += 1) {
        const p = parsed[i];
        if (!p)
            continue;
        if (p.fn === 'sin' && !sinMap.has(p.argExpr))
            sinMap.set(p.argExpr, i);
        if (p.fn === 'cos' && !cosMap.has(p.argExpr))
            cosMap.set(p.argExpr, i);
    }
    const used = new Set();
    const extra = [];
    let changed = false;
    for (const [argKey, sIdx] of sinMap.entries()) {
        const cIdx = cosMap.get(argKey);
        if (cIdx === undefined || used.has(sIdx) || used.has(cIdx))
            continue;
        const ps = parsed[sIdx];
        const pc = parsed[cIdx];
        if (ratCompare(ps.coeff, pc.coeff) === 0) {
            used.add(sIdx);
            used.add(cIdx);
            extra.push(makeRatAstNode(ps.coeff));
            rules.push('pythagorean-sin2-cos2');
            changed = true;
        }
    }
    if (!changed)
        return simplified;
    const remaining = items
        .filter((_, i) => !used.has(i))
        .map((it) => (it.sign === 1 ? it.node : { kind: 'unary', op: '-', arg: it.node }));
    const all = [...remaining, ...extra];
    if (all.length === 0)
        return ZERO_NODE;
    return combineLikeAdditiveTerms(simplifyAstNode(all.reduce((a, b) => addAst(a, b))));
}
function verifyAstEquivalenceNumeric(a, b, vars) {
    if (vars.length > 3)
        return null;
    const testPoints = [0.31, 0.77, 1.19, -0.53, 2.07];
    let matched = 0;
    for (let k = 0; k < testPoints.length; k += 1) {
        const bindings = {};
        vars.forEach((v, idx) => {
            bindings[v] = testPoints[(k + idx) % testPoints.length] + 0.13 * idx;
        });
        try {
            const va = evaluateAst(a, bindings);
            const vb = evaluateAst(b, bindings);
            if (!Number.isFinite(va) || !Number.isFinite(vb))
                continue;
            matched += 1;
            const scale = Math.max(1, Math.abs(va), Math.abs(vb));
            if (Math.abs(va - vb) > 1e-7 * scale)
                return false;
        }
        catch {
            continue;
        }
    }
    return matched >= 2 ? true : null;
}
/**
 * Transform or simplify trigonometric expressions using standard Grade 10-11 identities
 * (special angles, parity/phase shifts, addition, double/triple angle, power reduction,
 * product-to-sum, sum-to-product, and Fourier trig polynomial canonicalization).
 */
export function transformTrig(expr, options = {}) {
    const op = 'transformTrig';
    assertPlainObject(options, op);
    rejectUnknownKeys(options, ['mode', 'variable', 'verifyNumeric', 'signal'], op);
    checkAborted(options.signal, op);
    const mode = options.mode ?? 'simplify';
    if (![
        'simplify',
        'expand',
        'reduce-power',
        'product-to-sum',
        'sum-to-product',
        'to-sin-cos',
        'evaluate-exact',
    ].includes(mode)) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, op, `Invalid mode "${String(mode)}".`);
    }
    const verifyNumeric = options.verifyNumeric ?? true;
    const origAst = parseExpression(expr);
    const allVars = extractVariables(origAst);
    const varName = options.variable !== undefined
        ? validateId(options.variable, op)
        : allVars.length === 1
            ? allVars[0]
            : 'x';
    const rules = [];
    let outAst = origAst;
    if (mode === 'expand') {
        outAst = expandTrigAst(origAst, rules);
    }
    else if (mode === 'reduce-power') {
        outAst = reducePowerAst(rewriteSpecialTrigAst(origAst, rules), rules);
    }
    else if (mode === 'product-to-sum') {
        outAst = productToSumAst(origAst, rules);
    }
    else if (mode === 'sum-to-product') {
        outAst = sumToProductAst(origAst, rules);
    }
    else if (mode === 'to-sin-cos') {
        outAst = toSinCosAst(rewriteSpecialTrigAst(origAst, rules));
        rules.push('to-sin-cos');
    }
    else {
        // 'simplify' or 'evaluate-exact'
        let cur = rewriteSpecialTrigAst(origAst, rules);
        if (allVars.length <= 1) {
            const asSinCos = cur.kind === 'binary' && cur.op === '/' ? cur : toSinCosAst(cur);
            const fourier = tryAstToFourier(asSinCos, varName);
            if (fourier) {
                const canAst = fourierSeriesToAst(fourier, varName);
                if (formatAstExpr(canAst).length <= formatAstExpr(cur).length + 4 || extractVariables(canAst).length === 0) {
                    cur = canAst;
                    rules.push('fourier-trig-canonical');
                }
            }
            else if (asSinCos.kind === 'binary' && asSinCos.op === '/') {
                // Also simplify simple trig fractions like sin(3x)/sin(x) - cos(3x)/cos(x) -> handled via difference over common denominator?
                const fNum = tryAstToFourier(toSinCosAst(asSinCos.left), varName);
                const fDen = tryAstToFourier(toSinCosAst(asSinCos.right), varName);
                if (fNum && fDen && fDen.c0.val !== 0 && fDen.cosTerms.size === 0 && fDen.sinTerms.size === 0) {
                    cur = simplifyAstNode(divAst(fourierSeriesToAst(fNum, varName), fourierSeriesToAst(fDen, varName)));
                }
            }
        }
        cur = applyMultivariatePythagorean(cur, rules);
        outAst = combineLikeAdditiveTerms(simplifyAstNode(cur));
    }
    const outVars = extractVariables(outAst);
    const isConstant = outVars.length === 0;
    let exactValue = null;
    if (isConstant) {
        try {
            const exprStr = formatAstExpr(outAst);
            const ev = evaluateExact(exprStr);
            const numVal = ev.value ?? evaluateAst(outAst, {});
            exactValue = ev.isExact && ev.rat
                ? algToExactScalar(algFromRat(ev.rat))
                : algToExactScalar({
                    kind: 'expr',
                    exact: ev.exact ?? exprStr,
                    latex: formatAstLatex(outAst),
                    value: numVal,
                    isExact: ev.isExact,
                });
        }
        catch {
            exactValue = null;
        }
    }
    const verifiedEquivalence = verifyNumeric ? verifyAstEquivalenceNumeric(origAst, outAst, allVars) : null;
    return deepFreeze({
        kind: 'trig-transform',
        mode,
        expr: formatAstExpr(outAst),
        latex: formatAstLatex(outAst),
        isConstant,
        exactValue,
        appliedRules: [...new Set(rules)],
        verifiedEquivalence,
    });
}
function tryRecognizeExactSinRatio(val) {
    // Returns pi multiple in [-1/2, 1/2] if sin(r*pi) == val
    if (val < -1 - 1e-11 || val > 1 + 1e-11)
        return null;
    const clamped = Math.max(-1, Math.min(1, val));
    const rawPi = Math.asin(clamped) / Math.PI;
    for (const den of [1n, 2n, 3n, 4n, 6n, 12n]) {
        const k = Math.round(rawPi * Number(den));
        if (Math.abs(Math.sin((k * Math.PI) / Number(den)) - clamped) < 1e-10) {
            return ratNormalize(BigInt(k), den);
        }
    }
    return null;
}
function tryRecognizeExactCosRatio(val) {
    if (val < -1 - 1e-11 || val > 1 + 1e-11)
        return null;
    const clamped = Math.max(-1, Math.min(1, val));
    const rawPi = Math.acos(clamped) / Math.PI;
    for (const den of [1n, 2n, 3n, 4n, 6n, 12n]) {
        const k = Math.round(rawPi * Number(den));
        if (Math.abs(Math.cos((k * Math.PI) / Number(den)) - clamped) < 1e-10) {
            return ratNormalize(BigInt(k), den);
        }
    }
    return null;
}
function tryRecognizeExactTanRatio(val) {
    const rawPi = Math.atan(val) / Math.PI;
    for (const den of [1n, 2n, 3n, 4n, 6n, 12n]) {
        const k = Math.round(rawPi * Number(den));
        const cand = (k * Math.PI) / Number(den);
        if (Math.abs(Math.cos(cand)) > 1e-8 && Math.abs(Math.tan(cand) - val) < 1e-10) {
            return ratNormalize(BigInt(k), den);
        }
    }
    return null;
}
function tryRecognizeExactCotRatio(val) {
    const rawPi = (Math.PI / 2 - Math.atan(val)) / Math.PI;
    for (const den of [1n, 2n, 3n, 4n, 6n, 12n]) {
        const k = Math.round(rawPi * Number(den));
        const cand = (k * Math.PI) / Number(den);
        if (Math.abs(Math.sin(cand)) > 1e-8 && Math.abs(1 / Math.tan(cand) - val) < 1e-10) {
            return ratNormalize(BigInt(k), den);
        }
    }
    return null;
}
function buildAngleFamilyForLinearArg(baseU, periodUPi, aCoeff, bShift, paramSym, angleUnit) {
    // Solve a*x + b = baseU + k * periodUPi * pi
    // => x = (baseU - b)/a + k * (periodUPi / |a|) * pi
    const absA = ratAbs(aCoeff);
    const periodRadPi = ratDiv(periodUPi, absA);
    const periodRadVal = ratToNumber(periodRadPi) * Math.PI;
    const periodRadExpr = `${formatPiMultipleExpr(periodRadPi)}`;
    const periodRadLatex = `${formatPiMultipleLatex(periodRadPi)}`;
    if (baseU.piMult !== null && bShift.piMult !== null) {
        const diffPi = ratSub(baseU.piMult, bShift.piMult);
        const x0Pi = ratDiv(diffPi, aCoeff);
        // Normalize x0Pi modulo periodRadPi into (-periodRadPi/2, periodRadPi]
        const ratio = ratDiv(x0Pi, periodRadPi);
        const kShift = floorDivBigInt(ratio.num, ratio.den);
        let modX0 = ratSub(x0Pi, ratMul({ num: kShift, den: 1n }, periodRadPi));
        if (ratCompare(modX0, ratDiv(periodRadPi, RAT_TWO)) > 0) {
            modX0 = ratSub(modX0, periodRadPi);
        }
        const baseRadVal = ratToNumber(modX0) * Math.PI;
        return {
            baseRadExpr: formatPiMultipleExpr(modX0),
            baseRadLatex: formatPiMultipleLatex(modX0),
            baseRadVal,
            periodRadExpr,
            periodRadLatex,
            periodRadVal,
            isExact: true,
        };
    }
    // General symbolic family using asin/acos/atan/arccot
    const inv = baseU.invCall;
    const baseNumeric = evaluateAst(parseExpression(`${inv.fn}(${inv.argScalar.exact})`), {});
    const shiftRad = bShift.piMult ? ratToNumber(bShift.piMult) * Math.PI : 0;
    const baseRadVal = (baseNumeric - shiftRad) / ratToNumber(aCoeff);
    const rhsNodes = [{ kind: 'call', name: inv.fn, arg: parseExpression(inv.argScalar.exact) }];
    if (bShift.piMult && bShift.piMult.num !== 0n) {
        rhsNodes.push(parseExpression(formatPiMultipleExpr(ratNeg(bShift.piMult))));
    }
    const numNode = rhsNodes.reduce((acc, cur) => addAst(acc, cur));
    const scaled = simplifyAstNode(divAst(numNode, makeRatAstNode(aCoeff)));
    return {
        baseRadExpr: formatAstExpr(scaled),
        baseRadLatex: formatAstLatex(scaled),
        baseRadVal,
        periodRadExpr,
        periodRadLatex,
        periodRadVal,
        isExact: inv.argScalar.isExact,
    };
    void paramSym;
    void angleUnit;
}
function floorDivBigInt(a, b) {
    // Assumes b > 0n
    if (a >= 0n)
        return a / b;
    return -((-a + b - 1n) / b);
}
function finalizeFamily(raw, paramSym, angleUnit) {
    const radToDeg = 180 / Math.PI;
    const baseVal = angleUnit === 'deg' ? raw.baseRadVal * radToDeg : raw.baseRadVal;
    const periodVal = angleUnit === 'deg' ? raw.periodRadVal * radToDeg : raw.periodRadVal;
    let baseExpr = raw.baseRadExpr;
    let baseLatex = raw.baseRadLatex;
    let periodExpr = raw.periodRadExpr;
    let periodLatex = raw.periodRadLatex;
    if (angleUnit === 'deg') {
        const cleanBase = Math.abs(baseVal) < 1e-10 ? 0 : Number(baseVal.toFixed(6));
        const cleanPer = Number(periodVal.toFixed(6));
        baseExpr = `${cleanBase}°`;
        baseLatex = `${cleanBase}^{\\circ}`;
        periodExpr = `${cleanPer}°`;
        periodLatex = `${cleanPer}^{\\circ}`;
    }
    const expr = baseExpr === '0'
        ? `${paramSym}*${periodExpr}`
        : `${baseExpr} + ${paramSym}*${periodExpr}`;
    const latex = baseLatex === '0'
        ? `${paramSym}\\cdot ${periodLatex}`
        : `${baseLatex} + ${paramSym}\\cdot ${periodLatex}`;
    return deepFreeze({
        baseExpr,
        periodExpr,
        expr,
        latex,
        baseValue: baseVal,
        periodValue: periodVal,
        paramSymbol: paramSym,
        sampleAt: (k) => baseVal + k * periodVal,
    });
}
function scalarToTrigArg(val) {
    return { fnArg: val };
}
function solveBasicTrigForLinearArg(fn, argInfo, rhsVal, paramSym, angleUnit) {
    const m = rhsVal.value;
    if ((fn === 'sin' || fn === 'cos') && (m < -1 - 1e-9 || m > 1 + 1e-9)) {
        return [];
    }
    if (fn === 'sin') {
        const piRat = tryRecognizeExactSinRatio(m);
        if (piRat !== null) {
            // Check sin u = +/- 1 (1 family: +-pi/2 + k*2*pi)
            if (ratCompare(ratAbs(piRat), RAT_HALF) === 0) {
                return [
                    buildAngleFamilyForLinearArg({ piMult: piRat }, RAT_TWO, argInfo.a, { piMult: argInfo.bPi }, paramSym, angleUnit),
                ];
            }
            // Check sin u = 0 (1 family: 0 + k*pi)
            if (piRat.num === 0n) {
                return [
                    buildAngleFamilyForLinearArg({ piMult: RAT_ZERO }, RAT_ONE, argInfo.a, { piMult: argInfo.bPi }, paramSym, angleUnit),
                ];
            }
            const supp = ratSub(RAT_ONE, piRat);
            return [
                buildAngleFamilyForLinearArg({ piMult: piRat }, RAT_TWO, argInfo.a, { piMult: argInfo.bPi }, paramSym, angleUnit),
                buildAngleFamilyForLinearArg({ piMult: supp }, RAT_TWO, argInfo.a, { piMult: argInfo.bPi }, paramSym, angleUnit),
            ];
        }
        const { fnArg } = scalarToTrigArg(rhsVal);
        // pi - asin(m)
        const f1 = buildAngleFamilyForLinearArg({ piMult: null, invCall: { fn: 'asin', argScalar: fnArg } }, RAT_TWO, argInfo.a, { piMult: argInfo.bPi }, paramSym, angleUnit);
        const inv2Expr = `pi - asin(${fnArg.exact})`;
        const inv2Latex = `\\pi - \\arcsin(${fnArg.latex})`;
        const shiftRad = ratToNumber(argInfo.bPi) * Math.PI;
        const base2Val = (Math.PI - Math.asin(Math.max(-1, Math.min(1, m))) - shiftRad) / ratToNumber(argInfo.a);
        const numAst = argInfo.bPi.num === 0n ? parseExpression(inv2Expr) : subAst(parseExpression(inv2Expr), parseExpression(formatPiMultipleExpr(argInfo.bPi)));
        const scaled2 = simplifyAstNode(divAst(numAst, makeRatAstNode(argInfo.a)));
        const periodRadPi = ratDiv(RAT_TWO, ratAbs(argInfo.a));
        const f2 = {
            baseRadExpr: formatAstExpr(scaled2),
            baseRadLatex: argInfo.a.num === 1n && argInfo.a.den === 1n && argInfo.bPi.num === 0n ? inv2Latex : formatAstLatex(scaled2),
            baseRadVal: base2Val,
            periodRadExpr: formatPiMultipleExpr(periodRadPi),
            periodRadLatex: formatPiMultipleLatex(periodRadPi),
            periodRadVal: ratToNumber(periodRadPi) * Math.PI,
            isExact: fnArg.isExact,
        };
        return [f1, f2];
    }
    if (fn === 'cos') {
        const piRat = tryRecognizeExactCosRatio(m);
        if (piRat !== null) {
            // cos u = 1 or cos u = -1 -> single family
            if (piRat.num === 0n || ratCompare(piRat, RAT_ONE) === 0) {
                return [
                    buildAngleFamilyForLinearArg({ piMult: piRat }, RAT_TWO, argInfo.a, { piMult: argInfo.bPi }, paramSym, angleUnit),
                ];
            }
            // cos u = 0 -> pi/2 + k*pi
            if (ratCompare(piRat, RAT_HALF) === 0) {
                return [
                    buildAngleFamilyForLinearArg({ piMult: RAT_HALF }, RAT_ONE, argInfo.a, { piMult: argInfo.bPi }, paramSym, angleUnit),
                ];
            }
            return [
                buildAngleFamilyForLinearArg({ piMult: piRat }, RAT_TWO, argInfo.a, { piMult: argInfo.bPi }, paramSym, angleUnit),
                buildAngleFamilyForLinearArg({ piMult: ratNeg(piRat) }, RAT_TWO, argInfo.a, { piMult: argInfo.bPi }, paramSym, angleUnit),
            ];
        }
        const f1 = buildAngleFamilyForLinearArg({ piMult: null, invCall: { fn: 'acos', argScalar: rhsVal } }, RAT_TWO, argInfo.a, { piMult: argInfo.bPi }, paramSym, angleUnit);
        const inv2Expr = `-acos(${rhsVal.exact})`;
        const shiftRad = ratToNumber(argInfo.bPi) * Math.PI;
        const base2Val = (-Math.acos(Math.max(-1, Math.min(1, m))) - shiftRad) / ratToNumber(argInfo.a);
        const numAst = argInfo.bPi.num === 0n ? parseExpression(inv2Expr) : subAst(parseExpression(inv2Expr), parseExpression(formatPiMultipleExpr(argInfo.bPi)));
        const scaled2 = simplifyAstNode(divAst(numAst, makeRatAstNode(argInfo.a)));
        const periodRadPi = ratDiv(RAT_TWO, ratAbs(argInfo.a));
        const f2 = {
            baseRadExpr: formatAstExpr(scaled2),
            baseRadLatex: formatAstLatex(scaled2),
            baseRadVal: base2Val,
            periodRadExpr: formatPiMultipleExpr(periodRadPi),
            periodRadLatex: formatPiMultipleLatex(periodRadPi),
            periodRadVal: ratToNumber(periodRadPi) * Math.PI,
            isExact: rhsVal.isExact,
        };
        return [f1, f2];
    }
    if (fn === 'tan') {
        const piRat = tryRecognizeExactTanRatio(m);
        if (piRat !== null) {
            return [
                buildAngleFamilyForLinearArg({ piMult: piRat }, RAT_ONE, argInfo.a, { piMult: argInfo.bPi }, paramSym, angleUnit),
            ];
        }
        return [
            buildAngleFamilyForLinearArg({ piMult: null, invCall: { fn: 'atan', argScalar: rhsVal } }, RAT_ONE, argInfo.a, { piMult: argInfo.bPi }, paramSym, angleUnit),
        ];
    }
    // cot
    const piRat = tryRecognizeExactCotRatio(m);
    if (piRat !== null) {
        return [
            buildAngleFamilyForLinearArg({ piMult: piRat }, RAT_ONE, argInfo.a, { piMult: argInfo.bPi }, paramSym, angleUnit),
        ];
    }
    return [
        buildAngleFamilyForLinearArg({ piMult: null, invCall: { fn: 'arccot', argScalar: rhsVal } }, RAT_ONE, argInfo.a, { piMult: argInfo.bPi }, paramSym, angleUnit),
    ];
}
function normalizeRadiansMod2Pi(r) {
    const twoPi = 2 * Math.PI;
    let res = ((r % twoPi) + twoPi) % twoPi;
    if (Math.abs(res - twoPi) < 1e-10)
        res = 0;
    return res;
}
function filterFamiliesByDomain(families, domainCheckers) {
    if (domainCheckers.length === 0)
        return { valid: families, extraneous: [] };
    const valid = [];
    const extraneous = [];
    for (const fam of families) {
        // Check k = 0, 1, 2, 3, -1: if ALL fail, exclude whole family; if period is larger and some k fail, split or filter cleanly
        const ks = [0, 1, 2, 3, -1];
        const flags = ks.map((k) => {
            const x = fam.baseRadVal + k * fam.periodRadVal;
            return domainCheckers.every((chk) => chk(x));
        });
        if (flags.every(Boolean)) {
            valid.push(fam);
        }
        else if (flags.every((f) => !f)) {
            extraneous.push(fam);
        }
        else {
            // Sub-period exclusion: e.g. x = k*pi/2 where odd k fail cos(x) != 0 -> split into 2*period shifts that pass!
            let keptAny = false;
            for (const parity of [0, 1]) {
                const subX0 = fam.baseRadVal + parity * fam.periodRadVal;
                const subPeriod = 2 * fam.periodRadVal;
                const subOk = [0, 1, 2, -1].every((k) => domainCheckers.every((chk) => chk(subX0 + k * subPeriod)));
                if (subOk) {
                    keptAny = true;
                    const pExpr = fam.baseRadExpr === '0' ? '0' : fam.baseRadExpr;
                    const shiftExpr = parity === 0 ? pExpr : `${pExpr === '0' ? '' : `${pExpr} + `}${fam.periodRadExpr}`;
                    const twoPeriodExpr = formatAstExpr(simplifyAstNode(mulAst(TWO_NODE, parseExpression(fam.periodRadExpr))));
                    valid.push({
                        baseRadExpr: formatAstExpr(simplifyAstNode(parseExpression(shiftExpr))),
                        baseRadLatex: formatAstLatex(simplifyAstNode(parseExpression(shiftExpr))),
                        baseRadVal: subX0,
                        periodRadExpr: twoPeriodExpr,
                        periodRadLatex: formatAstLatex(simplifyAstNode(parseExpression(twoPeriodExpr))),
                        periodRadVal: subPeriod,
                        isExact: fam.isExact,
                    });
                }
            }
            if (!keptAny)
                extraneous.push(fam);
        }
    }
    return { valid, extraneous };
}
function collectTrigDomainConditions(ast, angleUnit) {
    const conditions = [];
    const checkers = [];
    const seen = new Set();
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
                    const dExpr = formatAstExpr(n.right);
                    const vars = extractVariables(n.right);
                    if (vars.length > 0 && !seen.has(`den:${dExpr}`)) {
                        seen.add(`den:${dExpr}`);
                        conditions.push(`${dExpr} != 0`);
                        const evalDen = compileExpression(dExpr);
                        const vName = vars[0];
                        checkers.push((xRad) => {
                            const xVal = angleUnit === 'deg' ? (xRad * 180) / Math.PI : xRad;
                            const compiled = compileExpression(dExpr, angleUnit);
                            const val = angleUnit === 'deg' ? compiled({ [vName]: xVal }) : evalDen({ [vName]: xRad });
                            return Number.isFinite(val) && Math.abs(val) > 1e-8;
                        });
                    }
                }
                return;
            case 'call':
                for (const a of getCallArgs(n))
                    walk(a);
                if (n.name === 'tan' || n.name === 'sec') {
                    const aExpr = formatAstExpr(n.arg);
                    const vars = extractVariables(n.arg);
                    if (vars.length > 0 && !seen.has(`cos:${aExpr}`)) {
                        seen.add(`cos:${aExpr}`);
                        conditions.push(`cos(${aExpr}) != 0`);
                        const vName = vars[0];
                        checkers.push((xRad) => {
                            const xVal = angleUnit === 'deg' ? (xRad * 180) / Math.PI : xRad;
                            const argVal = evaluateAst(n.arg, { [vName]: xVal }, angleUnit);
                            const radArg = angleUnit === 'deg' ? (argVal * Math.PI) / 180 : argVal;
                            return Math.abs(Math.cos(radArg)) > 1e-8;
                        });
                    }
                }
                else if (n.name === 'cot' || n.name === 'csc') {
                    const aExpr = formatAstExpr(n.arg);
                    const vars = extractVariables(n.arg);
                    if (vars.length > 0 && !seen.has(`sin:${aExpr}`)) {
                        seen.add(`sin:${aExpr}`);
                        conditions.push(`sin(${aExpr}) != 0`);
                        const vName = vars[0];
                        checkers.push((xRad) => {
                            const xVal = angleUnit === 'deg' ? (xRad * 180) / Math.PI : xRad;
                            const argVal = evaluateAst(n.arg, { [vName]: xVal }, angleUnit);
                            const radArg = angleUnit === 'deg' ? (argVal * Math.PI) / 180 : argVal;
                            return Math.abs(Math.sin(radArg)) > 1e-8;
                        });
                    }
                }
                return;
        }
    };
    walk(ast);
    return { conditions, checkers };
}
function splitEquationString(raw, operation) {
    const s = raw.trim();
    if (!s) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, operation, 'Equation cannot be empty.');
    }
    const eqCount = (s.match(/=/g) ?? []).length;
    if (eqCount > 1 || /<=|>=|<|>/.test(s)) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, `Invalid equation "${raw}".`);
    }
    if (eqCount === 0) {
        return { lhs: parseExpression(s), rhs: ZERO_NODE };
    }
    const idx = s.indexOf('=');
    const lhsStr = s.slice(0, idx).trim();
    const rhsStr = s.slice(idx + 1).trim();
    if (!lhsStr || !rhsStr) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, operation, `Equation "${raw}" missing side.`);
    }
    return { lhs: parseExpression(lhsStr), rhs: parseExpression(rhsStr) };
}
function scalarToTrigAlgScalar(val) {
    const clean = Math.abs(val) < 1e-12 ? 0 : val;
    const rat = ratParse(Number(clean.toFixed(12)));
    if (Math.abs(ratToNumber(rat) - clean) < 1e-11 && rat.den <= 10000n) {
        return algToExactScalar(algFromRat(rat));
    }
    for (const rad of [2n, 3n, 5n, 6n]) {
        const q = ratParse(Number((clean / Math.sqrt(Number(rad))).toFixed(12)));
        if (Math.abs(ratToNumber(q) * Math.sqrt(Number(rad)) - clean) < 1e-10 && q.den <= 24n) {
            return algToExactScalar(algFromQuad(RAT_ZERO, q, rad));
        }
    }
    return algToExactScalar(algFromNumber(clean));
}
function extractArgLinearParts(argNode, varName, angleUnit) {
    const lin = tryAstLinearInVar(argNode, varName);
    if (!lin || lin.aHasPi || lin.a.num === 0n)
        return null;
    if (angleUnit === 'rad') {
        if (lin.bPi === null)
            return null;
        return { a: lin.a, bPi: lin.bPi };
    }
    // In deg mode: constant b is in degrees -> bPi = b / 180
    if (lin.bPi !== null)
        return { a: lin.a, bPi: lin.bPi };
    return { a: lin.a, bPi: ratDiv(lin.b, { num: 180n, den: 1n }) };
}
function solveMatchingTrigPair(f1, uNode, f2, vNode, sign2, varName, paramSym, angleUnit) {
    // Rewrite sin(v) vs cos(v), or negative signs:
    // -sin(v) = sin(-v), -cos(v) = cos(pi - v), -tan(v) = tan(-v), -cot(v) = cot(-v)
    // cos(v) = sin(pi/2 - v), cot(v) = tan(pi/2 - v)
    let effF2 = f2;
    let effV = vNode;
    if (sign2 === -1) {
        if (effF2 === 'cos') {
            effV = subAst(angleUnit === 'deg' ? { kind: 'number', value: 180 } : parseExpression('pi'), effV);
        }
        else {
            effV = { kind: 'unary', op: '-', arg: effV };
        }
    }
    if (f1 === 'sin' && effF2 === 'cos') {
        effF2 = 'sin';
        effV = subAst(angleUnit === 'deg' ? { kind: 'number', value: 90 } : parseExpression('pi/2'), effV);
    }
    else if (f1 === 'cos' && effF2 === 'sin') {
        effF2 = 'cos';
        effV = subAst(angleUnit === 'deg' ? { kind: 'number', value: 90 } : parseExpression('pi/2'), effV);
    }
    else if (f1 === 'tan' && effF2 === 'cot') {
        effF2 = 'tan';
        effV = subAst(angleUnit === 'deg' ? { kind: 'number', value: 90 } : parseExpression('pi/2'), effV);
    }
    else if (f1 === 'cot' && effF2 === 'tan') {
        effF2 = 'cot';
        effV = subAst(angleUnit === 'deg' ? { kind: 'number', value: 90 } : parseExpression('pi/2'), effV);
    }
    if (f1 !== effF2)
        return null;
    const solveLinDiff = (diffAst, periodPi) => {
        const lin = extractArgLinearParts(diffAst, varName, angleUnit);
        if (!lin)
            return null;
        // a*x + bPi*pi = k * periodPi * pi => x = -bPi/a * pi + k*(periodPi/|a|)*pi
        return buildAngleFamilyForLinearArg({ piMult: RAT_ZERO }, periodPi, lin.a, { piMult: lin.bPi }, paramSym, angleUnit);
    };
    const out = [];
    if (f1 === 'sin') {
        // u = v + k*2pi or u = pi - v + k*2pi
        const r1 = solveLinDiff(combineLikeAdditiveTerms(subAst(uNode, effV)), RAT_TWO);
        const piAst = angleUnit === 'deg' ? { kind: 'number', value: 180 } : parseExpression('pi');
        const r2 = solveLinDiff(combineLikeAdditiveTerms(subAst(addAst(uNode, effV), piAst)), RAT_TWO);
        if (r1)
            out.push(r1);
        if (r2)
            out.push(r2);
        return out;
    }
    if (f1 === 'cos') {
        const r1 = solveLinDiff(combineLikeAdditiveTerms(subAst(uNode, effV)), RAT_TWO);
        const r2 = solveLinDiff(combineLikeAdditiveTerms(addAst(uNode, effV)), RAT_TWO);
        if (r1)
            out.push(r1);
        if (r2)
            out.push(r2);
        return out;
    }
    // tan / cot
    const r1 = solveLinDiff(combineLikeAdditiveTerms(subAst(uNode, effV)), RAT_ONE);
    if (r1)
        out.push(r1);
    return out;
}
function solveTrigExprInternal(diffAst, varName, paramSym, angleUnit, operation) {
    const simplified = combineLikeAdditiveTerms(simplifyAstNode(diffAst));
    // Constant check
    if (!astDependsOnVar(simplified, varName)) {
        const val = evaluateAst(simplified, {}, angleUnit);
        return { equationType: 'constant', families: [], infinite: Math.abs(val) < 1e-10 };
    }
    // Handle rational N/D = 0
    if (simplified.kind === 'binary' && simplified.op === '/') {
        const inner = solveTrigExprInternal(simplified.left, varName, paramSym, angleUnit, operation);
        return {
            equationType: 'rational',
            families: inner.families,
            ...(inner.infinite !== undefined ? { infinite: inner.infinite } : {}),
        };
    }
    // Handle product A*B = 0
    if (simplified.kind === 'binary' && simplified.op === '*') {
        const factors = flattenMulFactors(simplified);
        const allFams = [];
        for (const f of factors) {
            if (!astDependsOnVar(f, varName))
                continue;
            const sub = solveTrigExprInternal(f, varName, paramSym, angleUnit, operation);
            allFams.push(...sub.families);
        }
        return { equationType: 'product', families: allFams };
    }
    // Try matching trig pair: c1*f1(u) + c2*f2(v) = 0 where |c1| == |c2|
    const collectLinearAddTerms = (n, sign, out) => {
        if (n.kind === 'binary' && n.op === '+') {
            collectLinearAddTerms(n.left, sign, out);
            collectLinearAddTerms(n.right, sign, out);
        }
        else if (n.kind === 'binary' && n.op === '-') {
            collectLinearAddTerms(n.left, sign, out);
            collectLinearAddTerms(n.right, sign === 1 ? -1 : 1, out);
        }
        else if (n.kind === 'unary' && n.op === '-') {
            collectLinearAddTerms(n.arg, sign === 1 ? -1 : 1, out);
        }
        else {
            let c = sign;
            let core = n;
            if (core.kind === 'binary' && core.op === '*') {
                if (!astDependsOnVar(core.left, varName)) {
                    c *= evaluateAst(core.left, {}, angleUnit);
                    core = core.right;
                }
                else if (!astDependsOnVar(core.right, varName)) {
                    c *= evaluateAst(core.right, {}, angleUnit);
                    core = core.left;
                }
            }
            out.push({ coeff: c, core });
        }
    };
    const addTerms = [];
    collectLinearAddTerms(simplified, 1, addTerms);
    if (addTerms.length === 2 &&
        addTerms[0].core.kind === 'call' &&
        addTerms[1].core.kind === 'call' &&
        ['sin', 'cos', 'tan', 'cot'].includes(addTerms[0].core.name) &&
        ['sin', 'cos', 'tan', 'cot'].includes(addTerms[1].core.name) &&
        Math.abs(Math.abs(addTerms[0].coeff) - Math.abs(addTerms[1].coeff)) < 1e-9) {
        const f1 = addTerms[0].core.name;
        const f2 = addTerms[1].core.name;
        // c1*f1 + c2*f2 = 0 => f1 = -(c2/c1)*f2
        const sign2 = addTerms[0].coeff * addTerms[1].coeff < 0 ? 1 : -1;
        const matched = solveMatchingTrigPair(f1, addTerms[0].core.arg, f2, addTerms[1].core.arg, sign2, varName, paramSym, angleUnit);
        if (matched) {
            return { equationType: 'matching-trig', families: matched };
        }
    }
    // Factor common trig factor if every term is a product containing sin(u) or cos(u)
    // e.g. sin(2x) - cos(x) = 2*sin(x)*cos(x) - cos(x) = cos(x)*(2*sin(x) - 1)
    // Try rewriting sin(2*u) -> 2*sin(u)*cos(u) or cos(2*u) if double-angle mismatch occurs
    const distinctAngles = new Set();
    const trigCalls = new Set();
    const scanTrig = (n) => {
        if (n.kind === 'call' && ['sin', 'cos', 'tan', 'cot'].includes(n.name)) {
            trigCalls.add(n.name);
            distinctAngles.add(formatAstExpr(n.arg));
        }
        else if (n.kind === 'unary')
            scanTrig(n.arg);
        else if (n.kind === 'binary') {
            scanTrig(n.left);
            scanTrig(n.right);
        }
    };
    scanTrig(simplified);
    // If mixed sin/cos of single argument u -> check:
    // 1) Linear a*sin(u) + b*cos(u) + c = 0
    // 2) Homogeneous a*sin^2(u) + b*sin(u)*cos(u) + c*cos^2(u) + d = 0
    // 3) Symmetric a*(sin(u) + cos(u)) + b*sin(u)*cos(u) + c = 0
    // 4) Polynomial in single trig P(T(u)) = 0 (also convert 1 - cos^2 or 1 - sin^2!)
    if (distinctAngles.size === 1) {
        const argExpr = [...distinctAngles][0];
        const argNode = parseExpression(argExpr);
        const argLin = extractArgLinearParts(argNode, varName, angleUnit);
        if (argLin) {
            // Rewrite trig(argExpr) as dummy polynomial variables S, C, T, K
            const atomMap = new Map();
            const poly = expandToPolyMap(simplified, atomMap);
            let hasS = false;
            let hasC = false;
            let hasTan = false;
            let hasCot = false;
            let otherAtoms = false;
            let maxTotalDeg = 0;
            // Also build polynomial coefficients for degree <= 4
            const terms = [];
            for (const t of poly.values()) {
                let sDeg = 0;
                let cDeg = 0;
                let tDeg = 0;
                let kDeg = 0;
                let extraFactor = 1;
                for (const [k, exp] of Object.entries(t.factors)) {
                    const atomNode = atomMap.get(k);
                    if (atomNode &&
                        atomNode.kind === 'call' &&
                        (atomNode.name === 'sin' ||
                            atomNode.name === 'cos' ||
                            atomNode.name === 'tan' ||
                            atomNode.name === 'cot') &&
                        formatAstExpr(atomNode.arg) === argExpr) {
                        if (atomNode.name === 'sin') {
                            sDeg += exp;
                            hasS = true;
                        }
                        else if (atomNode.name === 'cos') {
                            cDeg += exp;
                            hasC = true;
                        }
                        else if (atomNode.name === 'tan') {
                            tDeg += exp;
                            hasTan = true;
                        }
                        else {
                            kDeg += exp;
                            hasCot = true;
                        }
                    }
                    else if (atomNode && !astDependsOnVar(atomNode, varName)) {
                        extraFactor *= Math.pow(evaluateAst(atomNode, {}, angleUnit), exp);
                    }
                    else if (k.startsWith('id:') && k.slice(3) !== varName) {
                        extraFactor *= Math.pow(evaluateAst({ kind: 'ident', name: k.slice(3) }, {}, angleUnit), exp);
                    }
                    else {
                        otherAtoms = true;
                    }
                }
                if (otherAtoms)
                    break;
                const tot = sDeg + cDeg + tDeg + kDeg;
                if (tot > maxTotalDeg)
                    maxTotalDeg = tot;
                terms.push({ c: ratToNumber(t.coeff) * extraFactor, sDeg, cDeg, tDeg, kDeg });
            }
            if (!otherAtoms && terms.length > 0) {
                // Check common factor cos(u), sin(u), tan(u), or cot(u) across all terms (e.g. 2*sin(u)*cos(u) - cos(u) = 0)
                const minC = Math.min(...terms.map((t) => t.cDeg));
                const minS = Math.min(...terms.map((t) => t.sDeg));
                const minT = Math.min(...terms.map((t) => t.tDeg));
                const minK = Math.min(...terms.map((t) => t.kDeg));
                if ((minC > 0 || minS > 0 || minT > 0 || minK > 0) && terms.length > 1) {
                    const factorFams = [];
                    if (minC > 0)
                        factorFams.push(...solveBasicTrigForLinearArg('cos', argLin, algToExactScalar(algFromRat(RAT_ZERO)), paramSym, angleUnit));
                    if (minS > 0)
                        factorFams.push(...solveBasicTrigForLinearArg('sin', argLin, algToExactScalar(algFromRat(RAT_ZERO)), paramSym, angleUnit));
                    if (minT > 0)
                        factorFams.push(...solveBasicTrigForLinearArg('tan', argLin, algToExactScalar(algFromRat(RAT_ZERO)), paramSym, angleUnit));
                    if (minK > 0)
                        factorFams.push(...solveBasicTrigForLinearArg('cot', argLin, algToExactScalar(algFromRat(RAT_ZERO)), paramSym, angleUnit));
                    const remAstParts = terms.map((t) => {
                        const ns = t.sDeg - minS;
                        const nc = t.cDeg - minC;
                        const nt = t.tDeg - minT;
                        const nk = t.kDeg - minK;
                        const facs = [{ kind: 'number', value: t.c }];
                        if (ns > 0)
                            facs.push({ kind: 'binary', op: '^', left: callAst('sin', argNode), right: { kind: 'number', value: ns } });
                        if (nc > 0)
                            facs.push({ kind: 'binary', op: '^', left: callAst('cos', argNode), right: { kind: 'number', value: nc } });
                        if (nt > 0)
                            facs.push({ kind: 'binary', op: '^', left: callAst('tan', argNode), right: { kind: 'number', value: nt } });
                        if (nk > 0)
                            facs.push({ kind: 'binary', op: '^', left: callAst('cot', argNode), right: { kind: 'number', value: nk } });
                        return facs.reduce((a, b) => mulAst(a, b));
                    });
                    const remAst = combineLikeAdditiveTerms(simplifyAstNode(remAstParts.reduce((a, b) => addAst(a, b))));
                    const remSolved = solveTrigExprInternal(remAst, varName, paramSym, angleUnit, operation);
                    return { equationType: 'product', families: [...factorFams, ...remSolved.families] };
                }
                // Handle pure tan(u) & cot(u) mix by multiplying by tan(u)^maxKDeg (cot(u) = 1/tan(u))
                if (hasTan && hasCot && !hasS && !hasC) {
                    const maxK = Math.max(...terms.map((t) => t.kDeg));
                    const maxDegT = Math.max(...terms.map((t) => t.tDeg + maxK - t.kDeg));
                    const tCoeffs = new Array(maxDegT + 1).fill(0);
                    for (const t of terms) {
                        const d = t.tDeg + maxK - t.kDeg;
                        tCoeffs[d] += t.c;
                    }
                    const polyTerms = tCoeffs
                        .map((c, d) => (Math.abs(c) < 1e-12 ? '' : `${c}*t0^${d}`))
                        .filter(Boolean)
                        .join(' + ');
                    const sol = solveEquation(`${polyTerms} = 0`, { variable: 't0' });
                    const fams = [];
                    for (const r of sol.solutions) {
                        if (Math.abs(r.value) < 1e-12)
                            continue;
                        fams.push(...solveBasicTrigForLinearArg('tan', argLin, r, paramSym, angleUnit));
                    }
                    return { equationType: 'polynomial-in-trig', families: fams };
                }
                // Case 1: Pure single trig function (only S, or only C, or only Tan, or only Cot)
                const activeCount = [hasS, hasC, hasTan, hasCot].filter(Boolean).length;
                if (activeCount === 1) {
                    const activeFn = hasS ? 'sin' : hasC ? 'cos' : hasTan ? 'tan' : 'cot';
                    const coeffs = new Array(maxTotalDeg + 1).fill(0);
                    for (const t of terms) {
                        const deg = t.sDeg + t.cDeg + t.tDeg + t.kDeg;
                        coeffs[deg] += t.c;
                    }
                    if (maxTotalDeg === 1) {
                        const a1 = coeffs[1];
                        const a0 = coeffs[0];
                        const targetVal = scalarToTrigAlgScalar(-a0 / a1);
                        const eqType = activeFn === 'sin' ? 'basic-sin' : activeFn === 'cos' ? 'basic-cos' : activeFn === 'tan' ? 'basic-tan' : 'basic-cot';
                        return {
                            equationType: eqType,
                            families: solveBasicTrigForLinearArg(activeFn, argLin, targetVal, paramSym, angleUnit),
                        };
                    }
                    // Polynomial degree >= 2 in t_var
                    const polyTerms = coeffs
                        .map((c, d) => (Math.abs(c) < 1e-12 ? '' : `${c}*t0^${d}`))
                        .filter(Boolean)
                        .join(' + ');
                    const sol = solveEquation(`${polyTerms} = 0`, { variable: 't0' });
                    const fams = [];
                    for (const r of sol.solutions) {
                        fams.push(...solveBasicTrigForLinearArg(activeFn, argLin, r, paramSym, angleUnit));
                    }
                    return { equationType: 'polynomial-in-trig', families: fams };
                }
                // Case 2: Linear a*sin(u) + b*cos(u) + d = 0 (maxTotalDeg === 1, hasS && hasC)
                if (hasS && hasC && !hasTan && !hasCot && maxTotalDeg === 1) {
                    let a = 0;
                    let b = 0;
                    let d = 0;
                    for (const t of terms) {
                        if (t.sDeg === 1)
                            a += t.c;
                        else if (t.cDeg === 1)
                            b += t.c;
                        else
                            d += t.c;
                    }
                    const c = -d; // a*sin(u) + b*cos(u) = c
                    const R2 = a * a + b * b;
                    const R = Math.sqrt(R2);
                    if (c * c > R2 + 1e-9) {
                        return { equationType: 'linear-sin-cos', families: [] };
                    }
                    // R*sin(u + alpha) = c, where cos(alpha) = a/R, sin(alpha) = b/R
                    const alphaRad = Math.atan2(b, a);
                    const alphaPi = tryRecognizeExactCosRatio(a / R);
                    let alphaPiSigned = null;
                    if (alphaPi !== null) {
                        alphaPiSigned = b >= 0 ? alphaPi : ratNeg(alphaPi);
                    }
                    const sinArgRatio = c / R;
                    const sinTarget = scalarToTrigAlgScalar(sinArgRatio);
                    if (alphaPiSigned !== null) {
                        const shiftedLin = { a: argLin.a, bPi: ratAdd(argLin.bPi, alphaPiSigned) };
                        return {
                            equationType: 'linear-sin-cos',
                            families: solveBasicTrigForLinearArg('sin', shiftedLin, sinTarget, paramSym, angleUnit),
                        };
                    }
                    // General R: numeric base shift + exact period 2pi/|a|
                    const sinVal = Math.asin(Math.max(-1, Math.min(1, sinArgRatio)));
                    const periodRadPi = ratDiv(RAT_TWO, ratAbs(argLin.a));
                    const pExpr = formatPiMultipleExpr(periodRadPi);
                    const pLatex = formatPiMultipleLatex(periodRadPi);
                    const pVal = ratToNumber(periodRadPi) * Math.PI;
                    const aNum = ratToNumber(argLin.a);
                    const bRad = ratToNumber(argLin.bPi) * Math.PI;
                    const fams = [];
                    for (const uRoot of [sinVal - alphaRad, Math.PI - sinVal - alphaRad]) {
                        const xVal = (uRoot - bRad) / aNum;
                        const cleanStr = String(Number(xVal.toFixed(6)));
                        fams.push({
                            baseRadExpr: cleanStr,
                            baseRadLatex: cleanStr,
                            baseRadVal: xVal,
                            periodRadExpr: pExpr,
                            periodRadLatex: pLatex,
                            periodRadVal: pVal,
                            isExact: false,
                        });
                    }
                    return { equationType: 'linear-sin-cos', families: fams };
                }
                // Case 3: Quadratic convertible between sin(u) and cos(u)
                // e.g. a*sin^2(u) + b*cos(u) + c = 0 or a*cos^2(u) + b*sin(u) + c = 0
                if (hasS && hasC && !hasTan && !hasCot && maxTotalDeg === 2) {
                    let ss = 0;
                    let cc = 0;
                    let sc = 0;
                    let s1 = 0;
                    let c1 = 0;
                    let c0 = 0;
                    for (const t of terms) {
                        if (t.sDeg === 2)
                            ss += t.c;
                        else if (t.cDeg === 2)
                            cc += t.c;
                        else if (t.sDeg === 1 && t.cDeg === 1)
                            sc += t.c;
                        else if (t.sDeg === 1)
                            s1 += t.c;
                        else if (t.cDeg === 1)
                            c1 += t.c;
                        else
                            c0 += t.c;
                    }
                    // Case 3a: Pure quadratic in sin(u) + cos(u) (sc == 0 and only s1 == 0 or c1 == 0)
                    if (Math.abs(sc) < 1e-10 && (Math.abs(s1) < 1e-10 || Math.abs(c1) < 1e-10)) {
                        if (Math.abs(c1) > 1e-10) {
                            // Convert sin^2 = 1 - cos^2 => (cc - ss)*C^2 + c1*C + (c0 + ss) = 0
                            const qa = cc - ss;
                            const sol = solveEquation(`${qa}*t0^2 + ${c1}*t0 + ${c0 + ss} = 0`, { variable: 't0' });
                            const fams = [];
                            for (const r of sol.solutions)
                                fams.push(...solveBasicTrigForLinearArg('cos', argLin, r, paramSym, angleUnit));
                            return { equationType: 'polynomial-in-trig', families: fams };
                        }
                        else if (Math.abs(s1) > 1e-10) {
                            // Convert cos^2 = 1 - sin^2 => (ss - cc)*S^2 + s1*S + (c0 + cc) = 0
                            const qa = ss - cc;
                            const sol = solveEquation(`${qa}*t0^2 + ${s1}*t0 + ${c0 + cc} = 0`, { variable: 't0' });
                            const fams = [];
                            for (const r of sol.solutions)
                                fams.push(...solveBasicTrigForLinearArg('sin', argLin, r, paramSym, angleUnit));
                            return { equationType: 'polynomial-in-trig', families: fams };
                        }
                    }
                    // Case 3b: Homogeneous degree 2: ss*S^2 + sc*S*C + cc*C^2 + c0 = 0 (with s1 == 0, c1 == 0)
                    if (Math.abs(s1) < 1e-10 && Math.abs(c1) < 1e-10) {
                        // Divide by C^2 using c0 = c0*(S^2 + C^2) => (ss + c0)*tan^2(u) + sc*tan(u) + (cc + c0) = 0
                        const fams = [];
                        if (Math.abs(ss + c0) < 1e-10) {
                            // cos(u) = 0 is a solution
                            fams.push(buildAngleFamilyForLinearArg({ piMult: RAT_HALF }, RAT_ONE, argLin.a, { piMult: argLin.bPi }, paramSym, angleUnit));
                        }
                        const qa = ss + c0;
                        const qc = cc + c0;
                        const sol = solveEquation(`${qa}*t0^2 + ${sc}*t0 + ${qc} = 0`, { variable: 't0' });
                        for (const r of sol.solutions) {
                            fams.push(...solveBasicTrigForLinearArg('tan', argLin, r, paramSym, angleUnit));
                        }
                        return { equationType: 'homogeneous-deg2', families: fams };
                    }
                    // Case 3c: Symmetric in S+C and S*C: a*(S + C) + b*S*C + c0 = 0 (with ss == cc && Math.abs(s1 - c1) < 1e-10)
                    if (Math.abs(ss - cc) < 1e-10 && Math.abs(s1 - c1) < 1e-10 && Math.abs(s1) > 1e-10) {
                        // t = S + C => S^2 + C^2 = 1 => S*C = (t^2 - 1)/2
                        // ss*(S^2 + C^2) + sc*S*C + s1*(S + C) + c0 = 0
                        // => (sc/2)*t^2 + s1*t + (ss + c0 - sc/2) = 0
                        const qa = sc / 2;
                        const qb = s1;
                        const qc = ss + c0 - sc / 2;
                        const sol = solveEquation(`${qa}*t0^2 + ${qb}*t0 + ${qc} = 0`, { variable: 't0' });
                        const fams = [];
                        for (const tScalar of sol.solutions) {
                            // Solve sin(u) + cos(u) = tScalar => sqrt(2)*sin(u + pi/4) = tScalar
                            const ratio = tScalar.value / Math.SQRT2;
                            if (Math.abs(ratio) <= 1 + 1e-9) {
                                const shiftedLin = { a: argLin.a, bPi: ratAdd(argLin.bPi, { num: 1n, den: 4n }) };
                                fams.push(...solveBasicTrigForLinearArg('sin', shiftedLin, scalarToTrigAlgScalar(ratio), paramSym, angleUnit));
                            }
                        }
                        return { equationType: 'symmetric-sin-cos', families: fams };
                    }
                }
            }
        }
    }
    // Fallback for multiple distinct angles (like cos(2x) + 3*sin(x) - 2 = 0 or sin(2x) - cos(x) = 0)
    // Expand double-angles via expandTrigAst and also check cos(2u) -> 1 - 2*sin(u)^2 or 2*cos(u)^2 - 1
    if (distinctAngles.size >= 2) {
        const expanded = expandTrigAst(simplified, []);
        // Check if expansion introduced sin(u)^2 + cos(u)^2 or cos(u)^2 - sin(u)^2 -> reduce to 1-angle polynomial
        const expStr = formatAstExpr(expanded);
        if (expStr !== formatAstExpr(simplified)) {
            const subRes = solveTrigExprInternal(expanded, varName, paramSym, angleUnit, operation);
            if (subRes.families.length > 0 || subRes.equationType !== 'constant') {
                return subRes;
            }
        }
        // Try replacing cos(2*u) -> 1 - 2*sin(u)^2 OR 2*cos(u)^2 - 1
        const tryDoubleCosRewrite = (useSin) => {
            const walk = (n) => {
                if (n.kind === 'call' && n.name === 'cos' && n.arg.kind === 'binary' && n.arg.op === '*' && n.arg.left.kind === 'number' && n.arg.left.value === 2) {
                    const u = n.arg.right;
                    return useSin
                        ? subAst(ONE_NODE, mulAst(TWO_NODE, { kind: 'binary', op: '^', left: callAst('sin', u), right: TWO_NODE }))
                        : subAst(mulAst(TWO_NODE, { kind: 'binary', op: '^', left: callAst('cos', u), right: TWO_NODE }), ONE_NODE);
                }
                if (n.kind === 'unary')
                    return { kind: 'unary', op: n.op, arg: walk(n.arg) };
                if (n.kind === 'binary')
                    return { kind: 'binary', op: n.op, left: walk(n.left), right: walk(n.right) };
                if (n.kind === 'call')
                    return makeCallNode(n.name, getCallArgs(n).map(walk));
                return n;
            };
            return combineLikeAdditiveTerms(simplifyAstNode(walk(simplified)));
        };
        if (trigCalls.has('sin') && !trigCalls.has('cos')) {
            return solveTrigExprInternal(tryDoubleCosRewrite(true), varName, paramSym, angleUnit, operation);
        }
        for (const useSin of [true, false]) {
            const cand = tryDoubleCosRewrite(useSin);
            if (formatAstExpr(cand) !== formatAstExpr(simplified)) {
                try {
                    const res = solveTrigExprInternal(cand, varName, paramSym, angleUnit, operation);
                    if (res.families.length > 0)
                        return res;
                }
                catch {
                    // continue
                }
            }
        }
    }
    throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, operation, `Could not symbolically classify trigonometric equation "${formatAstExpr(simplified)} = 0".`);
}
function sampleFamiliesInRange(families, range) {
    const [lo, hi] = range;
    const vals = [];
    for (const fam of families) {
        const P = Math.abs(fam.periodValue);
        if (!Number.isFinite(P) || P <= 1e-12)
            continue;
        const kMin = Math.floor((lo - fam.baseValue) / P) - 1;
        const kMax = Math.ceil((hi - fam.baseValue) / P) + 1;
        for (let k = kMin; k <= kMax; k += 1) {
            const v = fam.sampleAt(k);
            if (v >= lo - 1e-9 && v <= hi + 1e-9) {
                const snapped = Math.abs(v) < 1e-12 ? 0 : v;
                if (!vals.some((existing) => Math.abs(existing.value - snapped) < 1e-7)) {
                    // Check if snapped is clean pi multiple
                    let exactPiRat = null;
                    if (fam.periodValue > 0 && (fam.baseExpr.includes('pi') || fam.periodExpr.includes('pi'))) {
                        const ratio = snapped / Math.PI;
                        for (const den of [1n, 2n, 3n, 4n, 6n, 8n, 12n, 16n, 24n, 36n, 48n]) {
                            const num = Math.round(ratio * Number(den));
                            if (Math.abs((num * Math.PI) / Number(den) - snapped) < 1e-9) {
                                exactPiRat = ratNormalize(BigInt(num), den);
                                break;
                            }
                        }
                    }
                    if (exactPiRat) {
                        vals.push(makePiMultipleScalar(exactPiRat));
                    }
                    else {
                        vals.push(algToExactScalar(algFromNumber(snapped)));
                    }
                }
            }
        }
    }
    vals.sort((a, b) => a.value - b.value);
    return vals;
}
/**
 * Solve basic and classical Grade 10-11 trigonometric equations symbolically,
 * returning general solution families (x = alpha + k*T) with domain filtering
 * and optional interval evaluation.
 */
export function solveTrigEquation(target, options = {}) {
    const op = 'solveTrigEquation';
    assertPlainObject(options, op);
    rejectUnknownKeys(options, ['variable', 'param', 'range', 'angleUnit', 'signal'], op);
    checkAborted(options.signal, op);
    const paramSym = options.param !== undefined ? validateId(options.param, op) : 'k';
    const angleUnit = options.angleUnit ?? 'rad';
    if (angleUnit !== 'rad' && angleUnit !== 'deg') {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, op, `Unsupported angleUnit "${String(angleUnit)}". Expected "rad" or "deg".`);
    }
    const range = options.range !== undefined ? validateRange(options.range, op) : undefined;
    const { lhs, rhs } = splitEquationString(target, op);
    const diffAst = combineLikeAdditiveTerms(simplifyAstNode(subAst(lhs, rhs)));
    const vars = extractVariables(diffAst);
    let varName;
    if (options.variable !== undefined) {
        varName = validateId(options.variable, op);
        const extras = vars.filter((v) => v !== varName);
        if (extras.length > 0) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, `Unexpected extra variables (${extras.join(', ')}) alongside "${varName}".`);
        }
    }
    else if (vars.length === 0) {
        varName = 'x';
    }
    else if (vars.length === 1) {
        varName = vars[0];
    }
    else {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, `Multiple variables found (${vars.join(', ')}); pass options.variable explicitly.`);
    }
    const dom = collectTrigDomainConditions(diffAst, angleUnit);
    const solved = solveTrigExprInternal(diffAst, varName, paramSym, angleUnit, op);
    if (solved.infinite) {
        return deepFreeze({
            kind: 'trig-equation-solution',
            variable: varName,
            equationType: solved.equationType,
            status: 'infinite',
            normalizedExpr: `${formatAstExpr(diffAst)} = 0`,
            latex: `${formatAstLatex(diffAst)} = 0`,
            angleUnit,
            domainConditions: dom.conditions,
            families: [],
            extraneousFamilies: [],
            rangeSolutions: [],
            evaluateInRange: () => [],
        });
    }
    const { valid, extraneous } = filterFamiliesByDomain(solved.families, dom.checkers);
    // Deduplicate families with identical normalized baseRadVal mod periodRadVal & identical periodRadVal
    const dedupedRaw = [];
    for (const fam of valid) {
        const dup = dedupedRaw.some((ex) => Math.abs(ex.periodRadVal - fam.periodRadVal) < 1e-8 &&
            Math.abs(normalizeRadiansMod2Pi(ex.baseRadVal) - normalizeRadiansMod2Pi(fam.baseRadVal)) < 1e-7);
        if (!dup)
            dedupedRaw.push(fam);
    }
    const families = dedupedRaw.map((r) => finalizeFamily(r, paramSym, angleUnit));
    const extraneousFamilies = extraneous.map((r) => finalizeFamily(r, paramSym, angleUnit));
    const status = families.length === 0 ? 'no-solution' : 'solved';
    const rangeSolutions = range ? sampleFamiliesInRange(families, range) : [];
    return deepFreeze({
        kind: 'trig-equation-solution',
        variable: varName,
        equationType: solved.equationType,
        status,
        normalizedExpr: `${formatAstExpr(diffAst)} = 0`,
        latex: `${formatAstLatex(diffAst)} = 0`,
        angleUnit,
        domainConditions: dom.conditions,
        families,
        extraneousFamilies,
        rangeSolutions,
        evaluateInRange: (r) => {
            const validR = validateRange(r, `${op}.evaluateInRange`);
            return deepFreeze(sampleFamiliesInRange(families, validR));
        },
    });
}
