import { defaultContext } from '../core/context.js';
import { FastCalcError, FASTCALC_ERROR_CODES } from '../errors/index.js';
import { kahanSum, ratAbs, ratAdd, ratCompare, ratDiv, ratEquals, ratMul, ratNeg, ratNormalize, ratParse, ratPow, ratSub, ratToNumber, ratToString, } from '../internal/math/index.js';
import { compileExpression, evaluateAst, extractVariables, parseExpression, } from '../internal/parser/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertPlainObject, checkAborted, enforceLimit, rejectUnknownKeys, validateFinite, validateId, } from '../internal/validation/index.js';
import { combineLikeAdditiveTerms, expandToPolyMap, formatAstExpr, formatAstLatex, simplifyAstNode, } from './algebra.js';
import { algAdd, algCompare, algDivRat, algFromNumber, algFromQuad, algFromRat, algMul, algNeg, algSub, algToExactScalar, algValue, NonAlgebraicSignal, solveEquation, solvePolyCoeffsExact, substituteAstVar, toRationalPoly, } from './equations.js';
import { evaluateExact } from './exact.js';
function algDiv(a, b) {
    if (b.kind === 'rat') {
        return algDivRat(a, b.r);
    }
    if (b.kind === 'quad') {
        if (a.kind === 'rat' || (a.kind === 'quad' && a.m === b.m)) {
            const denom = ratSub(ratMul(b.p, b.p), ratMul(ratMul(b.q, b.q), { num: b.m, den: 1n }));
            if (denom.num === 0n)
                return null;
            const conj = algFromQuad(b.p, ratNeg(b.q), b.m);
            const num = algMul(a, conj);
            return num ? algDivRat(num, denom) : null;
        }
    }
    return null;
}
const RAT_ZERO = Object.freeze({ num: 0n, den: 1n });
const RAT_ONE = Object.freeze({ num: 1n, den: 1n });
const MAX_SEQUENCE_INDEX_SPAN = 10_000;
const MAX_RECURRENCE_ORDER = 10;
const MAX_RAT_DIGITS = 1_500;
let sequenceIdCounter = 0;
function nextSequenceId() {
    sequenceIdCounter += 1;
    return `seq_${sequenceIdCounter}`;
}
function validateNonNegInt(v, operation, field) {
    const num = validateFinite(v, operation, field);
    if (!Number.isSafeInteger(num) || num < 0) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, `${field} must be a non-negative safe integer (received ${String(v)}).`);
    }
    return num;
}
function validatePosInt(v, operation, field) {
    const num = validateFinite(v, operation, field);
    if (!Number.isSafeInteger(num) || num < 1) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, `${field} must be a positive integer >= 1 (received ${String(v)}).`);
    }
    return num;
}
function parseExactNumberInput(input, operation, field) {
    if (typeof input === 'number' || typeof input === 'bigint') {
        const r = ratParse(input);
        const alg = algFromRat(r);
        return { scalar: algToExactScalar(alg), alg, rat: r, num: ratToNumber(r) };
    }
    if (input && typeof input === 'object' && 'num' in input && 'den' in input) {
        const r = ratNormalize(input.num, input.den);
        const alg = algFromRat(r);
        return { scalar: algToExactScalar(alg), alg, rat: r, num: ratToNumber(r) };
    }
    if (typeof input === 'string') {
        const trimmed = input.trim();
        if (!trimmed) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, `${field} cannot be empty.`);
        }
        try {
            const r = ratParse(trimmed);
            const alg = algFromRat(r);
            return { scalar: algToExactScalar(alg), alg, rat: r, num: ratToNumber(r) };
        }
        catch {
            const ev = evaluateExact(trimmed);
            if (ev.isExact && ev.rat) {
                const alg = algFromRat(ev.rat);
                return { scalar: algToExactScalar(alg), alg, rat: ev.rat, num: ratToNumber(ev.rat) };
            }
            const numVal = ev.value ?? evaluateAst(parseExpression(trimmed), {});
            if (!Number.isFinite(numVal)) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, `${field} is not finite ("${trimmed}").`);
            }
            const ast = simplifyAstNode(parseExpression(trimmed));
            // Check simple k*sqrt(m) or p + q*sqrt(m) via solveEquation trick on t^2 etc. or direct expr scalar
            const exactStr = ev.exact ?? formatAstExpr(ast);
            const latexStr = formatAstLatex(ast);
            const alg = {
                kind: 'expr',
                exact: exactStr,
                latex: latexStr,
                value: numVal,
                isExact: ev.isExact,
            };
            return { scalar: algToExactScalar(alg), alg, rat: null, num: numVal };
        }
    }
    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, `Invalid numeric input for ${field}.`);
}
function isRatWithinSize(r) {
    return (r.num.toString().length <= MAX_RAT_DIGITS &&
        r.den.toString().length <= MAX_RAT_DIGITS);
}
function evaluateAstExactAtRat(node, bindings) {
    switch (node.kind) {
        case 'number':
            return ratParse(node.value);
        case 'ident': {
            const val = bindings[node.name];
            return val !== undefined ? val : null;
        }
        case 'unary': {
            const inner = evaluateAstExactAtRat(node.arg, bindings);
            if (!inner)
                return null;
            return node.op === '-' ? ratNeg(inner) : inner;
        }
        case 'binary': {
            const l = evaluateAstExactAtRat(node.left, bindings);
            const r = evaluateAstExactAtRat(node.right, bindings);
            if (!l || !r)
                return null;
            let out = null;
            if (node.op === '+')
                out = ratAdd(l, r);
            else if (node.op === '-')
                out = ratSub(l, r);
            else if (node.op === '*')
                out = ratMul(l, r);
            else if (node.op === '/') {
                if (r.num === 0n)
                    return null;
                out = ratDiv(l, r);
            }
            else if (node.op === '^') {
                if (r.den !== 1n || r.num < -1000n || r.num > 1000n)
                    return null;
                if (l.num === 0n && r.num < 0n)
                    return null;
                out = ratPow(l, r.num);
            }
            return out && isRatWithinSize(out) ? out : null;
        }
        case 'call': {
            if (node.name === 'abs') {
                const arg = evaluateAstExactAtRat(node.arg, bindings);
                return arg ? ratAbs(arg) : null;
            }
            return null;
        }
    }
}
function exactScalarFromNodeEval(ast, bindingsRat, bindingsNum, fallbackVal) {
    const ratRes = evaluateAstExactAtRat(ast, bindingsRat);
    if (ratRes) {
        return algToExactScalar(algFromRat(ratRes));
    }
    try {
        let sub = ast;
        for (const [k, r] of Object.entries(bindingsRat)) {
            const rNode = r.num < 0n
                ? {
                    kind: 'unary',
                    op: '-',
                    arg: r.den === 1n
                        ? { kind: 'number', value: Number(-r.num) }
                        : {
                            kind: 'binary',
                            op: '/',
                            left: { kind: 'number', value: Number(-r.num) },
                            right: { kind: 'number', value: Number(r.den) },
                        },
                }
                : r.den === 1n
                    ? { kind: 'number', value: Number(r.num) }
                    : {
                        kind: 'binary',
                        op: '/',
                        left: { kind: 'number', value: Number(r.num) },
                        right: { kind: 'number', value: Number(r.den) },
                    };
            sub = substituteAstVar(sub, k, rNode);
        }
        const ev = evaluateExact(sub, bindingsNum);
        if (ev.isExact && ev.rat) {
            return algToExactScalar(algFromRat(ev.rat));
        }
        if (ev.isExact && typeof ev.exact === 'string') {
            return algToExactScalar({
                kind: 'expr',
                exact: ev.exact,
                latex: formatAstLatex(simplifyAstNode(parseExpression(ev.exact))),
                value: ev.value ?? fallbackVal,
                isExact: true,
            });
        }
    }
    catch {
        // Fallback to approximate number
    }
    return algToExactScalar(algFromNumber(fallbackVal));
}
function isProgressionSpec(spec) {
    return (typeof spec === 'object' &&
        spec !== null &&
        'kind' in spec &&
        (spec.kind === 'arithmetic' || spec.kind === 'geometric'));
}
function isRecurrenceSpec(spec) {
    return typeof spec === 'object' && spec !== null && 'recurrence' in spec && 'initial' in spec;
}
// ============================================================================
// Linear Recurrence Closed-Form Solver
// ============================================================================
function formatLinearShiftVar(varName, startIndex) {
    return startIndex === 0 ? varName : `(${varName} - ${startIndex})`;
}
function trySolveLinearRecurrenceClosedForm(ast, prevVarNames, indexVar, initialRats, startIndex) {
    if (indexVar !== null)
        return null; // Only autonomous constant-coefficient recurrences here
    if (initialRats.some((r) => r === null))
        return null;
    const inits = initialRats;
    try {
        const atomReg = new Map();
        const poly = expandToPolyMap(simplifyAstNode(ast), atomReg);
        // Order 1: u_{n+1} = a * u_n + b
        if (prevVarNames.length === 1) {
            const uVar = prevVarNames[0];
            let a = RAT_ZERO;
            let b = RAT_ZERO;
            for (const term of poly.values()) {
                const keys = Object.keys(term.factors);
                if (keys.length === 0) {
                    b = ratAdd(b, term.coeff);
                }
                else if (keys.length === 1 && keys[0] === `id:${uVar}` && term.factors[`id:${uVar}`] === 1) {
                    a = ratAdd(a, term.coeff);
                }
                else {
                    return null;
                }
            }
            const u0 = inits[0];
            const shiftStr = formatLinearShiftVar('n', startIndex);
            if (ratEquals(a, RAT_ONE)) {
                // u_n = u0 + b*(n - startIndex)
                const exprNode = simplifyAstNode(parseExpression(`${ratToString(u0)} + (${ratToString(b)})*${shiftStr}`));
                return {
                    expr: formatAstExpr(exprNode),
                    latex: formatAstLatex(exprNode),
                    isArithmetic: true,
                    diff: b,
                    isGeometric: ratEquals(b, RAT_ZERO),
                    ratio: ratEquals(b, RAT_ZERO) && u0.num !== 0n ? RAT_ONE : null,
                };
            }
            if (ratEquals(b, RAT_ZERO)) {
                // u_n = u0 * a^(n - startIndex)
                const exprStr = ratEquals(u0, RAT_ONE)
                    ? `(${ratToString(a)})^${shiftStr}`
                    : `(${ratToString(u0)})*(${ratToString(a)})^${shiftStr}`;
                const node = simplifyAstNode(parseExpression(exprStr));
                return {
                    expr: formatAstExpr(node),
                    latex: formatAstLatex(node),
                    isArithmetic: ratEquals(u0, RAT_ZERO) || ratEquals(a, RAT_ZERO),
                    diff: null,
                    isGeometric: true,
                    ratio: a,
                };
            }
            // Affine: u_n = c + (u0 - c) * a^(n - startIndex), c = b / (1 - a)
            const c = ratDiv(b, ratSub(RAT_ONE, a));
            const coeff = ratSub(u0, c);
            if (ratEquals(coeff, RAT_ZERO)) {
                const node = parseExpression(ratToString(c));
                return {
                    expr: formatAstExpr(node),
                    latex: formatAstLatex(node),
                    isArithmetic: true,
                    diff: RAT_ZERO,
                    isGeometric: true,
                    ratio: RAT_ONE,
                };
            }
            const rawExpr = `${ratToString(c)} + (${ratToString(coeff)})*(${ratToString(a)})^${shiftStr}`;
            const node = combineLikeAdditiveTerms(simplifyAstNode(parseExpression(rawExpr)));
            return {
                expr: formatAstExpr(node),
                latex: formatAstLatex(node),
                isArithmetic: false,
                diff: null,
                isGeometric: false,
                ratio: null,
            };
        }
        // Order 2: u_{n+2} = p * u_{n+1} + q * u_n (prevVarNames[0] = u_{n+1}, prevVarNames[1] = u_n)
        if (prevVarNames.length === 2) {
            const [uPrev1, uPrev2] = prevVarNames;
            let p = RAT_ZERO;
            let q = RAT_ZERO;
            let constTerm = RAT_ZERO;
            for (const term of poly.values()) {
                const keys = Object.keys(term.factors);
                if (keys.length === 0) {
                    constTerm = ratAdd(constTerm, term.coeff);
                }
                else if (keys.length === 1 && keys[0] === `id:${uPrev1}` && term.factors[`id:${uPrev1}`] === 1) {
                    p = ratAdd(p, term.coeff);
                }
                else if (keys.length === 1 && keys[0] === `id:${uPrev2}` && term.factors[`id:${uPrev2}`] === 1) {
                    q = ratAdd(q, term.coeff);
                }
                else {
                    return null;
                }
            }
            if (!ratEquals(constTerm, RAT_ZERO))
                return null;
            const u0 = inits[0];
            const u1 = inits[1];
            const shiftStr = formatLinearShiftVar('n', startIndex);
            // Characteristic: r^2 - p*r - q = 0 => Delta = p^2 + 4*q
            const delta = ratAdd(ratMul(p, p), ratMul({ num: 4n, den: 1n }, q));
            if (ratCompare(delta, RAT_ZERO) < 0)
                return null;
            if (ratEquals(delta, RAT_ZERO)) {
                const r = ratDiv(p, { num: 2n, den: 1n });
                if (ratEquals(r, RAT_ZERO))
                    return null;
                // u_k = (A + B*k)*r^k => A = u0, (A + B)*r = u1 => B = u1/r - u0
                const A = u0;
                const B = ratSub(ratDiv(u1, r), u0);
                const rawExpr = `((${ratToString(A)}) + (${ratToString(B)})*${shiftStr})*(${ratToString(r)})^${shiftStr}`;
                const node = simplifyAstNode(parseExpression(rawExpr));
                return {
                    expr: formatAstExpr(node),
                    latex: formatAstLatex(node),
                    isArithmetic: false,
                    diff: null,
                    isGeometric: false,
                    ratio: null,
                };
            }
            // Reduce delta = s^2 * m where m is squarefree bigint denominator-adjusted
            const dNumSq = exactIntegerRoot(delta.num, 2);
            const dDenSq = exactIntegerRoot(delta.den, 2);
            if (dNumSq !== null && dDenSq !== null) {
                const sqrtDelta = ratNormalize(dNumSq, dDenSq);
                const r1 = ratDiv(ratAdd(p, sqrtDelta), { num: 2n, den: 1n });
                const r2 = ratDiv(ratSub(p, sqrtDelta), { num: 2n, den: 1n });
                // A + B = u0; A*r1 + B*r2 = u1 => A = (u1 - u0*r2)/(r1 - r2), B = u0 - A
                const diffR = ratSub(r1, r2);
                const A = ratDiv(ratSub(u1, ratMul(u0, r2)), diffR);
                const B = ratSub(u0, A);
                const parts = [];
                if (!ratEquals(A, RAT_ZERO))
                    parts.push(`(${ratToString(A)})*(${ratToString(r1)})^${shiftStr}`);
                if (!ratEquals(B, RAT_ZERO))
                    parts.push(`(${ratToString(B)})*(${ratToString(r2)})^${shiftStr}`);
                const rawExpr = parts.length > 0 ? parts.join(' + ') : '0';
                const node = combineLikeAdditiveTerms(simplifyAstNode(parseExpression(rawExpr)));
                return {
                    expr: formatAstExpr(node),
                    latex: formatAstLatex(node),
                    isArithmetic: false,
                    diff: null,
                    isGeometric: false,
                    ratio: null,
                };
            }
            // Quadratic surd roots (e.g. Fibonacci: p=1, q=1, delta=5 -> r1=(1+sqrt(5))/2, r2=(1-sqrt(5))/2)
            if (delta.den === 1n) {
                const dAlg = algFromQuad(ratDiv(p, { num: 2n, den: 1n }), { num: 1n, den: 2n }, delta.num);
                const r1Alg = dAlg;
                const r2Alg = algFromQuad(ratDiv(p, { num: 2n, den: 1n }), { num: -1n, den: 2n }, delta.num);
                const u0Alg = algFromRat(u0);
                const u1Alg = algFromRat(u1);
                const diffR = algSub(r1Alg, r2Alg);
                const u0R2 = algMul(u0Alg, r2Alg);
                const numA = u0R2 ? algSub(u1Alg, u0R2) : null;
                const AAlg = diffR && numA ? algDiv(numA, diffR) : null;
                const BAlg = AAlg ? algSub(u0Alg, AAlg) : null;
                if (AAlg && BAlg) {
                    const AScal = algToExactScalar(AAlg);
                    const BScal = algToExactScalar(BAlg);
                    const r1Scal = algToExactScalar(r1Alg);
                    const r2Scal = algToExactScalar(r2Alg);
                    const expr = `(${AScal.exact})*(${r1Scal.exact})^${shiftStr} + (${BScal.exact})*(${r2Scal.exact})^${shiftStr}`;
                    const latex = `\\left(${AScal.latex}\\right)\\left(${r1Scal.latex}\\right)^{${shiftStr}} + \\left(${BScal.latex}\\right)\\left(${r2Scal.latex}\\right)^{${shiftStr}}`;
                    return {
                        expr,
                        latex,
                        isArithmetic: false,
                        diff: null,
                        isGeometric: false,
                        ratio: null,
                    };
                }
            }
        }
        return null;
    }
    catch {
        return null;
    }
}
// ============================================================================
// STT 44 & 45: createSequence
// ============================================================================
/**
 * Create an immutable mathematical sequence entity supporting explicit general terms,
 * order-k recurrence relations, arithmetic progressions, and geometric progressions.
 */
export function createSequence(spec, options = {}) {
    const op = 'createSequence';
    assertPlainObject(options, op);
    rejectUnknownKeys(options, ['id', 'variable', 'startIndex', 'context', 'meta'], op);
    const id = options.id !== undefined ? validateId(options.id, op) : nextSequenceId();
    const ctx = options.context ?? defaultContext;
    const startIndex = options.startIndex !== undefined ? validateNonNegInt(options.startIndex, op, 'startIndex') : 1;
    let mode;
    let variable = options.variable !== undefined ? validateId(options.variable, op) : 'n';
    let order = 0;
    let expr = null;
    let latex = null;
    let recurrenceExpr = null;
    let generalTermExpr = null;
    let generalTermLatex = null;
    let initialTerms = [];
    let computeTermNum;
    let computeTermExact;
    if (typeof spec === 'string') {
        mode = 'explicit';
        const raw = spec.trim();
        if (!raw) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, op, 'Sequence expression cannot be empty.');
        }
        const ast = parseExpression(raw);
        const vars = extractVariables(ast);
        if (options.variable === undefined) {
            if (vars.length === 1)
                variable = vars[0];
            else if (vars.length > 1) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, `Sequence expression has multiple variables (${vars.join(', ')}); pass options.variable explicitly.`);
            }
        }
        else {
            const extras = vars.filter((v) => v !== variable);
            if (extras.length > 0) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, `Unexpected extra variables (${extras.join(', ')}) alongside "${variable}".`);
            }
        }
        const compiled = compileExpression(raw);
        expr = raw;
        latex = formatAstLatex(ast);
        generalTermExpr = raw;
        generalTermLatex = latex;
        computeTermNum = (n) => {
            const validN = validateNonNegInt(n, `${op}.term`, 'n');
            if (validN < startIndex) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, `${op}.term`, `Index n (${validN}) must be >= startIndex (${startIndex}).`);
            }
            const val = compiled({ [variable]: validN });
            if (!Number.isFinite(val)) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, `${op}.term`, `Sequence term u(${validN}) evaluated to non-finite value (${val}).`);
            }
            return val;
        };
        computeTermExact = (n) => {
            const numVal = computeTermNum(n);
            return exactScalarFromNodeEval(ast, { [variable]: BigInt(n) === 0n ? RAT_ZERO : ratParse(n) }, { [variable]: n }, numVal);
        };
    }
    else if (typeof spec === 'function') {
        mode = 'explicit';
        computeTermNum = (n) => {
            const validN = validateNonNegInt(n, `${op}.term`, 'n');
            if (validN < startIndex) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, `${op}.term`, `Index n (${validN}) must be >= startIndex (${startIndex}).`);
            }
            const val = spec(validN);
            if (!Number.isFinite(val)) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, `${op}.term`, `Sequence term u(${validN}) evaluated to non-finite value (${val}).`);
            }
            return val;
        };
        computeTermExact = (n) => algToExactScalar(algFromNumber(computeTermNum(n)));
    }
    else if (isProgressionSpec(spec)) {
        assertPlainObject(spec, op);
        if (spec.kind === 'arithmetic') {
            rejectUnknownKeys(spec, ['kind', 'firstTerm', 'diff'], op);
            mode = 'arithmetic';
            const u0Info = parseExactNumberInput(spec.firstTerm, op, 'firstTerm');
            const dInfo = parseExactNumberInput(spec.diff, op, 'diff');
            initialTerms = [u0Info.scalar];
            const shift = formatLinearShiftVar(variable, startIndex);
            const genAst = simplifyAstNode(parseExpression(`(${u0Info.scalar.exact}) + (${dInfo.scalar.exact})*${shift}`));
            expr = formatAstExpr(genAst);
            latex = formatAstLatex(genAst);
            generalTermExpr = expr;
            generalTermLatex = latex;
            computeTermNum = (n) => {
                const validN = validateNonNegInt(n, `${op}.term`, 'n');
                if (validN < startIndex) {
                    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, `${op}.term`, `Index n (${validN}) < startIndex (${startIndex}).`);
                }
                return u0Info.num + (validN - startIndex) * dInfo.num;
            };
            computeTermExact = (n) => {
                const validN = validateNonNegInt(n, `${op}.termExact`, 'n');
                if (validN < startIndex) {
                    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, `${op}.termExact`, `Index n (${validN}) < startIndex (${startIndex}).`);
                }
                const k = BigInt(validN - startIndex);
                if (u0Info.rat && dInfo.rat) {
                    const val = ratAdd(u0Info.rat, ratMul({ num: k, den: 1n }, dInfo.rat));
                    return algToExactScalar(algFromRat(val));
                }
                return exactScalarFromNodeEval(genAst, { [variable]: ratParse(validN) }, { [variable]: validN }, computeTermNum(validN));
            };
        }
        else {
            rejectUnknownKeys(spec, ['kind', 'firstTerm', 'ratio'], op);
            mode = 'geometric';
            const u0Info = parseExactNumberInput(spec.firstTerm, op, 'firstTerm');
            const qInfo = parseExactNumberInput(spec.ratio, op, 'ratio');
            initialTerms = [u0Info.scalar];
            const shift = formatLinearShiftVar(variable, startIndex);
            const genAst = simplifyAstNode(parseExpression(`(${u0Info.scalar.exact})*(${qInfo.scalar.exact})^${shift}`));
            expr = formatAstExpr(genAst);
            latex = formatAstLatex(genAst);
            generalTermExpr = expr;
            generalTermLatex = latex;
            computeTermNum = (n) => {
                const validN = validateNonNegInt(n, `${op}.term`, 'n');
                if (validN < startIndex) {
                    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, `${op}.term`, `Index n (${validN}) < startIndex (${startIndex}).`);
                }
                const val = u0Info.num * Math.pow(qInfo.num, validN - startIndex);
                if (!Number.isFinite(val)) {
                    throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, `${op}.term`, `Geometric term u(${validN}) overflowed.`);
                }
                return val;
            };
            computeTermExact = (n) => {
                const validN = validateNonNegInt(n, `${op}.termExact`, 'n');
                if (validN < startIndex) {
                    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, `${op}.termExact`, `Index n (${validN}) < startIndex (${startIndex}).`);
                }
                const k = validN - startIndex;
                if (u0Info.rat && qInfo.rat && k <= 1000) {
                    const val = ratMul(u0Info.rat, ratPow(qInfo.rat, k));
                    if (isRatWithinSize(val))
                        return algToExactScalar(algFromRat(val));
                }
                return algToExactScalar(algFromNumber(computeTermNum(validN)));
            };
        }
    }
    else if (isRecurrenceSpec(spec)) {
        assertPlainObject(spec, op);
        rejectUnknownKeys(spec, ['recurrence', 'initial', 'prevVars', 'variable', 'indexConvention'], op);
        mode = 'recurrence';
        if (!Array.isArray(spec.initial) || spec.initial.length === 0) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Recurrence requires non-empty initial values array.');
        }
        if (spec.initial.length > MAX_RECURRENCE_ORDER) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.LIMIT_EXCEEDED, op, `Recurrence order (${spec.initial.length}) exceeds limit (${MAX_RECURRENCE_ORDER}).`);
        }
        order = spec.initial.length;
        const indexConvention = spec.indexConvention ?? 'prev';
        if (indexConvention !== 'prev' && indexConvention !== 'target') {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, op, `Invalid indexConvention "${String(indexConvention)}".`);
        }
        const parsedInits = spec.initial.map((v, i) => parseExactNumberInput(v, op, `initial[${i}]`));
        initialTerms = parsedInits.map((p) => p.scalar);
        const numCache = parsedInits.map((p) => p.num);
        const ratCache = parsedInits.map((p) => p.rat);
        const exactCache = parsedInits.map((p) => p.scalar);
        if (typeof spec.recurrence === 'function') {
            const recFn = spec.recurrence;
            const ensureOffset = (offset) => {
                enforceLimit(offset, MAX_SEQUENCE_INDEX_SPAN, op, 'index');
                while (numCache.length <= offset) {
                    const m = numCache.length;
                    const prevWindow = Array.from({ length: order }, (_, j) => numCache[m - 1 - j]);
                    const idxArg = indexConvention === 'prev' ? startIndex + m - order : startIndex + m;
                    const nextVal = recFn(prevWindow, idxArg);
                    if (!Number.isFinite(nextVal)) {
                        throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, op, `Recurrence evaluated to non-finite value at index ${startIndex + m}.`);
                    }
                    numCache.push(nextVal);
                    ratCache.push(null);
                    exactCache.push(algToExactScalar(algFromNumber(nextVal)));
                }
            };
            computeTermNum = (n) => {
                const validN = validateNonNegInt(n, `${op}.term`, 'n');
                if (validN < startIndex) {
                    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, `${op}.term`, `Index n (${validN}) < startIndex (${startIndex}).`);
                }
                const offset = validN - startIndex;
                ensureOffset(offset);
                return numCache[offset];
            };
            computeTermExact = (n) => {
                const validN = validateNonNegInt(n, `${op}.termExact`, 'n');
                if (validN < startIndex) {
                    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, `${op}.termExact`, `Index n (${validN}) < startIndex (${startIndex}).`);
                }
                const offset = validN - startIndex;
                ensureOffset(offset);
                return exactCache[offset];
            };
        }
        else if (typeof spec.recurrence === 'string') {
            const recStr = spec.recurrence.trim();
            if (!recStr) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, op, 'Recurrence expression cannot be empty.');
            }
            recurrenceExpr = recStr;
            expr = recStr;
            const recAst = parseExpression(recStr);
            latex = formatAstLatex(recAst);
            const foundVars = extractVariables(recAst);
            const idxVarCand = spec.variable ?? options.variable ?? 'n';
            const idxVar = validateId(idxVarCand, op);
            variable = idxVar;
            // Determine binding from foundVars -> prev index slot (0 = most recent u_{m-1}, ..., order-1 = u_{m-order})
            const varSlotMap = new Map();
            const orderedPrevVarNames = [];
            if (spec.prevVars !== undefined) {
                if (spec.prevVars.length !== order) {
                    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, `prevVars length (${spec.prevVars.length}) must match initial length (${order}).`);
                }
                spec.prevVars.forEach((pv, j) => {
                    const validPv = validateId(pv, op);
                    varSlotMap.set(validPv, j);
                    orderedPrevVarNames.push(validPv);
                });
            }
            else if (order === 1) {
                const aliases = ['u', 'prev', 'u1', 'u_n', 'un'];
                const usedAlias = foundVars.find((v) => v !== idxVar);
                if (usedAlias && !aliases.includes(usedAlias)) {
                    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, `Unrecognized recurrence variable "${usedAlias}". Use "u", "prev", "u1", or specify prevVars.`);
                }
                const primary = usedAlias ?? 'u';
                for (const a of aliases)
                    varSlotMap.set(a, 0);
                orderedPrevVarNames.push(primary);
            }
            else {
                for (let j = 0; j < order; j += 1) {
                    const vName = `u${j + 1}`;
                    varSlotMap.set(vName, j);
                    orderedPrevVarNames.push(vName);
                }
            }
            const hasIdxVar = foundVars.includes(idxVar) && !varSlotMap.has(idxVar);
            for (const fv of foundVars) {
                if (!varSlotMap.has(fv) && fv !== idxVar) {
                    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, `Unexpected variable "${fv}" in order-${order} recurrence "${recStr}".`);
                }
            }
            const closed = trySolveLinearRecurrenceClosedForm(recAst, orderedPrevVarNames, hasIdxVar ? idxVar : null, parsedInits.map((p) => p.rat), startIndex);
            if (closed) {
                generalTermExpr = closed.expr;
                generalTermLatex = closed.latex;
            }
            const compiledRec = compileExpression(recStr);
            const ensureOffset = (offset) => {
                enforceLimit(offset, MAX_SEQUENCE_INDEX_SPAN, op, 'index');
                while (numCache.length <= offset) {
                    const m = numCache.length;
                    const idxArg = indexConvention === 'prev' ? startIndex + m - order : startIndex + m;
                    const numBindings = { [idxVar]: idxArg };
                    const ratBindings = { [idxVar]: ratParse(idxArg) };
                    let allRats = true;
                    for (const [vName, slot] of varSlotMap.entries()) {
                        numBindings[vName] = numCache[m - 1 - slot];
                        const rVal = ratCache[m - 1 - slot] ?? null;
                        if (rVal)
                            ratBindings[vName] = rVal;
                        else
                            allRats = false;
                    }
                    const nextNum = compiledRec(numBindings);
                    if (!Number.isFinite(nextNum)) {
                        throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, op, `Recurrence evaluated to non-finite value at index ${startIndex + m}.`);
                    }
                    const nextRat = allRats ? evaluateAstExactAtRat(recAst, ratBindings) : null;
                    numCache.push(nextNum);
                    ratCache.push(nextRat);
                    exactCache.push(nextRat
                        ? algToExactScalar(algFromRat(nextRat))
                        : algToExactScalar(algFromNumber(nextNum)));
                }
            };
            computeTermNum = (n) => {
                const validN = validateNonNegInt(n, `${op}.term`, 'n');
                if (validN < startIndex) {
                    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, `${op}.term`, `Index n (${validN}) < startIndex (${startIndex}).`);
                }
                const offset = validN - startIndex;
                ensureOffset(offset);
                return numCache[offset];
            };
            computeTermExact = (n) => {
                const validN = validateNonNegInt(n, `${op}.termExact`, 'n');
                if (validN < startIndex) {
                    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, `${op}.termExact`, `Index n (${validN}) < startIndex (${startIndex}).`);
                }
                const offset = validN - startIndex;
                ensureOffset(offset);
                return exactCache[offset];
            };
        }
        else {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Recurrence must be a string expression or callback function.');
        }
    }
    else {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Sequence spec must be an expression string, callback function, recurrence spec, or progression spec.');
    }
    const termsImpl = (count, fromIndex = startIndex) => {
        const validCount = validateNonNegInt(count, `${op}.terms`, 'count');
        enforceLimit(validCount, MAX_SEQUENCE_INDEX_SPAN, `${op}.terms`, 'count');
        const validFrom = validateNonNegInt(fromIndex, `${op}.terms`, 'fromIndex');
        if (validFrom < startIndex) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, `${op}.terms`, `fromIndex (${validFrom}) < startIndex (${startIndex}).`);
        }
        const out = [];
        for (let i = 0; i < validCount; i += 1) {
            out.push(computeTermNum(validFrom + i));
        }
        return deepFreeze(out);
    };
    const termsExactImpl = (count, fromIndex = startIndex) => {
        const validCount = validateNonNegInt(count, `${op}.termsExact`, 'count');
        enforceLimit(validCount, MAX_SEQUENCE_INDEX_SPAN, `${op}.termsExact`, 'count');
        const validFrom = validateNonNegInt(fromIndex, `${op}.termsExact`, 'fromIndex');
        if (validFrom < startIndex) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, `${op}.termsExact`, `fromIndex (${validFrom}) < startIndex (${startIndex}).`);
        }
        const out = [];
        for (let i = 0; i < validCount; i += 1) {
            out.push(computeTermExact(validFrom + i));
        }
        return deepFreeze(out);
    };
    const partialSumExactImpl = (count, fromIndex = startIndex) => {
        const validCount = validateNonNegInt(count, `${op}.partialSumExact`, 'count');
        enforceLimit(validCount, MAX_SEQUENCE_INDEX_SPAN, `${op}.partialSumExact`, 'count');
        const validFrom = validateNonNegInt(fromIndex, `${op}.partialSumExact`, 'fromIndex');
        if (validFrom < startIndex) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, `${op}.partialSumExact`, `fromIndex (${validFrom}) < startIndex (${startIndex}).`);
        }
        if (validCount === 0)
            return algToExactScalar(algFromRat(RAT_ZERO));
        const list = termsExactImpl(validCount, validFrom);
        let ratSum = RAT_ZERO;
        const nums = [];
        for (const s of list) {
            nums.push(s.value);
            if (ratSum !== null && s.rat !== null && isRatWithinSize(ratSum) && isRatWithinSize(s.rat)) {
                ratSum = ratAdd(ratSum, s.rat);
            }
            else {
                ratSum = null;
            }
        }
        if (ratSum !== null && isRatWithinSize(ratSum)) {
            return algToExactScalar(algFromRat(ratSum));
        }
        return algToExactScalar(algFromNumber(kahanSum(nums)));
    };
    const partialSumImpl = (count, fromIndex = startIndex) => {
        const validCount = validateNonNegInt(count, `${op}.partialSum`, 'count');
        enforceLimit(validCount, MAX_SEQUENCE_INDEX_SPAN, `${op}.partialSum`, 'count');
        const validFrom = validateNonNegInt(fromIndex, `${op}.partialSum`, 'fromIndex');
        if (validFrom < startIndex) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, `${op}.partialSum`, `fromIndex (${validFrom}) < startIndex (${startIndex}).`);
        }
        if (validCount === 0)
            return 0;
        return kahanSum(termsImpl(validCount, validFrom));
    };
    const entity = deepFreeze({
        kind: 'sequence',
        id,
        mode,
        variable,
        startIndex,
        order,
        expr,
        latex,
        recurrenceExpr,
        generalTermExpr,
        generalTermLatex,
        initialTerms,
        evaluate: computeTermNum,
        term: computeTermNum,
        termExact: computeTermExact,
        terms: termsImpl,
        termsExact: termsExactImpl,
        partialSum: partialSumImpl,
        partialSumExact: partialSumExactImpl,
        meta: options.meta,
    });
    if (options.id !== undefined) {
        return ctx.register(entity);
    }
    return entity;
}
// ============================================================================
// STT 46: Symbolic & Numeric Sequence Analysis (Monotonicity, Boundedness, Type)
// ============================================================================
function trySymbolicRationalDiffMonotonicity(exprStr, varName, startIndex) {
    try {
        const ast = parseExpression(exprStr);
        const rp = toRationalPoly(ast, varName, 'computeSequenceAnalysis');
        // Check if denominator has any real roots >= startIndex
        const denRoots = solvePolyCoeffsExact(rp.den, 'computeSequenceAnalysis');
        if (denRoots.algSolutions.some((r) => algValue(r) >= startIndex - 1e-9)) {
            return null;
        }
        // Asymptotic degree comparison for rational u(n) = P(n)/Q(n)
        const degP = rp.num.length - 1;
        const degQ = rp.den.length - 1;
        const leadP = rp.num[degP] ?? RAT_ZERO;
        const leadQ = rp.den[degQ] ?? RAT_ONE;
        const leadSign = ratCompare(ratDiv(leadP, leadQ), RAT_ZERO);
        let boundedAbove = null;
        let boundedBelow = null;
        let upperLimit = null;
        if (degP < degQ) {
            boundedAbove = true;
            boundedBelow = true;
            upperLimit = algToExactScalar(algFromRat(RAT_ZERO));
        }
        else if (degP === degQ) {
            boundedAbove = true;
            boundedBelow = true;
            upperLimit = algToExactScalar(algFromRat(ratDiv(leadP, leadQ)));
        }
        else {
            // Unbounded in sign of leadSign
            if (leadSign > 0) {
                boundedBelow = true;
                boundedAbove = false;
            }
            else if (leadSign < 0) {
                boundedAbove = true;
                boundedBelow = false;
            }
        }
        // Build difference D(n) = u(n+1) - u(n)
        const nPlusOne = {
            kind: 'binary',
            op: '+',
            left: { kind: 'ident', name: varName },
            right: { kind: 'number', value: 1 },
        };
        const nextAst = substituteAstVar(ast, varName, nPlusOne);
        const diffAst = simplifyAstNode({ kind: 'binary', op: '-', left: nextAst, right: ast });
        const diffRp = toRationalPoly(diffAst, varName, 'computeSequenceAnalysis');
        const numRoots = solvePolyCoeffsExact(diffRp.num, 'computeSequenceAnalysis');
        const denDiffRoots = solvePolyCoeffsExact(diffRp.den, 'computeSequenceAnalysis');
        const hasNumRootOnTail = numRoots.algSolutions.some((r) => algValue(r) > startIndex - 1e-9);
        const hasDenRootOnTail = denDiffRoots.algSolutions.some((r) => algValue(r) >= startIndex - 1e-9);
        if (!hasNumRootOnTail && !hasDenRootOnTail) {
            if (diffRp.num.length === 0 || (diffRp.num.length === 1 && ratEquals(diffRp.num[0], RAT_ZERO))) {
                return {
                    monotonicity: 'constant',
                    upperLimit,
                    lowerFromTail: true,
                    boundedAbove: true,
                    boundedBelow: true,
                };
            }
            // Sample D(startIndex) to determine strict sign everywhere for n >= startIndex
            const sampleDiff = evaluateAst(diffAst, { [varName]: startIndex });
            if (Number.isFinite(sampleDiff) && Math.abs(sampleDiff) > 1e-12) {
                return {
                    monotonicity: sampleDiff > 0 ? 'strictly-increasing' : 'strictly-decreasing',
                    upperLimit,
                    lowerFromTail: true,
                    boundedAbove,
                    boundedBelow,
                };
            }
        }
        return {
            monotonicity: 'non-monotonic', // fall back to sample classification if sign switches
            upperLimit,
            lowerFromTail: false,
            boundedAbove,
            boundedBelow,
        };
    }
    catch (err) {
        if (err instanceof NonAlgebraicSignal)
            return null;
        return null;
    }
}
/**
 * Analyze a sequence for terms, partial sums, finite differences/ratios,
 * arithmetic/geometric classification, closed form, monotonicity, and boundedness.
 */
function isSequenceEntity(target) {
    return typeof target === 'object' && target !== null && 'kind' in target && target.kind === 'sequence';
}
export function computeSequenceAnalysis(target, options = {}) {
    const op = 'computeSequenceAnalysis';
    assertPlainObject(options, op);
    rejectUnknownKeys(options, ['variable', 'startIndex', 'sampleCount', 'checkCount', 'signal'], op);
    checkAborted(options.signal, op);
    const sampleCount = options.sampleCount !== undefined ? validatePosInt(options.sampleCount, op, 'sampleCount') : 10;
    enforceLimit(sampleCount, 1000, op, 'sampleCount');
    const checkCount = options.checkCount !== undefined ? validatePosInt(options.checkCount, op, 'checkCount') : 64;
    enforceLimit(checkCount, 2000, op, 'checkCount');
    const seq = isSequenceEntity(target)
        ? target
        : createSequence(target, {
            ...(options.variable !== undefined ? { variable: options.variable } : {}),
            ...(options.startIndex !== undefined ? { startIndex: options.startIndex } : {}),
        });
    const totalEvalCount = Math.max(sampleCount, checkCount, 3);
    const exactAll = seq.termsExact(totalEvalCount, seq.startIndex);
    const firstTerms = exactAll.slice(0, sampleCount);
    checkAborted(options.signal, op);
    // Partial sums & diffs/ratios on firstTerms
    const partialSums = [];
    let runningRat = RAT_ZERO;
    const runningNums = [];
    for (const s of firstTerms) {
        runningNums.push(s.value);
        if (runningRat !== null && s.rat !== null && isRatWithinSize(runningRat) && isRatWithinSize(s.rat)) {
            runningRat = ratAdd(runningRat, s.rat);
            partialSums.push(algToExactScalar(algFromRat(runningRat)));
        }
        else {
            runningRat = null;
            partialSums.push(algToExactScalar(algFromNumber(kahanSum(runningNums))));
        }
    }
    const firstDifferences = [];
    const consecutiveRatios = [];
    for (let i = 0; i < firstTerms.length - 1; i += 1) {
        const a = firstTerms[i];
        const b = firstTerms[i + 1];
        if (a.rat && b.rat && isRatWithinSize(a.rat) && isRatWithinSize(b.rat)) {
            firstDifferences.push(algToExactScalar(algFromRat(ratSub(b.rat, a.rat))));
            if (a.rat.num === 0n)
                consecutiveRatios.push(null);
            else
                consecutiveRatios.push(algToExactScalar(algFromRat(ratDiv(b.rat, a.rat))));
        }
        else {
            firstDifferences.push(algToExactScalar(algFromNumber(b.value - a.value)));
            if (Math.abs(a.value) <= 1e-12)
                consecutiveRatios.push(null);
            else
                consecutiveRatios.push(algToExactScalar(algFromNumber(b.value / a.value)));
        }
    }
    // Classify AP / GP across full evaluated window (exactAll)
    let isArithmetic = seq.mode === 'arithmetic';
    let arithmeticDiff = null;
    let isGeometric = seq.mode === 'geometric';
    let geometricRatio = null;
    if (exactAll.length >= 3) {
        // Check AP on exactAll
        const d0Rat = exactAll[0].rat && exactAll[1].rat ? ratSub(exactAll[1].rat, exactAll[0].rat) : null;
        const d0Val = exactAll[1].value - exactAll[0].value;
        let apMatch = true;
        for (let i = 1; i < exactAll.length - 1; i += 1) {
            const a = exactAll[i];
            const b = exactAll[i + 1];
            if (d0Rat && a.rat && b.rat) {
                if (!ratEquals(ratSub(b.rat, a.rat), d0Rat)) {
                    apMatch = false;
                    break;
                }
            }
            else {
                const scale = Math.max(1, Math.abs(a.value), Math.abs(b.value));
                if (Math.abs(b.value - a.value - d0Val) > 1e-8 * scale) {
                    apMatch = false;
                    break;
                }
            }
        }
        if (apMatch) {
            isArithmetic = true;
            arithmeticDiff = d0Rat ? algToExactScalar(algFromRat(d0Rat)) : algToExactScalar(algFromNumber(d0Val));
        }
        else {
            isArithmetic = false;
        }
        // Check GP on exactAll
        const u0 = exactAll[0];
        const u1 = exactAll[1];
        if (Math.abs(u0.value) > 1e-12) {
            const q0Rat = u0.rat && u1.rat ? ratDiv(u1.rat, u0.rat) : null;
            const q0Val = u1.value / u0.value;
            let gpMatch = true;
            for (let i = 1; i < exactAll.length - 1; i += 1) {
                const a = exactAll[i];
                const b = exactAll[i + 1];
                if (q0Rat && a.rat && b.rat && isRatWithinSize(a.rat) && isRatWithinSize(b.rat)) {
                    if (a.rat.num === 0n) {
                        if (q0Rat.num !== 0n || b.rat.num !== 0n) {
                            gpMatch = false;
                            break;
                        }
                    }
                    else if (!ratEquals(ratDiv(b.rat, a.rat), q0Rat)) {
                        gpMatch = false;
                        break;
                    }
                }
                else if (Math.abs(a.value) <= 1e-250) {
                    if (Math.abs(b.value) > 1e-250) {
                        gpMatch = false;
                        break;
                    }
                }
                else {
                    const scale = Math.max(1, Math.abs(q0Val));
                    if (Math.abs(b.value / a.value - q0Val) > 1e-8 * scale) {
                        gpMatch = false;
                        break;
                    }
                }
            }
            if (gpMatch) {
                isGeometric = true;
                geometricRatio = q0Rat ? algToExactScalar(algFromRat(q0Rat)) : algToExactScalar(algFromNumber(q0Val));
            }
            else {
                isGeometric = false;
            }
        }
        else {
            const allZero = exactAll.every((s) => Math.abs(s.value) <= 1e-12);
            if (allZero) {
                isGeometric = true;
                geometricRatio = algToExactScalar(algFromRat(RAT_ZERO));
            }
            else {
                isGeometric = false;
            }
        }
    }
    // Monotonicity classification from numeric/exact window
    let allEq = true;
    let allLt = true;
    let allLe = true;
    let allGt = true;
    let allGe = true;
    let signAlternations = 0;
    for (let i = 0; i < exactAll.length - 1; i += 1) {
        const a = exactAll[i];
        const b = exactAll[i + 1];
        let cmp;
        if (a.rat && b.rat && isRatWithinSize(a.rat) && isRatWithinSize(b.rat)) {
            cmp = ratCompare(a.rat, b.rat);
        }
        else {
            const diff = b.value - a.value;
            const scale = Math.max(1, Math.abs(a.value), Math.abs(b.value));
            cmp = Math.abs(diff) <= 1e-11 * scale ? 0 : diff > 0 ? -1 : 1;
        }
        if (cmp !== 0)
            allEq = false;
        if (cmp !== -1)
            allLt = false; // u_i < u_{i+1}
        if (cmp === 1)
            allLe = false; // u_i <= u_{i+1}
        if (cmp !== 1)
            allGt = false; // u_i > u_{i+1}
        if (cmp === -1)
            allGe = false; // u_i >= u_{i+1}
        if (i >= 1) {
            const dPrev = exactAll[i].value - exactAll[i - 1].value;
            const dCur = exactAll[i + 1].value - exactAll[i].value;
            if (dPrev * dCur < -1e-16)
                signAlternations += 1;
        }
    }
    let monotonicity = allEq
        ? 'constant'
        : allLt
            ? 'strictly-increasing'
            : allLe
                ? 'increasing'
                : allGt
                    ? 'strictly-decreasing'
                    : allGe
                        ? 'decreasing'
                        : signAlternations >= Math.max(2, Math.floor((exactAll.length - 2) * 0.6))
                            ? 'alternating'
                            : 'non-monotonic';
    let monotonicityProof = 'numeric';
    let boundednessProof = 'numeric';
    let boundedBelow = true;
    let boundedAbove = true;
    let lowerBound = null;
    let upperBound = null;
    // Symbolic override for AP / GP / Rational AST
    const symExpr = seq.generalTermExpr ?? seq.expr;
    if (isArithmetic && arithmeticDiff) {
        monotonicityProof = 'symbolic';
        boundednessProof = 'symbolic';
        const d = arithmeticDiff.value;
        if (Math.abs(d) <= 1e-12) {
            monotonicity = 'constant';
            boundedBelow = true;
            boundedAbove = true;
            lowerBound = exactAll[0];
            upperBound = exactAll[0];
        }
        else if (d > 0) {
            monotonicity = 'strictly-increasing';
            boundedBelow = true;
            boundedAbove = false;
            lowerBound = exactAll[0];
            upperBound = null;
        }
        else {
            monotonicity = 'strictly-decreasing';
            boundedBelow = false;
            boundedAbove = true;
            lowerBound = null;
            upperBound = exactAll[0];
        }
    }
    else if (isGeometric && geometricRatio) {
        monotonicityProof = 'symbolic';
        boundednessProof = 'symbolic';
        const u0 = exactAll[0];
        const q = geometricRatio.value;
        if (Math.abs(u0.value) <= 1e-12 || Math.abs(q - 1) <= 1e-12) {
            monotonicity = 'constant';
            lowerBound = u0;
            upperBound = u0;
        }
        else if (Math.abs(q) <= 1e-12) {
            monotonicity = u0.value > 0 ? 'decreasing' : 'increasing';
            lowerBound = u0.value > 0 ? algToExactScalar(algFromRat(RAT_ZERO)) : u0;
            upperBound = u0.value > 0 ? u0 : algToExactScalar(algFromRat(RAT_ZERO));
        }
        else if (q > 1) {
            monotonicity = u0.value > 0 ? 'strictly-increasing' : 'strictly-decreasing';
            boundedBelow = u0.value > 0;
            boundedAbove = u0.value < 0;
            lowerBound = u0.value > 0 ? u0 : null;
            upperBound = u0.value < 0 ? u0 : null;
        }
        else if (q > 0 && q < 1) {
            monotonicity = u0.value > 0 ? 'strictly-decreasing' : 'strictly-increasing';
            boundedBelow = true;
            boundedAbove = true;
            lowerBound = u0.value > 0 ? algToExactScalar(algFromRat(RAT_ZERO)) : u0;
            upperBound = u0.value > 0 ? u0 : algToExactScalar(algFromRat(RAT_ZERO));
        }
        else if (q >= -1 && q < 0) {
            monotonicity = 'alternating';
            boundedBelow = true;
            boundedAbove = true;
            const u1 = exactAll[1];
            lowerBound = u0.value < u1.value ? u0 : u1;
            upperBound = u0.value > u1.value ? u0 : u1;
        }
        else {
            // q < -1
            monotonicity = 'alternating';
            boundedBelow = false;
            boundedAbove = false;
            lowerBound = null;
            upperBound = null;
        }
    }
    else if (symExpr && seq.mode !== 'recurrence') {
        const ratSym = trySymbolicRationalDiffMonotonicity(symExpr, seq.variable, seq.startIndex);
        if (ratSym) {
            if (ratSym.lowerFromTail) {
                monotonicity = ratSym.monotonicity;
                monotonicityProof = 'symbolic';
            }
            if (ratSym.boundedAbove !== null && ratSym.boundedBelow !== null) {
                boundedAbove = ratSym.boundedAbove;
                boundedBelow = ratSym.boundedBelow;
                boundednessProof = 'symbolic';
                if (ratSym.lowerFromTail && ratSym.upperLimit !== null) {
                    if (ratSym.monotonicity === 'strictly-increasing') {
                        lowerBound = exactAll[0];
                        upperBound = ratSym.upperLimit;
                    }
                    else if (ratSym.monotonicity === 'strictly-decreasing') {
                        lowerBound = ratSym.upperLimit;
                        upperBound = exactAll[0];
                    }
                    else {
                        lowerBound = exactAll[0];
                        upperBound = exactAll[0];
                    }
                }
            }
        }
    }
    // Fallback / refine numeric bounds if still unassigned or numeric
    if (boundednessProof === 'numeric') {
        // Also probe far indices for explicit sequences to detect unboundedness cleanly
        const extraVals = exactAll.map((s) => s.value);
        if (seq.mode === 'explicit') {
            for (const farN of [seq.startIndex + 200, seq.startIndex + 500, seq.startIndex + 1000]) {
                try {
                    extraVals.push(seq.term(farN));
                }
                catch {
                    // ignore overflow/domain issue on far probe
                }
            }
        }
        let minTerm = exactAll[0];
        let maxTerm = exactAll[0];
        for (const s of exactAll) {
            if (s.value < minTerm.value)
                minTerm = s;
            if (s.value > maxTerm.value)
                maxTerm = s;
        }
        const minAll = Math.min(...extraVals);
        const maxAll = Math.max(...extraVals);
        const spanSample = Math.max(1e-9, maxTerm.value - minTerm.value);
        const tailLowGrowth = extraVals.slice(exactAll.length).some((v) => v < minTerm.value - spanSample * 1.5);
        const tailHighGrowth = extraVals.slice(exactAll.length).some((v) => v > maxTerm.value + spanSample * 1.5);
        // Check monotonic late growth over last quarter of exactAll
        const lastStart = Math.max(1, Math.floor(exactAll.length * 0.75));
        const tailMin = Math.min(...exactAll.slice(lastStart).map((s) => s.value));
        const tailMax = Math.max(...exactAll.slice(lastStart).map((s) => s.value));
        const midMax = Math.max(...exactAll.slice(0, lastStart).map((s) => s.value));
        const midMin = Math.min(...exactAll.slice(0, lastStart).map((s) => s.value));
        if (tailHighGrowth || (monotonicity === 'strictly-increasing' && tailMax > midMax * 1.8 && tailMax > 50)) {
            boundedAbove = false;
            upperBound = null;
        }
        else if (allAllCloseZeroOrBounded(extraVals, maxAll)) {
            boundedAbove = true;
            upperBound = maxAll > maxTerm.value ? algToExactScalar(algFromNumber(maxAll)) : maxTerm;
        }
        if (tailLowGrowth || (monotonicity === 'strictly-decreasing' && tailMin < midMin * 1.8 && tailMin < -50)) {
            boundedBelow = false;
            lowerBound = null;
        }
        else if (allAllCloseZeroOrBounded(extraVals, minAll)) {
            boundedBelow = true;
            lowerBound = minAll < minTerm.value ? algToExactScalar(algFromNumber(minAll)) : minTerm;
        }
    }
    else if (boundedBelow && lowerBound === null) {
        let minTerm = exactAll[0];
        for (const s of exactAll) {
            if (s.value < minTerm.value)
                minTerm = s;
        }
        lowerBound = minTerm;
    }
    else if (boundedAbove && upperBound === null) {
        let maxTerm = exactAll[0];
        for (const s of exactAll) {
            if (s.value > maxTerm.value)
                maxTerm = s;
        }
        upperBound = maxTerm;
    }
    const isStrictlyIncreasing = monotonicity === 'strictly-increasing';
    const isStrictlyDecreasing = monotonicity === 'strictly-decreasing';
    const isIncreasing = isStrictlyIncreasing || monotonicity === 'increasing' || monotonicity === 'constant';
    const isDecreasing = isStrictlyDecreasing || monotonicity === 'decreasing' || monotonicity === 'constant';
    const isMonotonic = isIncreasing || isDecreasing;
    const isBounded = boundedBelow && boundedAbove;
    let convergenceHint = 'unknown';
    if (monotonicity === 'constant') {
        convergenceHint = 'convergent';
    }
    else if (isBounded && isMonotonic) {
        convergenceHint = 'convergent';
    }
    else if (!boundedAbove && isIncreasing) {
        convergenceHint = 'divergent-pos-inf';
    }
    else if (!boundedBelow && isDecreasing) {
        convergenceHint = 'divergent-neg-inf';
    }
    else if (monotonicity === 'alternating') {
        const tailAbs1 = Math.abs(exactAll[exactAll.length - 1].value);
        const tailAbsMid = Math.abs(exactAll[Math.floor(exactAll.length / 2)].value);
        convergenceHint = isBounded && tailAbs1 < tailAbsMid * 0.6 && tailAbs1 < 0.25 ? 'convergent' : 'oscillating';
    }
    else if (isBounded) {
        convergenceHint = 'convergent';
    }
    return deepFreeze({
        kind: 'sequence-analysis',
        mode: seq.mode,
        startIndex: seq.startIndex,
        order: seq.order,
        expr: seq.expr,
        latex: seq.latex,
        closedFormExpr: seq.generalTermExpr,
        closedFormLatex: seq.generalTermLatex,
        firstTerms,
        partialSums,
        firstDifferences,
        consecutiveRatios,
        monotonicity,
        isIncreasing,
        isStrictlyIncreasing,
        isDecreasing,
        isStrictlyDecreasing,
        isMonotonic,
        monotonicityProof,
        boundedBelow,
        boundedAbove,
        isBounded,
        lowerBound,
        upperBound,
        boundednessProof,
        isArithmetic,
        arithmeticDiff,
        isGeometric,
        geometricRatio,
        convergenceHint,
    });
}
function allAllCloseZeroOrBounded(vals, _bound) {
    return vals.every((v) => Number.isFinite(v));
}
// ============================================================================
// STT 47 & 48: Grade 11 Arithmetic & Geometric Progression Solver
// ============================================================================
function exactIntegerRoot(n, p) {
    if (p === 1)
        return n;
    if (n < 0n) {
        if (p % 2 === 0)
            return null;
        const pos = exactIntegerRoot(-n, p);
        return pos === null ? null : -pos;
    }
    if (n === 0n)
        return 0n;
    if (n === 1n)
        return 1n;
    // Binary search on [1, n]
    let lo = 1n;
    let hi = n;
    const e = BigInt(p);
    while (lo <= hi) {
        const mid = (lo + hi) >> 1n;
        const pow = mid ** e;
        if (pow === n)
            return mid;
        if (pow < n)
            lo = mid + 1n;
        else
            hi = mid - 1n;
    }
    return null;
}
function solveExactNthRoots(rhs, degree, op) {
    if (degree < 1) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Root degree must be >= 1.');
    }
    if (degree === 1)
        return [rhs];
    const val = algValue(rhs);
    if (degree % 2 === 0 && val < -1e-11)
        return [];
    if (Math.abs(val) <= 1e-12)
        return [algFromRat(RAT_ZERO)];
    if (rhs.kind === 'rat') {
        const numRoot = exactIntegerRoot(rhs.r.num, degree);
        const denRoot = exactIntegerRoot(rhs.r.den, degree);
        if (numRoot !== null && denRoot !== null) {
            const pos = algFromRat(ratNormalize(numRoot, denRoot));
            return degree % 2 === 0 ? [pos, algNeg(pos)] : [pos];
        }
        if (degree === 2 && rhs.r.num > 0n) {
            // Exact quadratic surd sqrt(num/den) = sqrt(num*den)/den
            const rad = rhs.r.num * rhs.r.den;
            // Simplify square factors
            let outer = 1n;
            let inner = rad;
            for (let f = 2n; f * f <= inner && f <= 10000n; f += 1n) {
                const f2 = f * f;
                while (inner % f2 === 0n) {
                    outer *= f;
                    inner /= f2;
                }
            }
            const pos = algFromQuad(RAT_ZERO, ratNormalize(outer, rhs.r.den), inner);
            return [pos, algNeg(pos)];
        }
    }
    const absRoot = Math.pow(Math.abs(val), 1 / degree);
    if (degree % 2 === 0) {
        return [algFromNumber(absRoot), algFromNumber(-absRoot)];
    }
    return [algFromNumber(val < 0 ? -absRoot : absRoot)];
}
function algPowExact(base, exp) {
    if (exp === 0)
        return algFromRat(RAT_ONE);
    if (base.kind === 'rat') {
        return algFromRat(ratPow(base.r, exp));
    }
    let acc = algFromRat(RAT_ONE);
    const absExp = Math.abs(exp);
    if (absExp <= 24) {
        for (let i = 0; i < absExp; i += 1) {
            acc = acc ? algMul(acc, base) : null;
            if (!acc)
                break;
        }
        if (acc) {
            if (exp < 0) {
                const inv = algDiv(algFromRat(RAT_ONE), acc);
                if (inv)
                    return inv;
            }
            else {
                return acc;
            }
        }
    }
    return algFromNumber(Math.pow(algValue(base), exp));
}
function algGeometricSum(u1, q, count) {
    if (count <= 0)
        return algFromRat(RAT_ZERO);
    if (u1.kind === 'rat' && q.kind === 'rat') {
        if (ratEquals(q.r, RAT_ONE)) {
            return algFromRat(ratMul(u1.r, { num: BigInt(count), den: 1n }));
        }
        const qPow = ratPow(q.r, count);
        const num = ratMul(u1.r, ratSub(RAT_ONE, qPow));
        const den = ratSub(RAT_ONE, q.r);
        return algFromRat(ratDiv(num, den));
    }
    if (Math.abs(algValue(q) - 1) <= 1e-12) {
        return algMul(u1, algFromRat({ num: BigInt(count), den: 1n })) ?? algFromNumber(count * algValue(u1));
    }
    const qPow = algPowExact(q, count);
    const oneMinusQPow = algSub(algFromRat(RAT_ONE), qPow);
    const oneMinusQ = algSub(algFromRat(RAT_ONE), q);
    if (oneMinusQPow && oneMinusQ && Math.abs(algValue(oneMinusQ)) > 1e-12) {
        const frac = algDiv(oneMinusQPow, oneMinusQ);
        const res = frac ? algMul(u1, frac) : null;
        if (res)
            return res;
    }
    const qv = algValue(q);
    return algFromNumber(algValue(u1) * ((1 - Math.pow(qv, count)) / (1 - qv)));
}
function buildProgressionBranch(type, u1Alg, stepAlg, startIndex, count, targetN, op) {
    const u1Scalar = algToExactScalar(u1Alg);
    const stepScalar = algToExactScalar(stepAlg);
    const shiftStr = startIndex === 1 ? '(n - 1)' : `(n - ${startIndex})`;
    let generalTermExpr;
    let generalTermLatex;
    let sumFormulaExpr;
    let sumFormulaLatex;
    if (type === 'arithmetic') {
        const rawTerm = `(${u1Scalar.exact}) + (${stepScalar.exact})*${shiftStr}`;
        const termAst = combineLikeAdditiveTerms(simplifyAstNode(parseExpression(rawTerm)));
        generalTermExpr = formatAstExpr(termAst);
        generalTermLatex = formatAstLatex(termAst);
        sumFormulaExpr = `n/2*(2*(${u1Scalar.exact}) + (n - 1)*(${stepScalar.exact}))`;
        sumFormulaLatex = `\\frac{n}{2}\\left(2\\left(${u1Scalar.latex}\\right) + (n - 1)\\left(${stepScalar.latex}\\right)\\right)`;
    }
    else {
        const powPart = startIndex === 1 ? `(${stepScalar.exact})^(n - 1)` : `(${stepScalar.exact})^(n - ${startIndex})`;
        const powLatex = startIndex === 1 ? `\\left(${stepScalar.latex}\\right)^{n - 1}` : `\\left(${stepScalar.latex}\\right)^{n - ${startIndex}}`;
        generalTermExpr = `(${u1Scalar.exact})*${powPart}`;
        generalTermLatex = `\\left(${u1Scalar.latex}\\right)\\cdot ${powLatex}`;
        if (Math.abs(stepScalar.value - 1) <= 1e-12) {
            sumFormulaExpr = `n*(${u1Scalar.exact})`;
            sumFormulaLatex = `n\\left(${u1Scalar.latex}\\right)`;
        }
        else {
            sumFormulaExpr = `(${u1Scalar.exact})*(1 - (${stepScalar.exact})^n)/(1 - (${stepScalar.exact}))`;
            sumFormulaLatex = `\\left(${u1Scalar.latex}\\right)\\frac{1 - \\left(${stepScalar.latex}\\right)^{n}}{1 - \\left(${stepScalar.latex}\\right)}`;
        }
    }
    const termExactFn = (n) => {
        const validN = validateNonNegInt(n, `${op}.termExact`, 'n');
        if (validN < startIndex) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, `${op}.termExact`, `n (${validN}) < startIndex (${startIndex}).`);
        }
        const offset = validN - startIndex;
        if (type === 'arithmetic') {
            const kAlg = algFromRat({ num: BigInt(offset), den: 1n });
            const kd = algMul(kAlg, stepAlg);
            const sum = kd ? algAdd(u1Alg, kd) : null;
            return sum ? algToExactScalar(sum) : algToExactScalar(algFromNumber(u1Scalar.value + offset * stepScalar.value));
        }
        const pAlg = algPowExact(stepAlg, offset);
        const prod = algMul(u1Alg, pAlg);
        return prod ? algToExactScalar(prod) : algToExactScalar(algFromNumber(u1Scalar.value * Math.pow(stepScalar.value, offset)));
    };
    const termFn = (n) => termExactFn(n).value;
    const sumExactFn = (nCount) => {
        const validN = validateNonNegInt(nCount, `${op}.sumExact`, 'n');
        if (validN === 0)
            return algToExactScalar(algFromRat(RAT_ZERO));
        if (type === 'arithmetic') {
            const nRat = { num: BigInt(validN), den: 1n };
            const twoU1 = algMul(algFromRat({ num: 2n, den: 1n }), u1Alg);
            const nMinus1D = algMul(algFromRat({ num: BigInt(validN - 1), den: 1n }), stepAlg);
            const inner = twoU1 && nMinus1D ? algAdd(twoU1, nMinus1D) : null;
            const halfN = algFromRat(ratDiv(nRat, { num: 2n, den: 1n }));
            const prod = inner ? algMul(halfN, inner) : null;
            return prod
                ? algToExactScalar(prod)
                : algToExactScalar(algFromNumber((validN / 2) * (2 * u1Scalar.value + (validN - 1) * stepScalar.value)));
        }
        return algToExactScalar(algGeometricSum(u1Alg, stepAlg, validN));
    };
    const sumFn = (nCount) => sumExactFn(nCount).value;
    const firstTerms = [];
    const partialSums = [];
    for (let i = 0; i < count; i += 1) {
        firstTerms.push(termExactFn(startIndex + i));
        partialSums.push(sumExactFn(i + 1));
    }
    const termAtN = targetN !== undefined ? termExactFn(targetN) : null;
    const sumAtN = targetN !== undefined ? sumExactFn(targetN - startIndex + 1) : null;
    let isInfiniteConvergent = false;
    let infiniteSum = null;
    if (type === 'geometric' && Math.abs(stepScalar.value) < 1 - 1e-12) {
        isInfiniteConvergent = true;
        const denom = algSub(algFromRat(RAT_ONE), stepAlg);
        const infAlg = denom ? algDiv(u1Alg, denom) : null;
        infiniteSum = infAlg
            ? algToExactScalar(infAlg)
            : algToExactScalar(algFromNumber(u1Scalar.value / (1 - stepScalar.value)));
    }
    else if (type === 'arithmetic' && Math.abs(u1Scalar.value) <= 1e-12 && Math.abs(stepScalar.value) <= 1e-12) {
        isInfiniteConvergent = true;
        infiniteSum = algToExactScalar(algFromRat(RAT_ZERO));
    }
    return deepFreeze({
        u1: u1Scalar,
        step: stepScalar,
        generalTermExpr,
        generalTermLatex,
        sumFormulaExpr,
        sumFormulaLatex,
        termAtN,
        sumAtN,
        firstTerms,
        partialSums,
        isInfiniteConvergent,
        infiniteSum,
        term: termFn,
        termExact: termExactFn,
        sum: sumFn,
        sumExact: sumExactFn,
    });
}
function solveGeometricRatioFromPoly(coeffs, // c_0 + c_1*q + ... + c_deg*q^deg = 0
ratCoeffs = null) {
    // Trim trailing zeros
    const trimmed = [...coeffs];
    const trimmedRat = ratCoeffs ? [...ratCoeffs] : null;
    while (trimmed.length > 0 && Math.abs(trimmed[trimmed.length - 1]) < 1e-12) {
        trimmed.pop();
        trimmedRat?.pop();
    }
    if (trimmed.length <= 1)
        return [];
    const parts = [];
    if (trimmedRat) {
        for (let idx = 0; idx < trimmedRat.length; idx += 1) {
            const c = trimmedRat[idx];
            if (c.num === 0n)
                continue;
            const isNeg = c.num < 0n;
            const absC = ratAbs(c);
            const coeffStr = `(${ratToString(absC)})`;
            const termStr = idx === 0
                ? coeffStr
                : idx === 1
                    ? ratEquals(absC, RAT_ONE)
                        ? 'q'
                        : `${coeffStr}*q`
                    : ratEquals(absC, RAT_ONE)
                        ? `q^${idx}`
                        : `${coeffStr}*q^${idx}`;
            if (parts.length === 0)
                parts.push(isNeg ? `-${termStr}` : termStr);
            else
                parts.push(isNeg ? `- ${termStr}` : `+ ${termStr}`);
        }
    }
    else {
        for (let idx = 0; idx < trimmed.length; idx += 1) {
            const c = trimmed[idx];
            if (Math.abs(c) < 1e-12)
                continue;
            const absC = Math.abs(c);
            const termStr = idx === 0
                ? `${absC}`
                : idx === 1
                    ? Math.abs(absC - 1) < 1e-12
                        ? 'q'
                        : `${absC}*q`
                    : Math.abs(absC - 1) < 1e-12
                        ? `q^${idx}`
                        : `${absC}*q^${idx}`;
            if (parts.length === 0)
                parts.push(c < 0 ? `-${termStr}` : termStr);
            else
                parts.push(c < 0 ? `- ${termStr}` : `+ ${termStr}`);
        }
    }
    const polyExpr = parts.length > 0 ? parts.join(' ') : '0';
    const roots = [];
    try {
        const solved = solveEquation(`${polyExpr} = 0`, { variable: 'q' });
        for (const s of solved.solutions) {
            if (!roots.some((ex) => Math.abs(algValue(ex) - s.value) < 1e-7)) {
                roots.push(s.rat ? algFromRat(s.rat) : algFromNumber(s.value));
            }
        }
        if (roots.length > 0)
            return roots;
    }
    catch {
        // Fallback for deg >= 5 polynomials
    }
    // Numerical scan + bisection on [-100, 100] for high-degree Sn(q) = c
    const evalP = (q) => {
        let acc = 0;
        for (let i = trimmed.length - 1; i >= 0; i -= 1)
            acc = acc * q + trimmed[i];
        return acc;
    };
    const scanPts = 400;
    for (let i = 0; i < scanPts; i += 1) {
        const a = -20 + (40 * i) / scanPts;
        const b = -20 + (40 * (i + 1)) / scanPts;
        const fa = evalP(a);
        const fb = evalP(b);
        if (Math.abs(fa) < 1e-9) {
            if (!roots.some((r) => Math.abs(algValue(r) - a) < 1e-6))
                roots.push(algFromNumber(a));
        }
        else if (fa * fb < 0) {
            let lo = a;
            let hi = b;
            let flo = fa;
            for (let it = 0; it < 60; it += 1) {
                const mid = (lo + hi) / 2;
                const fmid = evalP(mid);
                if (flo * fmid <= 0)
                    hi = mid;
                else {
                    lo = mid;
                    flo = fmid;
                }
            }
            const rootVal = (lo + hi) / 2;
            if (!roots.some((r) => Math.abs(algValue(r) - rootVal) < 1e-6)) {
                const snapped = ratParse(Number(rootVal.toFixed(9)));
                if (Math.abs(ratToNumber(snapped) - rootVal) < 1e-8 && snapped.den <= 1000n) {
                    roots.push(algFromRat(snapped));
                }
                else {
                    roots.push(algFromNumber(rootVal));
                }
            }
        }
    }
    return roots;
}
/**
 * Solve and compute Grade 11 Arithmetic Progressions (Cấp số cộng) and
 * Geometric Progressions (Cấp số nhân & CSN lùi vô hạn), supporting both forward
 * calculation from (u1, d/q) and inverse solving from arbitrary term/sum clues.
 */
export function computeProgression(spec, options = {}) {
    const op = 'computeProgression';
    assertPlainObject(spec, op);
    rejectUnknownKeys(spec, [
        'type',
        'firstTerm',
        'u1',
        'diff',
        'd',
        'ratio',
        'q',
        'terms',
        'sumAt',
        'n',
        'un',
        'Sn',
        'positiveRatioOnly',
        'insertBetween',
        'bouncing',
    ], op);
    assertPlainObject(options, op);
    rejectUnknownKeys(options, ['count', 'targetN', 'startIndex', 'positiveRatioOnly', 'signal'], op);
    checkAborted(options.signal, op);
    const type = spec.type;
    if (type !== 'arithmetic' && type !== 'geometric') {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, op, `Unsupported progression type "${String(type)}". Expected "arithmetic" or "geometric".`);
    }
    const startIndex = options.startIndex !== undefined ? validateNonNegInt(options.startIndex, op, 'startIndex') : 1;
    const count = options.count !== undefined ? validatePosInt(options.count, op, 'count') : 10;
    enforceLimit(count, 1000, op, 'count');
    // Optional: bouncing ball shortcut for geometric progressions
    const specAny = spec;
    if (specAny.bouncing !== undefined) {
        if (type !== 'geometric') {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'bouncing requires type: "geometric".');
        }
        const bSpec = specAny.bouncing;
        assertPlainObject(bSpec, op);
        const h0 = validateFinite(bSpec.height, op, 'bouncing.height');
        const q = validateFinite(bSpec.ratio, op, 'bouncing.ratio');
        if (h0 <= 0 || q <= 0 || q >= 1) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'bouncing requires height > 0 and 0 < ratio < 1.');
        }
        const infiniteDistance = (h0 * (1 + q)) / (1 - q);
        const bounces = bSpec.bounces !== undefined ? validatePosInt(bSpec.bounces, op, 'bouncing.bounces') : undefined;
        const finiteDistance = bounces !== undefined ? h0 + 2 * h0 * q * ((1 - Math.pow(q, bounces - 1)) / (1 - q)) : undefined;
        const baseRes = computeProgression({ type: 'geometric', u1: h0, q }, options);
        return deepFreeze({
            ...baseRes,
            bouncingDistance: {
                height: h0,
                ratio: q,
                ...(finiteDistance !== undefined ? { bounces, finite: finiteDistance } : {}),
                infinite: infiniteDistance,
            },
        });
    }
    // Optional: insert k terms between two endpoints (from, to)
    if (specAny.insertBetween !== undefined) {
        const ins = specAny.insertBetween;
        assertPlainObject(ins, op);
        const k = validatePosInt(ins.count, op, 'insertBetween.count');
        const aVal = Number(ins.from);
        const bVal = Number(ins.to);
        if (!Number.isFinite(aVal) || !Number.isFinite(bVal)) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'insertBetween requires finite from and to.');
        }
        if (type === 'arithmetic') {
            const dVal = (bVal - aVal) / (k + 1);
            const baseRes = computeProgression({ type: 'arithmetic', u1: aVal, d: dVal }, { ...options, count: Math.max(count, k + 2) });
            const insertedTerms = Array.from({ length: k }, (_, i) => aVal + (i + 1) * dVal);
            return deepFreeze({ ...baseRes, insertedTerms });
        }
        if (aVal === 0 || bVal / aVal <= 0) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Geometric insertBetween requires same-sign non-zero endpoints.');
        }
        const qVal = Math.pow(bVal / aVal, 1 / (k + 1));
        const baseRes = computeProgression({ type: 'geometric', u1: aVal, q: qVal }, { ...options, count: Math.max(count, k + 2) });
        const insertedTerms = Array.from({ length: k }, (_, i) => aVal * Math.pow(qVal, i + 1));
        return deepFreeze({ ...baseRes, insertedTerms });
    }
    const positiveRatioOnly = Boolean(options.positiveRatioOnly ?? spec.positiveRatioOnly ?? false);
    const rawU1 = spec.u1 ?? spec.firstTerm;
    const rawD = spec.d ?? spec.diff;
    const rawQ = spec.q ?? spec.ratio;
    if (rawU1 !== undefined && spec.u1 !== undefined && spec.firstTerm !== undefined) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Provide either u1 or firstTerm, not both.');
    }
    if (type === 'arithmetic' && rawQ !== undefined) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Arithmetic progression does not accept ratio/q.');
    }
    if (type === 'geometric' && rawD !== undefined) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Geometric progression does not accept diff/d.');
    }
    const termClues = [];
    if (spec.terms !== undefined) {
        if (!Array.isArray(spec.terms)) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'spec.terms must be an array of [index, value] pairs.');
        }
        for (let i = 0; i < spec.terms.length; i += 1) {
            const pair = spec.terms[i];
            const k = validateNonNegInt(pair[0], op, `terms[${i}][0]`);
            if (k < startIndex) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, `Term index ${k} < startIndex (${startIndex}).`);
            }
            termClues.push({ k, val: parseExactNumberInput(pair[1], op, `terms[${i}][1]`) });
        }
    }
    if (rawU1 !== undefined) {
        termClues.push({ k: startIndex, val: parseExactNumberInput(rawU1, op, 'u1') });
    }
    if (spec.un !== undefined) {
        if (spec.n === undefined) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.MISSING_FIELD, op, 'spec.un requires spec.n to identify the term index.');
        }
        const nIdx = validateNonNegInt(spec.n, op, 'n');
        termClues.push({ k: nIdx, val: parseExactNumberInput(spec.un, op, 'un') });
    }
    const sumClues = [];
    if (spec.sumAt !== undefined) {
        const sIdx = validatePosInt(spec.sumAt[0], op, 'sumAt[0]');
        sumClues.push({ nCount: sIdx - startIndex + 1, val: parseExactNumberInput(spec.sumAt[1], op, 'sumAt[1]') });
    }
    if (spec.Sn !== undefined) {
        if (spec.n === undefined) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.MISSING_FIELD, op, 'spec.Sn requires spec.n.');
        }
        const sIdx = validatePosInt(spec.n, op, 'n');
        sumClues.push({ nCount: sIdx - startIndex + 1, val: parseExactNumberInput(spec.Sn, op, 'Sn') });
    }
    const targetN = options.targetN !== undefined
        ? validateNonNegInt(options.targetN, op, 'targetN')
        : spec.n !== undefined
            ? validateNonNegInt(spec.n, op, 'n')
            : undefined;
    const candidatePairs = [];
    if (type === 'arithmetic') {
        const eqs = [];
        if (rawD !== undefined) {
            const dParsed = parseExactNumberInput(rawD, op, 'd');
            eqs.push({ a: RAT_ZERO, b: RAT_ONE, c: dParsed.rat, aN: 0, bN: 1, cN: dParsed.num });
        }
        for (const tc of termClues) {
            const offset = BigInt(tc.k - startIndex);
            eqs.push({ a: RAT_ONE, b: { num: offset, den: 1n }, c: tc.val.rat, aN: 1, bN: Number(offset), cN: tc.val.num });
        }
        for (const sc of sumClues) {
            if (sc.nCount < 1) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Sum index must be >= startIndex.');
            }
            const m = BigInt(sc.nCount);
            const bRat = ratDiv({ num: m * (m - 1n), den: 2n }, { num: 1n, den: 1n });
            eqs.push({ a: { num: m, den: 1n }, b: bRat, c: sc.val.rat, aN: sc.nCount, bN: ratToNumber(bRat), cN: sc.val.num });
        }
        if (eqs.length < 2) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.MISSING_FIELD, op, 'Arithmetic progression requires at least 2 independent constraints (e.g. u1 & d, or 2 terms/sums).');
        }
        let solvedU1 = null;
        let solvedD = null;
        for (let i = 0; i < eqs.length && solvedU1 === null; i += 1) {
            for (let j = i + 1; j < eqs.length; j += 1) {
                const e1 = eqs[i];
                const e2 = eqs[j];
                if (e1.a && e1.b && e1.c && e2.a && e2.b && e2.c) {
                    const det = ratSub(ratMul(e1.a, e2.b), ratMul(e1.b, e2.a));
                    if (det.num !== 0n) {
                        const u1Rat = ratDiv(ratSub(ratMul(e1.c, e2.b), ratMul(e1.b, e2.c)), det);
                        const dRat = ratDiv(ratSub(ratMul(e1.a, e2.c), ratMul(e1.c, e2.a)), det);
                        solvedU1 = algFromRat(u1Rat);
                        solvedD = algFromRat(dRat);
                        break;
                    }
                }
                else {
                    const det = e1.aN * e2.bN - e1.bN * e2.aN;
                    if (Math.abs(det) > 1e-11) {
                        const u1Val = (e1.cN * e2.bN - e1.bN * e2.cN) / det;
                        const dVal = (e1.aN * e2.cN - e1.cN * e2.aN) / det;
                        solvedU1 = algFromNumber(u1Val);
                        solvedD = algFromNumber(dVal);
                        break;
                    }
                }
            }
        }
        if (!solvedU1 || !solvedD) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.MISSING_FIELD, op, 'Provided arithmetic progression equations are linearly dependent or insufficient.');
        }
        // Verify all equations against solution
        const u1Val = algValue(solvedU1);
        const dVal = algValue(solvedD);
        for (const e of eqs) {
            const lhs = e.aN * u1Val + e.bN * dVal;
            const scale = Math.max(1, Math.abs(e.cN), Math.abs(lhs));
            if (Math.abs(lhs - e.cN) > 1e-7 * scale) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, op, 'Inconsistent arithmetic progression constraints.');
            }
        }
        candidatePairs.push({ u1: solvedU1, step: solvedD });
    }
    else {
        // Geometric progression solver
        const qKnown = rawQ !== undefined ? parseExactNumberInput(rawQ, op, 'q') : null;
        if (qKnown && termClues.length >= 1) {
            // u_k = u_1 * q^(k - startIndex) => u1 = u_k / q^(k - startIndex)
            const tc = termClues[0];
            const offset = tc.k - startIndex;
            if (offset > 0 && Math.abs(qKnown.num) <= 1e-12) {
                if (Math.abs(tc.val.num) > 1e-12) {
                    throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, op, 'Cannot have non-zero u_k when q = 0 for k > 1.');
                }
            }
            const qPow = algPowExact(qKnown.alg, offset);
            const u1Solved = algDiv(tc.val.alg, qPow) ?? algFromNumber(tc.val.num / algValue(qPow));
            candidatePairs.push({ u1: u1Solved, step: qKnown.alg });
        }
        else if (qKnown && sumClues.length >= 1) {
            const sc = sumClues[0];
            const denomAlg = algGeometricSum(algFromRat(RAT_ONE), qKnown.alg, sc.nCount);
            if (Math.abs(algValue(denomAlg)) <= 1e-12) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, op, 'Sum multiplier 1 + q + ... + q^(n-1) equals zero; u1 is indeterminate or impossible.');
            }
            const u1Solved = algDiv(sc.val.alg, denomAlg) ?? algFromNumber(sc.val.num / algValue(denomAlg));
            candidatePairs.push({ u1: u1Solved, step: qKnown.alg });
        }
        else if (termClues.length >= 2) {
            // Distinct indices (k1, v1), (k2, v2)
            const sorted = [...termClues].sort((a, b) => a.k - b.k);
            const t1 = sorted[0];
            const t2 = sorted.find((t) => t.k !== t1.k);
            if (!t2) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.MISSING_FIELD, op, 'Geometric progression requires two distinct constraints.');
            }
            const diffIdx = t2.k - t1.k;
            if (Math.abs(t1.val.num) <= 1e-12) {
                if (Math.abs(t2.val.num) <= 1e-12) {
                    throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, op, 'Degenerate geometric progression with zero terms has non-unique q.');
                }
                throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, op, 'Inconsistent geometric progression: earlier term is 0 while later term is non-zero.');
            }
            const ratioPow = algDiv(t2.val.alg, t1.val.alg) ?? algFromNumber(t2.val.num / t1.val.num);
            const qRoots = solveExactNthRoots(ratioPow, diffIdx, op);
            for (const qCand of qRoots) {
                if (positiveRatioOnly && algValue(qCand) <= 0)
                    continue;
                const offset1 = t1.k - startIndex;
                const u1Cand = offset1 === 0
                    ? t1.val.alg
                    : algDiv(t1.val.alg, algPowExact(qCand, offset1)) ?? algFromNumber(t1.val.num / Math.pow(algValue(qCand), offset1));
                candidatePairs.push({ u1: u1Cand, step: qCand });
            }
        }
        else if (termClues.length === 1 && sumClues.length >= 1) {
            const tc = termClues[0];
            const sc = sumClues[0];
            const offset = tc.k - startIndex;
            const m = sc.nCount;
            // u_k * (1 + q + ... + q^(m-1)) = S_m * q^offset
            const deg = Math.max(m - 1, offset);
            const coeffs = new Array(deg + 1).fill(0);
            const ratCoeffs = tc.val.rat && sc.val.rat ? Array.from({ length: deg + 1 }, () => RAT_ZERO) : null;
            for (let j = 0; j < m; j += 1) {
                coeffs[j] = (coeffs[j] ?? 0) + tc.val.num;
                if (ratCoeffs && tc.val.rat)
                    ratCoeffs[j] = ratAdd(ratCoeffs[j], tc.val.rat);
            }
            coeffs[offset] = (coeffs[offset] ?? 0) - sc.val.num;
            if (ratCoeffs && sc.val.rat)
                ratCoeffs[offset] = ratSub(ratCoeffs[offset], sc.val.rat);
            const qRoots = solveGeometricRatioFromPoly(coeffs, ratCoeffs);
            for (const qCand of qRoots) {
                if (positiveRatioOnly && algValue(qCand) <= 0)
                    continue;
                if (offset > 0 && Math.abs(algValue(qCand)) <= 1e-12 && Math.abs(sc.val.num) > 1e-12)
                    continue;
                const u1Cand = offset === 0
                    ? tc.val.alg
                    : algDiv(tc.val.alg, algPowExact(qCand, offset)) ?? algFromNumber(tc.val.num / Math.pow(algValue(qCand), offset));
                candidatePairs.push({ u1: u1Cand, step: qCand });
            }
        }
        else {
            throw new FastCalcError(FASTCALC_ERROR_CODES.MISSING_FIELD, op, 'Geometric progression requires at least 2 independent constraints (e.g. u1 & q, 2 distinct terms, or term & Sn).');
        }
        // Verify all clues on each candidate pair & dedupe
        const verifiedPairs = [];
        for (const cand of candidatePairs) {
            const u1V = algValue(cand.u1);
            const qV = algValue(cand.step);
            let ok = true;
            for (const tc of termClues) {
                const pred = u1V * Math.pow(qV, tc.k - startIndex);
                const scale = Math.max(1, Math.abs(tc.val.num), Math.abs(pred));
                if (Math.abs(pred - tc.val.num) > 1e-6 * scale) {
                    ok = false;
                    break;
                }
            }
            for (const sc of sumClues) {
                const pred = algValue(algGeometricSum(cand.u1, cand.step, sc.nCount));
                const scale = Math.max(1, Math.abs(sc.val.num), Math.abs(pred));
                if (Math.abs(pred - sc.val.num) > 1e-6 * scale) {
                    ok = false;
                    break;
                }
            }
            if (ok &&
                !verifiedPairs.some((p) => Math.abs(algValue(p.u1) - u1V) < 1e-7 && Math.abs(algValue(p.step) - qV) < 1e-7)) {
                verifiedPairs.push(cand);
            }
        }
        if (verifiedPairs.length === 0) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, op, 'No real geometric progression satisfies the given constraints.');
        }
        candidatePairs.length = 0;
        candidatePairs.push(...verifiedPairs);
    }
    // Sort branches (prefer positive ratio first)
    candidatePairs.sort((a, b) => algCompare(b.step, a.step));
    const branches = candidatePairs.map((pair) => buildProgressionBranch(type, pair.u1, pair.step, startIndex, count, targetN, op));
    const primary = branches[0];
    return deepFreeze({
        kind: 'progression-solution',
        type,
        startIndex,
        branchCount: branches.length,
        branches,
        u1: primary.u1,
        step: primary.step,
        generalTermExpr: primary.generalTermExpr,
        generalTermLatex: primary.generalTermLatex,
        sumFormulaExpr: primary.sumFormulaExpr,
        sumFormulaLatex: primary.sumFormulaLatex,
        termAtN: primary.termAtN,
        sumAtN: primary.sumAtN,
        firstTerms: primary.firstTerms,
        partialSums: primary.partialSums,
        isInfiniteConvergent: primary.isInfiniteConvergent,
        infiniteSum: primary.infiniteSum,
        term: primary.term,
        termExact: primary.termExact,
        sum: primary.sum,
        sumExact: primary.sumExact,
    });
}
/** Compute finite difference table Δ^k u_i and Newton forward interpolation polynomial. */
export function computeFiniteDifferences(targetOrValues, options = {}) {
    const op = 'computeFiniteDifferences';
    assertPlainObject(options, op);
    rejectUnknownKeys(options, ['order', 'startIndex', 'count'], op);
    let startIndex = options.startIndex ?? 1;
    let rats;
    if (Array.isArray(targetOrValues)) {
        if (targetOrValues.length < 2) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Requires at least 2 values.');
        }
        rats = targetOrValues.map((v, i) => {
            try {
                return ratParse(v);
            }
            catch {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, `Invalid value at index ${i}.`);
            }
        });
    }
    else {
        const seq = targetOrValues;
        if (!seq || seq.kind !== 'sequence') {
            throw new FastCalcError(FASTCALC_ERROR_CODES.WRONG_KIND, op, 'Expected SequenceEntity or value array.');
        }
        startIndex = options.startIndex ?? seq.startIndex;
        const count = options.count !== undefined ? validatePosInt(options.count, op, 'count') : 6;
        rats = seq.termsExact(count).map((r, i) => {
            if (r === null)
                return ratParse(seq.term(seq.startIndex + i));
            if ('rat' in r)
                return r.rat ?? ratParse(seq.term(seq.startIndex + i));
            return r;
        });
    }
    const maxOrder = options.order !== undefined ? validatePosInt(options.order, op, 'order') : rats.length - 1;
    const layers = [rats];
    let cur = rats;
    for (let k = 1; k <= maxOrder && cur.length > 1; k += 1) {
        const next = [];
        for (let i = 0; i < cur.length - 1; i += 1) {
            next.push(ratSub(cur[i + 1], cur[i]));
        }
        layers.push(next);
        cur = next;
    }
    let polynomialDegree = null;
    for (let k = 0; k < layers.length; k += 1) {
        if (layers[k].every((r) => ratEquals(r, RAT_ZERO))) {
            polynomialDegree = Math.max(0, k - 1);
            break;
        }
    }
    const newtonCoefficients = [];
    let fact = 1n;
    for (let k = 0; k < layers.length; k += 1) {
        if (k > 1)
            fact *= BigInt(k);
        newtonCoefficients.push(ratDiv(layers[k][0], ratNormalize(fact, 1n)));
    }
    const evaluate = (n) => {
        const x = n - startIndex;
        let total = 0;
        let falling = 1;
        for (let k = 0; k < newtonCoefficients.length; k += 1) {
            if (k > 0)
                falling *= x - (k - 1);
            total += ratToNumber(newtonCoefficients[k]) * falling;
        }
        return total;
    };
    return deepFreeze({
        kind: 'finite-differences',
        startIndex,
        values: rats.map(ratToNumber),
        layers,
        polynomialDegree,
        newtonCoefficients,
        evaluate,
    });
}
/** Derive a new SequenceEntity by transforming indices or values (even, odd, shift, add, mul, map). */
export function transformSequence(seq, spec) {
    const op = 'transformSequence';
    if (!seq || seq.kind !== 'sequence') {
        throw new FastCalcError(FASTCALC_ERROR_CODES.WRONG_KIND, op, 'Expected a SequenceEntity.');
    }
    assertPlainObject(spec, op);
    const mode = spec.mode;
    let evalFn;
    if (mode === 'even') {
        evalFn = (n) => seq.term(2 * n);
    }
    else if (mode === 'odd') {
        evalFn = (n) => seq.term(2 * n - 1);
    }
    else if (mode === 'shift') {
        const off = Math.round(validateFinite(spec.offset, op, 'offset'));
        evalFn = (n) => seq.term(n + off);
    }
    else if (mode === 'add') {
        const other = spec.other;
        evalFn = typeof other === 'number' ? (n) => seq.term(n) + other : (n) => seq.term(n) + other.term(n);
    }
    else if (mode === 'mul') {
        const other = spec.other;
        evalFn = typeof other === 'number' ? (n) => seq.term(n) * other : (n) => seq.term(n) * other.term(n);
    }
    else if (mode === 'map') {
        if (typeof spec.fn !== 'function') {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Expected fn for map mode.');
        }
        const mapper = spec.fn;
        evalFn = (n) => mapper(seq.term(n), n);
    }
    else {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, op, `Unsupported transform mode "${String(mode)}".`);
    }
    return createSequence(evalFn, { startIndex: seq.startIndex });
}
/** Convert a repeating decimal string such as "0.(36)" or "1.2(345)" into an exact reduced BigRat. */
export function convertRepeatingDecimal(input) {
    const op = 'convertRepeatingDecimal';
    if (typeof input !== 'string') {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Expected repeating decimal string.');
    }
    const s = input.trim();
    const m = s.match(/^([+-]?)(\d+)(?:\.(\d*))?(?:\((\d+)\))?$/);
    if (!m || (!m[3] && !m[4])) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, op, `Invalid repeating decimal format "${input}". Expected e.g. "0.(36)" or "1.2(345)".`);
    }
    const sign = m[1] === '-' ? -1n : 1n;
    const intPart = m[2];
    const nonRep = m[3] ?? '';
    const rep = m[4] ?? '';
    let rat;
    if (rep.length === 0) {
        rat = ratNormalize(sign * BigInt(intPart + nonRep), 10n ** BigInt(nonRep.length));
    }
    else {
        const full = BigInt(intPart + nonRep + rep);
        const prefix = BigInt(intPart + nonRep);
        const num = sign * (full - prefix);
        const den = 10n ** BigInt(nonRep.length) * (10n ** BigInt(rep.length) - 1n);
        rat = ratNormalize(num, den);
    }
    const exact = ratToString(rat);
    const latex = rat.den === 1n ? exact : `\\frac{${rat.num.toString()}}{${rat.den.toString()}}`;
    return deepFreeze({ input: s, rat, exact, latex, value: ratToNumber(rat) });
}
/** Check whether numeric terms form an AP/GP, or solve parameter m for 3 string expressions to form AP/GP. */
export function checkProgression(items, options = {}) {
    const op = 'checkProgression';
    assertPlainObject(options, op);
    rejectUnknownKeys(options, ['variable'], op);
    if (!Array.isArray(items) || items.length < 3) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Requires at least 3 items.');
    }
    if (items.every((x) => typeof x === 'number')) {
        const nums = items;
        const d0 = nums[1] - nums[0];
        const isArith = nums.every((v, i) => i === 0 || Math.abs(v - nums[i - 1] - d0) < 1e-9);
        const isGeom = nums[0] !== 0 &&
            nums.every((v, i) => i === 0 || Math.abs(v / nums[i - 1] - nums[1] / nums[0]) < 1e-9);
        const kind = isArith && isGeom ? 'constant' : isArith ? 'arithmetic' : isGeom ? 'geometric' : 'none';
        return deepFreeze({
            isArithmetic: isArith,
            isGeometric: isGeom,
            kind,
            ...(isArith ? { diff: d0 } : {}),
            ...(isGeom ? { ratio: nums[1] / nums[0] } : {}),
        });
    }
    if (items.length !== 3 || !items.every((x) => typeof x === 'string')) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Parametric check expects 3 string expressions.');
    }
    const variable = options.variable ?? 'm';
    const fns = items.map((expr) => compileExpression(expr));
    const evalAt = (m) => [
        fns[0]({ [variable]: m }),
        fns[1]({ [variable]: m }),
        fns[2]({ [variable]: m }),
    ];
    const solveQuadRoot = (g) => {
        const g0 = g(0);
        const g1 = g(1);
        const gm1 = g(-1);
        const a = 0.5 * (g1 + gm1) - g0;
        const b = 0.5 * (g1 - gm1);
        const c = g0;
        const roots = [];
        if (Math.abs(a) < 1e-10) {
            if (Math.abs(b) > 1e-10)
                roots.push(-c / b);
        }
        else {
            const disc = b * b - 4 * a * c;
            if (disc >= -1e-10) {
                const sq = Math.sqrt(Math.max(0, disc));
                roots.push((-b - sq) / (2 * a), (-b + sq) / (2 * a));
            }
        }
        return roots
            .filter((r) => Number.isFinite(r) && Math.abs(g(r)) < 1e-6)
            .sort((x, y) => x - y)
            .filter((r, i, arr) => i === 0 || Math.abs(r - arr[i - 1]) > 1e-7);
    };
    const apParams = solveQuadRoot((m) => {
        const [u1, u2, u3] = evalAt(m);
        return u1 + u3 - 2 * u2;
    });
    const gpParams = solveQuadRoot((m) => {
        const [u1, u2, u3] = evalAt(m);
        return u2 * u2 - u1 * u3;
    });
    return deepFreeze({
        isArithmetic: apParams.length > 0,
        isGeometric: gpParams.length > 0,
        kind: 'parametric',
        arithmeticParams: apParams,
        geometricParams: gpParams,
    });
}
/** Closed-form exact BigRat summation: Faulhaber Σk^p (p=0..5), AP×GP, and telescoping sums. */
export function computeSequenceSum(spec) {
    const op = 'computeSequenceSum';
    assertPlainObject(spec, op);
    let sumExact;
    if (spec.kind === 'faulhaber') {
        const n = BigInt(validateNonNegInt(spec.n, op, 'n'));
        const p = spec.power;
        if (p === 0)
            sumExact = ratNormalize(n, 1n);
        else if (p === 1)
            sumExact = ratNormalize(n * (n + 1n), 2n);
        else if (p === 2)
            sumExact = ratNormalize(n * (n + 1n) * (2n * n + 1n), 6n);
        else if (p === 3) {
            const s1 = (n * (n + 1n)) / 2n;
            sumExact = ratNormalize(s1 * s1, 1n);
        }
        else if (p === 4) {
            sumExact = ratNormalize(n * (n + 1n) * (2n * n + 1n) * (3n * n * n + 3n * n - 1n), 30n);
        }
        else if (p === 5) {
            sumExact = ratNormalize(n * n * (n + 1n) * (n + 1n) * (2n * n * n + 2n * n - 1n), 12n);
        }
        else {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, op, `Unsupported Faulhaber power ${String(p)}.`);
        }
    }
    else if (spec.kind === 'agp') {
        const nInt = validatePosInt(spec.n, op, 'n');
        const u1 = ratParse(spec.u1);
        const d = ratParse(spec.d);
        const q = ratParse(spec.q);
        if (ratEquals(q, RAT_ONE)) {
            const nRat = ratNormalize(BigInt(nInt), 1n);
            const nMinus1 = ratNormalize(BigInt(nInt - 1), 1n);
            sumExact = ratAdd(ratMul(nRat, u1), ratDiv(ratMul(ratMul(nRat, nMinus1), d), ratNormalize(2n, 1n)));
        }
        else {
            const oneMinusQ = ratSub(RAT_ONE, q);
            const qNMinus1 = ratPow(q, nInt - 1);
            const qN = ratMul(qNMinus1, q);
            const lastCoeff = ratAdd(u1, ratMul(ratNormalize(BigInt(nInt - 1), 1n), d));
            const t1 = ratDiv(ratSub(u1, ratMul(lastCoeff, qN)), oneMinusQ);
            const t2 = ratDiv(ratMul(ratMul(d, q), ratSub(RAT_ONE, qNMinus1)), ratMul(oneMinusQ, oneMinusQ));
            sumExact = ratAdd(t1, t2);
        }
    }
    else if (spec.kind === 'telescoping') {
        const from = spec.from !== undefined ? validateNonNegInt(spec.from, op, 'from') : spec.seq.startIndex;
        const to = validateNonNegInt(spec.to, op, 'to');
        if (to < from) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'to must be >= from.');
        }
        let acc = RAT_ZERO;
        for (let k = from; k <= to; k += 1) {
            const r = spec.seq.termExact(k);
            const rRat = r === null ? ratParse(spec.seq.term(k)) : 'rat' in r ? (r.rat ?? ratParse(spec.seq.term(k))) : r;
            acc = ratAdd(acc, rRat);
        }
        sumExact = acc;
    }
    else {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, op, `Unsupported sum kind "${String(spec.kind)}".`);
    }
    return deepFreeze({ kind: spec.kind, sumExact, exact: ratToString(sumExact), value: ratToNumber(sumExact) });
}
/** Find the smallest index n >= startIndex satisfying an inequality/equality on u_n or S_n. */
export function findSequenceIndex(seq, options) {
    const op = 'findSequenceIndex';
    if (!seq || seq.kind !== 'sequence') {
        throw new FastCalcError(FASTCALC_ERROR_CODES.WRONG_KIND, op, 'Expected a SequenceEntity.');
    }
    assertPlainObject(options, op);
    rejectUnknownKeys(options, ['targetField', 'op', 'value', 'startIndex', 'maxIndex', 'tolerance'], op);
    const targetVal = validateFinite(options.value, op, 'value');
    const start = options.startIndex !== undefined ? validateNonNegInt(options.startIndex, op, 'startIndex') : seq.startIndex;
    const maxIdx = options.maxIndex !== undefined ? validateNonNegInt(options.maxIndex, op, 'maxIndex') : start + 2000;
    const tol = options.tolerance ?? 1e-9;
    const field = options.targetField ?? 'term';
    let runningSum = 0;
    for (let n = seq.startIndex; n <= maxIdx; n += 1) {
        const val = seq.term(n);
        runningSum += val;
        if (n < start)
            continue;
        const lhs = field === 'sum' ? runningSum : val;
        let ok = false;
        if (options.op === '<')
            ok = lhs < targetVal;
        else if (options.op === '<=')
            ok = lhs <= targetVal + tol;
        else if (options.op === '>')
            ok = lhs > targetVal;
        else if (options.op === '>=')
            ok = lhs >= targetVal - tol;
        else if (options.op === '==')
            ok = Math.abs(lhs - targetVal) <= tol;
        if (ok)
            return n;
    }
    return null;
}
/** Empirically verify mathematical induction base case and inductive steps up to `checkUpTo`. */
export function verifyInduction(spec) {
    const op = 'verifyInduction';
    assertPlainObject(spec, op);
    const base = spec.baseCase ?? 1;
    const upTo = spec.checkUpTo ?? base + 24;
    let basePassed = false;
    let failedAt = null;
    let checked = 0;
    if (spec.kind === 'sum') {
        let running = 0;
        for (let n = base; n <= upTo; n += 1) {
            running += spec.term(n);
            const expected = spec.formula(n);
            const ok = Math.abs(running - expected) <= 1e-7 * Math.max(1, Math.abs(expected));
            checked += 1;
            if (n === base)
                basePassed = ok;
            if (!ok) {
                failedAt = n;
                break;
            }
        }
    }
    else if (spec.kind === 'div') {
        const div = BigInt(spec.divisor);
        if (div === 0n)
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Divisor cannot be 0.');
        for (let n = base; n <= upTo; n += 1) {
            const val = BigInt(spec.expr(n));
            const ok = val % div === 0n;
            checked += 1;
            if (n === base)
                basePassed = ok;
            if (!ok) {
                failedAt = n;
                break;
            }
        }
    }
    else if (spec.kind === 'ineq' || spec.kind === 'strong') {
        for (let n = base; n <= upTo; n += 1) {
            const ok = Boolean(spec.predicate(n));
            checked += 1;
            if (n === base)
                basePassed = ok;
            if (!ok) {
                failedAt = n;
                break;
            }
        }
    }
    else {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, op, `Unsupported induction kind "${String(spec.kind)}".`);
    }
    return deepFreeze({ kind: spec.kind, valid: failedAt === null, basePassed, checkedCount: checked, failedAt });
}
/** Analyze iterative sequence u_{n+1} = f(u_n), cobweb segments, fixed point, and contraction |f'(x*)| < 1. */
export function computeIterativeSequence(fnOrExpr, options) {
    const op = 'computeIterativeSequence';
    assertPlainObject(options, op);
    rejectUnknownKeys(options, ['u0', 'steps', 'fixedPointGuess'], op);
    const u0 = validateFinite(options.u0, op, 'u0');
    const steps = options.steps !== undefined ? validatePosInt(options.steps, op, 'steps') : 30;
    enforceLimit(steps, 1000, op, 'steps');
    const f = typeof fnOrExpr === 'function'
        ? fnOrExpr
        : (() => {
            const compiled = compileExpression(fnOrExpr);
            return (x) => compiled({ x });
        })();
    const orbit = [u0];
    const cobwebSegments = [];
    let cur = u0;
    let diverged = false;
    for (let i = 0; i < steps; i += 1) {
        const next = f(cur);
        if (!Number.isFinite(next) || Math.abs(next) > 1e12) {
            diverged = true;
            break;
        }
        cobwebSegments.push({ from: [cur, cur], to: [cur, next] });
        cobwebSegments.push({ from: [cur, next], to: [next, next] });
        orbit.push(next);
        cur = next;
    }
    let fixedPoint = null;
    let guess = options.fixedPointGuess ?? orbit[orbit.length - 1];
    for (let iter = 0; iter < 40 && Number.isFinite(guess); iter += 1) {
        const g = f(guess) - guess;
        if (Math.abs(g) < 1e-11) {
            fixedPoint = guess;
            break;
        }
        const h = 1e-6;
        const fp = (f(guess + h) - f(guess - h)) / (2 * h);
        const dg = fp - 1;
        if (Math.abs(dg) < 1e-12)
            break;
        guess -= g / dg;
    }
    if (fixedPoint === null && Number.isFinite(guess) && Math.abs(f(guess) - guess) < 1e-6) {
        fixedPoint = guess;
    }
    let derivativeAtFixedPoint = null;
    let isContraction = null;
    if (fixedPoint !== null) {
        const h = 1e-6;
        const fp = (f(fixedPoint + h) - f(fixedPoint - h)) / (2 * h);
        if (Number.isFinite(fp)) {
            derivativeAtFixedPoint = fp;
            isContraction = Math.abs(fp) < 1;
        }
    }
    let convergenceType = 'monotone';
    if (diverged) {
        convergenceType = 'divergent';
    }
    else if (orbit.length >= 2 && orbit.every((v) => Math.abs(v - orbit[0]) < 1e-11)) {
        convergenceType = 'constant';
    }
    else if (orbit.length >= 4) {
        const diffs = orbit.slice(1).map((v, i) => v - orbit[i]);
        const hasPos = diffs.some((d) => d > 1e-10);
        const hasNeg = diffs.some((d) => d < -1e-10);
        if (hasPos && hasNeg)
            convergenceType = 'oscillating';
    }
    return deepFreeze({
        kind: 'iterative-sequence',
        u0,
        steps,
        orbit,
        cobwebSegments,
        fixedPoint,
        derivativeAtFixedPoint,
        isContraction,
        convergenceType,
    });
}
/** Solve linear fractional recurrence u_{n+1} = (a*u_n + b)/(c*u_n + d) via characteristic equation. */
export function solveLinearFractionalSequence(spec, options = {}) {
    const op = 'solveLinearFractionalSequence';
    assertPlainObject(spec, op);
    rejectUnknownKeys(spec, ['a', 'b', 'c', 'd', 'u0'], op);
    assertPlainObject(options, op);
    rejectUnknownKeys(options, ['count'], op);
    const a = validateFinite(spec.a, op, 'a');
    const b = validateFinite(spec.b, op, 'b');
    const c = validateFinite(spec.c, op, 'c');
    const d = validateFinite(spec.d, op, 'd');
    const u0 = validateFinite(spec.u0, op, 'u0');
    const count = options.count !== undefined ? validatePosInt(options.count, op, 'count') : 10;
    const terms = [u0];
    let cur = u0;
    for (let i = 1; i < count; i += 1) {
        const den = c * cur + d;
        if (Math.abs(den) < 1e-12) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, op, `Zero denominator at n = ${i}.`);
        }
        cur = (a * cur + b) / den;
        terms.push(cur);
    }
    // Characteristic equation: c*x^2 + (d - a)*x - b = 0
    const disc = (d - a) * (d - a) + 4 * b * c;
    if (Math.abs(c) < 1e-12) {
        if (Math.abs(d) < 1e-12) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Both c and d cannot be zero.');
        }
        const r = a / d;
        const q = b / d;
        const fp = Math.abs(1 - r) > 1e-12 ? [q / (1 - r)] : [];
        const limit = Math.abs(r) < 1 && fp.length === 1 ? fp[0] : Math.abs(r - 1) < 1e-12 && Math.abs(q) < 1e-12 ? u0 : null;
        const closedFormExpr = fp.length === 1 ? `${fp[0]} + (${u0 - fp[0]}) * (${r})^n` : `${u0} + ${q}*n`;
        return deepFreeze({
            kind: 'linear-fractional-sequence',
            caseType: 'linear',
            discriminant: disc,
            fixedPoints: fp,
            terms,
            closedFormExpr,
            limit,
        });
    }
    if (disc > 1e-10) {
        const sq = Math.sqrt(disc);
        const x1 = ((a - d) - sq) / (2 * c);
        const x2 = ((a - d) + sq) / (2 * c);
        const lam = (c * x2 + d) !== 0 ? (a - c * x1) / (a - c * x2) : 0;
        const k0 = Math.abs(u0 - x2) > 1e-12 ? (u0 - x1) / (u0 - x2) : Infinity;
        const limit = !Number.isFinite(k0) ? x2 : Math.abs(lam) < 1 ? x1 : Math.abs(lam) > 1 ? x2 : u0;
        const closedFormExpr = Number.isFinite(k0)
            ? `(${x1} - ${x2}*${k0}*(${lam})^n) / (1 - ${k0}*(${lam})^n)`
            : `${x2}`;
        return deepFreeze({
            kind: 'linear-fractional-sequence',
            caseType: 'distinct-real-roots',
            discriminant: disc,
            fixedPoints: [x1, x2],
            terms,
            closedFormExpr,
            limit,
        });
    }
    if (Math.abs(disc) <= 1e-10) {
        const x0 = (a - d) / (2 * c);
        const step = c / (c * x0 + d);
        const closedFormExpr = Math.abs(u0 - x0) < 1e-12 ? `${x0}` : `${x0} + 1 / (${1 / (u0 - x0)} + ${step}*n)`;
        return deepFreeze({
            kind: 'linear-fractional-sequence',
            caseType: 'double-root',
            discriminant: 0,
            fixedPoints: [x0],
            terms,
            closedFormExpr,
            limit: x0,
        });
    }
    return deepFreeze({
        kind: 'linear-fractional-sequence',
        caseType: 'complex-roots',
        discriminant: disc,
        fixedPoints: [],
        terms,
        closedFormExpr: null,
        limit: null,
    });
}
/** Approximate lim (a_n / b_n) via Stolz–Cesaro difference ratios (a_{n+1} - a_n) / (b_{n+1} - b_n). */
export function computeStolzLimit(aSeqOrFn, bSeqOrFn, options = {}) {
    const op = 'computeStolzLimit';
    assertPlainObject(options, op);
    rejectUnknownKeys(options, ['nValues', 'tolerance'], op);
    const aFn = typeof aSeqOrFn === 'function' ? aSeqOrFn : (n) => aSeqOrFn.term(n);
    const bFn = typeof bSeqOrFn === 'function' ? bSeqOrFn : (n) => bSeqOrFn.term(n);
    const ns = options.nValues ?? [500, 2000, 10000, 50000];
    const tol = options.tolerance ?? 1e-4;
    const tail = [];
    for (const n of ns) {
        const da = aFn(n + 1) - aFn(n);
        const db = bFn(n + 1) - bFn(n);
        if (Math.abs(db) < 1e-14 || !Number.isFinite(da) || !Number.isFinite(db)) {
            return deepFreeze({ kind: 'stolz-limit', exists: false, value: null, ratioSequenceTail: tail });
        }
        tail.push(da / db);
    }
    const last = tail[tail.length - 1];
    const prev = tail[tail.length - 2];
    const exists = tail.length >= 2 && Number.isFinite(last) && Math.abs(last - prev) <= tol * Math.max(1, Math.abs(last));
    return deepFreeze({
        kind: 'stolz-limit',
        exists,
        value: exists ? last : null,
        ratioSequenceTail: tail,
    });
}
/** Evaluate lim_{n -> ∞} ((b-a)/n) * Σ_{k=1}^n f(a + k*(b-a)/n) as definite integral ∫_a^b f(x) dx. */
export function computeRiemannLimit(fExprOrFn, options = {}) {
    const op = 'computeRiemannLimit';
    assertPlainObject(options, op);
    rejectUnknownKeys(options, ['range', 'steps'], op);
    const [a, b] = options.range ?? [0, 1];
    const steps = options.steps !== undefined ? validatePosInt(options.steps, op, 'steps') : 400;
    const f = typeof fExprOrFn === 'function'
        ? fExprOrFn
        : (() => {
            const compiled = compileExpression(fExprOrFn);
            return (x) => compiled({ x });
        })();
    const dx = (b - a) / steps;
    // Composite Simpson for high-accuracy limit value
    const evenSteps = steps % 2 === 0 ? steps : steps + 1;
    const h = (b - a) / evenSteps;
    let sum = f(a) + f(b);
    for (let i = 1; i < evenSteps; i += 1) {
        sum += (i % 2 === 0 ? 2 : 4) * f(a + i * h);
    }
    const value = (h / 3) * sum;
    const sampleNs = [20, 50, 100];
    const sampleValues = sampleNs.map((n) => {
        const step = (b - a) / n;
        let acc = 0;
        for (let k = 1; k <= n; k += 1)
            acc += f(a + k * step);
        return acc * step;
    });
    void dx;
    return deepFreeze({
        kind: 'riemann-limit',
        range: [a, b],
        value,
        sampleValues,
    });
}
/** Estimate asymptotic power-law order u_n ~ c * n^alpha as n -> ∞. */
export function computeSequenceAsymptotic(target, options = {}) {
    const op = 'computeSequenceAsymptotic';
    assertPlainObject(options, op);
    rejectUnknownKeys(options, ['n1', 'n2'], op);
    const seq = typeof target === 'string' ? createSequence(target) : target;
    const n1 = options.n1 ?? 200;
    const n2 = options.n2 ?? n1 * 2;
    const u1 = seq.term(n1);
    const u2 = seq.term(n2);
    const u4 = seq.term(n2 * 2);
    if (!Number.isFinite(u1) || !Number.isFinite(u2) || !Number.isFinite(u4) || Math.abs(u1) < 1e-14 || Math.abs(u2) < 1e-14) {
        return deepFreeze({
            kind: 'sequence-asymptotic',
            alpha: null,
            coefficient: null,
            expr: null,
            growthClass: 'indeterminate',
        });
    }
    const a1 = Math.log(Math.abs(u2 / u1)) / Math.log(n2 / n1);
    const a2 = Math.log(Math.abs(u4 / u2)) / Math.log(2);
    if (!Number.isFinite(a1) || !Number.isFinite(a2) || Math.abs(a2 - a1) > 0.15) {
        return deepFreeze({
            kind: 'sequence-asymptotic',
            alpha: null,
            coefficient: null,
            expr: null,
            growthClass: 'superpolynomial',
        });
    }
    const alpha = Math.round(a2 * 1000) / 1000;
    const coeffRaw = u4 / Math.pow(n2 * 2, alpha);
    const coefficient = Math.round(coeffRaw * 1e6) / 1e6;
    const growthClass = alpha < -1e-3 ? 'decaying' : Math.abs(alpha) <= 1e-3 ? 'constant' : 'polynomial';
    const expr = `${coefficient} * n^(${alpha})`;
    return deepFreeze({
        kind: 'sequence-asymptotic',
        alpha,
        coefficient,
        expr,
        growthClass,
    });
}
