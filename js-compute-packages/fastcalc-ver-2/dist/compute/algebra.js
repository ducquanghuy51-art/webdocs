import { defaultContext } from '../core/context.js';
import { FastCalcError, FASTCALC_ERROR_CODES } from '../errors/index.js';
import { gcdBigInt, lcmBigInt, ratAbs, ratAdd, ratCompare, ratDiv, ratEquals, ratMul, ratNeg, ratNormalize, ratParse, ratPow, ratSub, ratToNumber, ratToString, } from '../internal/math/index.js';
import { extractVariables, getCallArgs, makeCallNode, parseExpression, } from '../internal/parser/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertPlainObject, rejectUnknownKeys, validateId } from '../internal/validation/index.js';
import { evaluateExact } from './exact.js';
const MAX_EXPAND_EXPONENT = 20;
const MAX_EXPAND_TERMS = 500;
let polyAutoIdCounter = 0;
function nextPolyId() {
    polyAutoIdCounter += 1;
    return `poly_${polyAutoIdCounter}`;
}
function isAstNode(input) {
    return (typeof input === 'object' &&
        input !== null &&
        'kind' in input &&
        typeof input.kind === 'string' &&
        ['number', 'ident', 'unary', 'binary', 'call'].includes(input.kind));
}
function toAst(exprOrAst, operation) {
    if (typeof exprOrAst === 'string')
        return parseExpression(exprOrAst);
    if (isAstNode(exprOrAst))
        return exprOrAst;
    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, 'Expected an expression string or ExprNode AST.');
}
// ============================================================================
// AST Exact Rational Helpers & Formatting (Expr / LaTeX)
// ============================================================================
function ratToAst(r) {
    const n = ratNormalize(r.num, r.den);
    if (n.den === 1n) {
        const numVal = Number(n.num);
        if (n.num < 0n) {
            return { kind: 'unary', op: '-', arg: { kind: 'number', value: Math.abs(numVal) } };
        }
        return { kind: 'number', value: numVal };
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
function tryAstAsRat(node) {
    if (node.kind === 'number') {
        return ratParse(node.value);
    }
    if (node.kind === 'unary') {
        const inner = tryAstAsRat(node.arg);
        if (!inner)
            return null;
        return node.op === '-' ? ratNeg(inner) : inner;
    }
    if (node.kind === 'binary' && node.op === '/') {
        const l = tryAstAsRat(node.left);
        const r = tryAstAsRat(node.right);
        if (l && r && r.num !== 0n) {
            return ratDiv(l, r);
        }
    }
    return null;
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
function astToKey(node) {
    switch (node.kind) {
        case 'number':
            return `#${node.value}`;
        case 'ident':
            return `$${node.name}`;
        case 'unary':
            return `(${node.op}${astToKey(node.arg)})`;
        case 'call':
            return `${node.name}(${getCallArgs(node).map(astToKey).join(',')})`;
        case 'binary':
            return `(${astToKey(node.left)}${node.op}${astToKey(node.right)})`;
    }
}
function precedence(node) {
    switch (node.kind) {
        case 'number':
        case 'ident':
        case 'call':
            return 5;
        case 'binary':
            if (node.op === '^')
                return 4;
            if (node.op === '*' || node.op === '/')
                return 2;
            return 1;
        case 'unary':
            return 3;
    }
}
export function formatAstExpr(node) {
    switch (node.kind) {
        case 'number':
            return Object.is(node.value, -0) ? '0' : String(node.value);
        case 'ident':
            return node.name;
        case 'unary': {
            if (node.op === '+')
                return formatAstExpr(node.arg);
            const inner = formatAstExpr(node.arg);
            const p = precedence(node.arg);
            return p < 3 || (node.arg.kind === 'binary' && node.arg.op === '^')
                ? `-${inner}`
                : `-(${inner})`;
        }
        case 'call':
            return `${node.name}(${getCallArgs(node).map(formatAstExpr).join(', ')})`;
        case 'binary': {
            const pSelf = precedence(node);
            const lStr = formatAstExpr(node.left);
            const rStr = formatAstExpr(node.right);
            const pLeft = precedence(node.left);
            const pRight = precedence(node.right);
            const leftOut = pLeft < pSelf || (node.op === '^' && (node.left.kind === 'unary' || (node.left.kind === 'binary' && node.left.op === '^')))
                ? `(${lStr})`
                : lStr;
            const rightNeedsParens = pRight < pSelf ||
                (pRight === pSelf && (node.op === '-' || node.op === '/')) ||
                (node.op === '^' && node.right.kind === 'unary');
            const rightOut = rightNeedsParens ? `(${rStr})` : rStr;
            if (node.op === '+' || node.op === '-') {
                return `${leftOut} ${node.op} ${rightOut}`;
            }
            return `${leftOut}${node.op}${rightOut}`;
        }
    }
}
const LATEX_FUNCTIONS = new Set([
    'sin',
    'cos',
    'tan',
    'cot',
    'sec',
    'csc',
    'asin',
    'acos',
    'atan',
    'exp',
    'ln',
    'log',
]);
function isNumericAtom(node) {
    if (node.kind === 'number')
        return true;
    if (node.kind === 'unary')
        return isNumericAtom(node.arg);
    if (node.kind === 'binary' && node.op === '/') {
        return isNumericAtom(node.left) && isNumericAtom(node.right);
    }
    return false;
}
export function formatAstLatex(node) {
    switch (node.kind) {
        case 'number':
            return Object.is(node.value, -0) ? '0' : String(node.value);
        case 'ident':
            if (node.name === 'pi' || node.name === 'PI')
                return '\\pi';
            return node.name;
        case 'unary': {
            if (node.op === '+')
                return formatAstLatex(node.arg);
            const inner = formatAstLatex(node.arg);
            return precedence(node.arg) < 3 ? `-(${inner})` : `-${inner}`;
        }
        case 'call': {
            const args = getCallArgs(node).map(formatAstLatex);
            const arg = args[0] ?? '';
            if (node.name === 'logBase' && args.length === 2) {
                return `\\log_{${args[0]}}(${args[1]})`;
            }
            switch (node.name) {
                case 'sqrt':
                    return `\\sqrt{${arg}}`;
                case 'cbrt':
                    return `\\sqrt[3]{${arg}}`;
                case 'abs':
                    return `\\left|${arg}\\right|`;
                case 'floor':
                    return `\\lfloor ${arg} \\rfloor`;
                case 'ceil':
                    return `\\lceil ${arg} \\rceil`;
                case 'log2':
                    return `\\log_{2}(${arg})`;
                default:
                    if (LATEX_FUNCTIONS.has(node.name)) {
                        return `\\${node.name}(${args.join(', ')})`;
                    }
                    return `\\operatorname{${node.name}}(${args.join(', ')})`;
            }
        }
        case 'binary': {
            if (node.op === '/') {
                return `\\frac{${formatAstLatex(node.left)}}{${formatAstLatex(node.right)}}`;
            }
            if (node.op === '^') {
                const pLeft = precedence(node.left);
                const lStr = formatAstLatex(node.left);
                const base = pLeft < 4 || node.left.kind === 'unary' || (node.left.kind === 'binary' && node.left.op === '/')
                    ? `\\left(${lStr}\\right)`
                    : lStr;
                return `${base}^{${formatAstLatex(node.right)}}`;
            }
            const pSelf = precedence(node);
            const lStr = formatAstLatex(node.left);
            const rStr = formatAstLatex(node.right);
            const leftOut = precedence(node.left) < pSelf ? `(${lStr})` : lStr;
            const rightNeedsParens = precedence(node.right) < pSelf ||
                (precedence(node.right) === pSelf && node.op === '-');
            const rightOut = rightNeedsParens ? `(${rStr})` : rStr;
            if (node.op === '*') {
                if (isNumericAtom(node.left) && !isNumericAtom(node.right)) {
                    return `${leftOut}${rightOut}`;
                }
                return `${leftOut} \\cdot ${rightOut}`;
            }
            return `${leftOut} ${node.op} ${rightOut}`;
        }
    }
}
function monomialKey(factors) {
    const keys = Object.keys(factors).sort();
    if (keys.length === 0)
        return '';
    return keys.map((k) => `${k}^${factors[k]}`).join('*');
}
function polyZero() {
    return new Map();
}
function polyConst(r) {
    const m = new Map();
    const n = ratNormalize(r.num, r.den);
    if (n.num !== 0n) {
        m.set('', { coeff: n, factors: {} });
    }
    return m;
}
function polyAtom(atomKey) {
    const m = new Map();
    const factors = { [atomKey]: 1 };
    m.set(monomialKey(factors), { coeff: ratNormalize(1n, 1n), factors });
    return m;
}
function polyAdd(a, b, sign = 1) {
    const out = new Map(a);
    for (const [k, term] of b.entries()) {
        const signedCoeff = sign === 1 ? term.coeff : ratNeg(term.coeff);
        const existing = out.get(k);
        if (!existing) {
            out.set(k, { coeff: signedCoeff, factors: term.factors });
        }
        else {
            const sum = ratAdd(existing.coeff, signedCoeff);
            if (sum.num === 0n) {
                out.delete(k);
            }
            else {
                out.set(k, { coeff: sum, factors: existing.factors });
            }
        }
    }
    if (out.size > MAX_EXPAND_TERMS) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.LIMIT_EXCEEDED, 'expandExpression', `Expanded expression exceeds term limit (${MAX_EXPAND_TERMS}).`);
    }
    return out;
}
function polyMul(a, b) {
    const out = new Map();
    for (const ta of a.values()) {
        for (const tb of b.values()) {
            const coeff = ratMul(ta.coeff, tb.coeff);
            if (coeff.num === 0n)
                continue;
            const merged = { ...ta.factors };
            for (const [atom, exp] of Object.entries(tb.factors)) {
                merged[atom] = (merged[atom] ?? 0) + exp;
            }
            const key = monomialKey(merged);
            const existing = out.get(key);
            if (!existing) {
                out.set(key, { coeff, factors: merged });
            }
            else {
                const sum = ratAdd(existing.coeff, coeff);
                if (sum.num === 0n)
                    out.delete(key);
                else
                    out.set(key, { coeff: sum, factors: existing.factors });
            }
            if (out.size > MAX_EXPAND_TERMS) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.LIMIT_EXCEEDED, 'expandExpression', `Expanded expression exceeds term limit (${MAX_EXPAND_TERMS}).`);
            }
        }
    }
    return out;
}
function polyPow(base, exp) {
    if (exp < 0 || !Number.isInteger(exp)) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'expandExpression', 'Polynomial expansion exponent must be a non-negative integer.');
    }
    if (exp > MAX_EXPAND_EXPONENT) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.LIMIT_EXCEEDED, 'expandExpression', `Expansion exponent (${exp}) exceeds limit (${MAX_EXPAND_EXPONENT}).`);
    }
    if (exp === 0)
        return polyConst({ num: 1n, den: 1n });
    let result = polyConst({ num: 1n, den: 1n });
    let cur = base;
    let e = exp;
    while (e > 0) {
        if (e % 2 === 1)
            result = polyMul(result, cur);
        e = Math.floor(e / 2);
        if (e > 0)
            cur = polyMul(cur, cur);
    }
    return result;
}
export function expandToPolyMap(node, atomRegistry) {
    switch (node.kind) {
        case 'number':
            return polyConst(ratParse(node.value));
        case 'ident': {
            const key = `id:${node.name}`;
            atomRegistry.set(key, node);
            return polyAtom(key);
        }
        case 'unary': {
            const inner = expandToPolyMap(node.arg, atomRegistry);
            return node.op === '-' ? polyAdd(polyZero(), inner, -1) : inner;
        }
        case 'call': {
            const simpArgs = getCallArgs(node).map(simplifyAstNode);
            const callNode = makeCallNode(node.name, simpArgs);
            if (extractVariables(callNode).length === 0) {
                const evalRes = evaluateExact(callNode, {});
                if (evalRes.isExact && evalRes.rat) {
                    return polyConst(evalRes.rat);
                }
            }
            const key = `ast:${astToKey(callNode)}`;
            atomRegistry.set(key, callNode);
            return polyAtom(key);
        }
        case 'binary': {
            if (node.op === '+') {
                return polyAdd(expandToPolyMap(node.left, atomRegistry), expandToPolyMap(node.right, atomRegistry), 1);
            }
            if (node.op === '-') {
                return polyAdd(expandToPolyMap(node.left, atomRegistry), expandToPolyMap(node.right, atomRegistry), -1);
            }
            if (node.op === '*') {
                return polyMul(expandToPolyMap(node.left, atomRegistry), expandToPolyMap(node.right, atomRegistry));
            }
            if (node.op === '/') {
                const rightMap = expandToPolyMap(node.right, atomRegistry);
                if (rightMap.size === 0) {
                    throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, 'expandExpression', 'Division by zero in algebraic expression.', { reason: 'division-by-zero' });
                }
                if (rightMap.size === 1 && rightMap.has('')) {
                    const denTerm = rightMap.get('');
                    const inv = ratDiv({ num: 1n, den: 1n }, denTerm.coeff);
                    return polyMul(expandToPolyMap(node.left, atomRegistry), polyConst(inv));
                }
                const leftSimp = polyMapToAst(expandToPolyMap(node.left, atomRegistry), atomRegistry);
                const rightSimp = polyMapToAst(rightMap, atomRegistry);
                const divNode = { kind: 'binary', op: '/', left: leftSimp, right: rightSimp };
                const key = `ast:${astToKey(divNode)}`;
                atomRegistry.set(key, divNode);
                return polyAtom(key);
            }
            // '^'
            const rightRat = tryAstAsRat(simplifyAstNode(node.right));
            if (rightRat && rightRat.den === 1n && rightRat.num >= 0n) {
                const expNum = Number(rightRat.num);
                if (expNum > MAX_EXPAND_EXPONENT) {
                    throw new FastCalcError(FASTCALC_ERROR_CODES.LIMIT_EXCEEDED, 'expandExpression', `Expansion exponent (${expNum}) exceeds limit (${MAX_EXPAND_EXPONENT}).`);
                }
                const leftMap = expandToPolyMap(node.left, atomRegistry);
                return polyPow(leftMap, expNum);
            }
            const leftSimp = simplifyAstNode(node.left);
            const rightSimp = simplifyAstNode(node.right);
            const powNode = { kind: 'binary', op: '^', left: leftSimp, right: rightSimp };
            const key = `ast:${astToKey(powNode)}`;
            atomRegistry.set(key, powNode);
            return polyAtom(key);
        }
    }
}
function totalDegree(term) {
    let d = 0;
    for (const e of Object.values(term.factors))
        d += e;
    return d;
}
function buildTermAst(absCoeff, factors, atomRegistry) {
    const atomKeys = Object.keys(factors).sort();
    const parts = [];
    const one = { num: 1n, den: 1n };
    if (!ratEquals(absCoeff, one) || atomKeys.length === 0) {
        parts.push(ratToAst(absCoeff));
    }
    for (const k of atomKeys) {
        const exp = factors[k] ?? 1;
        const base = atomRegistry.get(k) ?? { kind: 'ident', name: k.replace(/^id:/, '') };
        if (exp === 1) {
            parts.push(base);
        }
        else {
            parts.push({ kind: 'binary', op: '^', left: base, right: { kind: 'number', value: exp } });
        }
    }
    let acc = parts[0];
    for (let i = 1; i < parts.length; i += 1) {
        acc = { kind: 'binary', op: '*', left: acc, right: parts[i] };
    }
    return acc;
}
export function polyMapToAst(poly, atomRegistry) {
    if (poly.size === 0)
        return { kind: 'number', value: 0 };
    const terms = [...poly.values()].sort((a, b) => {
        const da = totalDegree(a);
        const db = totalDegree(b);
        if (da !== db)
            return db - da;
        return monomialKey(a.factors).localeCompare(monomialKey(b.factors));
    });
    let acc = null;
    for (const term of terms) {
        const isNeg = term.coeff.num < 0n;
        const absC = ratAbs(term.coeff);
        const unsignedAst = buildTermAst(absC, term.factors, atomRegistry);
        if (acc === null) {
            acc = isNeg ? { kind: 'unary', op: '-', arg: unsignedAst } : unsignedAst;
        }
        else {
            acc = {
                kind: 'binary',
                op: isNeg ? '-' : '+',
                left: acc,
                right: unsignedAst,
            };
        }
    }
    return acc ?? { kind: 'number', value: 0 };
}
export function simplifyAstNode(node) {
    switch (node.kind) {
        case 'number':
        case 'ident':
            return node;
        case 'unary': {
            const arg = simplifyAstNode(node.arg);
            if (node.op === '+')
                return arg;
            const r = tryAstAsRat(arg);
            if (r)
                return ratToAst(ratNeg(r));
            if (arg.kind === 'unary' && arg.op === '-')
                return arg.arg;
            return { kind: 'unary', op: '-', arg };
        }
        case 'call': {
            const args = getCallArgs(node).map(simplifyAstNode);
            const candidate = makeCallNode(node.name, args);
            if (extractVariables(candidate).length === 0) {
                const evalRes = evaluateExact(candidate, {});
                if (evalRes.isExact && evalRes.rat) {
                    return ratToAst(evalRes.rat);
                }
            }
            return candidate;
        }
        case 'binary': {
            const left = simplifyAstNode(node.left);
            const right = simplifyAstNode(node.right);
            const rl = tryAstAsRat(left);
            const rr = tryAstAsRat(right);
            if (rl && rr) {
                if (node.op === '+')
                    return ratToAst(ratAdd(rl, rr));
                if (node.op === '-')
                    return ratToAst(ratSub(rl, rr));
                if (node.op === '*')
                    return ratToAst(ratMul(rl, rr));
                if (node.op === '/') {
                    if (rr.num === 0n) {
                        throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, 'simplifyExpression', 'Division by zero in expression.', { reason: 'division-by-zero' });
                    }
                    return ratToAst(ratDiv(rl, rr));
                }
                if (node.op === '^' && rr.den === 1n && rr.num >= -20n && rr.num <= 20n) {
                    return ratToAst(ratPow(rl, rr.num));
                }
            }
            if (node.op === '+') {
                if (rl && rl.num === 0n)
                    return right;
                if (rr && rr.num === 0n)
                    return left;
                if (astEquals(left, right)) {
                    return { kind: 'binary', op: '*', left: { kind: 'number', value: 2 }, right: left };
                }
                if (right.kind === 'unary' && right.op === '-') {
                    return simplifyAstNode({ kind: 'binary', op: '-', left, right: right.arg });
                }
            }
            if (node.op === '-') {
                if (rr && rr.num === 0n)
                    return left;
                if (rl && rl.num === 0n)
                    return simplifyAstNode({ kind: 'unary', op: '-', arg: right });
                if (astEquals(left, right))
                    return { kind: 'number', value: 0 };
                if (right.kind === 'unary' && right.op === '-') {
                    return simplifyAstNode({ kind: 'binary', op: '+', left, right: right.arg });
                }
            }
            if (node.op === '*') {
                if ((rl && rl.num === 0n) || (rr && rr.num === 0n))
                    return { kind: 'number', value: 0 };
                if (rl && rl.num === 1n && rl.den === 1n)
                    return right;
                if (rr && rr.num === 1n && rr.den === 1n)
                    return left;
                if (rl && rl.num === -1n && rl.den === 1n)
                    return simplifyAstNode({ kind: 'unary', op: '-', arg: right });
                if (rr && rr.num === -1n && rr.den === 1n)
                    return simplifyAstNode({ kind: 'unary', op: '-', arg: left });
            }
            if (node.op === '/') {
                if (rr && rr.num === 0n) {
                    throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, 'simplifyExpression', 'Division by zero in expression.', { reason: 'division-by-zero' });
                }
                if (rl && rl.num === 0n)
                    return { kind: 'number', value: 0 };
                if (rr && rr.num === 1n && rr.den === 1n)
                    return left;
                if (astEquals(left, right))
                    return { kind: 'number', value: 1 };
            }
            if (node.op === '^') {
                if (rr && rr.num === 0n)
                    return { kind: 'number', value: 1 };
                if (rr && rr.num === 1n && rr.den === 1n)
                    return left;
                if (rl && rl.num === 1n && rl.den === 1n)
                    return { kind: 'number', value: 1 };
                if (rl && rl.num === 0n && rr && rr.num > 0n)
                    return { kind: 'number', value: 0 };
                if (left.kind === 'binary' && left.op === '^') {
                    const innerExp = tryAstAsRat(left.right);
                    if (innerExp && rr && innerExp.den === 1n && rr.den === 1n) {
                        return simplifyAstNode({
                            kind: 'binary',
                            op: '^',
                            left: left.left,
                            right: ratToAst(ratMul(innerExp, rr)),
                        });
                    }
                }
            }
            return { kind: 'binary', op: node.op, left, right };
        }
    }
}
export function combineLikeAdditiveTerms(node) {
    // Flatten top-level +/- sums and merge like core factors without expanding products
    const terms = [];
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
            terms.push({ sign, node: n });
        }
    };
    collect(node, 1);
    if (terms.length <= 1)
        return node;
    const buckets = new Map();
    const order = [];
    for (const { sign, node: t } of terms) {
        let coeff = { num: BigInt(sign), den: 1n };
        let core = t;
        const directRat = tryAstAsRat(t);
        if (directRat) {
            coeff = ratMul(coeff, directRat);
            core = null;
        }
        else if (t.kind === 'binary' && t.op === '*') {
            const lr = tryAstAsRat(t.left);
            const rr = tryAstAsRat(t.right);
            if (lr) {
                coeff = ratMul(coeff, lr);
                core = t.right;
            }
            else if (rr) {
                coeff = ratMul(coeff, rr);
                core = t.left;
            }
        }
        else if (t.kind === 'binary' && t.op === '/') {
            const rr = tryAstAsRat(t.right);
            if (rr && rr.num !== 0n) {
                coeff = ratDiv(coeff, rr);
                core = t.left;
            }
        }
        const key = core === null ? '' : astToKey(core);
        const prev = buckets.get(key);
        if (!prev) {
            order.push(key);
            buckets.set(key, { coeff, core });
        }
        else {
            buckets.set(key, { coeff: ratAdd(prev.coeff, coeff), core: prev.core });
        }
    }
    let acc = null;
    for (const key of order) {
        const entry = buckets.get(key);
        if (!entry || entry.coeff.num === 0n)
            continue;
        const isNeg = entry.coeff.num < 0n;
        const absC = ratAbs(entry.coeff);
        let unsigned;
        if (entry.core === null) {
            unsigned = ratToAst(absC);
        }
        else if (absC.num === 1n && absC.den === 1n) {
            unsigned = entry.core;
        }
        else {
            unsigned = { kind: 'binary', op: '*', left: ratToAst(absC), right: entry.core };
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
/** Simplify an algebraic expression using exact rational constant folding and identity laws. */
export function simplifyExpression(exprOrAst) {
    const ast = toAst(exprOrAst, 'simplifyExpression');
    const simplified = combineLikeAdditiveTerms(simplifyAstNode(ast));
    const expr = formatAstExpr(simplified);
    const latex = formatAstLatex(simplified);
    const variables = extractVariables(simplified);
    return deepFreeze({
        kind: 'simplified-expression',
        expr,
        latex,
        variables,
    });
}
/** Expand products and non-negative integer powers of an expression and combine like terms. */
export function expandExpression(exprOrAst) {
    const ast = toAst(exprOrAst, 'expandExpression');
    const atomRegistry = new Map();
    const poly = expandToPolyMap(ast, atomRegistry);
    const expandedAst = polyMapToAst(poly, atomRegistry);
    const expr = formatAstExpr(expandedAst);
    const latex = formatAstLatex(expandedAst);
    const variables = extractVariables(expandedAst);
    return deepFreeze({
        kind: 'simplified-expression',
        expr,
        latex,
        variables,
    });
}
function isBigRatLike(v) {
    return (typeof v === 'object' &&
        v !== null &&
        'num' in v &&
        'den' in v &&
        typeof v.num === 'bigint' &&
        typeof v.den === 'bigint');
}
/** Convert an expression string, AST, polynomial, interval set, or BigRat to LaTeX. */
export function formatLatex(target) {
    if (typeof target === 'string') {
        return formatAstLatex(parseExpression(target));
    }
    if (isBigRatLike(target)) {
        const n = ratNormalize(target.num, target.den);
        if (n.den === 1n)
            return n.num.toString();
        const sign = n.num < 0n ? '-' : '';
        const absNum = n.num < 0n ? -n.num : n.num;
        return `${sign}\\frac{${absNum.toString()}}{${n.den.toString()}}`;
    }
    if (target && typeof target === 'object' && 'kind' in target) {
        if (target.kind === 'polynomial' || target.kind === 'interval-set') {
            return target.latex;
        }
        if (isAstNode(target)) {
            return formatAstLatex(target);
        }
    }
    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'formatLatex', 'Unsupported target for LaTeX formatting.');
}
// ============================================================================
// Univariate Polynomials Q[x]
// ============================================================================
export function trimPolyCoeffs(coeffs) {
    let end = coeffs.length;
    while (end > 0 && coeffs[end - 1]?.num === 0n) {
        end -= 1;
    }
    return coeffs.slice(0, end).map((c) => ratNormalize(c.num, c.den));
}
function formatPolyString(coeffs, variable, isLatex) {
    if (coeffs.length === 0)
        return '0';
    const parts = [];
    for (let deg = coeffs.length - 1; deg >= 0; deg -= 1) {
        const c = coeffs[deg];
        if (!c || c.num === 0n)
            continue;
        const isNeg = c.num < 0n;
        const absC = ratAbs(c);
        const isOne = absC.num === 1n && absC.den === 1n;
        let coeffPart = '';
        if (deg === 0 || !isOne) {
            if (isLatex) {
                coeffPart =
                    absC.den === 1n
                        ? absC.num.toString()
                        : `\\frac{${absC.num.toString()}}{${absC.den.toString()}}`;
            }
            else {
                coeffPart = absC.den === 1n ? absC.num.toString() : `(${absC.num.toString()}/${absC.den.toString()})`;
            }
        }
        let varPart = '';
        if (deg === 1) {
            varPart = variable;
        }
        else if (deg > 1) {
            varPart = isLatex ? `${variable}^{${deg}}` : `${variable}^${deg}`;
        }
        let termBody;
        if (!coeffPart) {
            termBody = varPart;
        }
        else if (!varPart) {
            termBody = coeffPart;
        }
        else {
            termBody = isLatex ? `${coeffPart}${varPart}` : `${coeffPart}*${varPart}`;
        }
        if (parts.length === 0) {
            parts.push(isNeg ? `-${termBody}` : termBody);
        }
        else {
            parts.push(isNeg ? ` - ${termBody}` : ` + ${termBody}`);
        }
    }
    return parts.join('');
}
function hornerNumber(coeffs, x) {
    if (coeffs.length === 0)
        return 0;
    let acc = 0;
    for (let i = coeffs.length - 1; i >= 0; i -= 1) {
        acc = acc * x + ratToNumber(coeffs[i]);
    }
    return acc;
}
function hornerExact(coeffs, x) {
    let acc = { num: 0n, den: 1n };
    for (let i = coeffs.length - 1; i >= 0; i -= 1) {
        acc = ratAdd(ratMul(acc, x), coeffs[i]);
    }
    return acc;
}
export function buildPolynomialEntity(rawCoeffs, variable, options = {}, operation = 'createPolynomial') {
    assertPlainObject(options, operation);
    rejectUnknownKeys(options, ['id', 'variable', 'descending', 'context', 'meta'], operation);
    const id = options.id !== undefined ? validateId(options.id, operation) : nextPolyId();
    const ctx = options.context ?? defaultContext;
    const coefficients = trimPolyCoeffs(rawCoeffs);
    const isZero = coefficients.length === 0;
    const degree = isZero ? -1 : coefficients.length - 1;
    const entity = deepFreeze({
        kind: 'polynomial',
        id,
        variable,
        degree,
        isZero,
        coefficients,
        expr: formatPolyString(coefficients, variable, false),
        latex: formatPolyString(coefficients, variable, true),
        evaluate: (x) => hornerNumber(coefficients, x),
        evaluateExact: (x) => hornerExact(coefficients, ratParse(x)),
        meta: options.meta,
    });
    if (options.id !== undefined) {
        return ctx.register(entity);
    }
    return entity;
}
export function extractUnivariateCoeffs(expr, variable, operation) {
    const ast = parseExpression(expr);
    const atomRegistry = new Map();
    const polyMap = expandToPolyMap(ast, atomRegistry);
    const coeffs = [];
    const varAtomKey = `id:${variable}`;
    for (const term of polyMap.values()) {
        const keys = Object.keys(term.factors);
        for (const k of keys) {
            if (k !== varAtomKey) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, `Expression is not a univariate polynomial in "${variable}" (unexpected term "${k}").`);
            }
        }
        const deg = term.factors[varAtomKey] ?? 0;
        while (coeffs.length <= deg)
            coeffs.push({ num: 0n, den: 1n });
        coeffs[deg] = ratAdd(coeffs[deg], term.coeff);
    }
    return coeffs;
}
/** Create an exact univariate polynomial entity over Q[x] from coefficients or expression string. */
export function createPolynomial(coeffsOrExpr, options = {}) {
    assertPlainObject(options, 'createPolynomial');
    rejectUnknownKeys(options, ['id', 'variable', 'descending', 'context', 'meta'], 'createPolynomial');
    const variable = options.variable ?? 'x';
    validateId(variable, 'createPolynomial');
    let rawCoeffs;
    if (typeof coeffsOrExpr === 'string') {
        rawCoeffs = extractUnivariateCoeffs(coeffsOrExpr, variable, 'createPolynomial');
    }
    else if (Array.isArray(coeffsOrExpr)) {
        const parsed = coeffsOrExpr.map((c) => ratParse(c));
        rawCoeffs = options.descending ? [...parsed].reverse() : parsed;
    }
    else {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'createPolynomial', 'Expected an array of coefficients or a polynomial expression string.');
    }
    return buildPolynomialEntity(rawCoeffs, variable, options, 'createPolynomial');
}
function resolvePoly(input, operation) {
    if (input && typeof input === 'object' && !Array.isArray(input) && 'kind' in input && input.kind === 'polynomial') {
        return input;
    }
    if (typeof input === 'string' || Array.isArray(input)) {
        return createPolynomial(input);
    }
    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, 'Expected a PolynomialEntity, coefficient array, or polynomial expression string.');
}
export function polyCoeffsAdd(a, b, sign = 1) {
    const len = Math.max(a.length, b.length);
    const out = [];
    for (let i = 0; i < len; i += 1) {
        const ca = a[i] ?? { num: 0n, den: 1n };
        const cb = b[i] ?? { num: 0n, den: 1n };
        out.push(sign === 1 ? ratAdd(ca, cb) : ratSub(ca, cb));
    }
    return trimPolyCoeffs(out);
}
export function polyCoeffsMul(a, b) {
    if (a.length === 0 || b.length === 0)
        return [];
    const out = Array.from({ length: a.length + b.length - 1 }, () => ({ num: 0n, den: 1n }));
    for (let i = 0; i < a.length; i += 1) {
        for (let j = 0; j < b.length; j += 1) {
            out[i + j] = ratAdd(out[i + j], ratMul(a[i], b[j]));
        }
    }
    return trimPolyCoeffs(out);
}
export function polyCoeffsDiv(a, b, operation) {
    const dividend = trimPolyCoeffs(a);
    const divisor = trimPolyCoeffs(b);
    if (divisor.length === 0) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, operation, 'Polynomial division by zero polynomial.', { reason: 'division-by-zero' });
    }
    const rem = [...dividend];
    const degDiv = divisor.length - 1;
    const leadDiv = divisor[degDiv];
    if (rem.length - 1 < degDiv) {
        return { quotient: [], remainder: trimPolyCoeffs(rem) };
    }
    const quot = Array.from({ length: rem.length - degDiv }, () => ({ num: 0n, den: 1n }));
    for (let k = rem.length - 1; k >= degDiv; k -= 1) {
        const c = rem[k];
        if (!c || c.num === 0n)
            continue;
        const factor = ratDiv(c, leadDiv);
        const shift = k - degDiv;
        quot[shift] = factor;
        for (let j = 0; j <= degDiv; j += 1) {
            rem[shift + j] = ratSub(rem[shift + j], ratMul(factor, divisor[j]));
        }
    }
    return {
        quotient: trimPolyCoeffs(quot),
        remainder: trimPolyCoeffs(rem),
    };
}
export function polyCoeffsGcd(a, b) {
    let x = trimPolyCoeffs(a);
    let y = trimPolyCoeffs(b);
    while (y.length > 0) {
        const { remainder } = polyCoeffsDiv(x, y, 'computePolynomialOp');
        x = y;
        y = remainder;
    }
    if (x.length === 0)
        return [];
    const lead = x[x.length - 1];
    return x.map((c) => ratDiv(c, lead));
}
function positiveDivisorsBigInt(nAbs) {
    if (nAbs === 0n)
        return [1n];
    if (nAbs > 1000000000000n) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.LIMIT_EXCEEDED, 'computePolynomial', 'Integer coefficient is too large for exact divisor enumeration.');
    }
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
function formatLinearFactor(root, variable) {
    const r = ratNormalize(root.num, root.den);
    if (r.num === 0n) {
        return { factor: variable, latex: variable };
    }
    const sign = r.num < 0n ? ' + ' : ' - ';
    const absNum = r.num < 0n ? -r.num : r.num;
    if (r.den === 1n) {
        const s = `${variable}${sign}${absNum.toString()}`;
        return { factor: s, latex: s };
    }
    const lead = r.den.toString();
    const s = `${lead}*${variable}${sign}${absNum.toString()}`;
    const l = `${lead}${variable}${sign}${absNum.toString()}`;
    return { factor: s, latex: l };
}
/** Analyze a univariate polynomial: derivative, antiderivative, rational roots, factorization over Q, and Vieta formulas. */
export function computePolynomial(polyInput, options = {}) {
    assertPlainObject(options, 'computePolynomial');
    rejectUnknownKeys(options, ['at'], 'computePolynomial');
    const poly = resolvePoly(polyInput, 'computePolynomial');
    const coeffs = poly.coefficients;
    const v = poly.variable;
    const derivCoeffs = [];
    for (let i = 1; i < coeffs.length; i += 1) {
        derivCoeffs.push(ratMul(coeffs[i], { num: BigInt(i), den: 1n }));
    }
    const derivative = buildPolynomialEntity(derivCoeffs, v);
    const antiCoeffs = [{ num: 0n, den: 1n }];
    for (let i = 0; i < coeffs.length; i += 1) {
        antiCoeffs.push(ratDiv(coeffs[i], { num: BigInt(i + 1), den: 1n }));
    }
    const antiderivative = buildPolynomialEntity(antiCoeffs, v);
    const rationalRootsList = [];
    const rationalFactors = [];
    let working = [...coeffs];
    if (working.length > 1) {
        // Factor out root x = 0 first
        let zeroMult = 0;
        while (working.length > 1 && working[0]?.num === 0n) {
            zeroMult += 1;
            working = working.slice(1);
        }
        if (zeroMult > 0) {
            const zeroRat = { num: 0n, den: 1n };
            rationalRootsList.push(zeroRat);
            rationalFactors.push({
                factor: zeroMult === 1 ? v : `${v}^${zeroMult}`,
                latex: zeroMult === 1 ? v : `${v}^{${zeroMult}}`,
                root: '0',
                multiplicity: zeroMult,
            });
        }
        if (working.length > 1) {
            let commonDen = 1n;
            for (const c of working) {
                commonDen = lcmBigInt(commonDen, c.den);
            }
            const intC = working.map((c) => (c.num * commonDen) / c.den);
            const a0 = intC[0];
            const an = intC[intC.length - 1];
            const pDivs = positiveDivisorsBigInt(a0 < 0n ? -a0 : a0);
            const qDivs = positiveDivisorsBigInt(an < 0n ? -an : an);
            const candidates = [];
            for (const p of pDivs) {
                for (const q of qDivs) {
                    if (gcdBigInt(p, q) !== 1n)
                        continue;
                    candidates.push(ratNormalize(p, q));
                    candidates.push(ratNormalize(-p, q));
                }
            }
            for (const cand of candidates) {
                if (working.length <= 1)
                    break;
                let mult = 0;
                while (working.length > 1 && hornerExact(working, cand).num === 0n) {
                    mult += 1;
                    const divisor = [ratNeg(cand), { num: 1n, den: 1n }];
                    working = [...polyCoeffsDiv(working, divisor, 'computePolynomial').quotient];
                }
                if (mult > 0) {
                    rationalRootsList.push(cand);
                    const fmt = formatLinearFactor(cand, v);
                    rationalFactors.push({
                        factor: mult === 1 ? `(${fmt.factor})` : `(${fmt.factor})^${mult}`,
                        latex: mult === 1 ? `(${fmt.latex})` : `(${fmt.latex})^{${mult}}`,
                        root: ratToString(cand),
                        multiplicity: mult,
                    });
                }
            }
        }
    }
    rationalRootsList.sort((a, b) => ratCompare(a, b));
    const rationalRoots = rationalRootsList.map(ratToString);
    const remTrimmed = trimPolyCoeffs(working);
    const remainderFactor = remTrimmed.length > 1 ? formatPolyString(remTrimmed, v, false) : null;
    let vieta = null;
    if (poly.degree >= 1) {
        const an = coeffs[poly.degree];
        const elem = [];
        for (let k = 1; k <= poly.degree; k += 1) {
            const ak = coeffs[poly.degree - k];
            const sign = { num: k % 2 === 1 ? -1n : 1n, den: 1n };
            elem.push(ratToString(ratMul(sign, ratDiv(ak, an))));
        }
        vieta = {
            sumOfRoots: elem[0],
            productOfRoots: elem[elem.length - 1],
            elementarySymmetric: elem,
        };
    }
    let valueAt = undefined;
    if (options.at !== undefined) {
        const exactRat = poly.evaluateExact(options.at);
        const numVal = ratToNumber(exactRat);
        const exactStr = ratToString(exactRat);
        valueAt = {
            value: Number.isFinite(numVal) ? numVal : null,
            exact: exactStr,
            display: exactStr,
        };
    }
    return deepFreeze({
        kind: 'polynomial-analysis',
        variable: v,
        degree: poly.degree,
        isZero: poly.isZero,
        leadingCoeff: poly.isZero ? '0' : ratToString(coeffs[coeffs.length - 1]),
        coefficients: coeffs.map(ratToString),
        expr: poly.expr,
        latex: poly.latex,
        derivative,
        antiderivative,
        rationalRoots,
        rationalFactors,
        remainderFactor,
        vieta,
        valueAt,
    });
}
/** Perform exact univariate polynomial operations over Q[x]: add, sub, mul, div, gcd, compose. */
export function computePolynomialOp(aInput, op, bInput) {
    const a = resolvePoly(aInput, 'computePolynomialOp');
    const b = resolvePoly(bInput, 'computePolynomialOp');
    const v = a.variable;
    switch (op) {
        case 'add':
            return deepFreeze({
                kind: 'polynomial-op',
                op,
                result: buildPolynomialEntity(polyCoeffsAdd(a.coefficients, b.coefficients, 1), v),
            });
        case 'sub':
            return deepFreeze({
                kind: 'polynomial-op',
                op,
                result: buildPolynomialEntity(polyCoeffsAdd(a.coefficients, b.coefficients, -1), v),
            });
        case 'mul':
            return deepFreeze({
                kind: 'polynomial-op',
                op,
                result: buildPolynomialEntity(polyCoeffsMul(a.coefficients, b.coefficients), v),
            });
        case 'div': {
            const { quotient, remainder } = polyCoeffsDiv(a.coefficients, b.coefficients, 'computePolynomialOp');
            return deepFreeze({
                kind: 'polynomial-op',
                op,
                quotient: buildPolynomialEntity(quotient, v),
                remainder: buildPolynomialEntity(remainder, v),
            });
        }
        case 'gcd':
            return deepFreeze({
                kind: 'polynomial-op',
                op,
                result: buildPolynomialEntity(polyCoeffsGcd(a.coefficients, b.coefficients), v),
            });
        case 'compose': {
            let acc = [];
            for (let i = a.coefficients.length - 1; i >= 0; i -= 1) {
                acc = polyCoeffsAdd(polyCoeffsMul(acc, b.coefficients), [a.coefficients[i]], 1);
            }
            return deepFreeze({
                kind: 'polynomial-op',
                op,
                result: buildPolynomialEntity(acc, v),
            });
        }
        default:
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, 'computePolynomialOp', `Unsupported polynomial operation "${String(op)}".`);
    }
}
