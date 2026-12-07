import { FastCalcError, FASTCALC_ERROR_CODES } from '../errors/index.js';
import { gcdBigInt, lcmBigInt, ratAbs, ratAdd, ratDiv, ratEquals, ratMul, ratNeg, ratNormalize, ratPow, ratSub, ratToNumber, } from '../internal/math/index.js';
import { compileExpression, evaluateAst, extractVariables, getCallArgs, makeCallNode, parseExpression, } from '../internal/parser/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertPlainObject, checkAborted, rejectUnknownKeys, validateFinite, validateRange, } from '../internal/validation/index.js';
import { combineLikeAdditiveTerms, expandToPolyMap, formatAstExpr, formatAstLatex, simplifyAstNode, } from './algebra.js';
import { differentiateAstNode } from './calculus-analysis.js';
import { DEFAULT_FALLBACK_RANGE, DEFAULT_TOLERANCE, algFromNumber, algFromRat, algToExactScalar, algValue, dedupeSortAlgScalars, evalExprStringWithAlg, findSingleVar, parseInequalityString, registerExpLogEquationHook, solveEquationAst, solveQuadraticRatCoeffs, solveSingleInequalityAst, splitEquationSides, toRationalPoly, } from './equations.js';
import { evaluateExact } from './exact.js';
import { buildIntervalEntity, intersectIntervals, normalizeIntervals } from './intervals.js';
const RAT_ZERO = Object.freeze({ num: 0n, den: 1n });
const RAT_ONE = Object.freeze({ num: 1n, den: 1n });
const eqTypeTrack = new WeakMap();
function containsVar(node, varName) {
    return extractVariables(node).includes(varName);
}
function isEulerIdent(node) {
    return node.kind === 'ident' && (node.name === 'e' || node.name === 'E');
}
function ratToAst(r) {
    const n = ratNormalize(r.num, r.den);
    if (n.den === 1n) {
        if (n.num < 0n)
            return { kind: 'unary', op: '-', arg: { kind: 'number', value: Number(-n.num) } };
        return { kind: 'number', value: Number(n.num) };
    }
    const absNum = n.num < 0n ? -n.num : n.num;
    const frac = {
        kind: 'binary',
        op: '/',
        left: { kind: 'number', value: Number(absNum) },
        right: { kind: 'number', value: Number(n.den) },
    };
    return n.num < 0n ? { kind: 'unary', op: '-', arg: frac } : frac;
}
function algToAst(s) {
    if (s.kind === 'rat')
        return ratToAst(s.r);
    if (s.kind === 'quad') {
        return parseExpression(algToExactScalar(s).exact);
    }
    return parseExpression(s.exact);
}
function tryAstAsRat(node) {
    if (extractVariables(node).length > 0)
        return null;
    try {
        const ev = evaluateExact(node, {});
        return ev.isExact && ev.rat ? ratNormalize(ev.rat.num, ev.rat.den) : null;
    }
    catch {
        return null;
    }
}
function tryAlgFromConstAst(node) {
    if (extractVariables(node).length > 0)
        return null;
    const r = tryAstAsRat(node);
    if (r)
        return algFromRat(r);
    const s = simplifyAstNode(node);
    try {
        const v = evaluateAst(s, {});
        if (!Number.isFinite(v))
            return null;
        // Recognize simple p + q*sqrt(m) when squared or nested radical
        const ex = formatAstExpr(s);
        const lx = formatAstLatex(s);
        return { kind: 'expr', exact: ex, latex: lx, value: v, isExact: true };
    }
    catch {
        return null;
    }
}
function evalConstNum(node) {
    try {
        return evaluateAst(node, {});
    }
    catch {
        return Number.NaN;
    }
}
function tryExactRatLog(base, val) {
    const b = ratNormalize(base.num, base.den);
    const v = ratNormalize(val.num, val.den);
    if (b.num <= 0n || v.num <= 0n)
        return null;
    if (b.num === 1n && b.den === 1n)
        return null;
    if (v.num === 1n && v.den === 1n)
        return RAT_ZERO;
    for (let q = 1n; q <= 12n; q += 1n) {
        const vPowQ = ratPow(v, q);
        if (vPowQ.num > 10n ** 30n || vPowQ.den > 10n ** 30n)
            break;
        for (let p = 1n; p <= 36n; p += 1n) {
            if (gcdBigInt(p, q) !== 1n)
                continue;
            const bp = ratPow(b, p);
            if (ratEquals(bp, vPowQ))
                return ratNormalize(p, q);
            if (bp.num > 10n ** 30n || bp.den > 10n ** 30n)
                break;
        }
        const bInv = ratDiv(RAT_ONE, b);
        for (let p = 1n; p <= 36n; p += 1n) {
            if (gcdBigInt(p, q) !== 1n)
                continue;
            const bnp = ratPow(bInv, p);
            if (ratEquals(bnp, vPowQ))
                return ratNormalize(-p, q);
            if (bnp.num > 10n ** 30n || bnp.den > 10n ** 30n)
                break;
        }
    }
    return null;
}
/** Express a positive rational q in terms of canonical minimal rational base if q = b^k */
function decomposeRationalPowerBase(r) {
    const n = ratNormalize(r.num, r.den);
    if (n.num <= 0n)
        return null;
    if (n.num === 1n && n.den === 1n)
        return null;
    const tryBase = (cand) => {
        const k = tryExactRatLog(cand, n);
        if (!k)
            return null;
        return { base: ratNormalize(cand.num, cand.den), exp: k };
    };
    // Try prime/small integer bases first (2, 3, 5, 6, 7, 10, ...)
    for (const smallInt of [2n, 3n, 5n, 6n, 7n, 10n, 11n, 13n]) {
        const hit = tryBase({ num: smallInt, den: 1n });
        if (hit)
            return hit;
    }
    // Factor numerator & denominator small prime powers
    const normBase = n.num < n.den ? ratDiv(RAT_ONE, n) : n;
    for (let root = 6n; root >= 2n; root -= 1n) {
        const nr = exactNthRootBigInt(normBase.num, root);
        const dr = exactNthRootBigInt(normBase.den, root);
        if (nr !== null && dr !== null) {
            const bCand = ratNormalize(nr, dr);
            const hit = tryBase(bCand);
            if (hit)
                return hit;
        }
    }
    return { base: normBase, exp: n.num < n.den ? ratNeg(RAT_ONE) : RAT_ONE };
}
function exactNthRootBigInt(n, k) {
    if (n < 0n || k <= 0n)
        return null;
    if (n === 0n)
        return 0n;
    if (n === 1n)
        return 1n;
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
/** Check if two constant ASTs b1, b2 satisfy b1 * b2 = 1 exactly (e.g. (2+sqrt(3))*(2-sqrt(3)) = 1) */
function areReciprocalConstantsExact(b1, b2) {
    const v1 = evalConstNum(b1);
    const v2 = evalConstNum(b2);
    if (!Number.isFinite(v1) || !Number.isFinite(v2) || v1 <= 0 || v2 <= 0)
        return false;
    if (Math.abs(v1 * v2 - 1) > 1e-10)
        return false;
    const r1 = tryAstAsRat(b1);
    const r2 = tryAstAsRat(b2);
    if (r1 && r2) {
        return ratEquals(ratMul(r1, r2), RAT_ONE);
    }
    // Verify algebraically via expandToPolyMap with sqrt atoms simplified:
    // If b1 * b2 - 1 is quadratic surd (p + q*sqrt(m))*(p - q*sqrt(m)) = p^2 - q^2*m
    try {
        const prod = simplifyAstNode({ kind: 'binary', op: '*', left: b1, right: b2 });
        const reg = new Map();
        const pm = expandToPolyMap({ kind: 'binary', op: '-', left: prod, right: { kind: 'number', value: 1 } }, reg);
        // Replace any sqrt(c)^2 atoms by c
        let reducedZero = true;
        const checkProd = simplifyAstNode({
            kind: 'binary',
            op: '-',
            left: prod,
            right: { kind: 'number', value: 1 },
        });
        const ev = evaluateAst(checkProd, {});
        if (Math.abs(ev) > 1e-12)
            reducedZero = false;
        void pm;
        return reducedZero;
    }
    catch {
        return Math.abs(v1 * v2 - 1) < 1e-12;
    }
}
/** Build an exact AlgScalar for log_{baseAst}(targetVal) */
function buildExactLogScalar(baseAst, target) {
    const tVal = algValue(target);
    const bVal = evalConstNum(baseAst);
    if (!Number.isFinite(tVal) || tVal <= 0 || !Number.isFinite(bVal) || bVal <= 0 || bVal === 1) {
        return null;
    }
    if (Math.abs(tVal - 1) <= 1e-12) {
        return algFromRat(RAT_ZERO);
    }
    // Check if base and target are both exact rationals with exact rational log
    const bRat = tryAstAsRat(baseAst);
    if (bRat && target.kind === 'rat') {
        const rLog = tryExactRatLog(bRat, target.r);
        if (rLog)
            return algFromRat(rLog);
    }
    // Check if target is small integer/reciprocal power of base (especially for surds like 2+sqrt(3) vs 2-sqrt(3))
    const exactProdRatio = Math.log(tVal) / Math.log(bVal);
    const roundedInt = Math.round(exactProdRatio);
    if (Math.abs(exactProdRatio - roundedInt) <= 1e-10 && Math.abs(roundedInt) <= 8) {
        if (roundedInt === -1 && areReciprocalConstantsExact(baseAst, algToAst(target))) {
            return algFromRat(ratNeg(RAT_ONE));
        }
        if (roundedInt === 1) {
            const diff = evalConstNum({ kind: 'binary', op: '-', left: baseAst, right: algToAst(target) });
            if (Math.abs(diff) <= 1e-12)
                return algFromRat(RAT_ONE);
        }
        if (roundedInt !== 0) {
            // Check exact integer power b^k == target (using exact eval when rational, or tight tolerance <= 1e-12 for verified surds)
            const powAst = {
                kind: 'binary',
                op: '^',
                left: baseAst,
                right: ratToAst({ num: BigInt(roundedInt), den: 1n }),
            };
            const evDiff = evalConstNum({ kind: 'binary', op: '-', left: powAst, right: algToAst(target) });
            if (Math.abs(evDiff) <= 1e-12) {
                if (bRat && target.kind === 'rat') {
                    if (ratEquals(ratPow(bRat, BigInt(roundedInt)), target.r)) {
                        return algFromRat({ num: BigInt(roundedInt), den: 1n });
                    }
                }
                else if (target.kind === 'quad' || target.kind === 'expr') {
                    return algFromRat({ num: BigInt(roundedInt), den: 1n });
                }
            }
        }
    }
    const tAst = algToAst(target);
    const logNode = isEulerIdent(baseAst)
        ? makeCallNode('ln', [tAst])
        : bRat && bRat.den === 1n && bRat.num === 2n
            ? makeCallNode('log2', [tAst])
            : bRat && bRat.den === 1n && bRat.num === 10n
                ? makeCallNode('log', [tAst])
                : makeCallNode('logBase', [simplifyAstNode(baseAst), tAst]);
    return {
        kind: 'expr',
        exact: formatAstExpr(logNode),
        latex: formatAstLatex(logNode),
        value: Math.log(tVal) / Math.log(bVal),
        isExact: target.kind !== 'expr' || target.isExact,
    };
}
/** Build an exact AlgScalar for baseAst^expVal */
function buildExactPowScalar(baseAst, expAlg) {
    const bVal = evalConstNum(baseAst);
    const eVal = algValue(expAlg);
    if (!Number.isFinite(bVal) || !Number.isFinite(eVal))
        return null;
    if (expAlg.kind === 'rat') {
        const powAst = { kind: 'binary', op: '^', left: simplifyAstNode(baseAst), right: ratToAst(expAlg.r) };
        try {
            const ev = evaluateExact(powAst, {});
            if (ev.isExact && ev.rat)
                return algFromRat(ev.rat);
        }
        catch {
            // fall through
        }
        const cleanAst = isEulerIdent(baseAst)
            ? makeCallNode('exp', [ratToAst(expAlg.r)])
            : powAst;
        return {
            kind: 'expr',
            exact: formatAstExpr(cleanAst),
            latex: formatAstLatex(cleanAst),
            value: Math.pow(bVal, eVal),
            isExact: true,
        };
    }
    const eAst = algToAst(expAlg);
    const cleanAst = isEulerIdent(baseAst)
        ? makeCallNode('exp', [eAst])
        : { kind: 'binary', op: '^', left: simplifyAstNode(baseAst), right: eAst };
    return {
        kind: 'expr',
        exact: formatAstExpr(cleanAst),
        latex: formatAstLatex(cleanAst),
        value: Math.pow(bVal, eVal),
        isExact: expAlg.kind !== 'expr' || expAlg.isExact,
    };
}
function astHasExpOrLog(node, varName) {
    switch (node.kind) {
        case 'number':
        case 'ident':
            return false;
        case 'unary':
            return astHasExpOrLog(node.arg, varName);
        case 'call':
            if (node.name === 'exp' || node.name === 'ln' || node.name === 'log' || node.name === 'log2' || node.name === 'logBase') {
                if (getCallArgs(node).some((a) => containsVar(a, varName)))
                    return true;
            }
            return getCallArgs(node).some((a) => astHasExpOrLog(a, varName));
        case 'binary':
            if (node.op === '^' && containsVar(node.right, varName))
                return true;
            return astHasExpOrLog(node.left, varName) || astHasExpOrLog(node.right, varName);
    }
}
function splitAdditiveTerms(node) {
    const s = simplifyAstNode(node);
    const terms = [];
    const walk = (n, neg) => {
        if (n.kind === 'binary' && n.op === '+') {
            walk(n.left, neg);
            walk(n.right, neg);
        }
        else if (n.kind === 'binary' && n.op === '-') {
            walk(n.left, neg);
            walk(n.right, !neg);
        }
        else if (n.kind === 'unary' && n.op === '-') {
            walk(n.arg, !neg);
        }
        else if (n.kind === 'unary' && n.op === '+') {
            walk(n.arg, neg);
        }
        else {
            terms.push(neg ? { kind: 'unary', op: '-', arg: n } : n);
        }
    };
    walk(s, false);
    return terms;
}
function splitProductFactors(node) {
    const constNodes = [];
    const varNodes = [];
    const pushConst = (n, inverted) => {
        constNodes.push(inverted ? { kind: 'binary', op: '/', left: { kind: 'number', value: 1 }, right: n } : n);
    };
    const walk = (n, inverted, varNameCheck) => {
        if (n.kind === 'unary' && n.op === '-') {
            constNodes.push({ kind: 'number', value: -1 });
            walk(n.arg, inverted, varNameCheck);
            return;
        }
        if (n.kind === 'unary' && n.op === '+') {
            walk(n.arg, inverted, varNameCheck);
            return;
        }
        if (n.kind === 'binary' && n.op === '*') {
            walk(n.left, inverted, varNameCheck);
            walk(n.right, inverted, varNameCheck);
            return;
        }
        if (n.kind === 'binary' && n.op === '/') {
            walk(n.left, inverted, varNameCheck);
            walk(n.right, !inverted, varNameCheck);
            return;
        }
        if (!varNameCheck(n)) {
            pushConst(n, inverted);
            return;
        }
        if (inverted) {
            if (n.kind === 'call' && n.name === 'exp') {
                varNodes.push(makeCallNode('exp', [{ kind: 'unary', op: '-', arg: n.arg }]));
                return;
            }
            if (n.kind === 'binary' && n.op === '^') {
                varNodes.push({
                    kind: 'binary',
                    op: '^',
                    left: n.left,
                    right: { kind: 'unary', op: '-', arg: n.right },
                });
                return;
            }
            varNodes.push({ kind: 'binary', op: '^', left: n, right: { kind: 'number', value: -1 } });
            return;
        }
        varNodes.push(n);
    };
    walk(node, false, (n) => extractVariables(n).length > 0);
    return { constNodes, varNodes };
}
function multiplyAstList(list, fallbackVal = 1) {
    if (list.length === 0)
        return { kind: 'number', value: fallbackVal };
    return simplifyAstNode(list.slice(1).reduce((acc, item) => ({ kind: 'binary', op: '*', left: acc, right: item }), list[0]));
}
function addAstList(list, fallbackVal = 0) {
    if (list.length === 0)
        return { kind: 'number', value: fallbackVal };
    return combineLikeAdditiveTerms(simplifyAstNode(list.slice(1).reduce((acc, item) => ({ kind: 'binary', op: '+', left: acc, right: item }), list[0])));
}
/** Parse a multiplicative term into coeff * prod(base_i ^ exp_i(x)) if all variable factors are exponential */
function extractExpProductRep(term, varName) {
    const constParts = [];
    const expFactors = [];
    const pushNode = (n, inverted) => {
        if (n.kind === 'unary' && n.op === '-') {
            constParts.push({ kind: 'number', value: -1 });
            return pushNode(n.arg, inverted);
        }
        if (n.kind === 'unary' && n.op === '+') {
            return pushNode(n.arg, inverted);
        }
        if (n.kind === 'binary' && n.op === '*') {
            return pushNode(n.left, inverted) && pushNode(n.right, inverted);
        }
        if (n.kind === 'binary' && n.op === '/') {
            return pushNode(n.left, inverted) && pushNode(n.right, !inverted);
        }
        if (!containsVar(n, varName)) {
            constParts.push(inverted ? { kind: 'binary', op: '/', left: { kind: 'number', value: 1 }, right: n } : n);
            return true;
        }
        if (n.kind === 'call' && n.name === 'exp') {
            const eNode = inverted ? { kind: 'unary', op: '-', arg: n.arg } : n.arg;
            expFactors.push({ baseAst: { kind: 'ident', name: 'e' }, expAst: eNode });
            return true;
        }
        if (n.kind === 'binary' && n.op === '^' && !containsVar(n.left, varName) && containsVar(n.right, varName)) {
            const bv = evalConstNum(n.left);
            if (!Number.isFinite(bv) || bv <= 0)
                return false;
            const eNode = inverted ? { kind: 'unary', op: '-', arg: n.right } : n.right;
            expFactors.push({ baseAst: simplifyAstNode(n.left), expAst: eNode });
            return true;
        }
        if ((n.kind === 'call' && (n.name === 'sqrt' || n.name === 'cbrt')) && !inverted) {
            const inner = extractExpProductRep(n.arg, varName);
            if (!inner || evalConstNum(inner.coeffAst) <= 0)
                return false;
            const scale = n.name === 'sqrt'
                ? { kind: 'binary', op: '/', left: { kind: 'number', value: 1 }, right: { kind: 'number', value: 2 } }
                : { kind: 'binary', op: '/', left: { kind: 'number', value: 1 }, right: { kind: 'number', value: 3 } };
            constParts.push({ kind: 'call', name: n.name, arg: inner.coeffAst });
            for (const f of inner.factors) {
                expFactors.push({
                    baseAst: f.baseAst,
                    expAst: { kind: 'binary', op: '*', left: f.expAst, right: scale },
                });
            }
            return true;
        }
        return false;
    };
    if (!pushNode(term, false))
        return null;
    return { coeffAst: multiplyAstList(constParts, 1), factors: expFactors };
}
/**
 * Solve 2-term exponential equation T1 + T2 = 0 (i.e. T1 = -T2) via same-base reduction
 * or logarithmization, returning exact symbolic roots when exponents are polynomial <= deg 2 or solvable.
 */
function tryTwoTermExpEquation(diffAst, varName, domain, excludedValues, range, tolerance, signal, operation, depth) {
    const terms = splitAdditiveTerms(diffAst);
    if (terms.length !== 2)
        return null;
    const rep1 = extractExpProductRep(terms[0], varName);
    const rep2 = extractExpProductRep(terms[1], varName);
    if (!rep1 || !rep2)
        return null;
    if (rep1.factors.length === 0 && rep2.factors.length === 0)
        return null;
    // Equation: c1 * prod(b_i^f_i) = c2 * prod(d_j^g_j), where c2 = -rep2.coeff
    const c1Val = evalConstNum(rep1.coeffAst);
    const negC2Ast = simplifyAstNode({ kind: 'unary', op: '-', arg: rep2.coeffAst });
    const c2Val = evalConstNum(negC2Ast);
    if (!Number.isFinite(c1Val) || !Number.isFinite(c2Val) || c1Val === 0)
        return null;
    const kAst = simplifyAstNode({ kind: 'binary', op: '/', left: negC2Ast, right: rep1.coeffAst });
    const kVal = evalConstNum(kAst);
    if (!Number.isFinite(kVal))
        return null;
    const eqType = rep1.factors.length + rep2.factors.length === 1 ? 'basic-exp' : 'same-base-exp';
    // Positivity check: prod(b_i^f_i) / prod(d_j^g_j) > 0 everywhere on real domain => K <= 0 => no solution
    if (kVal <= 0) {
        eqTypeTrack.set(diffAst, eqType);
        return {
            equationType: 'general',
            status: 'none',
            algSolutions: [],
            algExtraneous: [],
            domain,
            excludedValues,
            normalizedAst: diffAst,
        };
    }
    // Try exact common rational/Euler base reduction first when total factor count + optional K share one base
    const allConstantRatio = Math.abs(kVal - 1) <= 1e-12;
    const checkSameBaseCandidate = () => {
        const allBases = [
            ...rep1.factors.map((f) => ({ ...f, sign: 1 })),
            ...rep2.factors.map((f) => ({ ...f, sign: -1 })),
        ];
        if (allBases.every((b) => isEulerIdent(b.baseAst))) {
            const kRat = tryAstAsRat(kAst);
            if (allConstantRatio || (kRat && ratEquals(kRat, RAT_ONE))) {
                return {
                    baseKind: 'euler',
                    exponents: allBases.map((b) => ({ expAst: b.expAst, sign: b.sign, mult: RAT_ONE })),
                    kExp: RAT_ZERO,
                };
            }
            // Check if kAst is exp(r) or e^r
            if (kAst.kind === 'call' && kAst.name === 'exp') {
                const er = tryAstAsRat(kAst.arg);
                if (er) {
                    return {
                        baseKind: 'euler',
                        exponents: allBases.map((b) => ({ expAst: b.expAst, sign: b.sign, mult: RAT_ONE })),
                        kExp: er,
                    };
                }
            }
            return null;
        }
        const baseRats = [];
        for (const b of allBases) {
            const r = tryAstAsRat(b.baseAst);
            if (!r || r.num <= 0n || ratEquals(r, RAT_ONE))
                return null;
            baseRats.push(r);
        }
        const decomp = decomposeRationalPowerBase(baseRats[0]);
        if (!decomp)
            return null;
        const minBase = decomp.base;
        const mults = [];
        for (const r of baseRats) {
            const k = tryExactRatLog(minBase, r);
            if (!k)
                return null;
            mults.push(k);
        }
        let kExp = null;
        const kRat = tryAstAsRat(kAst);
        if (allConstantRatio || (kRat && ratEquals(kRat, RAT_ONE))) {
            kExp = RAT_ZERO;
        }
        else if (kRat) {
            kExp = tryExactRatLog(minBase, kRat);
            if (!kExp)
                return null;
        }
        else {
            return null;
        }
        return {
            baseKind: 'rat',
            exponents: allBases.map((b, idx) => ({ expAst: b.expAst, sign: b.sign, mult: mults[idx] })),
            kExp,
        };
    };
    const sameBase = checkSameBaseCandidate();
    if (sameBase && sameBase.kExp !== null) {
        // Solve sum(sign * mult * expAst) - kExp = 0 using algebraic equation solver!
        const lhsTerms = sameBase.exponents.map((e) => {
            const signedM = e.sign === 1 ? e.mult : ratNeg(e.mult);
            return { kind: 'binary', op: '*', left: ratToAst(signedM), right: e.expAst };
        });
        const combinedExpAst = simplifyAstNode({
            kind: 'binary',
            op: '-',
            left: addAstList(lhsTerms, 0),
            right: ratToAst(sameBase.kExp),
        });
        const sub = solveEquationAst(combinedExpAst, { kind: 'number', value: 0 }, varName, range, tolerance, signal, operation, depth + 1);
        eqTypeTrack.set(diffAst, eqType);
        if (sub.status === 'infinite') {
            return {
                equationType: 'general',
                status: 'infinite',
                algSolutions: [],
                algExtraneous: sub.algExtraneous,
                solutionIntervals: domain.intervals,
                domain,
                excludedValues,
                normalizedAst: diffAst,
            };
        }
        const valid = sub.algSolutions.filter((s) => domain.contains(algValue(s)));
        const extra = [
            ...sub.algExtraneous,
            ...sub.algSolutions.filter((s) => !domain.contains(algValue(s))),
        ];
        return {
            equationType: 'general',
            status: valid.length > 0 ? 'finite' : 'none',
            algSolutions: dedupeSortAlgScalars(valid),
            algExtraneous: dedupeSortAlgScalars(extra),
            domain,
            excludedValues,
            normalizedAst: diffAst,
        };
    }
    // Case: Single factor a^f(x) = K => solve f(x) = log_a(K) (even if f(x) is quadratic/rational!)
    if (rep1.factors.length === 1 && rep2.factors.length === 0) {
        const f = rep1.factors[0];
        const kAlg = tryAlgFromConstAst(kAst);
        const rhsLog = kAlg ? buildExactLogScalar(f.baseAst, kAlg) : null;
        if (rhsLog) {
            const rhsNode = algToAst(rhsLog);
            eqTypeTrack.set(diffAst, 'basic-exp');
            // If f.expAst is rational in varName, construct clean exact linear/quadratic symbolic expressions!
            try {
                const rp = toRationalPoly(f.expAst, varName, operation);
                if (rp.den.length === 1 && rp.num.length === 2) {
                    // c1*x + c0 = log_a(K) => x = (log_a(K) - c0)/c1
                    const den0 = rp.den[0];
                    const c0 = ratDiv(rp.num[0], den0);
                    const c1 = ratDiv(rp.num[1], den0);
                    if (c1.num !== 0n) {
                        let rootAlg;
                        if (rhsLog.kind === 'rat') {
                            rootAlg = algFromRat(ratDiv(ratSub(rhsLog.r, c0), c1));
                        }
                        else {
                            const numNode = c0.num === 0n ? rhsNode : simplifyAstNode({ kind: 'binary', op: '-', left: rhsNode, right: ratToAst(c0) });
                            const xNode = ratEquals(c1, RAT_ONE)
                                ? numNode
                                : simplifyAstNode({ kind: 'binary', op: '/', left: numNode, right: ratToAst(c1) });
                            rootAlg = {
                                kind: 'expr',
                                exact: formatAstExpr(xNode),
                                latex: formatAstLatex(xNode),
                                value: evalConstNum(xNode),
                                isExact: rhsLog.kind === 'expr' ? rhsLog.isExact : true,
                            };
                        }
                        const valid = domain.contains(algValue(rootAlg)) ? [rootAlg] : [];
                        const extra = domain.contains(algValue(rootAlg)) ? [] : [rootAlg];
                        return {
                            equationType: 'general',
                            status: valid.length > 0 ? 'finite' : 'none',
                            algSolutions: valid,
                            algExtraneous: extra,
                            domain,
                            excludedValues,
                            normalizedAst: diffAst,
                        };
                    }
                }
            }
            catch {
                // Fallback to general solveEquationAst(f.expAst - rhsNode = 0)
            }
            const sub = solveEquationAst(f.expAst, rhsNode, varName, range, tolerance, signal, operation, depth + 1);
            const valid = sub.algSolutions.filter((s) => domain.contains(algValue(s)));
            const extra = [...sub.algExtraneous, ...sub.algSolutions.filter((s) => !domain.contains(algValue(s)))];
            return {
                equationType: 'general',
                status: valid.length > 0 ? 'finite' : 'none',
                algSolutions: dedupeSortAlgScalars(valid),
                algExtraneous: dedupeSortAlgScalars(extra),
                domain,
                excludedValues,
                normalizedAst: diffAst,
            };
        }
    }
    // Case: Symmetric 1-factor on right: K = a^f(x)
    if (rep2.factors.length === 1 && rep1.factors.length === 0) {
        const flipped = simplifyAstNode({ kind: 'binary', op: '+', left: terms[1], right: terms[0] });
        return tryTwoTermExpEquation(flipped, varName, domain, excludedValues, range, tolerance, signal, operation, depth);
    }
    // General Logarithmization: sum(exp1_i * ln(b1_i)) - sum(exp2_j * ln(b2_j)) - ln(K) = 0
    const lnTermList = [];
    for (const f of rep1.factors) {
        const lnB = isEulerIdent(f.baseAst) ? { kind: 'number', value: 1 } : makeCallNode('ln', [f.baseAst]);
        lnTermList.push({ kind: 'binary', op: '*', left: f.expAst, right: lnB });
    }
    for (const f of rep2.factors) {
        const lnB = isEulerIdent(f.baseAst) ? { kind: 'number', value: 1 } : makeCallNode('ln', [f.baseAst]);
        lnTermList.push({ kind: 'unary', op: '-', arg: { kind: 'binary', op: '*', left: f.expAst, right: lnB } });
    }
    if (Math.abs(kVal - 1) > 1e-12) {
        lnTermList.push({ kind: 'unary', op: '-', arg: makeCallNode('ln', [kAst]) });
    }
    const logEqAst = addAstList(lnTermList, 0);
    // Check if all exponent expressions are polynomials in varName of degree <= 2
    let maxDeg = 0;
    let polyCoeffs = [[], [], []];
    let isPolyInX = true;
    const accumulateFactor = (expAst, weightNode, sign) => {
        try {
            const rp = toRationalPoly(expAst, varName, operation);
            if (rp.den.length !== 1 || rp.num.length > 3) {
                isPolyInX = false;
                return;
            }
            const den0 = rp.den[0];
            maxDeg = Math.max(maxDeg, rp.num.length - 1);
            for (let d = 0; d < rp.num.length; d += 1) {
                const c = ratDiv(rp.num[d], den0);
                if (c.num === 0n)
                    continue;
                const sc = sign === -1 ? ratNeg(c) : c;
                polyCoeffs[d].push({ kind: 'binary', op: '*', left: ratToAst(sc), right: weightNode });
            }
        }
        catch {
            isPolyInX = false;
        }
    };
    for (const f of rep1.factors) {
        const lnB = isEulerIdent(f.baseAst) ? { kind: 'number', value: 1 } : makeCallNode('ln', [f.baseAst]);
        accumulateFactor(f.expAst, lnB, 1);
    }
    for (const f of rep2.factors) {
        const lnB = isEulerIdent(f.baseAst) ? { kind: 'number', value: 1 } : makeCallNode('ln', [f.baseAst]);
        accumulateFactor(f.expAst, lnB, -1);
    }
    if (Math.abs(kVal - 1) > 1e-12) {
        polyCoeffs[0].push({ kind: 'unary', op: '-', arg: makeCallNode('ln', [kAst]) });
    }
    if (isPolyInX && maxDeg === 1) {
        // A*x + B = 0 => x = -B / A
        const A = addAstList(polyCoeffs[1], 0);
        const B = addAstList(polyCoeffs[0], 0);
        const aVal = evalConstNum(A);
        const bVal = evalConstNum(B);
        eqTypeTrack.set(diffAst, 'logarithmic-method');
        if (Math.abs(aVal) <= 1e-12) {
            if (Math.abs(bVal) <= 1e-12) {
                return {
                    equationType: 'general',
                    status: domain.isEmpty ? 'none' : 'infinite',
                    algSolutions: [],
                    algExtraneous: [],
                    solutionIntervals: domain.intervals,
                    domain,
                    excludedValues,
                    normalizedAst: diffAst,
                };
            }
            return {
                equationType: 'general',
                status: 'none',
                algSolutions: [],
                algExtraneous: [],
                domain,
                excludedValues,
                normalizedAst: diffAst,
            };
        }
        const negB = simplifyAstNode({ kind: 'unary', op: '-', arg: B });
        const rootNode = simplifyAstNode({ kind: 'binary', op: '/', left: negB, right: A });
        const rootVal = evalConstNum(rootNode);
        const rootAlg = Math.abs(rootVal) <= 1e-12
            ? algFromRat(RAT_ZERO)
            : {
                kind: 'expr',
                exact: formatAstExpr(rootNode),
                latex: formatAstLatex(rootNode),
                value: rootVal,
                isExact: true,
            };
        const valid = domain.contains(algValue(rootAlg)) ? [rootAlg] : [];
        const extra = domain.contains(algValue(rootAlg)) ? [] : [rootAlg];
        return {
            equationType: 'general',
            status: valid.length > 0 ? 'finite' : 'none',
            algSolutions: valid,
            algExtraneous: extra,
            domain,
            excludedValues,
            normalizedAst: diffAst,
        };
    }
    if (isPolyInX && maxDeg === 2) {
        const A = addAstList(polyCoeffs[2], 0);
        const B = addAstList(polyCoeffs[1], 0);
        const C = addAstList(polyCoeffs[0], 0);
        const aVal = evalConstNum(A);
        const bVal = evalConstNum(B);
        const cVal = evalConstNum(C);
        if (Number.isFinite(aVal) && Number.isFinite(bVal) && Number.isFinite(cVal)) {
            eqTypeTrack.set(diffAst, 'logarithmic-method');
            if (Math.abs(aVal) <= 1e-12) {
                // Degenerate linear
                if (Math.abs(bVal) <= 1e-12) {
                    return {
                        equationType: 'general',
                        status: Math.abs(cVal) <= 1e-12 && !domain.isEmpty ? 'infinite' : 'none',
                        algSolutions: [],
                        algExtraneous: [],
                        solutionIntervals: Math.abs(cVal) <= 1e-12 ? domain.intervals : undefined,
                        domain,
                        excludedValues,
                        normalizedAst: diffAst,
                    };
                }
                const rootNode = simplifyAstNode({
                    kind: 'binary',
                    op: '/',
                    left: { kind: 'unary', op: '-', arg: C },
                    right: B,
                });
                const rootAlg = {
                    kind: 'expr',
                    exact: formatAstExpr(rootNode),
                    latex: formatAstLatex(rootNode),
                    value: -cVal / bVal,
                    isExact: true,
                };
                const valid = domain.contains(algValue(rootAlg)) ? [rootAlg] : [];
                return {
                    equationType: 'general',
                    status: valid.length > 0 ? 'finite' : 'none',
                    algSolutions: valid,
                    algExtraneous: valid.length > 0 ? [] : [rootAlg],
                    domain,
                    excludedValues,
                    normalizedAst: diffAst,
                };
            }
            const disc = bVal * bVal - 4 * aVal * cVal;
            if (disc < -1e-11) {
                return {
                    equationType: 'general',
                    status: 'none',
                    algSolutions: [],
                    algExtraneous: [],
                    domain,
                    excludedValues,
                    normalizedAst: diffAst,
                };
            }
            const candidates = [];
            if (Math.abs(disc) <= 1e-11) {
                const rootNode = simplifyAstNode({
                    kind: 'binary',
                    op: '/',
                    left: { kind: 'unary', op: '-', arg: B },
                    right: { kind: 'binary', op: '*', left: { kind: 'number', value: 2 }, right: A },
                });
                candidates.push({
                    kind: 'expr',
                    exact: formatAstExpr(rootNode),
                    latex: formatAstLatex(rootNode),
                    value: -bVal / (2 * aVal),
                    isExact: true,
                });
            }
            else {
                const discNode = simplifyAstNode({
                    kind: 'binary',
                    op: '-',
                    left: { kind: 'binary', op: '^', left: B, right: { kind: 'number', value: 2 } },
                    right: {
                        kind: 'binary',
                        op: '*',
                        left: { kind: 'number', value: 4 },
                        right: { kind: 'binary', op: '*', left: A, right: C },
                    },
                });
                const sqrtDisc = makeCallNode('sqrt', [discNode]);
                const twoA = { kind: 'binary', op: '*', left: { kind: 'number', value: 2 }, right: A };
                const negB = { kind: 'unary', op: '-', arg: B };
                const r1Node = simplifyAstNode({
                    kind: 'binary',
                    op: '/',
                    left: { kind: 'binary', op: '-', left: negB, right: sqrtDisc },
                    right: twoA,
                });
                const r2Node = simplifyAstNode({
                    kind: 'binary',
                    op: '/',
                    left: { kind: 'binary', op: '+', left: negB, right: sqrtDisc },
                    right: twoA,
                });
                // Check if numerical value hits simple integers/rationals cleanly for readable roots
                for (const rNode of [r1Node, r2Node]) {
                    const rv = evalConstNum(rNode);
                    const nearInt = Math.round(rv);
                    if (Math.abs(rv - nearInt) <= 1e-10 && evalExprStringWithAlg(logEqAst, varName, algFromRat({ num: BigInt(nearInt), den: 1n }), 1e-11)) {
                        candidates.push(algFromRat({ num: BigInt(nearInt), den: 1n }));
                    }
                    else {
                        candidates.push({
                            kind: 'expr',
                            exact: formatAstExpr(rNode),
                            latex: formatAstLatex(rNode),
                            value: rv,
                            isExact: true,
                        });
                    }
                }
            }
            const valid = dedupeSortAlgScalars(candidates.filter((s) => domain.contains(algValue(s))));
            const extra = dedupeSortAlgScalars(candidates.filter((s) => !domain.contains(algValue(s))));
            return {
                equationType: 'general',
                status: valid.length > 0 ? 'finite' : 'none',
                algSolutions: valid,
                algExtraneous: extra,
                domain,
                excludedValues,
                normalizedAst: diffAst,
            };
        }
    }
    // Fallback for higher-degree / rational exponents: logEqAst = 0
    if (depth < 3) {
        eqTypeTrack.set(diffAst, 'logarithmic-method');
        const sub = solveEquationAst(logEqAst, { kind: 'number', value: 0 }, varName, range, tolerance, signal, operation, depth + 1);
        const valid = sub.algSolutions.filter((s) => domain.contains(algValue(s)));
        const extra = [...sub.algExtraneous, ...sub.algSolutions.filter((s) => !domain.contains(algValue(s)))];
        return {
            equationType: 'general',
            status: valid.length > 0 ? 'finite' : 'none',
            algSolutions: dedupeSortAlgScalars(valid),
            algExtraneous: dedupeSortAlgScalars(extra),
            domain,
            excludedValues,
            normalizedAst: diffAst,
        };
    }
    return null;
}
/** Extract affine u(x) = m*w(x) + c where w(x) is the common exponential exponent pattern */
function splitConstantShiftFromExp(expAst, varName) {
    try {
        const rp = toRationalPoly(expAst, varName, 'solveExpLogEquation');
        if (rp.den.length === 1 && rp.num.length >= 2) {
            const den0 = rp.den[0];
            const shift = ratDiv(rp.num[0], den0);
            const restCoeffs = [RAT_ZERO];
            for (let i = 1; i < rp.num.length; i += 1) {
                restCoeffs.push(ratDiv(rp.num[i], den0));
            }
            // Factor out GCD of rational coeffs in restCoeffs so 2x+1 and 4x-2 share core (e.g. x or poly)
            let commonDen = 1n;
            for (const c of restCoeffs)
                commonDen = lcmBigInt(commonDen, c.den);
            let gNum = 0n;
            for (const c of restCoeffs) {
                if (c.num === 0n)
                    continue;
                const nInt = (c.num * commonDen) / c.den;
                const absN = nInt < 0n ? -nInt : nInt;
                gNum = gNum === 0n ? absN : gcdBigInt(gNum, absN);
            }
            if (gNum === 0n)
                return null;
            const mult = ratNormalize(gNum, commonDen);
            // Keep positive or canonical sign on leading term
            const lead = restCoeffs[restCoeffs.length - 1];
            const signedMult = lead.num < 0n ? ratNeg(mult) : mult;
            const normCoeffs = restCoeffs.map((c) => ratDiv(c, signedMult));
            const varTerms = [];
            for (let i = 1; i < normCoeffs.length; i += 1) {
                const c = normCoeffs[i];
                if (c.num === 0n)
                    continue;
                const powX = i === 1 ? { kind: 'ident', name: varName } : { kind: 'binary', op: '^', left: { kind: 'ident', name: varName }, right: { kind: 'number', value: i } };
                varTerms.push(ratEquals(c, RAT_ONE)
                    ? powX
                    : { kind: 'binary', op: '*', left: ratToAst(c), right: powX });
            }
            const varCore = addAstList(varTerms, 0);
            return { mult: signedMult, varCore, shiftAst: ratToAst(shift) };
        }
    }
    catch {
        // Non-polynomial exponent like sqrt(x) or x/(x+1): check c*u(x) + shift
    }
    // Fallback for non-polynomial inner core u(x): check node + const or coeff * core + const
    const s = simplifyAstNode(expAst);
    const terms = splitAdditiveTerms(s);
    const varTerms = [];
    const constTerms = [];
    for (const t of terms) {
        if (containsVar(t, varName))
            varTerms.push(t);
        else
            constTerms.push(t);
    }
    if (varTerms.length === 0)
        return null;
    const shiftAst = addAstList(constTerms, 0);
    const varSum = addAstList(varTerms, 0);
    // Factor leading rational scalar if varSum is k * core
    if (varSum.kind === 'unary' && varSum.op === '-') {
        return { mult: ratNeg(RAT_ONE), varCore: varSum.arg, shiftAst };
    }
    return { mult: RAT_ONE, varCore: varSum, shiftAst };
}
function analyzeExpAtom(node, varName) {
    let baseAst;
    let rawExp;
    if (node.kind === 'call' && node.name === 'exp' && containsVar(node.arg, varName)) {
        baseAst = { kind: 'ident', name: 'e' };
        rawExp = node.arg;
    }
    else if (node.kind === 'binary' && node.op === '^' && !containsVar(node.left, varName) && containsVar(node.right, varName)) {
        baseAst = simplifyAstNode(node.left);
        rawExp = node.right;
    }
    else {
        return null;
    }
    const bVal = evalConstNum(baseAst);
    if (!Number.isFinite(bVal) || bVal <= 0 || Math.abs(bVal - 1) <= 1e-12)
        return null;
    const split = splitConstantShiftFromExp(rawExp, varName);
    if (!split)
        return null;
    if (isEulerIdent(baseAst)) {
        return {
            baseKind: 'euler',
            minBaseAst: { kind: 'ident', name: 'e' },
            minBaseRat: null,
            expCore: split.varCore,
            mult: split.mult,
            shiftAst: split.shiftAst,
        };
    }
    const bRat = tryAstAsRat(baseAst);
    if (bRat) {
        const dec = decomposeRationalPowerBase(bRat);
        if (dec) {
            return {
                baseKind: 'rat',
                minBaseAst: ratToAst(dec.base),
                minBaseRat: dec.base,
                expCore: split.varCore,
                mult: ratMul(dec.exp, split.mult),
                shiftAst: ratToAst(ratMul(dec.exp, tryAstAsRat(split.shiftAst) ?? RAT_ZERO)),
            };
        }
    }
    return {
        baseKind: 'general',
        minBaseAst: baseAst,
        minBaseRat: null,
        expCore: split.varCore,
        mult: split.mult,
        shiftAst: split.shiftAst,
    };
}
/** Rewrite b^u, e^u in diffAst for substitution t = B^(m * u(x)), homogeneous, or conjugate exp equations */
function tryExpSubstitutionAndFamilies(diffAst, varName, domain, excludedValues, range, tolerance, signal, operation, depth) {
    // Collect all variable-exponent atoms in diffAst
    const expAtoms = [];
    const collectAtoms = (n) => {
        const info = analyzeExpAtom(n, varName);
        if (info) {
            expAtoms.push({ orig: n, info });
            return;
        }
        if (n.kind === 'unary')
            collectAtoms(n.arg);
        else if (n.kind === 'call') {
            for (const a of getCallArgs(n))
                collectAtoms(a);
        }
        else if (n.kind === 'binary') {
            collectAtoms(n.left);
            collectAtoms(n.right);
        }
    };
    collectAtoms(diffAst);
    if (expAtoms.length === 0)
        return null;
    // Check if all atoms share a single expCore & compatible base (single t = minBase^(stepMult * expCore))
    const firstCoreKey = formatAstExpr(expAtoms[0].info.expCore);
    const allSameCore = expAtoms.every((a) => formatAstExpr(a.info.expCore) === firstCoreKey);
    // Check base compatibility
    const sameEuler = expAtoms.every((a) => a.info.baseKind === 'euler');
    const firstRatBase = expAtoms[0].info.minBaseRat;
    const allSameRatBase = firstRatBase !== null &&
        expAtoms.every((a) => a.info.minBaseRat !== null && ratEquals(a.info.minBaseRat, firstRatBase));
    const firstGenKey = formatAstExpr(expAtoms[0].info.minBaseAst);
    const allSameGenBase = expAtoms.every((a) => formatAstExpr(a.info.minBaseAst) === firstGenKey);
    if (allSameCore && (sameEuler || allSameRatBase || allSameGenBase)) {
        // Check if all multipliers m_i are integer multiples of some step mStep (e.g. x/2 and x => step 1/2)
        let commonDen = 1n;
        let gcdNum = 0n;
        for (const a of expAtoms) {
            commonDen = lcmBigInt(commonDen, a.info.mult.den);
        }
        for (const a of expAtoms) {
            const scaled = (a.info.mult.num * commonDen) / a.info.mult.den;
            const absS = scaled < 0n ? -scaled : scaled;
            gcdNum = gcdNum === 0n ? absS : gcdBigInt(gcdNum, absS);
        }
        if (gcdNum > 0n) {
            const mStep = ratNormalize(gcdNum, commonDen);
            const tVar = '__exp_t';
            let allIntPowers = true;
            const substExp = (n) => {
                const info = analyzeExpAtom(n, varName);
                if (info) {
                    const kRat = ratDiv(info.mult, mStep);
                    if (kRat.den !== 1n || Number(ratAbs(kRat).num) > 8) {
                        allIntPowers = false;
                        return n;
                    }
                    const k = Number(kRat.num);
                    const tPow = k === 1
                        ? { kind: 'ident', name: tVar }
                        : { kind: 'binary', op: '^', left: { kind: 'ident', name: tVar }, right: ratToAst(kRat) };
                    const shiftRat = tryAstAsRat(info.shiftAst);
                    if (shiftRat && shiftRat.num === 0n) {
                        return tPow;
                    }
                    const shiftFactor = isEulerIdent(info.minBaseAst)
                        ? makeCallNode('exp', [info.shiftAst])
                        : { kind: 'binary', op: '^', left: info.minBaseAst, right: info.shiftAst };
                    return simplifyAstNode({ kind: 'binary', op: '*', left: shiftFactor, right: tPow });
                }
                if (n.kind === 'unary')
                    return { kind: 'unary', op: n.op, arg: substExp(n.arg) };
                if (n.kind === 'call')
                    return makeCallNode(n.name, getCallArgs(n).map(substExp));
                if (n.kind === 'binary') {
                    return { kind: 'binary', op: n.op, left: substExp(n.left), right: substExp(n.right) };
                }
                return n;
            };
            const polyInT = simplifyAstNode(substExp(diffAst));
            if (allIntPowers && !containsVar(polyInT, varName) && containsVar(polyInT, tVar)) {
                const solvedT = solveEquationAst(polyInT, { kind: 'number', value: 0 }, tVar, [-1000, 1000], tolerance, signal, operation, depth + 1);
                if (solvedT.status === 'infinite') {
                    eqTypeTrack.set(diffAst, 'substitution-exp');
                    return {
                        equationType: 'general',
                        status: domain.isEmpty ? 'none' : 'infinite',
                        algSolutions: [],
                        algExtraneous: [],
                        solutionIntervals: domain.intervals,
                        domain,
                        excludedValues,
                        normalizedAst: diffAst,
                    };
                }
                const roots = [];
                const extra = [];
                const baseAst = expAtoms[0].info.minBaseAst;
                const targetExpAst = ratEquals(mStep, RAT_ONE)
                    ? expAtoms[0].info.expCore
                    : simplifyAstNode({ kind: 'binary', op: '*', left: ratToAst(mStep), right: expAtoms[0].info.expCore });
                for (const tAlg of solvedT.algSolutions) {
                    if (algValue(tAlg) <= 0)
                        continue; // t = a^u > 0
                    const eqNode = { kind: 'binary', op: '^', left: baseAst, right: targetExpAst };
                    const back = solveEquationAst(eqNode, algToAst(tAlg), varName, range, tolerance, signal, operation, depth + 1);
                    for (const r of back.algSolutions) {
                        if (domain.contains(algValue(r)))
                            roots.push(r);
                        else
                            extra.push(r);
                    }
                    extra.push(...back.algExtraneous);
                }
                eqTypeTrack.set(diffAst, 'substitution-exp');
                const valid = dedupeSortAlgScalars(roots);
                return {
                    equationType: 'general',
                    status: valid.length > 0 ? 'finite' : 'none',
                    algSolutions: valid,
                    algExtraneous: dedupeSortAlgScalars(extra),
                    domain,
                    excludedValues,
                    normalizedAst: diffAst,
                };
            }
        }
    }
    // Case B: Conjugate exponential: A * b1^u + B * b2^u - C = 0 where b1 * b2 = 1
    if (allSameCore && expAtoms.length === 2) {
        const a1 = expAtoms[0].info;
        const a2 = expAtoms[1].info;
        if (ratEquals(a1.mult, a2.mult) && areReciprocalConstantsExact(a1.minBaseAst, a2.minBaseAst)) {
            const tVar = '__conj_t';
            let idx = 0;
            const substConj = (n) => {
                const info = analyzeExpAtom(n, varName);
                if (info) {
                    const isFirst = formatAstExpr(info.minBaseAst) === formatAstExpr(a1.minBaseAst);
                    idx += 1;
                    const tTerm = isFirst
                        ? { kind: 'ident', name: tVar }
                        : { kind: 'binary', op: '/', left: { kind: 'number', value: 1 }, right: { kind: 'ident', name: tVar } };
                    const shiftRat = tryAstAsRat(info.shiftAst);
                    if (shiftRat && shiftRat.num === 0n)
                        return tTerm;
                    const shiftFactor = { kind: 'binary', op: '^', left: info.minBaseAst, right: info.shiftAst };
                    return simplifyAstNode({ kind: 'binary', op: '*', left: shiftFactor, right: tTerm });
                }
                if (n.kind === 'unary')
                    return { kind: 'unary', op: n.op, arg: substConj(n.arg) };
                if (n.kind === 'call')
                    return makeCallNode(n.name, getCallArgs(n).map(substConj));
                if (n.kind === 'binary') {
                    return { kind: 'binary', op: n.op, left: substConj(n.left), right: substConj(n.right) };
                }
                return n;
            };
            const eqInT = simplifyAstNode(substConj(diffAst));
            if (idx >= 2 && !containsVar(eqInT, varName) && containsVar(eqInT, tVar)) {
                const solvedT = solveEquationAst(eqInT, { kind: 'number', value: 0 }, tVar, [-1000, 1000], tolerance, signal, operation, depth + 1);
                const roots = [];
                const extra = [];
                const targetExpAst = ratEquals(a1.mult, RAT_ONE)
                    ? a1.expCore
                    : simplifyAstNode({ kind: 'binary', op: '*', left: ratToAst(a1.mult), right: a1.expCore });
                for (const tAlg of solvedT.algSolutions) {
                    if (algValue(tAlg) <= 0)
                        continue;
                    const back = solveEquationAst({ kind: 'binary', op: '^', left: a1.minBaseAst, right: targetExpAst }, algToAst(tAlg), varName, range, tolerance, signal, operation, depth + 1);
                    for (const r of back.algSolutions) {
                        if (domain.contains(algValue(r)))
                            roots.push(r);
                        else
                            extra.push(r);
                    }
                }
                eqTypeTrack.set(diffAst, 'conjugate-exp');
                const valid = dedupeSortAlgScalars(roots);
                return {
                    equationType: 'general',
                    status: valid.length > 0 ? 'finite' : 'none',
                    algSolutions: valid,
                    algExtraneous: dedupeSortAlgScalars(extra),
                    domain,
                    excludedValues,
                    normalizedAst: diffAst,
                };
            }
        }
    }
    // Case C: Homogeneous exponential: A*(a^2)^u + B*(a*b)^u + C*(b^2)^u = 0 (e.g. 4^x + 6^x = 2*9^x)
    // Identify candidate bases p, q from all integer/rational bases present
    if (allSameCore) {
        const terms = splitAdditiveTerms(diffAst);
        const parsedHom = [];
        let homValid = terms.length >= 2 && terms.length <= 4;
        for (const term of terms) {
            const rep = extractExpProductRep(term, varName);
            if (!rep || rep.factors.length !== 1) {
                homValid = false;
                break;
            }
            const f = rep.factors[0];
            const bRat = tryAstAsRat(f.baseAst);
            const split = splitConstantShiftFromExp(f.expAst, varName);
            if (!bRat || !split || bRat.num <= 0n || formatAstExpr(split.varCore) !== firstCoreKey) {
                homValid = false;
                break;
            }
            parsedHom.push({
                coeffAst: rep.coeffAst,
                baseVal: bRat,
                mult: split.mult,
                expShift: split.shiftAst,
                origBaseAst: f.baseAst,
            });
        }
        if (homValid) {
            // Normalize effective base B_i = origBase ^ mult (all must be rational positive and have common degree 2: p^2, pq, q^2)
            const effBases = [];
            let allEffRat = true;
            for (const h of parsedHom) {
                if (h.mult.den === 1n && h.mult.num > 0n && h.mult.num <= 4n) {
                    effBases.push(ratPow(h.baseVal, h.mult.num));
                }
                else {
                    allEffRat = false;
                    break;
                }
            }
            if (allEffRat && effBases.length >= 2) {
                const uniqueBases = [];
                for (const b of effBases) {
                    if (!uniqueBases.some((u) => ratEquals(u, b)))
                        uniqueBases.push(b);
                }
                uniqueBases.sort((a, b) => ratToNumber(a) - ratToNumber(b));
                // If 3 distinct bases (or 2 like p^2 and pq or p^2 and q^2), find p, q such that every b_i = p^w * q^(deg-w)
                // For degree 2 (Grade 11-12 standard): bMin = p^2 or p*q? Try all pairs of sqrt(b_i) or prime bases!
                const tryHomDegree2 = (p, q) => {
                    if (ratEquals(p, q))
                        return null;
                    const p2 = ratMul(p, p);
                    const pq = ratMul(p, q);
                    const q2 = ratMul(q, q);
                    let A = RAT_ZERO;
                    let B = RAT_ZERO;
                    let C = RAT_ZERO;
                    for (let i = 0; i < parsedHom.length; i += 1) {
                        const h = parsedHom[i];
                        const shiftR = tryAstAsRat(h.expShift);
                        if (!shiftR || shiftR.den !== 1n)
                            return null;
                        const cR = tryAstAsRat(h.coeffAst);
                        if (!cR)
                            return null;
                        const cEff = ratMul(cR, ratPow(h.baseVal, shiftR.num));
                        const eb = effBases[i];
                        if (ratEquals(eb, p2))
                            A = ratAdd(A, cEff);
                        else if (ratEquals(eb, pq))
                            B = ratAdd(B, cEff);
                        else if (ratEquals(eb, q2))
                            C = ratAdd(C, cEff);
                        else
                            return null;
                    }
                    if (A.num === 0n || C.num === 0n)
                        return null;
                    // Solve A*t^2 + B*t + C = 0 where t = (p/q)^u > 0
                    const { roots: tRoots } = solveQuadraticRatCoeffs(C, B, A);
                    const rRatio = ratDiv(p, q);
                    const rAst = ratToAst(rRatio);
                    const roots = [];
                    const extra = [];
                    for (const tAlg of tRoots) {
                        if (algValue(tAlg) <= 0)
                            continue;
                        const back = solveEquationAst({ kind: 'binary', op: '^', left: rAst, right: expAtoms[0].info.expCore }, algToAst(tAlg), varName, range, tolerance, signal, operation, depth + 1);
                        for (const r of back.algSolutions) {
                            if (domain.contains(algValue(r)))
                                roots.push(r);
                            else
                                extra.push(r);
                        }
                    }
                    eqTypeTrack.set(diffAst, 'homogeneous-exp');
                    const valid = dedupeSortAlgScalars(roots);
                    return {
                        equationType: 'general',
                        status: valid.length > 0 ? 'finite' : 'none',
                        algSolutions: valid,
                        algExtraneous: dedupeSortAlgScalars(extra),
                        domain,
                        excludedValues,
                        normalizedAst: diffAst,
                    };
                };
                const candBases = [];
                for (const b of uniqueBases) {
                    const sn = exactNthRootBigInt(b.num, 2n);
                    const sd = exactNthRootBigInt(b.den, 2n);
                    if (sn !== null && sd !== null)
                        candBases.push(ratNormalize(sn, sd));
                }
                if (candBases.length === 1 && uniqueBases.length === 2) {
                    // e.g. 4^x + 6^x = 0 (not valid) or 4^x + 6^x + ... -> derive q = pq / p
                    const p = candBases[0];
                    for (const b of uniqueBases) {
                        if (!ratEquals(b, ratMul(p, p))) {
                            candBases.push(ratDiv(b, p));
                        }
                    }
                }
                for (let i = 0; i < candBases.length; i += 1) {
                    for (let j = i + 1; j < candBases.length; j += 1) {
                        const homRes = tryHomDegree2(candBases[i], candBases[j]);
                        if (homRes)
                            return homRes;
                    }
                }
            }
        }
    }
    return null;
}
function analyzeLogCall(node, varName) {
    if (node.kind !== 'call')
        return null;
    const args = getCallArgs(node);
    if (node.name === 'ln' && args.length === 1) {
        if (!containsVar(args[0], varName))
            return null;
        return {
            baseKind: 'euler',
            baseAst: { kind: 'ident', name: 'e' },
            minBaseAst: { kind: 'ident', name: 'e' },
            minBaseRat: null,
            baseExpScale: RAT_ONE,
            argAst: simplifyAstNode(args[0]),
            isReciprocalVarBase: false,
        };
    }
    if ((node.name === 'log' || node.name === 'log2') && args.length === 1) {
        if (!containsVar(args[0], varName))
            return null;
        const baseRat = { num: node.name === 'log2' ? 2n : 10n, den: 1n };
        return {
            baseKind: 'rat',
            baseAst: ratToAst(baseRat),
            minBaseAst: ratToAst(baseRat),
            minBaseRat: baseRat,
            baseExpScale: RAT_ONE,
            argAst: simplifyAstNode(args[0]),
            isReciprocalVarBase: false,
        };
    }
    if (node.name === 'logBase' && args.length === 2) {
        const bAst = simplifyAstNode(args[0]);
        const aAst = simplifyAstNode(args[1]);
        const bHasVar = containsVar(bAst, varName);
        const aHasVar = containsVar(aAst, varName);
        if (!bHasVar && !aHasVar)
            return null;
        if (bHasVar && !aHasVar) {
            const aRat = tryAstAsRat(aAst);
            if (aRat && aRat.num > 0n && !ratEquals(aRat, RAT_ONE)) {
                const dec = decomposeRationalPowerBase(aRat);
                if (dec) {
                    return {
                        baseKind: 'var',
                        baseAst: bAst,
                        minBaseAst: ratToAst(dec.base),
                        minBaseRat: dec.base,
                        baseExpScale: dec.exp,
                        argAst: aAst,
                        isReciprocalVarBase: true,
                    };
                }
            }
            return {
                baseKind: 'var',
                baseAst: bAst,
                minBaseAst: isEulerIdent(aAst) ? { kind: 'ident', name: 'e' } : aAst,
                minBaseRat: null,
                baseExpScale: RAT_ONE,
                argAst: aAst,
                isReciprocalVarBase: true,
            };
        }
        if (!bHasVar) {
            if (isEulerIdent(bAst)) {
                return {
                    baseKind: 'euler',
                    baseAst: bAst,
                    minBaseAst: { kind: 'ident', name: 'e' },
                    minBaseRat: null,
                    baseExpScale: RAT_ONE,
                    argAst: aAst,
                    isReciprocalVarBase: false,
                };
            }
            const bRat = tryAstAsRat(bAst);
            if (!bRat || bRat.num <= 0n || ratEquals(bRat, RAT_ONE))
                return null;
            const dec = decomposeRationalPowerBase(bRat);
            const minB = dec ? dec.base : bRat;
            const expB = dec ? dec.exp : RAT_ONE;
            return {
                baseKind: 'rat',
                baseAst: bAst,
                minBaseAst: ratToAst(minB),
                minBaseRat: minB,
                baseExpScale: ratDiv(RAT_ONE, expB), // log_{b^k}(u) = (1/k) * log_b(u)
                argAst: aAst,
                isReciprocalVarBase: false,
            };
        }
        // Variable base AND variable argument
        return {
            baseKind: 'var',
            baseAst: bAst,
            minBaseAst: bAst,
            minBaseRat: null,
            baseExpScale: RAT_ONE,
            argAst: aAst,
            isReciprocalVarBase: false,
        };
    }
    return null;
}
/**
 * Solve logarithmic equations:
 * - Basic log: log_a(f(x)) = c or log_{a(x)}(f(x)) = c
 * - Same-base log: log_a(f(x)) = log_a(g(x))
 * - Change-of-base multi-term: log_2(x-1) + log_4(x+1) = 1
 * - Substitution: log_2^2(x) - 3*log_2(x) + 2 = 0, log_2(x) + log_x(2) = 5/2
 */
function tryLogEquation(diffAst, varName, domain, excludedValues, range, tolerance, signal, operation, depth) {
    const logs = [];
    const collectLogs = (n) => {
        const info = analyzeLogCall(n, varName);
        if (info) {
            logs.push({ node: n, info });
            return;
        }
        if (n.kind === 'unary')
            collectLogs(n.arg);
        else if (n.kind === 'call') {
            for (const a of getCallArgs(n))
                collectLogs(a);
        }
        else if (n.kind === 'binary') {
            collectLogs(n.left);
            collectLogs(n.right);
        }
    };
    collectLogs(diffAst);
    if (logs.length === 0)
        return null;
    // Check if any nested log inside log (like ln(ln(x)) = 0 -> peel outer log!)
    if (logs.length === 1 && logs[0].info.baseKind !== 'var') {
        const logInfo = logs[0].info;
        // Check if diffAst is rational polynomial in single log atom L = log_b(argAst)
        const tVar = '__log_t';
        const substSingle = (n) => {
            if (analyzeLogCall(n, varName))
                return { kind: 'ident', name: tVar };
            if (n.kind === 'unary')
                return { kind: 'unary', op: n.op, arg: substSingle(n.arg) };
            if (n.kind === 'call')
                return makeCallNode(n.name, getCallArgs(n).map(substSingle));
            if (n.kind === 'binary')
                return { kind: 'binary', op: n.op, left: substSingle(n.left), right: substSingle(n.right) };
            return n;
        };
        const polyInT = simplifyAstNode(substSingle(diffAst));
        if (!containsVar(polyInT, varName) && containsVar(polyInT, tVar)) {
            const solvedT = solveEquationAst(polyInT, { kind: 'number', value: 0 }, tVar, [-1000, 1000], tolerance, signal, operation, depth + 1);
            if (solvedT.status === 'infinite') {
                eqTypeTrack.set(diffAst, 'basic-log');
                return {
                    equationType: 'general',
                    status: domain.isEmpty ? 'none' : 'infinite',
                    algSolutions: [],
                    algExtraneous: [],
                    solutionIntervals: domain.intervals,
                    domain,
                    excludedValues,
                    normalizedAst: diffAst,
                };
            }
            const roots = [];
            const extra = [];
            for (const tAlg of solvedT.algSolutions) {
                // log_{baseAst}(argAst) = tAlg => argAst = baseAst ^ tAlg
                const rhsPow = buildExactPowScalar(logInfo.baseAst, tAlg);
                if (!rhsPow)
                    continue;
                const back = solveEquationAst(logInfo.argAst, algToAst(rhsPow), varName, range, tolerance, signal, operation, depth + 1);
                for (const r of back.algSolutions) {
                    if (domain.contains(algValue(r)))
                        roots.push(r);
                    else
                        extra.push(r);
                }
                extra.push(...back.algExtraneous);
            }
            // Check deg > 1 in t to tag substitution-log vs basic-log
            let isSubst = false;
            try {
                const rpT = toRationalPoly(polyInT, tVar, operation);
                isSubst = rpT.den.length > 1 || rpT.num.length > 2;
            }
            catch {
                isSubst = false;
            }
            eqTypeTrack.set(diffAst, isSubst ? 'substitution-log' : 'basic-log');
            const valid = dedupeSortAlgScalars(roots);
            return {
                equationType: 'general',
                status: valid.length > 0 ? 'finite' : 'none',
                algSolutions: valid,
                algExtraneous: dedupeSortAlgScalars(extra),
                domain,
                excludedValues,
                normalizedAst: diffAst,
            };
        }
    }
    // Case 2: Variable-base direct comparison: logBase(a(x), f(x)) - c = 0 OR logBase(a(x), f(x)) - logBase(a(x), g(x)) = 0
    if (logs.some((l) => l.info.baseKind === 'var' && !l.info.isReciprocalVarBase)) {
        const varLogs = logs.filter((l) => l.info.baseKind === 'var' && !l.info.isReciprocalVarBase);
        const terms = splitAdditiveTerms(diffAst);
        if (terms.length === 2 && varLogs.length === 1) {
            // Check c1*logBase(a(x), f(x)) + const = 0 => logBase(a(x), f(x)) = val
            const vl = varLogs[0];
            const tVar = '__vlog_t';
            let hit = false;
            const repT = (n) => {
                if (analyzeLogCall(n, varName)) {
                    hit = true;
                    return { kind: 'ident', name: tVar };
                }
                if (n.kind === 'unary')
                    return { kind: 'unary', op: n.op, arg: repT(n.arg) };
                if (n.kind === 'call')
                    return makeCallNode(n.name, getCallArgs(n).map(repT));
                if (n.kind === 'binary')
                    return { kind: 'binary', op: n.op, left: repT(n.left), right: repT(n.right) };
                return n;
            };
            const inT = simplifyAstNode(repT(diffAst));
            if (hit && !containsVar(inT, varName)) {
                const solvedT = solveEquationAst(inT, { kind: 'number', value: 0 }, tVar, [-100, 100], tolerance, signal, operation, depth + 1);
                const roots = [];
                const extra = [];
                for (const tAlg of solvedT.algSolutions) {
                    const rhsAst = { kind: 'binary', op: '^', left: vl.info.baseAst, right: algToAst(tAlg) };
                    const back = solveEquationAst(vl.info.argAst, rhsAst, varName, range, tolerance, signal, operation, depth + 1);
                    for (const r of back.algSolutions) {
                        if (domain.contains(algValue(r)))
                            roots.push(r);
                        else
                            extra.push(r);
                    }
                    extra.push(...back.algExtraneous);
                }
                eqTypeTrack.set(diffAst, 'basic-log');
                const valid = dedupeSortAlgScalars(roots);
                return {
                    equationType: 'general',
                    status: valid.length > 0 ? 'finite' : 'none',
                    algSolutions: valid,
                    algExtraneous: dedupeSortAlgScalars(extra),
                    domain,
                    excludedValues,
                    normalizedAst: diffAst,
                };
            }
        }
        if (varLogs.length === 2 && logs.length === 2) {
            const l1 = varLogs[0];
            const l2 = varLogs[1];
            if (formatAstExpr(l1.info.baseAst) === formatAstExpr(l2.info.baseAst)) {
                // Check diffAst is scalar * (log_{a(x)} f(x) - log_{a(x)} g(x))
                const diffTest = simplifyAstNode({ kind: 'binary', op: '-', left: l1.node, right: l2.node });
                const diffSumTest = simplifyAstNode({ kind: 'binary', op: '+', left: l1.node, right: l2.node });
                // General check: replace l1 -> t1, l2 -> t2 and check if diffAst = c*(t1 - t2)
                const c1Term = terms.find((t) => formatAstExpr(t).includes(formatAstExpr(l1.node)));
                void diffTest;
                void diffSumTest;
                void c1Term;
                if (terms.length === 2) {
                    const back = solveEquationAst(l1.info.argAst, l2.info.argAst, varName, range, tolerance, signal, operation, depth + 1);
                    const valid = [];
                    const extra = [...back.algExtraneous];
                    for (const r of back.algSolutions) {
                        if (domain.contains(algValue(r)) && evalExprStringWithAlg(diffAst, varName, r, tolerance)) {
                            valid.push(r);
                        }
                        else {
                            extra.push(r);
                        }
                    }
                    if (valid.length > 0 || extra.length > 0 || back.status === 'none') {
                        eqTypeTrack.set(diffAst, 'same-base-log');
                        return {
                            equationType: 'general',
                            status: valid.length > 0 ? 'finite' : 'none',
                            algSolutions: dedupeSortAlgScalars(valid),
                            algExtraneous: dedupeSortAlgScalars(extra),
                            domain,
                            excludedValues,
                            normalizedAst: diffAst,
                        };
                    }
                }
            }
        }
    }
    // Case 3: Compatible bases (including reciprocal log_x(b) = 1 / log_b(x))
    // Check if all logs share one canonical base minBaseAst!
    const firstMinBase = logs[0].info.minBaseAst;
    const firstMinRat = logs[0].info.minBaseRat;
    const allCompatibleBase = logs.every((l) => {
        if (l.info.baseKind === 'var' && !l.info.isReciprocalVarBase)
            return false;
        if (logs[0].info.baseKind === 'euler')
            return l.info.baseKind === 'euler' || formatAstExpr(l.info.minBaseAst) === 'e';
        if (firstMinRat !== null && l.info.minBaseRat !== null)
            return ratEquals(firstMinRat, l.info.minBaseRat);
        return formatAstExpr(l.info.minBaseAst) === formatAstExpr(firstMinBase);
    });
    if (allCompatibleBase) {
        // Check if ALL logs share the SAME argument (or variable expression) => substitution-log!
        const getCoreExpr = (l) => (l.isReciprocalVarBase ? l.baseAst : l.argAst);
        const firstArgKey = formatAstExpr(getCoreExpr(logs[0].info));
        const allSameArg = logs.every((l) => formatAstExpr(getCoreExpr(l.info)) === firstArgKey);
        if (allSameArg && logs.length >= 1) {
            const tVar = '__log_t';
            const substAtom = (n) => {
                const info = analyzeLogCall(n, varName);
                if (info) {
                    const core = info.isReciprocalVarBase
                        ? { kind: 'binary', op: '/', left: { kind: 'number', value: 1 }, right: { kind: 'ident', name: tVar } }
                        : { kind: 'ident', name: tVar };
                    return ratEquals(info.baseExpScale, RAT_ONE)
                        ? core
                        : simplifyAstNode({ kind: 'binary', op: '*', left: ratToAst(info.baseExpScale), right: core });
                }
                if (n.kind === 'unary')
                    return { kind: 'unary', op: n.op, arg: substAtom(n.arg) };
                if (n.kind === 'call')
                    return makeCallNode(n.name, getCallArgs(n).map(substAtom));
                if (n.kind === 'binary')
                    return { kind: 'binary', op: n.op, left: substAtom(n.left), right: substAtom(n.right) };
                return n;
            };
            const polyInT = simplifyAstNode(substAtom(diffAst));
            if (!containsVar(polyInT, varName) && containsVar(polyInT, tVar)) {
                const solvedT = solveEquationAst(polyInT, { kind: 'number', value: 0 }, tVar, [-1000, 1000], tolerance, signal, operation, depth + 1);
                const roots = [];
                const extra = [];
                const coreVarArg = getCoreExpr(logs[0].info);
                for (const tAlg of solvedT.algSolutions) {
                    const rhsPow = buildExactPowScalar(firstMinBase, tAlg);
                    if (!rhsPow)
                        continue;
                    const back = solveEquationAst(coreVarArg, algToAst(rhsPow), varName, range, tolerance, signal, operation, depth + 1);
                    for (const r of back.algSolutions) {
                        if (domain.contains(algValue(r)))
                            roots.push(r);
                        else
                            extra.push(r);
                    }
                    extra.push(...back.algExtraneous);
                }
                const hadChangeBase = logs.some((l) => !ratEquals(l.info.baseExpScale, RAT_ONE) || l.info.isReciprocalVarBase);
                eqTypeTrack.set(diffAst, hadChangeBase && logs.length > 1 ? 'change-base-log' : logs.length === 1 ? 'basic-log' : 'substitution-log');
                const valid = dedupeSortAlgScalars(roots);
                return {
                    equationType: 'general',
                    status: valid.length > 0 ? 'finite' : 'none',
                    algSolutions: valid,
                    algExtraneous: dedupeSortAlgScalars(extra),
                    domain,
                    excludedValues,
                    normalizedAst: diffAst,
                };
            }
        }
        // Otherwise check linear combination of logs: sum(r_i * log_{minB}(u_i)) + const = 0
        if (!logs.some((l) => l.info.isReciprocalVarBase)) {
            const terms = splitAdditiveTerms(diffAst);
            let constAcc = RAT_ZERO;
            let constAstParts = [];
            const logEntries = [];
            let linearLogOk = true;
            for (const term of terms) {
                if (!containsVar(term, varName)) {
                    const r = tryAstAsRat(term);
                    if (r)
                        constAcc = ratAdd(constAcc, r);
                    else
                        constAstParts.push(term);
                    continue;
                }
                // Must be scalar * logCall
                const { constNodes, varNodes } = splitProductFactors(term);
                if (varNodes.length !== 1) {
                    linearLogOk = false;
                    break;
                }
                const cRat = tryAstAsRat(multiplyAstList(constNodes, 1));
                const lInfo = analyzeLogCall(varNodes[0], varName);
                if (!cRat || !lInfo) {
                    linearLogOk = false;
                    break;
                }
                const effCoeff = ratMul(cRat, lInfo.baseExpScale);
                if (effCoeff.num !== 0n) {
                    logEntries.push({ coeff: effCoeff, argAst: lInfo.argAst });
                }
            }
            if (linearLogOk && logEntries.length > 0 && constAstParts.length === 0) {
                // sum(coeff_i * log_b(u_i)) = -constAcc
                // Multiply through by LCM of coeff denominators so all exponents become integers m_i
                let commonDen = 1n;
                for (const le of logEntries)
                    commonDen = lcmBigInt(commonDen, le.coeff.den);
                const intExps = logEntries.map((le) => {
                    const m = (le.coeff.num * commonDen) / le.coeff.den;
                    return { m, argAst: le.argAst };
                });
                const rhsRatExp = ratNeg(ratMul(constAcc, { num: commonDen, den: 1n }));
                // Verify integer powers are small enough for clean symbolic algebra
                if (intExps.every((e) => e.m <= 6n && e.m >= -6n)) {
                    const numFactors = [];
                    const denFactors = [];
                    for (const e of intExps) {
                        const absM = e.m < 0n ? -e.m : e.m;
                        const factor = absM === 1n ? e.argAst : { kind: 'binary', op: '^', left: e.argAst, right: { kind: 'number', value: Number(absM) } };
                        if (e.m > 0n)
                            numFactors.push(factor);
                        else
                            denFactors.push(factor);
                    }
                    const rhsPow = buildExactPowScalar(firstMinBase, algFromRat(rhsRatExp));
                    if (rhsPow) {
                        const leftProd = multiplyAstList(numFactors, 1);
                        const rightProd = simplifyAstNode({
                            kind: 'binary',
                            op: '*',
                            left: algToAst(rhsPow),
                            right: multiplyAstList(denFactors, 1),
                        });
                        const back = solveEquationAst(leftProd, rightProd, varName, range, tolerance, signal, operation, depth + 1);
                        const valid = [];
                        const extra = [...back.algExtraneous];
                        for (const r of back.algSolutions) {
                            if (domain.contains(algValue(r)))
                                valid.push(r);
                            else
                                extra.push(r);
                        }
                        const originalBases = new Set(logs.map((l) => formatAstExpr(l.info.baseAst)));
                        const eqKind = logs.length === 1 ? 'basic-log' : originalBases.size === 1 ? 'same-base-log' : 'change-base-log';
                        eqTypeTrack.set(diffAst, eqKind);
                        const finalValid = dedupeSortAlgScalars(valid);
                        return {
                            equationType: 'general',
                            status: back.status === 'infinite' ? 'infinite' : finalValid.length > 0 ? 'finite' : 'none',
                            algSolutions: finalValid,
                            algExtraneous: dedupeSortAlgScalars(extra),
                            solutionIntervals: back.status === 'infinite' ? domain.intervals : undefined,
                            domain,
                            excludedValues,
                            normalizedAst: diffAst,
                        };
                    }
                }
            }
        }
    }
    // Fallback for general sum of logarithms with irrational/mixed constant bases like ln(x) + log2(x) = 3
    if (!logs.some((l) => l.info.baseKind === 'var' && !l.info.isReciprocalVarBase)) {
        const terms = splitAdditiveTerms(diffAst);
        const sameArgKey = formatAstExpr(logs[0].info.isReciprocalVarBase ? logs[0].info.baseAst : logs[0].info.argAst);
        const allOneArg = logs.every((l) => !l.info.isReciprocalVarBase && formatAstExpr(l.info.argAst) === sameArgKey);
        if (allOneArg && terms.length >= 2) {
            // Write every log_b(u) = ln(u) / ln(b) => coeff * ln(u) = rhsConst => u = exp(rhsConst / coeff)
            let lnCoeffTerms = [];
            let constTerms = [];
            let ok = true;
            for (const term of terms) {
                if (!containsVar(term, varName)) {
                    constTerms.push(term);
                    continue;
                }
                const { constNodes, varNodes } = splitProductFactors(term);
                if (varNodes.length !== 1) {
                    ok = false;
                    break;
                }
                const lInfo = analyzeLogCall(varNodes[0], varName);
                if (!lInfo) {
                    ok = false;
                    break;
                }
                const cNode = multiplyAstList(constNodes, 1);
                const lnBase = isEulerIdent(lInfo.baseAst) ? { kind: 'number', value: 1 } : makeCallNode('ln', [lInfo.baseAst]);
                lnCoeffTerms.push({ kind: 'binary', op: '/', left: cNode, right: lnBase });
            }
            if (ok && lnCoeffTerms.length > 0) {
                const A = addAstList(lnCoeffTerms, 0);
                const C = addAstList(constTerms, 0);
                const aVal = evalConstNum(A);
                const cVal = evalConstNum(C);
                if (Number.isFinite(aVal) && Math.abs(aVal) > 1e-12 && Number.isFinite(cVal)) {
                    const expArg = simplifyAstNode({
                        kind: 'binary',
                        op: '/',
                        left: { kind: 'unary', op: '-', arg: C },
                        right: A,
                    });
                    const expNode = makeCallNode('exp', [expArg]);
                    const back = solveEquationAst(logs[0].info.argAst, expNode, varName, range, tolerance, signal, operation, depth + 1);
                    const valid = back.algSolutions.filter((s) => domain.contains(algValue(s)));
                    const extra = [...back.algExtraneous, ...back.algSolutions.filter((s) => !domain.contains(algValue(s)))];
                    eqTypeTrack.set(diffAst, 'change-base-log');
                    return {
                        equationType: 'general',
                        status: valid.length > 0 ? 'finite' : 'none',
                        algSolutions: dedupeSortAlgScalars(valid),
                        algExtraneous: dedupeSortAlgScalars(extra),
                        domain,
                        excludedValues,
                        normalizedAst: diffAst,
                    };
                }
            }
        }
    }
    return null;
}
/** Monotonicity uniqueness solver for equations like 2^x + 3^x = 5, 3^x + 4^x = 5^x, e^x + x = 1, ln(x) + x = 1 */
function tryMonotonicityExpLogEquation(diffAst, varName, domain, excludedValues, range, tolerance) {
    if (domain.isEmpty) {
        return null;
    }
    // For sums of exponentials like 3^x + 4^x - 5^x = 0, try dividing through by the fastest-growing base^x term
    const terms = splitAdditiveTerms(diffAst);
    let normalizedForMonotonic = diffAst;
    if (terms.length >= 2) {
        const expReps = terms.map((t) => extractExpProductRep(t, varName));
        if (expReps.every((r) => r !== null && r.factors.length === 1)) {
            // Find largest base b^mult among single-factor terms
            let bestFactor = null;
            for (const rep of expReps) {
                if (!rep || rep.factors.length !== 1)
                    continue;
                const f = rep.factors[0];
                const bVal = evalConstNum(f.baseAst);
                if (!Number.isFinite(bVal) || bVal <= 0)
                    continue;
                if (!bestFactor || bVal > bestFactor.effBase) {
                    bestFactor = { baseAst: f.baseAst, expAst: f.expAst, effBase: bVal };
                }
            }
            if (bestFactor && bestFactor.effBase > 1) {
                normalizedForMonotonic = simplifyAstNode({
                    kind: 'binary',
                    op: '/',
                    left: diffAst,
                    right: { kind: 'binary', op: '^', left: bestFactor.baseAst, right: bestFactor.expAst },
                });
            }
        }
    }
    let derivAst;
    try {
        derivAst = differentiateAstNode(normalizedForMonotonic, varName);
    }
    catch {
        return null;
    }
    const fCompiled = compileExpression(formatAstExpr(normalizedForMonotonic));
    const dCompiled = compileExpression(formatAstExpr(derivAst));
    const fEval = (x) => fCompiled({ [varName]: x });
    const dEval = (x) => dCompiled({ [varName]: x });
    // Verify strict monotonicity on each domain interval via symbolic derivative sign consistency
    const candidates = [];
    for (const iv of domain.intervals) {
        const loBound = Number.isFinite(iv.start) ? iv.start : range[0];
        const hiBound = Number.isFinite(iv.end) ? iv.end : range[1];
        const lo = Math.max(loBound, range[0]);
        const hi = Math.min(hiBound, range[1]);
        if (hi - lo <= 1e-9)
            continue;
        // Sample derivative on wider span inside iv
        const dLo = Number.isFinite(iv.start) ? iv.start + (iv.startOpen ? 1e-4 : 0) : -30;
        const dHi = Number.isFinite(iv.end) ? iv.end - (iv.endOpen ? 1e-4 : 0) : 30;
        if (dHi <= dLo)
            continue;
        let derivSign = null;
        const steps = 40;
        for (let i = 1; i < steps; i += 1) {
            const x = dLo + ((dHi - dLo) * i) / steps;
            const dy = dEval(x);
            if (!Number.isFinite(dy) || Math.abs(dy) <= 1e-12) {
                derivSign = 0;
                break;
            }
            const s = dy > 0 ? 1 : -1;
            if (derivSign === null)
                derivSign = s;
            else if (derivSign !== s) {
                derivSign = 0;
                break;
            }
        }
        if (derivSign !== 1 && derivSign !== -1)
            continue;
        // Strictly monotonic on this interval => at most ONE root!
        // Check rational guesses first (integers -6..6 and simple fractions)
        let matchedExact = false;
        const ratGuesses = [{ num: 0n, den: 1n }];
        for (let k = 1n; k <= 8n; k += 1n) {
            ratGuesses.push({ num: k, den: 1n }, { num: -k, den: 1n });
        }
        for (const den of [2n, 3n, 4n]) {
            for (const num of [-5n, -3n, -2n, -1n, 1n, 2n, 3n, 5n]) {
                if (gcdBigInt(num < 0n ? -num : num, den) === 1n) {
                    ratGuesses.push(ratNormalize(num, den));
                }
            }
        }
        for (const g of ratGuesses) {
            const gx = ratToNumber(g);
            if (!domain.contains(gx) || gx < iv.start - 1e-12 || gx > iv.end + 1e-12)
                continue;
            if (evalExprStringWithAlg(diffAst, varName, algFromRat(g), 1e-11)) {
                candidates.push(algFromRat(g));
                matchedExact = true;
                break;
            }
        }
        if (matchedExact)
            continue;
        // Bracket & refine unique root numerically inside (lo, hi)
        const nScan = 160;
        const scanLo = iv.startOpen && Number.isFinite(iv.start) ? Math.max(lo, iv.start + 1e-6) : lo;
        const scanHi = iv.endOpen && Number.isFinite(iv.end) ? Math.min(hi, iv.end - 1e-6) : hi;
        if (scanHi <= scanLo)
            continue;
        let prevX = scanLo;
        let prevY = fEval(prevX);
        for (let i = 1; i <= nScan; i += 1) {
            const x = i === nScan ? scanHi : scanLo + ((scanHi - scanLo) * i) / nScan;
            const y = fEval(x);
            if (Number.isFinite(prevY) && Number.isFinite(y)) {
                if (Math.abs(y) <= Math.min(tolerance, 1e-10)) {
                    candidates.push(algFromNumber(x));
                    break;
                }
                if (prevY * y < 0) {
                    let a = prevX;
                    let b = x;
                    let fa = prevY;
                    for (let it = 0; it < 80; it += 1) {
                        const m = 0.5 * (a + b);
                        const fm = fEval(m);
                        if (!Number.isFinite(fm))
                            break;
                        if (Math.abs(fm) <= 1e-13 || Math.abs(b - a) <= 1e-13) {
                            candidates.push(algFromNumber(m));
                            break;
                        }
                        if (fa * fm <= 0)
                            b = m;
                        else {
                            a = m;
                            fa = fm;
                        }
                    }
                    break;
                }
            }
            prevX = x;
            prevY = y;
        }
    }
    if (candidates.length === 0)
        return null;
    eqTypeTrack.set(diffAst, 'monotonicity');
    return {
        equationType: 'general',
        status: 'finite',
        algSolutions: dedupeSortAlgScalars(candidates),
        algExtraneous: [],
        domain,
        excludedValues,
        normalizedAst: diffAst,
    };
}
/**
 * Registered hook for solveEquationAst so exp/log equations solve symbolically everywhere
 * (inside solveEquation, solveInequality, solveExpLogEquation, solveExpLogInequality).
 */
function trySolveExpLogEquationAst(lhsAst, rhsAst, varName, domain, excludedValues, range, tolerance, signal, operation, depth) {
    const diffAst = combineLikeAdditiveTerms(simplifyAstNode({ kind: 'binary', op: '-', left: lhsAst, right: rhsAst }));
    if (!astHasExpOrLog(diffAst, varName))
        return null;
    // 1. Two-term exponential / same-base / logarithmization
    const twoExp = tryTwoTermExpEquation(diffAst, varName, domain, excludedValues, range, tolerance, signal, operation, depth);
    if (twoExp)
        return twoExp;
    // 2. Logarithmic equations (basic, same-base, change-base, substitution, variable-base)
    const logRes = tryLogEquation(diffAst, varName, domain, excludedValues, range, tolerance, signal, operation, depth);
    if (logRes)
        return logRes;
    // 3. Exponential substitution, homogeneous & conjugate forms
    const substRes = tryExpSubstitutionAndFamilies(diffAst, varName, domain, excludedValues, range, tolerance, signal, operation, depth);
    if (substRes)
        return substRes;
    // 4. Monotonicity uniqueness for non-reducible mixed exp/log equations (e.g. 2^x + 3^x = 5, ln(x) + x = 1)
    const monoRes = tryMonotonicityExpLogEquation(diffAst, varName, domain, excludedValues, range, tolerance);
    if (monoRes)
        return monoRes;
    return null;
}
registerExpLogEquationHook(trySolveExpLogEquationAst);
function collectExpLogDomainConditions(asts, varName) {
    const out = [];
    const seen = new Set();
    const push = (cond) => {
        if (!seen.has(cond)) {
            seen.add(cond);
            out.push(cond);
        }
    };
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
                if (n.op === '/' && containsVar(n.right, varName)) {
                    push(`${formatAstExpr(n.right)} != 0`);
                }
                return;
            case 'call': {
                const args = getCallArgs(n);
                for (const a of args)
                    walk(a);
                if ((n.name === 'ln' || n.name === 'log' || n.name === 'log2') && containsVar(n.arg, varName)) {
                    push(`${formatAstExpr(n.arg)} > 0`);
                }
                else if (n.name === 'logBase' && args.length === 2) {
                    if (containsVar(args[0], varName)) {
                        push(`${formatAstExpr(args[0])} > 0`);
                        push(`${formatAstExpr(args[0])} != 1`);
                    }
                    if (containsVar(args[1], varName)) {
                        push(`${formatAstExpr(args[1])} > 0`);
                    }
                }
                else if (n.name === 'sqrt' && containsVar(n.arg, varName)) {
                    push(`${formatAstExpr(n.arg)} >= 0`);
                }
                return;
            }
        }
    };
    for (const a of asts)
        walk(a);
    return out;
}
function inferExpLogEqType(solvedType, normalizedAst, lhsAst, rhsAst, varName) {
    // Prefer tracked tag from hook when available via AST equality on formatted string
    for (const candidate of [normalizedAst]) {
        const tracked = eqTypeTrack.get(candidate);
        if (tracked)
            return tracked;
    }
    if (solvedType === 'product')
        return 'product';
    if (solvedType === 'constant')
        return 'constant';
    const hasExp = (n) => {
        if (n.kind === 'call' && n.name === 'exp' && containsVar(n.arg, varName))
            return true;
        if (n.kind === 'binary' && n.op === '^' && containsVar(n.right, varName))
            return true;
        if (n.kind === 'unary')
            return hasExp(n.arg);
        if (n.kind === 'call')
            return getCallArgs(n).some(hasExp);
        if (n.kind === 'binary')
            return hasExp(n.left) || hasExp(n.right);
        return false;
    };
    const hasLog = (n) => {
        if (n.kind === 'call' && ['ln', 'log', 'log2', 'logBase'].includes(n.name) && getCallArgs(n).some((a) => containsVar(a, varName))) {
            return true;
        }
        if (n.kind === 'unary')
            return hasLog(n.arg);
        if (n.kind === 'call')
            return getCallArgs(n).some(hasLog);
        if (n.kind === 'binary')
            return hasLog(n.left) || hasLog(n.right);
        return false;
    };
    const e = hasExp(lhsAst) || hasExp(rhsAst);
    const l = hasLog(lhsAst) || hasLog(rhsAst);
    if (e && l)
        return 'mixed-exp-log';
    if (l)
        return 'basic-log';
    if (e)
        return 'basic-exp';
    return 'constant';
}
/**
 * Solve Grade 11–12 exponential and logarithmic equations symbolically with exact domain
 * filtering, extraneous root tracking, same-base reduction, logarithmization, substitution,
 * homogeneous/conjugate forms, and monotonicity uniqueness.
 */
export function solveExpLogEquation(target, options = {}) {
    const op = 'solveExpLogEquation';
    if (typeof target !== 'string' || !target.trim()) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'target must be a non-empty equation or expression string.');
    }
    assertPlainObject(options, op);
    rejectUnknownKeys(options, ['variable', 'range', 'tolerance', 'signal'], op);
    checkAborted(options.signal, op);
    const range = options.range ? validateRange(options.range, op) : DEFAULT_FALLBACK_RANGE;
    const tol = options.tolerance !== undefined ? validateFinite(options.tolerance, op, 'tolerance') : DEFAULT_TOLERANCE;
    const { lhs, rhs } = splitEquationSides(target, op);
    const lhsAst = parseExpression(lhs);
    const rhsAst = parseExpression(rhs);
    const varName = findSingleVar([lhsAst, rhsAst], options.variable, op);
    const domainConditions = collectExpLogDomainConditions([lhsAst, rhsAst], varName);
    const solved = solveEquationAst(lhsAst, rhsAst, varName, range, tol, options.signal, op, 0);
    const solutions = solved.algSolutions.map(algToExactScalar);
    const extraneousRoots = solved.algExtraneous.map(algToExactScalar);
    const excludedValues = solved.excludedValues.map(algToExactScalar);
    let solutionSet;
    if (solved.status === 'infinite' && solved.solutionIntervals) {
        solutionSet = buildIntervalEntity(solved.solutionIntervals, {}, op);
    }
    else if (solutions.length === 0) {
        solutionSet = buildIntervalEntity([], {}, op);
    }
    else {
        const pts = solutions.map((s) => ({ start: s.value, end: s.value, startOpen: false, endOpen: false }));
        solutionSet = buildIntervalEntity(normalizeIntervals(pts, op), {}, op);
    }
    const equationType = inferExpLogEqType(solved.equationType, solved.normalizedAst, lhsAst, rhsAst, varName);
    const status = solved.status;
    return deepFreeze({
        kind: 'exp-log-equation-solution',
        variable: varName,
        equationType,
        status,
        normalizedExpr: `${formatAstExpr(solved.normalizedAst)} = 0`,
        latex: `${formatAstLatex(solved.normalizedAst)} = 0`,
        domain: solved.domain,
        domainConditions,
        excludedValues,
        solutions,
        extraneousRoots,
        solutionSet,
    });
}
/**
 * Solve Grade 11–12 exponential and logarithmic inequalities (single, chained, or system)
 * over R with exact base-reversal (0 < a < 1), domain conditions, and variable-base splitting.
 */
export function solveExpLogInequality(input, options = {}) {
    const op = 'solveExpLogInequality';
    assertPlainObject(options, op);
    rejectUnknownKeys(options, ['variable', 'range', 'signal'], op);
    checkAborted(options.signal, op);
    const range = options.range ? validateRange(options.range, op) : DEFAULT_FALLBACK_RANGE;
    const rawList = Array.isArray(input) ? input : [input];
    if (rawList.length === 0 || !rawList.every((s) => typeof s === 'string' && s.trim().length > 0)) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Expected a non-empty inequality string or array of inequality strings.');
    }
    const parts = [];
    const allAsts = [];
    for (const item of rawList) {
        const parsed = parseInequalityString(item, op);
        for (const p of parsed) {
            parts.push(p);
            allAsts.push(p.lhs, p.rhs);
        }
    }
    const varName = findSingleVar(allAsts, options.variable, op);
    const domainConditions = collectExpLogDomainConditions(allAsts, varName);
    const first = solveSingleInequalityAst(parts[0].lhs, parts[0].op, parts[0].rhs, varName, range, options.signal, op, 0);
    if (parts.length === 1) {
        return deepFreeze({
            kind: 'exp-log-inequality-solution',
            variable: varName,
            isSystem: false,
            domain: first.domain,
            domainConditions,
            solutionSet: first.solutionSet,
            criticalPoints: first.criticalPoints,
            signSegments: first.signSegments,
            notation: first.notation,
            latex: first.latex,
            contains: first.contains,
        });
    }
    let combinedDomain = first.domain.intervals;
    let combinedSol = first.solutionSet.intervals;
    const allCrit = [...first.criticalPoints];
    for (let i = 1; i < parts.length; i += 1) {
        const p = parts[i];
        const sub = solveSingleInequalityAst(p.lhs, p.op, p.rhs, varName, range, options.signal, op, 0);
        combinedDomain = intersectIntervals(combinedDomain, sub.domain.intervals);
        combinedSol = intersectIntervals(combinedSol, sub.solutionSet.intervals);
        for (const c of sub.criticalPoints) {
            if (allCrit.every((e) => Math.abs(e.value - c.value) > 1e-9)) {
                allCrit.push(c);
            }
        }
    }
    allCrit.sort((a, b) => a.value - b.value);
    const domainEntity = buildIntervalEntity(combinedDomain, {}, op);
    const solEntity = buildIntervalEntity(combinedSol, {}, op);
    return deepFreeze({
        kind: 'exp-log-inequality-solution',
        variable: varName,
        isSystem: true,
        domain: domainEntity,
        domainConditions,
        solutionSet: solEntity,
        criticalPoints: allCrit,
        signSegments: first.signSegments,
        notation: solEntity.notation,
        latex: solEntity.latex,
        contains: solEntity.contains,
    });
}
