import { createFunction } from '../core/factories.js';
import { FastCalcError, FASTCALC_ERROR_CODES } from '../errors/index.js';
import { ratAdd, ratDiv, ratMul, ratNeg, ratNormalize, ratParse, ratSub, ratToNumber, ratToString, } from '../internal/math/index.js';
import { compileExpression, evaluateAst, extractVariables, getCallArgs, makeCallNode, parseExpression, } from '../internal/parser/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertPlainObject, checkAborted, enforceLimit, rejectUnknownKeys, validateFinite, validateId, validateRange, } from '../internal/validation/index.js';
import { combineLikeAdditiveTerms, formatAstExpr, formatAstLatex, polyCoeffsMul, simplifyAstNode, trimPolyCoeffs, } from './algebra.js';
import { algAdd, algCompare, algFromNumber, algFromRat, algNeg, algSign, algToExactScalar, algValue, collectDomainConstraints, dedupeSortAlgScalars, NonAlgebraicSignal, solvePolyCoeffsExact, sqrtOfAlgScalar, substituteAstVar, toRationalPoly, } from './equations.js';
import { evaluateExact } from './exact.js';
import { buildIntervalEntity, createIntervalSet, intersectIntervals, normalizeIntervals, } from './intervals.js';
const MAX_RANGE_SAMPLES = 100_000;
const RAT_ZERO = Object.freeze({ num: 0n, den: 1n });
const RAT_ONE = Object.freeze({ num: 1n, den: 1n });
function numberToAstNode(v) {
    if (!Number.isFinite(v)) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'resolveTargetInfo', 'Parameter value must be finite.');
    }
    const clean = Object.is(v, -0) ? 0 : v;
    if (clean < 0) {
        return { kind: 'unary', op: '-', arg: { kind: 'number', value: Math.abs(clean) } };
    }
    return { kind: 'number', value: clean };
}
function substituteParamsIntoAst(node, params, activeVar) {
    let out = node;
    for (const [k, v] of Object.entries(params)) {
        if (k === activeVar)
            continue;
        out = substituteAstVar(out, k, numberToAstNode(v));
    }
    return out;
}
export function resolveTargetInfo(target, explicitVar, operation) {
    if (typeof target === 'function') {
        const variable = explicitVar ? validateId(explicitVar, operation) : 'x';
        return {
            fn: target,
            ast: null,
            rawExpr: undefined,
            variable,
            boundedDomain: undefined,
            piecewise: undefined,
        };
    }
    if (typeof target === 'string') {
        const trimmed = target.trim();
        const parsed = parseExpression(trimmed);
        const vars = extractVariables(parsed);
        let variable;
        if (explicitVar !== undefined) {
            variable = validateId(explicitVar, operation);
        }
        else if (vars.length === 0 || vars.includes('x')) {
            variable = 'x';
        }
        else if (vars.length === 1) {
            variable = vars[0];
        }
        else {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, `Expression contains multiple variables (${vars.join(', ')}); bind params via createFunction or pass options.variable.`);
        }
        const compiled = compileExpression(trimmed);
        return {
            fn: (x, p) => compiled(p ? { ...p, [variable]: x } : { [variable]: x }),
            ast: parsed,
            rawExpr: trimmed,
            variable,
            boundedDomain: undefined,
            piecewise: undefined,
        };
    }
    if (target && typeof target === 'object' && 'evaluate' in target && typeof target.evaluate === 'function') {
        if ('kind' in target && target.kind === 'piecewise') {
            const pw = target;
            const variable = explicitVar ? validateId(explicitVar, operation) : 'x';
            return {
                fn: pw.evaluate,
                ast: null,
                rawExpr: undefined,
                variable,
                boundedDomain: undefined,
                piecewise: pw,
            };
        }
        const fe = target;
        const variable = explicitVar ? validateId(explicitVar, operation) : fe.variable ?? 'x';
        let ast = null;
        if (typeof fe.expr === 'string') {
            try {
                const parsed = parseExpression(fe.expr);
                ast = substituteParamsIntoAst(parsed, fe.params ?? {}, variable);
            }
            catch {
                ast = null;
            }
        }
        return {
            fn: fe.evaluate,
            ast,
            rawExpr: fe.expr,
            variable,
            boundedDomain: fe.domain,
            piecewise: undefined,
        };
    }
    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, 'Expected a math expression string, callback, FunctionEntity, or PiecewiseEntity.');
}
// ============================================================================
// AST Analysis Helpers
// ============================================================================
function containsVariable(node, varName) {
    return extractVariables(node).includes(varName);
}
function hasNonAlgebraicConstraintNode(node, varName) {
    switch (node.kind) {
        case 'number':
        case 'ident':
            return false;
        case 'unary':
            return hasNonAlgebraicConstraintNode(node.arg, varName);
        case 'call': {
            const args = getCallArgs(node);
            if (node.name !== 'sqrt' && node.name !== 'cbrt' && node.name !== 'abs') {
                if (args.some((a) => containsVariable(a, varName)))
                    return true;
            }
            return args.some((a) => hasNonAlgebraicConstraintNode(a, varName));
        }
        case 'binary':
            if (node.op === '^' && containsVariable(node.right, varName)) {
                return true;
            }
            if (node.op === '^' && containsVariable(node.left, varName) && !containsVariable(node.right, varName)) {
                try {
                    const ev = evaluateExact(node.right, {});
                    if (!ev.isExact || !ev.rat)
                        return true;
                }
                catch {
                    return true;
                }
            }
            return (hasNonAlgebraicConstraintNode(node.left, varName) ||
                hasNonAlgebraicConstraintNode(node.right, varName));
    }
}
function countVarOccurrences(node, varName) {
    switch (node.kind) {
        case 'number':
            return 0;
        case 'ident':
            return node.name === varName ? 1 : 0;
        case 'unary':
            return countVarOccurrences(node.arg, varName);
        case 'call':
            return getCallArgs(node).reduce((sum, a) => sum + countVarOccurrences(a, varName), 0);
        case 'binary':
            return countVarOccurrences(node.left, varName) + countVarOccurrences(node.right, varName);
    }
}
function formatRangeEndpointsAsIntervals(start, end, startOpen = false, endOpen = false) {
    return [{ start, end, startOpen, endOpen }];
}
function collectConditionsFromAst(ast, varName) {
    const conditions = [];
    const seenKeys = new Set();
    let hasNonAlgConstraint = false;
    let hasPeriodicTrig = false;
    let hasVarExponent = false;
    const pushCond = (cond) => {
        const key = `${cond.kind}:${cond.conditionExpr}`;
        if (!seenKeys.has(key)) {
            seenKeys.add(key);
            conditions.push(cond);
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
            case 'binary': {
                walk(n.left);
                walk(n.right);
                if (n.op === '/') {
                    if (containsVariable(n.right, varName)) {
                        if (hasNonAlgebraicConstraintNode(n.right, varName))
                            hasNonAlgConstraint = true;
                        const targetExpr = formatAstExpr(n.right);
                        const targetLatex = formatAstLatex(n.right);
                        pushCond({
                            kind: 'denominator',
                            targetExpr,
                            conditionExpr: `${targetExpr} != 0`,
                            latex: `${targetLatex} \\neq 0`,
                        });
                    }
                    else {
                        try {
                            const ev = evaluateExact(n.right, {});
                            if (ev.value === 0) {
                                pushCond({
                                    kind: 'denominator',
                                    targetExpr: formatAstExpr(n.right),
                                    conditionExpr: '0 != 0',
                                    latex: '0 \\neq 0',
                                });
                            }
                        }
                        catch {
                            // ignore
                        }
                    }
                }
                else if (n.op === '^') {
                    const leftVar = containsVariable(n.left, varName);
                    const rightVar = containsVariable(n.right, varName);
                    if (leftVar && rightVar) {
                        hasVarExponent = true;
                        hasNonAlgConstraint = true;
                        const baseExpr = formatAstExpr(n.left);
                        const baseLatex = formatAstLatex(n.left);
                        pushCond({
                            kind: 'negative-power',
                            targetExpr: formatAstExpr(n),
                            conditionExpr: `${baseExpr} > 0`,
                            latex: `${baseLatex} > 0`,
                        });
                    }
                    else if (leftVar && !rightVar) {
                        if (hasNonAlgebraicConstraintNode(n.left, varName))
                            hasNonAlgConstraint = true;
                        const baseExpr = formatAstExpr(n.left);
                        const baseLatex = formatAstLatex(n.left);
                        try {
                            const ev = evaluateExact(n.right, {});
                            if (ev.isExact && ev.rat) {
                                if (ev.rat.den % 2n === 0n) {
                                    if (ev.rat.num > 0n) {
                                        pushCond({
                                            kind: 'even-root',
                                            targetExpr: formatAstExpr(n),
                                            conditionExpr: `${baseExpr} >= 0`,
                                            latex: `${baseLatex} \\geq 0`,
                                        });
                                    }
                                    else if (ev.rat.num < 0n) {
                                        pushCond({
                                            kind: 'even-root',
                                            targetExpr: formatAstExpr(n),
                                            conditionExpr: `${baseExpr} > 0`,
                                            latex: `${baseLatex} > 0`,
                                        });
                                    }
                                }
                                else if (ev.rat.num < 0n) {
                                    pushCond({
                                        kind: 'negative-power',
                                        targetExpr: formatAstExpr(n),
                                        conditionExpr: `${baseExpr} != 0`,
                                        latex: `${baseLatex} \\neq 0`,
                                    });
                                }
                            }
                            else {
                                hasNonAlgConstraint = true;
                                pushCond({
                                    kind: 'negative-power',
                                    targetExpr: formatAstExpr(n),
                                    conditionExpr: `${baseExpr} > 0`,
                                    latex: `${baseLatex} > 0`,
                                });
                            }
                        }
                        catch {
                            hasNonAlgConstraint = true;
                        }
                    }
                }
                return;
            }
            case 'call': {
                const callArgs = getCallArgs(n);
                for (const a of callArgs)
                    walk(a);
                const callExpr = formatAstExpr(n);
                if (n.name === 'logBase' && callArgs.length === 2) {
                    const baseNode = callArgs[0];
                    const argNode = callArgs[1];
                    if (containsVariable(baseNode, varName)) {
                        if (hasNonAlgebraicConstraintNode(baseNode, varName))
                            hasNonAlgConstraint = true;
                        const baseExpr = formatAstExpr(baseNode);
                        const baseLatex = formatAstLatex(baseNode);
                        pushCond({
                            kind: 'logarithm',
                            targetExpr: callExpr,
                            conditionExpr: `${baseExpr} > 0`,
                            latex: `${baseLatex} > 0`,
                        });
                        pushCond({
                            kind: 'logarithm',
                            targetExpr: callExpr,
                            conditionExpr: `${baseExpr} != 1`,
                            latex: `${baseLatex} \\neq 1`,
                        });
                    }
                    else {
                        try {
                            const baseVal = evaluateAst(baseNode, {});
                            if (!Number.isFinite(baseVal) || baseVal <= 0 || baseVal === 1) {
                                const baseExpr = formatAstExpr(baseNode);
                                const baseLatex = formatAstLatex(baseNode);
                                pushCond({
                                    kind: 'logarithm',
                                    targetExpr: callExpr,
                                    conditionExpr: baseVal === 1 ? `${baseExpr} != 1` : `${baseExpr} > 0`,
                                    latex: baseVal === 1 ? `${baseLatex} \\neq 1` : `${baseLatex} > 0`,
                                });
                            }
                        }
                        catch {
                            // ignore
                        }
                    }
                    if (containsVariable(argNode, varName)) {
                        if (hasNonAlgebraicConstraintNode(argNode, varName))
                            hasNonAlgConstraint = true;
                        const argExpr = formatAstExpr(argNode);
                        const argLatex = formatAstLatex(argNode);
                        pushCond({
                            kind: 'logarithm',
                            targetExpr: callExpr,
                            conditionExpr: `${argExpr} > 0`,
                            latex: `${argLatex} > 0`,
                        });
                    }
                    return;
                }
                if (!containsVariable(n.arg, varName))
                    return;
                const argExpr = formatAstExpr(n.arg);
                const argLatex = formatAstLatex(n.arg);
                if (n.name === 'sqrt') {
                    if (hasNonAlgebraicConstraintNode(n.arg, varName))
                        hasNonAlgConstraint = true;
                    pushCond({
                        kind: 'even-root',
                        targetExpr: callExpr,
                        conditionExpr: `${argExpr} >= 0`,
                        latex: `${argLatex} \\geq 0`,
                    });
                }
                else if (n.name === 'ln' || n.name === 'log' || n.name === 'log2') {
                    if (hasNonAlgebraicConstraintNode(n.arg, varName))
                        hasNonAlgConstraint = true;
                    pushCond({
                        kind: 'logarithm',
                        targetExpr: callExpr,
                        conditionExpr: `${argExpr} > 0`,
                        latex: `${argLatex} > 0`,
                    });
                }
                else if (n.name === 'asin' || n.name === 'acos') {
                    if (hasNonAlgebraicConstraintNode(n.arg, varName))
                        hasNonAlgConstraint = true;
                    pushCond({
                        kind: 'inverse-trig',
                        targetExpr: callExpr,
                        conditionExpr: `-1 <= ${argExpr} <= 1`,
                        latex: `-1 \\leq ${argLatex} \\leq 1`,
                    });
                }
                else if (n.name === 'tan' || n.name === 'sec') {
                    hasPeriodicTrig = true;
                    pushCond({
                        kind: 'trig-asymptote',
                        targetExpr: callExpr,
                        conditionExpr: `cos(${argExpr}) != 0`,
                        latex: `\\cos(${argLatex}) \\neq 0`,
                    });
                }
                else if (n.name === 'cot' || n.name === 'csc') {
                    hasPeriodicTrig = true;
                    pushCond({
                        kind: 'trig-asymptote',
                        targetExpr: callExpr,
                        conditionExpr: `sin(${argExpr}) != 0`,
                        latex: `\\sin(${argLatex}) \\neq 0`,
                    });
                }
                return;
            }
        }
    };
    walk(ast);
    return { conditions, hasNonAlgConstraint, hasPeriodicTrig, hasVarExponent };
}
export function analyzeExactDomain(target, options = {}) {
    const operation = options.operation ?? 'computeDomain';
    const resolved = resolveTargetInfo(target, options.variable, operation);
    // PiecewiseEntity: analyze each branch if pure range + expr
    if (resolved.piecewise) {
        const pw = resolved.piecewise;
        const allIntervals = [];
        const conditions = [];
        const allExcluded = [];
        for (const br of pw.branches) {
            if (br.condition || !br.range || !br.expr) {
                return {
                    domainSet: null,
                    inequalityDomainSet: null,
                    isExact: false,
                    hasPeriodicAsymptotes: false,
                    exactExcludedPoints: [],
                    excludedAlgValues: [],
                    conditions: [],
                    notation: '',
                    latex: '',
                    isAllReal: false,
                };
            }
            const sub = analyzeExactDomain(br.expr, { variable: resolved.variable, operation });
            if (!sub.isExact || !sub.domainSet) {
                return {
                    domainSet: null,
                    inequalityDomainSet: null,
                    isExact: false,
                    hasPeriodicAsymptotes: sub.hasPeriodicAsymptotes,
                    exactExcludedPoints: [],
                    excludedAlgValues: [],
                    conditions: sub.conditions,
                    notation: '',
                    latex: '',
                    isAllReal: false,
                };
            }
            const branchRange = formatRangeEndpointsAsIntervals(br.range[0], br.range[1], false, false);
            const clipped = intersectIntervals(sub.domainSet.intervals, branchRange);
            allIntervals.push(...clipped);
            conditions.push({
                kind: 'piecewise',
                targetExpr: br.expr,
                conditionExpr: `${br.range[0]} <= ${resolved.variable} <= ${br.range[1]}`,
                latex: `${br.range[0]} \\leq ${resolved.variable} \\leq ${br.range[1]}`,
            });
            conditions.push(...sub.conditions);
            for (const ex of sub.excludedAlgValues) {
                const v = algValue(ex);
                if (v >= br.range[0] && v <= br.range[1]) {
                    allExcluded.push(ex);
                }
            }
        }
        const unioned = normalizeIntervals(allIntervals, operation);
        const domainSet = buildIntervalEntity(unioned, {}, operation);
        const dedupEx = dedupeSortAlgScalars(allExcluded);
        return {
            domainSet,
            inequalityDomainSet: domainSet,
            isExact: true,
            hasPeriodicAsymptotes: false,
            exactExcludedPoints: dedupEx.map(algToExactScalar),
            excludedAlgValues: dedupEx,
            conditions,
            notation: domainSet.notation,
            latex: domainSet.latex,
            isAllReal: domainSet.isAllReal,
        };
    }
    if (!resolved.ast) {
        return {
            domainSet: null,
            inequalityDomainSet: null,
            isExact: false,
            hasPeriodicAsymptotes: false,
            exactExcludedPoints: [],
            excludedAlgValues: [],
            conditions: [],
            notation: '',
            latex: '',
            isAllReal: false,
        };
    }
    const varName = resolved.variable;
    const info = collectConditionsFromAst(resolved.ast, varName);
    const hasTrigOrStepCall = (node) => {
        switch (node.kind) {
            case 'number':
            case 'ident':
                return false;
            case 'unary':
                return hasTrigOrStepCall(node.arg);
            case 'binary':
                return hasTrigOrStepCall(node.left) || hasTrigOrStepCall(node.right);
            case 'call':
                if (node.name === 'sin' ||
                    node.name === 'cos' ||
                    node.name === 'tan' ||
                    node.name === 'cot' ||
                    node.name === 'sec' ||
                    node.name === 'csc' ||
                    node.name === 'asin' ||
                    node.name === 'acos' ||
                    node.name === 'atan' ||
                    node.name === 'floor' ||
                    node.name === 'ceil' ||
                    node.name === 'round' ||
                    node.name === 'trunc' ||
                    node.name === 'sign') {
                    return true;
                }
                return getCallArgs(node).some(hasTrigOrStepCall);
        }
    };
    const makeNonExactFallback = () => {
        const condText = info.conditions.map((c) => c.conditionExpr).join(' ∧ ');
        const condLatex = info.conditions.map((c) => c.latex).join(' \\land ');
        return {
            domainSet: null,
            inequalityDomainSet: null,
            isExact: false,
            hasPeriodicAsymptotes: info.hasPeriodicTrig,
            exactExcludedPoints: [],
            excludedAlgValues: [],
            conditions: info.conditions,
            notation: condText ? `{ ${varName} ∈ ℝ | ${condText} }` : 'ℝ',
            latex: condLatex ? `\\{ ${varName} \\in \\mathbb{R} \\mid ${condLatex} \\}` : '\\mathbb{R}',
            isAllReal: false,
        };
    };
    if (info.hasPeriodicTrig || info.hasVarExponent || (info.hasNonAlgConstraint && hasTrigOrStepCall(resolved.ast))) {
        return makeNonExactFallback();
    }
    let domainSet;
    let excludedValues;
    try {
        const collected = collectDomainConstraints([resolved.ast], varName, operation, 0);
        domainSet = collected.domain;
        excludedValues = collected.excludedValues;
    }
    catch (err) {
        if (err instanceof FastCalcError && err.code === FASTCALC_ERROR_CODES.COMPUTATION_FAILED) {
            const empty = buildIntervalEntity([], {}, operation);
            return {
                domainSet: empty,
                inequalityDomainSet: empty,
                isExact: true,
                hasPeriodicAsymptotes: false,
                exactExcludedPoints: [],
                excludedAlgValues: [],
                conditions: info.conditions,
                notation: empty.notation,
                latex: empty.latex,
                isAllReal: false,
            };
        }
        if (info.hasNonAlgConstraint) {
            return makeNonExactFallback();
        }
        return {
            domainSet: null,
            inequalityDomainSet: null,
            isExact: false,
            hasPeriodicAsymptotes: false,
            exactExcludedPoints: [],
            excludedAlgValues: [],
            conditions: info.conditions,
            notation: '',
            latex: '',
            isAllReal: false,
        };
    }
    if (resolved.boundedDomain) {
        const [b0, b1] = resolved.boundedDomain;
        domainSet = buildIntervalEntity(intersectIntervals(domainSet.intervals, [{ start: b0, end: b1, startOpen: false, endOpen: false }]), {}, operation);
    }
    // Filter excluded points to those relevant to the bounded domain (or inside closure of domain intervals)
    const relevantExcluded = excludedValues.filter((ex) => {
        const v = algValue(ex);
        if (resolved.boundedDomain && (v < resolved.boundedDomain[0] - 1e-12 || v > resolved.boundedDomain[1] + 1e-12)) {
            return false;
        }
        return domainSet.intervals.some((iv) => Math.abs(v - iv.start) <= 1e-9 || Math.abs(v - iv.end) <= 1e-9);
    });
    // Check if any excluded scalar is approximate (non-exact numeric root)
    const allExact = relevantExcluded.every((ex) => ex.kind !== 'expr' || ex.isExact);
    return {
        domainSet,
        inequalityDomainSet: domainSet,
        isExact: allExact,
        hasPeriodicAsymptotes: false,
        exactExcludedPoints: relevantExcluded.map(algToExactScalar),
        excludedAlgValues: relevantExcluded,
        conditions: info.conditions,
        notation: domainSet.notation,
        latex: domainSet.latex,
        isAllReal: domainSet.isAllReal,
    };
}
function negInfEndpoint() {
    return { kind: 'negInf', value: -Infinity, open: true };
}
function posInfEndpoint() {
    return { kind: 'posInf', value: Infinity, open: true };
}
function scalarEndpoint(scalar, open) {
    const val = algValue(scalar);
    return { kind: 'scalar', scalar, value: Object.is(val, -0) ? 0 : val, open };
}
function numberToExactAlgScalar(v, knownScalars = []) {
    for (const s of knownScalars) {
        if (Math.abs(algValue(s) - v) <= 1e-11)
            return s;
    }
    if (Number.isInteger(v) || /^-?\d+(\.\d{1,6})?$/.test(String(v))) {
        try {
            return algFromRat(ratParse(v));
        }
        catch {
            // fall through to numeric scalar
        }
    }
    return algFromNumber(v);
}
function realIntervalToAlg(iv, knownScalars = []) {
    const mkStart = () => {
        if (iv.start === -Infinity)
            return negInfEndpoint();
        if (iv.start === Infinity)
            return posInfEndpoint();
        return scalarEndpoint(numberToExactAlgScalar(iv.start, knownScalars), iv.startOpen);
    };
    const mkEnd = () => {
        if (iv.end === Infinity)
            return posInfEndpoint();
        if (iv.end === -Infinity)
            return negInfEndpoint();
        return scalarEndpoint(numberToExactAlgScalar(iv.end, knownScalars), iv.endOpen);
    };
    return { start: mkStart(), end: mkEnd() };
}
function compareEndpointPos(a, b) {
    if (a.kind === 'negInf')
        return b.kind === 'negInf' ? 0 : -1;
    if (a.kind === 'posInf')
        return b.kind === 'posInf' ? 0 : 1;
    if (b.kind === 'negInf')
        return 1;
    if (b.kind === 'posInf')
        return -1;
    return algCompare(a.scalar, b.scalar);
}
function normalizeAlgIntervals(raw) {
    const cleaned = [];
    for (const iv of raw) {
        const cmp = compareEndpointPos(iv.start, iv.end);
        if (cmp > 0)
            continue;
        if (cmp === 0 && (iv.start.open || iv.end.open))
            continue;
        cleaned.push(iv);
    }
    cleaned.sort((a, b) => {
        const cStart = compareEndpointPos(a.start, b.start);
        if (cStart !== 0)
            return cStart;
        if (a.start.open !== b.start.open)
            return a.start.open ? 1 : -1;
        const cEnd = compareEndpointPos(a.end, b.end);
        if (cEnd !== 0)
            return cEnd;
        return a.end.open === b.end.open ? 0 : a.end.open ? -1 : 1;
    });
    const merged = [];
    for (const cur of cleaned) {
        const prev = merged[merged.length - 1];
        if (!prev) {
            merged.push(cur);
            continue;
        }
        const cmp = compareEndpointPos(cur.start, prev.end);
        const overlaps = cmp < 0 || (cmp === 0 && (!prev.end.open || !cur.start.open));
        if (!overlaps) {
            merged.push(cur);
            continue;
        }
        const cEnd = compareEndpointPos(cur.end, prev.end);
        let nextEnd = prev.end;
        if (cEnd > 0) {
            nextEnd = cur.end;
        }
        else if (cEnd === 0) {
            nextEnd = prev.end.open && !cur.end.open ? cur.end : prev.end;
        }
        merged[merged.length - 1] = { start: prev.start, end: nextEnd };
    }
    return merged;
}
function makeAlgIntervalFromTwoEnds(e1, e2) {
    const cmp = compareEndpointPos(e1, e2);
    if (cmp < 0)
        return { start: e1, end: e2 };
    if (cmp > 0)
        return { start: e2, end: e1 };
    return {
        start: { ...e1, open: e1.open && e2.open },
        end: { ...e2, open: e1.open && e2.open },
    };
}
function formatAlgEndpointText(ep, isLatex) {
    if (ep.kind === 'posInf')
        return isLatex ? '+\\infty' : '+∞';
    if (ep.kind === 'negInf')
        return isLatex ? '-\\infty' : '-∞';
    const ex = algToExactScalar(ep.scalar);
    return isLatex ? ex.latex : ex.exact;
}
function formatAlgIntervals(intervals, isLatex) {
    if (intervals.length === 0)
        return isLatex ? '\\emptyset' : '∅';
    if (intervals.length === 1 &&
        intervals[0].start.kind === 'negInf' &&
        intervals[0].end.kind === 'posInf') {
        return isLatex ? '\\mathbb{R}' : 'ℝ';
    }
    const joiner = isLatex ? ' \\cup ' : ' ∪ ';
    return intervals
        .map((iv) => {
        if (compareEndpointPos(iv.start, iv.end) === 0 && !iv.start.open && !iv.end.open) {
            const s = formatAlgEndpointText(iv.start, isLatex);
            return isLatex ? `\\{${s}\\}` : `{${s}}`;
        }
        const l = iv.start.open ? '(' : '[';
        const r = iv.end.open ? ')' : ']';
        return `${l}${formatAlgEndpointText(iv.start, isLatex)}, ${formatAlgEndpointText(iv.end, isLatex)}${r}`;
    })
        .join(joiner);
}
function algIntervalsToIntervalSet(intervals, operation) {
    const realList = intervals.map((iv) => ({
        start: iv.start.value,
        end: iv.end.value,
        startOpen: iv.start.open,
        endOpen: iv.end.open,
    }));
    const base = buildIntervalEntity(normalizeIntervals(realList, operation), {}, operation);
    const notation = formatAlgIntervals(intervals, false);
    const latex = formatAlgIntervals(intervals, true);
    return deepFreeze({
        ...base,
        notation,
        latex,
    });
}
function evalPolyRatExact(coeffs, x) {
    if (coeffs.length === 0)
        return algFromRat(RAT_ZERO);
    if (x.kind === 'rat') {
        let acc = coeffs[coeffs.length - 1];
        for (let i = coeffs.length - 2; i >= 0; i -= 1) {
            acc = ratAdd(ratMul(acc, x.r), coeffs[i]);
        }
        return algFromRat(acc);
    }
    if (x.kind === 'quad') {
        // Horner in Q[sqrt(m)]
        let accP = coeffs[coeffs.length - 1];
        let accQ = RAT_ZERO;
        const mRat = { num: x.m, den: 1n };
        for (let i = coeffs.length - 2; i >= 0; i -= 1) {
            const nextP = ratAdd(ratMul(accP, x.p), ratMul(ratMul(accQ, x.q), mRat));
            const nextQ = ratAdd(ratMul(accP, x.q), ratMul(accQ, x.p));
            accP = ratAdd(nextP, coeffs[i]);
            accQ = nextQ;
        }
        if (accQ.num === 0n)
            return algFromRat(accP);
        return { kind: 'quad', p: accP, q: accQ, m: x.m };
    }
    let acc = 0;
    const xv = algValue(x);
    for (let i = coeffs.length - 1; i >= 0; i -= 1) {
        acc = acc * xv + ratToNumber(coeffs[i]);
    }
    return algFromNumber(acc);
}
function divAlgScalars(num, den) {
    if (num.kind === 'rat' && den.kind === 'rat') {
        return algFromRat(ratDiv(num.r, den.r));
    }
    if (den.kind === 'rat') {
        if (num.kind === 'quad') {
            return { kind: 'quad', p: ratDiv(num.p, den.r), q: ratDiv(num.q, den.r), m: num.m };
        }
    }
    // Conjugate rationalization for quad/(p2 + q2*sqrt(m)) when same radicand or rat/quad
    if ((num.kind === 'rat' || num.kind === 'quad') && den.kind === 'quad') {
        const m = den.m;
        const p2 = den.p;
        const q2 = den.q;
        const normDen = ratSub(ratMul(p2, p2), ratMul(ratMul(q2, q2), { num: m, den: 1n }));
        if (normDen.num !== 0n) {
            if (num.kind === 'rat') {
                const resP = ratDiv(ratMul(num.r, p2), normDen);
                const resQ = ratDiv(ratNeg(ratMul(num.r, q2)), normDen);
                return resQ.num === 0n ? algFromRat(resP) : { kind: 'quad', p: resP, q: resQ, m };
            }
            if (num.m === m) {
                const conjP = ratSub(ratMul(num.p, p2), ratMul(ratMul(num.q, q2), { num: m, den: 1n }));
                const conjQ = ratSub(ratMul(num.q, p2), ratMul(num.p, q2));
                const resP = ratDiv(conjP, normDen);
                const resQ = ratDiv(conjQ, normDen);
                return resQ.num === 0n ? algFromRat(resP) : { kind: 'quad', p: resP, q: resQ, m };
            }
        }
    }
    return algFromNumber(algValue(num) / algValue(den));
}
function polyDerivativeCoeffs(coeffs) {
    if (coeffs.length <= 1)
        return [];
    const out = [];
    for (let i = 1; i < coeffs.length; i += 1) {
        out.push(ratMul(coeffs[i], { num: BigInt(i), den: 1n }));
    }
    return trimPolyCoeffs(out);
}
function rationalEndpointValue(num, den, xNum, xExact, fromRight) {
    const numDeg = num.length - 1;
    const denDeg = den.length - 1;
    if (xNum === Infinity || xNum === -Infinity) {
        if (num.length === 0)
            return scalarEndpoint(algFromRat(RAT_ZERO), true);
        if (numDeg < denDeg) {
            return scalarEndpoint(algFromRat(RAT_ZERO), true);
        }
        if (numDeg === denDeg) {
            const ratio = ratDiv(num[numDeg], den[denDeg]);
            return scalarEndpoint(algFromRat(ratio), true);
        }
        // numDeg > denDeg
        const leadNum = ratToNumber(num[numDeg]);
        const leadDen = ratToNumber(den[denDeg]);
        const diffDeg = numDeg - denDeg;
        const signBase = Math.sign(leadNum / leadDen);
        const xSign = xNum === -Infinity && diffDeg % 2 === 1 ? -1 : 1;
        return signBase * xSign > 0 ? posInfEndpoint() : negInfEndpoint();
    }
    // Finite endpoint: check if den(x) == 0 (pole!)
    const denEval = xExact
        ? evalPolyRatExact(den, xExact)
        : algFromNumber(evalPolyNumber(den, xNum));
    if (algSign(denEval) === 0 || Math.abs(algValue(denEval)) <= 1e-11) {
        // Evaluate side limit just inside the interval
        const eps = fromRight ? 1e-5 : -1e-5;
        const probe = evalPolyNumber(num, xNum + eps) / evalPolyNumber(den, xNum + eps);
        return probe >= 0 ? posInfEndpoint() : negInfEndpoint();
    }
    const numEval = xExact
        ? evalPolyRatExact(num, xExact)
        : algFromNumber(evalPolyNumber(num, xNum));
    return scalarEndpoint(divAlgScalars(numEval, denEval), false);
}
function evalPolyNumber(coeffs, x) {
    let acc = 0;
    for (let i = coeffs.length - 1; i >= 0; i -= 1) {
        acc = acc * x + ratToNumber(coeffs[i]);
    }
    return acc;
}
function computeRationalRangeOnIntervals(num, den, domainIntervals, operation) {
    const degP = num.length - 1;
    const degQ = den.length - 1;
    if (degP <= 0 && degQ === 0) {
        const val = num.length === 0 ? RAT_ZERO : ratDiv(num[0], den[0]);
        const pt = scalarEndpoint(algFromRat(val), false);
        return {
            intervals: domainIntervals.length > 0 ? [{ start: pt, end: pt }] : [],
            method: 'constant',
            isExact: true,
        };
    }
    // Find critical points where (P'Q - PQ') = 0
    const dp = polyDerivativeCoeffs(num);
    const dq = polyDerivativeCoeffs(den);
    const dpq = polyCoeffsMul(dp, den);
    const pqd = polyCoeffsMul(num, dq);
    const maxLen = Math.max(dpq.length, pqd.length);
    const derivNum = [];
    for (let i = 0; i < maxLen; i += 1) {
        derivNum.push(ratSub(dpq[i] ?? RAT_ZERO, pqd[i] ?? RAT_ZERO));
    }
    const trimmedDerivNum = trimPolyCoeffs(derivNum);
    let critScalars = [];
    let derivExact = true;
    if (trimmedDerivNum.length > 1) {
        const solved = solvePolyCoeffsExact(trimmedDerivNum, operation);
        critScalars = dedupeSortAlgScalars(solved.algSolutions);
        derivExact = critScalars.every((c) => c.kind !== 'expr' || c.isExact);
    }
    let method = 'rational-quadratic';
    if (degQ === 0 && degP === 1)
        method = 'linear';
    else if (degQ === 0 && degP === 2)
        method = 'quadratic';
    else if (degQ === 1 && degP <= 1)
        method = 'homographic';
    else if (degQ === 0 && degP >= 3)
        method = 'algebraic-composition';
    const outIntervals = [];
    for (const iv of domainIntervals) {
        // Split iv at critical points strictly inside (iv.start, iv.end)
        const interiorCrits = [];
        for (const c of critScalars) {
            const ep = scalarEndpoint(c, false);
            if (compareEndpointPos(ep, iv.start) > 0 && compareEndpointPos(ep, iv.end) < 0) {
                interiorCrits.push(ep);
            }
        }
        const knots = [iv.start, ...interiorCrits, iv.end];
        for (let i = 0; i < knots.length - 1; i += 1) {
            const leftK = knots[i];
            const rightK = knots[i + 1];
            const valL = rationalEndpointValue(num, den, leftK.value, leftK.scalar, true);
            const valR = rationalEndpointValue(num, den, rightK.value, rightK.scalar, false);
            const openL = leftK.kind === 'scalar' ? leftK.open || valL.kind !== 'scalar' : true;
            const openR = rightK.kind === 'scalar' ? rightK.open || valR.kind !== 'scalar' : true;
            const epL = { ...valL, open: openL };
            const epR = { ...valR, open: openR };
            outIntervals.push(makeAlgIntervalFromTwoEnds(epL, epR));
        }
    }
    const normalized = normalizeAlgIntervals(outIntervals);
    const endpointsExact = normalized.every((iv) => (iv.start.kind !== 'scalar' || iv.start.scalar.kind !== 'expr' || iv.start.scalar.isExact) &&
        (iv.end.kind !== 'scalar' || iv.end.scalar.kind !== 'expr' || iv.end.scalar.isExact));
    return {
        intervals: normalized,
        method,
        isExact: derivExact && endpointsExact,
    };
}
function mapIntervalAffine(iv, scale, shift) {
    const mapEp = (ep) => {
        if (ep.kind === 'negInf') {
            return scale.num > 0n ? negInfEndpoint() : scale.num < 0n ? posInfEndpoint() : scalarEndpoint(algFromRat(shift), false);
        }
        if (ep.kind === 'posInf') {
            return scale.num > 0n ? posInfEndpoint() : scale.num < 0n ? negInfEndpoint() : scalarEndpoint(algFromRat(shift), false);
        }
        const s = ep.scalar;
        if (s.kind === 'rat') {
            return scalarEndpoint(algFromRat(ratAdd(ratMul(scale, s.r), shift)), ep.open);
        }
        if (s.kind === 'quad') {
            return scalarEndpoint({ kind: 'quad', p: ratAdd(ratMul(scale, s.p), shift), q: ratMul(scale, s.q), m: s.m }, ep.open);
        }
        return scalarEndpoint(algFromNumber(ratToNumber(scale) * s.value + ratToNumber(shift)), ep.open);
    };
    return makeAlgIntervalFromTwoEnds(mapEp(iv.start), mapEp(iv.end));
}
function mapIntervalMonotonicNonDec(iv, fnScalar, atNegInf, atPosInf) {
    const mapEp = (ep) => {
        if (ep.kind === 'negInf')
            return atNegInf;
        if (ep.kind === 'posInf')
            return atPosInf;
        const mapped = fnScalar(ep.scalar);
        if (!mapped)
            return null;
        return scalarEndpoint(mapped, ep.open);
    };
    const l = mapEp(iv.start);
    const r = mapEp(iv.end);
    if (!l || !r)
        return null;
    return makeAlgIntervalFromTwoEnds(l, r);
}
function mapIntervalAbs(iv) {
    const neg0 = {
        kind: 'scalar',
        scalar: algFromRat(RAT_ZERO),
        value: 0,
        open: true,
    };
    const cmpStart0 = compareEndpointPos(iv.start, neg0);
    const cmpEnd0 = compareEndpointPos(iv.end, neg0);
    if (cmpStart0 >= 0)
        return iv;
    if (cmpEnd0 <= 0) {
        const negStart = iv.end.kind === 'negInf' ? posInfEndpoint() : scalarEndpoint(algNeg(iv.end.scalar), iv.end.open);
        const negEnd = iv.start.kind === 'negInf' ? posInfEndpoint() : scalarEndpoint(algNeg(iv.start.scalar), iv.start.open);
        return { start: negStart, end: negEnd };
    }
    // Spans zero strictly
    const zeroClosed = scalarEndpoint(algFromRat(RAT_ZERO), false);
    const absLeft = iv.start.kind === 'negInf' ? posInfEndpoint() : scalarEndpoint(algNeg(iv.start.scalar), iv.start.open);
    const absRight = iv.end;
    const cmp = compareEndpointPos(absLeft, absRight);
    let maxEp;
    if (cmp > 0)
        maxEp = absLeft;
    else if (cmp < 0)
        maxEp = absRight;
    else
        maxEp = { ...absLeft, open: absLeft.open && absRight.open };
    return { start: zeroClosed, end: maxEp };
}
function tryExactScalarAsRat(node) {
    try {
        const ev = evaluateExact(node, {});
        return ev.isExact && ev.rat ? ev.rat : null;
    }
    catch {
        return null;
    }
}
function extractLinearSinCosCombo(node, varName) {
    // Recognizes a*sin(u) + b*cos(u) + d where u is non-constant polynomial in x
    const simplified = combineLikeAdditiveTerms(simplifyAstNode(node));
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
    collect(simplified, 1);
    let a = RAT_ZERO;
    let b = RAT_ZERO;
    let offset = RAT_ZERO;
    let argSig = null;
    let argExpr = '';
    for (const t of terms) {
        if (!containsVariable(t.node, varName)) {
            const r = tryExactScalarAsRat(t.node);
            if (!r)
                return null;
            offset = ratAdd(offset, t.sign === 1 ? r : ratNeg(r));
            continue;
        }
        let coeff = t.sign === 1 ? RAT_ONE : ratNeg(RAT_ONE);
        let core = t.node;
        if (core.kind === 'binary' && core.op === '*') {
            if (!containsVariable(core.left, varName)) {
                const r = tryExactScalarAsRat(core.left);
                if (!r)
                    return null;
                coeff = ratMul(coeff, r);
                core = core.right;
            }
            else if (!containsVariable(core.right, varName)) {
                const r = tryExactScalarAsRat(core.right);
                if (!r)
                    return null;
                coeff = ratMul(coeff, r);
                core = core.left;
            }
            else {
                return null;
            }
        }
        if (core.kind !== 'call' || (core.name !== 'sin' && core.name !== 'cos'))
            return null;
        if (!containsVariable(core.arg, varName))
            return null;
        // Check that core.arg is polynomial/unbounded on R (linear in varName)
        try {
            const rp = toRationalPoly(core.arg, varName, 'computeRange');
            if (rp.den.length !== 1 || rp.num.length !== 2)
                return null;
        }
        catch {
            return null;
        }
        const sig = formatAstExpr(core.arg);
        if (argSig === null) {
            argSig = sig;
            argExpr = sig;
        }
        else if (argSig !== sig) {
            return null;
        }
        if (core.name === 'sin')
            a = ratAdd(a, coeff);
        else
            b = ratAdd(b, coeff);
    }
    if (argSig === null || (a.num === 0n && b.num === 0n))
        return null;
    return { a, b, offset, wExpr: argExpr };
}
function tryExactRangeFromAst(ast, varName, domainIntervals, operation) {
    if (domainIntervals.length === 0) {
        return { intervals: [], method: 'constant', isExact: true };
    }
    // 1. Check exact rational polynomial / rational function first
    try {
        const rp = toRationalPoly(ast, varName, operation);
        return computeRationalRangeOnIntervals(rp.num, rp.den, domainIntervals, operation);
    }
    catch (err) {
        if (!(err instanceof NonAlgebraicSignal))
            throw err;
    }
    // 2. Check a*sin(m*x + c) + b*cos(m*x + c) + d when domain is unbounded
    const hasUnboundedDomain = domainIntervals.some((iv) => iv.start.kind === 'negInf' || iv.end.kind === 'posInf');
    const combo = extractLinearSinCosCombo(ast, varName);
    if (combo && hasUnboundedDomain) {
        const r2 = ratAdd(ratMul(combo.a, combo.a), ratMul(combo.b, combo.b));
        const amp = sqrtOfAlgScalar(algFromRat(r2));
        if (amp) {
            const off = algFromRat(combo.offset);
            const loScalar = algAdd(off, algNeg(amp)) ?? algFromNumber(ratToNumber(combo.offset) - algValue(amp));
            const hiScalar = algAdd(off, amp) ?? algFromNumber(ratToNumber(combo.offset) + algValue(amp));
            return {
                intervals: [{ start: scalarEndpoint(loScalar, false), end: scalarEndpoint(hiScalar, false) }],
                method: 'trigonometric',
                isExact: loScalar.kind !== 'expr' && hiScalar.kind !== 'expr',
            };
        }
    }
    // 3. Monotonic / elementary outer composition when only ONE side contains varName
    const simplified = simplifyAstNode(ast);
    if (simplified.kind === 'unary') {
        const inner = tryExactRangeFromAst(simplified.arg, varName, domainIntervals, operation);
        if (!inner)
            return null;
        if (simplified.op === '+')
            return inner;
        const mapped = normalizeAlgIntervals(inner.intervals.map((iv) => mapIntervalAffine(iv, ratNeg(RAT_ONE), RAT_ZERO)));
        return { intervals: mapped, method: inner.method, isExact: inner.isExact };
    }
    if (simplified.kind === 'binary') {
        const lVar = containsVariable(simplified.left, varName);
        const rVar = containsVariable(simplified.right, varName);
        if (lVar !== rVar) {
            if (simplified.op === '+' || simplified.op === '-') {
                const varSide = lVar ? simplified.left : simplified.right;
                const constSide = lVar ? simplified.right : simplified.left;
                const cRat = tryExactScalarAsRat(constSide);
                if (!cRat)
                    return null;
                const inner = tryExactRangeFromAst(varSide, varName, domainIntervals, operation);
                if (!inner)
                    return null;
                const scale = !lVar && simplified.op === '-' ? ratNeg(RAT_ONE) : RAT_ONE;
                const shift = simplified.op === '-' && lVar ? ratNeg(cRat) : cRat;
                return {
                    intervals: normalizeAlgIntervals(inner.intervals.map((iv) => mapIntervalAffine(iv, scale, shift))),
                    method: inner.method === 'constant' ? 'constant' : inner.method === 'trigonometric' ? 'trigonometric' : 'algebraic-composition',
                    isExact: inner.isExact,
                };
            }
            if (simplified.op === '*') {
                const varSide = lVar ? simplified.left : simplified.right;
                const constSide = lVar ? simplified.right : simplified.left;
                const cRat = tryExactScalarAsRat(constSide);
                if (!cRat)
                    return null;
                if (cRat.num === 0n) {
                    const z = scalarEndpoint(algFromRat(RAT_ZERO), false);
                    return { intervals: [{ start: z, end: z }], method: 'constant', isExact: true };
                }
                const inner = tryExactRangeFromAst(varSide, varName, domainIntervals, operation);
                if (!inner)
                    return null;
                return {
                    intervals: normalizeAlgIntervals(inner.intervals.map((iv) => mapIntervalAffine(iv, cRat, RAT_ZERO))),
                    method: inner.method === 'trigonometric' ? 'trigonometric' : 'algebraic-composition',
                    isExact: inner.isExact,
                };
            }
            if (simplified.op === '/' && lVar && !rVar) {
                const cRat = tryExactScalarAsRat(simplified.right);
                if (!cRat || cRat.num === 0n)
                    return null;
                const invC = ratDiv(RAT_ONE, cRat);
                const inner = tryExactRangeFromAst(simplified.left, varName, domainIntervals, operation);
                if (!inner)
                    return null;
                return {
                    intervals: normalizeAlgIntervals(inner.intervals.map((iv) => mapIntervalAffine(iv, invC, RAT_ZERO))),
                    method: inner.method === 'trigonometric' ? 'trigonometric' : 'algebraic-composition',
                    isExact: inner.isExact,
                };
            }
            if (simplified.op === '/' && !lVar && rVar) {
                // c / g(x)
                const cRat = tryExactScalarAsRat(simplified.left);
                if (!cRat)
                    return null;
                const inner = tryExactRangeFromAst(simplified.right, varName, domainIntervals, operation);
                if (!inner)
                    return null;
                if (cRat.num === 0n) {
                    const z = scalarEndpoint(algFromRat(RAT_ZERO), false);
                    return { intervals: [{ start: z, end: z }], method: 'constant', isExact: true };
                }
                const negZero = scalarEndpoint(algFromRat(RAT_ZERO), true);
                const out = [];
                for (const iv of inner.intervals) {
                    // Split iv at 0 (excluding 0 because c/g(x) has domain g(x) != 0)
                    const subParts = [];
                    const cmpS0 = compareEndpointPos(iv.start, negZero);
                    const cmpE0 = compareEndpointPos(iv.end, negZero);
                    if (cmpE0 < 0 || (cmpE0 === 0 && iv.end.open)) {
                        subParts.push(iv);
                    }
                    else if (cmpS0 > 0 || (cmpS0 === 0 && iv.start.open)) {
                        subParts.push(iv);
                    }
                    else {
                        subParts.push({ start: iv.start, end: negZero });
                        subParts.push({ start: negZero, end: iv.end });
                    }
                    for (const sub of subParts) {
                        const cmpSub0 = compareEndpointPos(sub.end, negZero);
                        const isNegSide = cmpSub0 <= 0;
                        const mapRecip = (ep) => {
                            if (ep.kind === 'negInf' || ep.kind === 'posInf') {
                                return scalarEndpoint(algFromRat(RAT_ZERO), true);
                            }
                            if (algSign(ep.scalar) === 0) {
                                if (cRat.num > 0n)
                                    return isNegSide ? negInfEndpoint() : posInfEndpoint();
                                return isNegSide ? posInfEndpoint() : negInfEndpoint();
                            }
                            return scalarEndpoint(divAlgScalars(algFromRat(cRat), ep.scalar), ep.open);
                        };
                        out.push(makeAlgIntervalFromTwoEnds(mapRecip(sub.start), mapRecip(sub.end)));
                    }
                }
                return {
                    intervals: normalizeAlgIntervals(out),
                    method: 'algebraic-composition',
                    isExact: inner.isExact,
                };
            }
            if (simplified.op === '^' && lVar && !rVar) {
                const expRat = tryExactScalarAsRat(simplified.right);
                if (expRat && expRat.den === 1n && expRat.num === 2n) {
                    const inner = tryExactRangeFromAst(simplified.left, varName, domainIntervals, operation);
                    if (!inner)
                        return null;
                    const absImgs = normalizeAlgIntervals(inner.intervals.map(mapIntervalAbs));
                    const sqImgs = [];
                    for (const iv of absImgs) {
                        const mapped = mapIntervalMonotonicNonDec(iv, (s) => {
                            if (s.kind === 'rat')
                                return algFromRat(ratMul(s.r, s.r));
                            return algFromNumber(algValue(s) ** 2);
                        }, posInfEndpoint(), posInfEndpoint());
                        if (mapped)
                            sqImgs.push(mapped);
                    }
                    return {
                        intervals: normalizeAlgIntervals(sqImgs),
                        method: 'algebraic-composition',
                        isExact: inner.isExact,
                    };
                }
            }
            if (simplified.op === '^' && !lVar && rVar) {
                // a^g(x) with a > 0, a != 1
                let baseVal = null;
                try {
                    const ev = evaluateExact(simplified.left, {});
                    baseVal = ev.value;
                }
                catch {
                    baseVal = null;
                }
                if (baseVal !== null && Number.isFinite(baseVal) && baseVal > 0 && baseVal !== 1) {
                    const inner = tryExactRangeFromAst(simplified.right, varName, domainIntervals, operation);
                    if (!inner)
                        return null;
                    const out = [];
                    const zeroOpen = scalarEndpoint(algFromRat(RAT_ZERO), true);
                    for (const iv of inner.intervals) {
                        const mapped = mapIntervalMonotonicNonDec(iv, (s) => {
                            if (s.kind === 'rat' && s.r.den === 1n && s.r.num >= -20n && s.r.num <= 20n) {
                                const baseRat = tryExactScalarAsRat(simplified.left);
                                if (baseRat) {
                                    const p = Number(s.r.num);
                                    if (p === 0)
                                        return algFromRat(RAT_ONE);
                                    let acc = RAT_ONE;
                                    const factor = p > 0 ? baseRat : ratDiv(RAT_ONE, baseRat);
                                    for (let i = 0; i < Math.abs(p); i += 1)
                                        acc = ratMul(acc, factor);
                                    return algFromRat(acc);
                                }
                            }
                            return algFromNumber(Math.pow(baseVal, algValue(s)));
                        }, baseVal > 1 ? zeroOpen : posInfEndpoint(), baseVal > 1 ? posInfEndpoint() : zeroOpen);
                        if (!mapped)
                            return null;
                        out.push(mapped);
                    }
                    const exactRes = out.every((iv) => (iv.start.kind !== 'scalar' || iv.start.scalar.kind !== 'expr' || iv.start.scalar.isExact) &&
                        (iv.end.kind !== 'scalar' || iv.end.scalar.kind !== 'expr' || iv.end.scalar.isExact));
                    return {
                        intervals: normalizeAlgIntervals(out),
                        method: 'algebraic-composition',
                        isExact: inner.isExact && exactRes,
                    };
                }
            }
        }
        return null;
    }
    if (simplified.kind === 'call') {
        if (simplified.name === 'logBase') {
            const callArgs = getCallArgs(simplified);
            if (callArgs.length !== 2 || containsVariable(callArgs[0], varName))
                return null;
            let baseVal = Number.NaN;
            try {
                baseVal = evaluateAst(callArgs[0], {});
            }
            catch {
                return null;
            }
            if (!Number.isFinite(baseVal) || baseVal <= 0 || baseVal === 1)
                return null;
            const inner = tryExactRangeFromAst(callArgs[1], varName, domainIntervals, operation);
            if (!inner)
                return null;
            const mapLogEp = (ep) => {
                if (ep.kind === 'negInf')
                    return null;
                if (ep.kind === 'posInf')
                    return baseVal > 1 ? posInfEndpoint() : negInfEndpoint();
                const s = ep.scalar;
                const sgn = algSign(s);
                if (sgn === 0) {
                    if (!ep.open)
                        return null;
                    return baseVal > 1 ? negInfEndpoint() : posInfEndpoint();
                }
                if (sgn < 0)
                    return null;
                const v = algValue(s);
                if (Math.abs(v - 1) <= 1e-12)
                    return scalarEndpoint(algFromRat(RAT_ZERO), ep.open);
                if (s.kind === 'rat') {
                    try {
                        const ev = evaluateExact(makeCallNode('logBase', [callArgs[0], parseExpression(ratToString(s.r))]), {});
                        if (ev.isExact && ev.rat) {
                            return scalarEndpoint(algFromRat(ev.rat), ep.open);
                        }
                    }
                    catch {
                        // fallback numeric scalar
                    }
                }
                const lv = Math.log(v) / Math.log(baseVal);
                return scalarEndpoint(algFromNumber(lv), ep.open);
            };
            const out = [];
            for (const iv of inner.intervals) {
                const l = mapLogEp(iv.start);
                const r = mapLogEp(iv.end);
                if (!l || !r)
                    return null;
                out.push(makeAlgIntervalFromTwoEnds(l, r));
            }
            const allExact = out.every((iv) => (iv.start.kind !== 'scalar' || iv.start.scalar.kind !== 'expr' || iv.start.scalar.isExact) &&
                (iv.end.kind !== 'scalar' || iv.end.scalar.kind !== 'expr' || iv.end.scalar.isExact));
            return {
                intervals: normalizeAlgIntervals(out),
                method: 'algebraic-composition',
                isExact: inner.isExact && allExact,
            };
        }
        const inner = tryExactRangeFromAst(simplified.arg, varName, domainIntervals, operation);
        if (!inner)
            return null;
        if (simplified.name === 'abs') {
            return {
                intervals: normalizeAlgIntervals(inner.intervals.map(mapIntervalAbs)),
                method: 'algebraic-composition',
                isExact: inner.isExact,
            };
        }
        if (simplified.name === 'sqrt') {
            const out = [];
            for (const iv of inner.intervals) {
                const mapped = mapIntervalMonotonicNonDec(iv, (s) => sqrtOfAlgScalar(s), scalarEndpoint(algFromRat(RAT_ZERO), false), posInfEndpoint());
                if (!mapped)
                    return null;
                out.push(mapped);
            }
            return {
                intervals: normalizeAlgIntervals(out),
                method: 'algebraic-composition',
                isExact: inner.isExact,
            };
        }
        if (simplified.name === 'cbrt') {
            const out = [];
            for (const iv of inner.intervals) {
                const mapped = mapIntervalMonotonicNonDec(iv, (s) => {
                    const v = Math.cbrt(algValue(s));
                    const rounded = Math.round(v);
                    if (Math.abs(v - rounded) < 1e-12)
                        return algFromRat(ratParse(rounded));
                    return algFromNumber(v);
                }, negInfEndpoint(), posInfEndpoint());
                if (!mapped)
                    return null;
                out.push(mapped);
            }
            return {
                intervals: normalizeAlgIntervals(out),
                method: 'algebraic-composition',
                isExact: inner.isExact,
            };
        }
        if (simplified.name === 'exp') {
            const zeroOpen = scalarEndpoint(algFromRat(RAT_ZERO), true);
            const out = [];
            for (const iv of inner.intervals) {
                const mapped = mapIntervalMonotonicNonDec(iv, (s) => {
                    if (algSign(s) === 0)
                        return algFromRat(RAT_ONE);
                    return algFromNumber(Math.exp(algValue(s)));
                }, zeroOpen, posInfEndpoint());
                if (!mapped)
                    return null;
                out.push(mapped);
            }
            const allExact = out.every((iv) => (iv.start.kind !== 'scalar' || iv.start.scalar.kind !== 'expr' || iv.start.scalar.isExact) &&
                (iv.end.kind !== 'scalar' || iv.end.scalar.kind !== 'expr' || iv.end.scalar.isExact));
            return {
                intervals: normalizeAlgIntervals(out),
                method: 'algebraic-composition',
                isExact: inner.isExact && allExact,
            };
        }
        if (simplified.name === 'ln' || simplified.name === 'log' || simplified.name === 'log2') {
            const base = simplified.name === 'ln' ? Math.E : simplified.name === 'log' ? 10 : 2;
            const mapLogEp = (ep) => {
                if (ep.kind === 'negInf')
                    return null;
                if (ep.kind === 'posInf')
                    return posInfEndpoint();
                const s = ep.scalar;
                const v = algValue(s);
                if (v < -1e-12)
                    return null;
                if (Math.abs(v) <= 1e-12)
                    return ep.open ? negInfEndpoint() : null;
                if (Math.abs(v - 1) <= 1e-12)
                    return scalarEndpoint(algFromRat(RAT_ZERO), ep.open);
                if (base === 2 || base === 10) {
                    const lv = base === 2 ? Math.log2(v) : Math.log10(v);
                    const rInt = Math.round(lv);
                    if (Math.abs(lv - rInt) <= 1e-12)
                        return scalarEndpoint(algFromRat(ratParse(rInt)), ep.open);
                    return scalarEndpoint(algFromNumber(lv), ep.open);
                }
                return scalarEndpoint(algFromNumber(Math.log(v)), ep.open);
            };
            const out = [];
            for (const iv of inner.intervals) {
                const l = mapLogEp(iv.start);
                const r = mapLogEp(iv.end);
                if (!l || !r)
                    return null;
                out.push(makeAlgIntervalFromTwoEnds(l, r));
            }
            const allExact = out.every((iv) => (iv.start.kind !== 'scalar' || iv.start.scalar.kind !== 'expr' || iv.start.scalar.isExact) &&
                (iv.end.kind !== 'scalar' || iv.end.scalar.kind !== 'expr' || iv.end.scalar.isExact));
            return {
                intervals: normalizeAlgIntervals(out),
                method: 'algebraic-composition',
                isExact: inner.isExact && allExact,
            };
        }
        if (simplified.name === 'sin' || simplified.name === 'cos') {
            const hasFullPeriod = inner.intervals.some((iv) => iv.start.kind === 'negInf' ||
                iv.end.kind === 'posInf' ||
                iv.end.value - iv.start.value >= 2 * Math.PI);
            if (hasFullPeriod) {
                const lo = scalarEndpoint(algFromRat(ratNeg(RAT_ONE)), false);
                const hi = scalarEndpoint(algFromRat(RAT_ONE), false);
                return {
                    intervals: [{ start: lo, end: hi }],
                    method: 'trigonometric',
                    isExact: true,
                };
            }
        }
    }
    return null;
}
function numericRangeFallback(fn, domainIntervals, samples, signal, operation) {
    const out = [];
    for (const iv of domainIntervals) {
        const startInf = !Number.isFinite(iv.start);
        const endInf = !Number.isFinite(iv.end);
        const lo = startInf ? (endInf ? -25 : iv.end - 50) : iv.start + (iv.startOpen ? 1e-5 : 0);
        const hi = endInf ? (startInf ? 25 : iv.start + 50) : iv.end - (iv.endOpen ? 1e-5 : 0);
        if (lo > hi)
            continue;
        let minY = Infinity;
        let maxY = -Infinity;
        let minAtBoundaryOnly = false;
        let maxAtBoundaryOnly = false;
        let unboundedUp = false;
        let unboundedDown = false;
        const step = (hi - lo) / samples;
        for (let i = 0; i <= samples; i += 1) {
            if (i % 200 === 0)
                checkAborted(signal, operation);
            const x = i === samples ? hi : lo + i * step;
            const y = fn(x);
            if (!Number.isFinite(y))
                continue;
            if (Math.abs(y) > 1e7) {
                if (y > 0)
                    unboundedUp = true;
                else
                    unboundedDown = true;
                continue;
            }
            if (y < minY) {
                minY = y;
                minAtBoundaryOnly = (i === 0 && iv.startOpen) || (i === samples && iv.endOpen);
            }
            if (y > maxY) {
                maxY = y;
                maxAtBoundaryOnly = (i === 0 && iv.startOpen) || (i === samples && iv.endOpen);
            }
        }
        // Refine local extrema by checking interior derivative sign changes & asymptotic tails
        if (startInf) {
            const y1 = fn(lo);
            const y2 = fn(lo - 100);
            if (Number.isFinite(y2) && Math.abs(y2) > Math.abs(y1) * 5 + 100) {
                if (y2 > 0)
                    unboundedUp = true;
                else
                    unboundedDown = true;
            }
            else if (Number.isFinite(y2)) {
                if (y2 < minY) {
                    minY = y2;
                    minAtBoundaryOnly = true;
                }
                if (y2 > maxY) {
                    maxY = y2;
                    maxAtBoundaryOnly = true;
                }
            }
        }
        if (endInf) {
            const y1 = fn(hi);
            const y2 = fn(hi + 100);
            if (Number.isFinite(y2) && Math.abs(y2) > Math.abs(y1) * 5 + 100) {
                if (y2 > 0)
                    unboundedUp = true;
                else
                    unboundedDown = true;
            }
            else if (Number.isFinite(y2)) {
                if (y2 < minY) {
                    minY = y2;
                    minAtBoundaryOnly = true;
                }
                if (y2 > maxY) {
                    maxY = y2;
                    maxAtBoundaryOnly = true;
                }
            }
        }
        if (iv.startOpen && !startInf) {
            const yEdge = fn(iv.start + 1e-6);
            if (!Number.isFinite(yEdge) || Math.abs(yEdge) > 1e5) {
                if (yEdge > 0)
                    unboundedUp = true;
                else if (yEdge < 0)
                    unboundedDown = true;
            }
        }
        if (iv.endOpen && !endInf) {
            const yEdge = fn(iv.end - 1e-6);
            if (!Number.isFinite(yEdge) || Math.abs(yEdge) > 1e5) {
                if (yEdge > 0)
                    unboundedUp = true;
                else if (yEdge < 0)
                    unboundedDown = true;
            }
        }
        if (!Number.isFinite(minY) && !unboundedDown)
            continue;
        const startEp = unboundedDown ? negInfEndpoint() : scalarEndpoint(algFromNumber(minY), minAtBoundaryOnly);
        const endEp = unboundedUp ? posInfEndpoint() : scalarEndpoint(algFromNumber(maxY), maxAtBoundaryOnly);
        out.push(makeAlgIntervalFromTwoEnds(startEp, endEp));
    }
    return {
        intervals: normalizeAlgIntervals(out),
        method: 'numeric-limits',
        isExact: false,
    };
}
/**
 * Compute the range (image set / tập giá trị) of a function over its natural or restricted domain.
 */
export function computeRange(target, options = {}) {
    const operation = 'computeRange';
    assertPlainObject(options, operation);
    rejectUnknownKeys(options, ['domain', 'variable', 'samples', 'signal'], operation);
    checkAborted(options.signal, operation);
    const samples = options.samples !== undefined
        ? Math.max(20, Math.round(validateFinite(options.samples, operation, 'samples')))
        : 400;
    enforceLimit(samples, MAX_RANGE_SAMPLES, operation, 'samples');
    const resolved = resolveTargetInfo(target, options.variable, operation);
    const natural = analyzeExactDomain(target, { variable: resolved.variable, operation });
    let explicitDomain = null;
    if (options.domain !== undefined) {
        if (Array.isArray(options.domain) && options.domain.length === 2 && typeof options.domain[0] === 'number') {
            const pair = [options.domain[0], options.domain[1]];
            const [a, b] = validateRange(pair, operation);
            explicitDomain = buildIntervalEntity([{ start: a, end: b, startOpen: false, endOpen: false }], {}, operation);
        }
        else if (typeof options.domain === 'string' || Array.isArray(options.domain)) {
            explicitDomain = createIntervalSet(options.domain);
        }
        else if (options.domain &&
            typeof options.domain === 'object' &&
            'kind' in options.domain &&
            options.domain.kind === 'interval-set') {
            explicitDomain = options.domain;
        }
        else {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, 'Field "domain" must be [min, max], interval notation string, interval list, or IntervalSetEntity.');
        }
    }
    const allReal = createIntervalSet('R');
    const baseDomain = natural.domainSet ?? (resolved.boundedDomain
        ? buildIntervalEntity([{ start: resolved.boundedDomain[0], end: resolved.boundedDomain[1], startOpen: false, endOpen: false }], {}, operation)
        : allReal);
    const effectiveDomain = explicitDomain
        ? buildIntervalEntity(intersectIntervals(baseDomain.intervals, explicitDomain.intervals), {}, operation)
        : baseDomain;
    if (effectiveDomain.isEmpty) {
        const emptySet = createIntervalSet('empty');
        return deepFreeze({
            kind: 'range-analysis',
            isExact: true,
            method: 'constant',
            domain: effectiveDomain,
            rangeSet: emptySet,
            notation: emptySet.notation,
            latex: emptySet.latex,
            min: null,
            max: null,
            contains: emptySet.contains,
        });
    }
    let exactRes = null;
    if (resolved.piecewise) {
        const pw = resolved.piecewise;
        const allBranchRanges = [];
        let allBranchesExact = true;
        for (const br of pw.branches) {
            if (br.condition || !br.range || !br.expr) {
                allBranchesExact = false;
                break;
            }
            const subNat = analyzeExactDomain(br.expr, { variable: resolved.variable, operation });
            if (!subNat.domainSet) {
                allBranchesExact = false;
                break;
            }
            const brIv = [{ start: br.range[0], end: br.range[1], startOpen: false, endOpen: false }];
            const brDom = intersectIntervals(intersectIntervals(subNat.domainSet.intervals, brIv), effectiveDomain.intervals);
            const subAst = parseExpression(br.expr);
            const subRange = tryExactRangeFromAst(subAst, resolved.variable, brDom.map((iv) => realIntervalToAlg(iv, subNat.excludedAlgValues)), operation);
            if (!subRange) {
                allBranchesExact = false;
                break;
            }
            if (!subRange.isExact)
                allBranchesExact = false;
            allBranchRanges.push(...subRange.intervals);
        }
        if (allBranchesExact && allBranchRanges.length > 0) {
            exactRes = {
                intervals: normalizeAlgIntervals(allBranchRanges),
                method: 'piecewise',
                isExact: true,
            };
        }
    }
    else if (resolved.ast) {
        const algDom = effectiveDomain.intervals.map((iv) => realIntervalToAlg(iv, natural.excludedAlgValues));
        exactRes = tryExactRangeFromAst(resolved.ast, resolved.variable, algDom, operation);
    }
    const finalRes = exactRes ??
        numericRangeFallback(resolved.fn, effectiveDomain.intervals, samples, options.signal, operation);
    const rangeSet = algIntervalsToIntervalSet(finalRes.intervals, operation);
    const first = finalRes.intervals[0];
    const last = finalRes.intervals[finalRes.intervals.length - 1];
    const min = first && first.start.kind === 'scalar' && !first.start.open
        ? algToExactScalar(first.start.scalar)
        : null;
    const max = last && last.end.kind === 'scalar' && !last.end.open
        ? algToExactScalar(last.end.scalar)
        : null;
    return deepFreeze({
        kind: 'range-analysis',
        isExact: finalRes.isExact,
        method: finalRes.method,
        domain: effectiveDomain,
        rangeSet,
        notation: rangeSet.notation,
        latex: rangeSet.latex,
        min,
        max,
        contains: rangeSet.contains,
    });
}
// ============================================================================
// Domain Symmetry Checker (for fixed computeSymmetry)
// ============================================================================
export function isIntervalSetSymmetricAboutZero(domainSet) {
    const ivs = domainSet.intervals;
    if (ivs.length === 0)
        return false;
    for (const iv of ivs) {
        const reflected = {
            start: iv.end === Infinity ? -Infinity : iv.end === -Infinity ? Infinity : -iv.end,
            end: iv.start === -Infinity ? Infinity : iv.start === Infinity ? -Infinity : -iv.start,
            startOpen: iv.endOpen,
            endOpen: iv.startOpen,
        };
        const match = ivs.some((cand) => (cand.start === reflected.start || (Number.isFinite(cand.start) && Number.isFinite(reflected.start) && Math.abs(cand.start - reflected.start) <= 1e-9)) &&
            (cand.end === reflected.end || (Number.isFinite(cand.end) && Number.isFinite(reflected.end) && Math.abs(cand.end - reflected.end) <= 1e-9)) &&
            cand.startOpen === reflected.startOpen &&
            cand.endOpen === reflected.endOpen);
        if (!match)
            return false;
    }
    return true;
}
function astFromBigRat(r) {
    const n = ratNormalize(r.num, r.den);
    const absNum = Number(n.num < 0n ? -n.num : n.num);
    const base = n.den === 1n
        ? { kind: 'number', value: absNum }
        : { kind: 'binary', op: '/', left: { kind: 'number', value: absNum }, right: { kind: 'number', value: Number(n.den) } };
    return n.num < 0n ? { kind: 'unary', op: '-', arg: base } : base;
}
function buildLinearQuotientExpr(a, b, c, d) {
    // Returns (a*x + b)/(c*x + d)
    const buildLinAst = (k, m) => {
        const xIdent = { kind: 'ident', name: 'x' };
        if (k.num === 0n)
            return astFromBigRat(m);
        const termX = k.num === 1n && k.den === 1n
            ? xIdent
            : k.num === -1n && k.den === 1n
                ? { kind: 'unary', op: '-', arg: xIdent }
                : { kind: 'binary', op: '*', left: astFromBigRat(k), right: xIdent };
        if (m.num === 0n)
            return termX;
        if (m.num > 0n)
            return { kind: 'binary', op: '+', left: termX, right: astFromBigRat(m) };
        return { kind: 'binary', op: '-', left: termX, right: astFromBigRat(ratNeg(m)) };
    };
    const numAst = buildLinAst(a, b);
    let ast;
    if (c.num === 0n && d.num === 1n && d.den === 1n) {
        ast = numAst;
    }
    else {
        ast = { kind: 'binary', op: '/', left: numAst, right: buildLinAst(c, d) };
    }
    const clean = combineLikeAdditiveTerms(simplifyAstNode(ast));
    return { expr: formatAstExpr(clean), latex: formatAstLatex(clean) };
}
function peelSingleOccurrenceInverse(exprNode, varName, rhsAst, effectiveDomain, operation) {
    const simplified = simplifyAstNode(exprNode);
    if (simplified.kind === 'ident' && simplified.name === varName) {
        return rhsAst;
    }
    if (simplified.kind === 'unary') {
        if (simplified.op === '+')
            return peelSingleOccurrenceInverse(simplified.arg, varName, rhsAst, effectiveDomain, operation);
        return peelSingleOccurrenceInverse(simplified.arg, varName, { kind: 'unary', op: '-', arg: rhsAst }, effectiveDomain, operation);
    }
    if (simplified.kind === 'binary') {
        const lHas = containsVariable(simplified.left, varName);
        const rHas = containsVariable(simplified.right, varName);
        if (lHas && rHas)
            return null;
        if (!lHas && !rHas)
            return null;
        const varBranch = lHas ? simplified.left : simplified.right;
        const constBranch = lHas ? simplified.right : simplified.left;
        switch (simplified.op) {
            case '+':
                return peelSingleOccurrenceInverse(varBranch, varName, { kind: 'binary', op: '-', left: rhsAst, right: constBranch }, effectiveDomain, operation);
            case '-':
                if (lHas) {
                    return peelSingleOccurrenceInverse(varBranch, varName, { kind: 'binary', op: '+', left: rhsAst, right: constBranch }, effectiveDomain, operation);
                }
                return peelSingleOccurrenceInverse(varBranch, varName, { kind: 'binary', op: '-', left: constBranch, right: rhsAst }, effectiveDomain, operation);
            case '*': {
                const ev = evaluateAst(constBranch, {});
                if (!Number.isFinite(ev) || ev === 0)
                    return null;
                return peelSingleOccurrenceInverse(varBranch, varName, { kind: 'binary', op: '/', left: rhsAst, right: constBranch }, effectiveDomain, operation);
            }
            case '/': {
                const ev = evaluateAst(constBranch, {});
                if (!Number.isFinite(ev) || ev === 0)
                    return null;
                if (lHas) {
                    return peelSingleOccurrenceInverse(varBranch, varName, { kind: 'binary', op: '*', left: rhsAst, right: constBranch }, effectiveDomain, operation);
                }
                return peelSingleOccurrenceInverse(varBranch, varName, { kind: 'binary', op: '/', left: constBranch, right: rhsAst }, effectiveDomain, operation);
            }
            case '^': {
                if (lHas) {
                    const expRat = tryExactScalarAsRat(constBranch);
                    if (!expRat || expRat.num === 0n)
                        return null;
                    if (expRat.den === 1n) {
                        const n = Number(expRat.num);
                        if (!Number.isSafeInteger(n))
                            return null;
                        if (Math.abs(n) % 2 === 1) {
                            if (n === 1)
                                return peelSingleOccurrenceInverse(varBranch, varName, rhsAst, effectiveDomain, operation);
                            if (n === 3) {
                                return peelSingleOccurrenceInverse(varBranch, varName, { kind: 'call', name: 'cbrt', arg: rhsAst }, effectiveDomain, operation);
                            }
                            const baseForOdd = n < 0
                                ? { kind: 'binary', op: '/', left: { kind: 'number', value: 1 }, right: rhsAst }
                                : rhsAst;
                            const invExp = {
                                kind: 'binary',
                                op: '/',
                                left: { kind: 'number', value: 1 },
                                right: { kind: 'number', value: Math.abs(n) },
                            };
                            const signedOddRoot = {
                                kind: 'binary',
                                op: '*',
                                left: { kind: 'call', name: 'sign', arg: baseForOdd },
                                right: {
                                    kind: 'binary',
                                    op: '^',
                                    left: { kind: 'call', name: 'abs', arg: baseForOdd },
                                    right: invExp,
                                },
                            };
                            return peelSingleOccurrenceInverse(varBranch, varName, signedOddRoot, effectiveDomain, operation);
                        }
                        // Even power: must keep constant sign of varBranch over effectiveDomain!
                        const innerRange = computeRange(formatAstExpr(varBranch), {
                            domain: effectiveDomain,
                            variable: varName,
                        });
                        const allNonNeg = !innerRange.rangeSet.isEmpty && innerRange.rangeSet.intervals.every((iv) => iv.start >= -1e-12);
                        const allNonPos = !innerRange.rangeSet.isEmpty && innerRange.rangeSet.intervals.every((iv) => iv.end <= 1e-12);
                        if (!allNonNeg && !allNonPos)
                            return null;
                        const rootNode = Math.abs(n) === 2
                            ? { kind: 'call', name: 'sqrt', arg: n < 0 ? { kind: 'binary', op: '/', left: { kind: 'number', value: 1 }, right: rhsAst } : rhsAst }
                            : {
                                kind: 'binary',
                                op: '^',
                                left: rhsAst,
                                right: n < 0
                                    ? { kind: 'binary', op: '/', left: { kind: 'number', value: -1 }, right: { kind: 'number', value: Math.abs(n) } }
                                    : { kind: 'binary', op: '/', left: { kind: 'number', value: 1 }, right: { kind: 'number', value: n } },
                            };
                        const signedRoot = allNonPos ? { kind: 'unary', op: '-', arg: rootNode } : rootNode;
                        return peelSingleOccurrenceInverse(varBranch, varName, signedRoot, effectiveDomain, operation);
                    }
                    return null;
                }
                // const ^ u
                const baseVal = evaluateAst(constBranch, {});
                if (!Number.isFinite(baseVal) || baseVal <= 0 || baseVal === 1)
                    return null;
                let logAst;
                if (constBranch.kind === 'ident' && (constBranch.name === 'e' || constBranch.name === 'E')) {
                    logAst = { kind: 'call', name: 'ln', arg: rhsAst };
                }
                else if (baseVal === 2) {
                    logAst = { kind: 'call', name: 'log2', arg: rhsAst };
                }
                else if (baseVal === 10) {
                    logAst = { kind: 'call', name: 'log', arg: rhsAst };
                }
                else {
                    logAst = {
                        kind: 'binary',
                        op: '/',
                        left: { kind: 'call', name: 'ln', arg: rhsAst },
                        right: { kind: 'call', name: 'ln', arg: constBranch },
                    };
                }
                return peelSingleOccurrenceInverse(varBranch, varName, logAst, effectiveDomain, operation);
            }
        }
    }
    if (simplified.kind === 'call') {
        const arg = simplified.arg;
        switch (simplified.name) {
            case 'sqrt':
                return peelSingleOccurrenceInverse(arg, varName, { kind: 'binary', op: '^', left: rhsAst, right: { kind: 'number', value: 2 } }, effectiveDomain, operation);
            case 'cbrt':
                return peelSingleOccurrenceInverse(arg, varName, { kind: 'binary', op: '^', left: rhsAst, right: { kind: 'number', value: 3 } }, effectiveDomain, operation);
            case 'exp':
                return peelSingleOccurrenceInverse(arg, varName, { kind: 'call', name: 'ln', arg: rhsAst }, effectiveDomain, operation);
            case 'ln':
                return peelSingleOccurrenceInverse(arg, varName, { kind: 'call', name: 'exp', arg: rhsAst }, effectiveDomain, operation);
            case 'log':
                return peelSingleOccurrenceInverse(arg, varName, { kind: 'binary', op: '^', left: { kind: 'number', value: 10 }, right: rhsAst }, effectiveDomain, operation);
            case 'log2':
                return peelSingleOccurrenceInverse(arg, varName, { kind: 'binary', op: '^', left: { kind: 'number', value: 2 }, right: rhsAst }, effectiveDomain, operation);
            case 'logBase': {
                const callArgs = getCallArgs(simplified);
                if (callArgs.length !== 2 || containsVariable(callArgs[0], varName))
                    return null;
                let baseVal = Number.NaN;
                try {
                    baseVal = evaluateAst(callArgs[0], {});
                }
                catch {
                    return null;
                }
                if (!Number.isFinite(baseVal) || baseVal <= 0 || baseVal === 1)
                    return null;
                return peelSingleOccurrenceInverse(callArgs[1], varName, { kind: 'binary', op: '^', left: callArgs[0], right: rhsAst }, effectiveDomain, operation);
            }
            case 'abs': {
                const innerRange = computeRange(formatAstExpr(arg), {
                    domain: effectiveDomain,
                    variable: varName,
                });
                const allNonNeg = !innerRange.rangeSet.isEmpty && innerRange.rangeSet.intervals.every((iv) => iv.start >= -1e-12);
                const allNonPos = !innerRange.rangeSet.isEmpty && innerRange.rangeSet.intervals.every((iv) => iv.end <= 1e-12);
                if (!allNonNeg && !allNonPos)
                    return null;
                return peelSingleOccurrenceInverse(arg, varName, allNonPos ? { kind: 'unary', op: '-', arg: rhsAst } : rhsAst, effectiveDomain, operation);
            }
            case 'sin': {
                const innerRange = computeRange(formatAstExpr(arg), {
                    domain: effectiveDomain,
                    variable: varName,
                });
                const ivs = innerRange.rangeSet.intervals;
                if (ivs.length > 0 &&
                    ivs.every((iv) => iv.start >= -Math.PI / 2 - 1e-9 && iv.end <= Math.PI / 2 + 1e-9)) {
                    return peelSingleOccurrenceInverse(arg, varName, { kind: 'call', name: 'asin', arg: rhsAst }, effectiveDomain, operation);
                }
                return null;
            }
            case 'cos': {
                const innerRange = computeRange(formatAstExpr(arg), {
                    domain: effectiveDomain,
                    variable: varName,
                });
                const ivs = innerRange.rangeSet.intervals;
                if (ivs.length > 0 && ivs.every((iv) => iv.start >= -1e-9 && iv.end <= Math.PI + 1e-9)) {
                    return peelSingleOccurrenceInverse(arg, varName, { kind: 'call', name: 'acos', arg: rhsAst }, effectiveDomain, operation);
                }
                return null;
            }
            case 'tan': {
                const innerRange = computeRange(formatAstExpr(arg), {
                    domain: effectiveDomain,
                    variable: varName,
                });
                const ivs = innerRange.rangeSet.intervals;
                if (ivs.length > 0 &&
                    ivs.every((iv) => iv.start > -Math.PI / 2 && iv.end < Math.PI / 2)) {
                    return peelSingleOccurrenceInverse(arg, varName, { kind: 'call', name: 'atan', arg: rhsAst }, effectiveDomain, operation);
                }
                return null;
            }
            case 'cot': {
                const innerRange = computeRange(formatAstExpr(arg), {
                    domain: effectiveDomain,
                    variable: varName,
                });
                const ivs = innerRange.rangeSet.intervals;
                if (ivs.length > 0 &&
                    ivs.every((iv) => iv.start > 0 && iv.end < Math.PI)) {
                    return peelSingleOccurrenceInverse(arg, varName, { kind: 'call', name: 'arccot', arg: rhsAst }, effectiveDomain, operation);
                }
                return null;
            }
            default:
                return null;
        }
    }
    return null;
}
function checkMonotonicityFromSamples(fn, domainSet) {
    if (domainSet.intervals.length !== 1)
        return 'non-monotonic';
    const iv = domainSet.intervals[0];
    const lo = Number.isFinite(iv.start) ? iv.start + (iv.startOpen ? 1e-4 : 0) : -10;
    const hi = Number.isFinite(iv.end) ? iv.end - (iv.endOpen ? 1e-4 : 0) : 10;
    if (lo >= hi)
        return 'non-monotonic';
    let inc = true;
    let dec = true;
    let changed = false;
    let prev = fn(lo);
    const steps = 60;
    for (let i = 1; i <= steps; i += 1) {
        const x = lo + ((hi - lo) * i) / steps;
        const y = fn(x);
        if (!Number.isFinite(prev) || !Number.isFinite(y))
            return 'non-monotonic';
        if (y < prev - 1e-9)
            inc = false;
        if (y > prev + 1e-9)
            dec = false;
        if (Math.abs(y - prev) > 1e-9)
            changed = true;
        prev = y;
    }
    if (!changed)
        return 'non-monotonic';
    return inc ? 'increasing' : dec ? 'decreasing' : 'non-monotonic';
}
export function analyzeSymbolicInverse(target, options = {}) {
    const operation = 'computeInverse';
    const resolved = resolveTargetInfo(target, options.variable, operation);
    if (!resolved.ast)
        return null;
    const domainOpt = options.domain ?? options.range;
    const rangeAnalysis = computeRange(target, {
        domain: domainOpt,
        variable: resolved.variable,
    });
    const dom = rangeAnalysis.domain;
    const img = rangeAnalysis.rangeSet;
    if (dom.isEmpty)
        return null;
    const varName = resolved.variable;
    // Try rational / polynomial classification first
    let rp = null;
    try {
        rp = toRationalPoly(resolved.ast, varName, operation);
    }
    catch (err) {
        if (!(err instanceof NonAlgebraicSignal))
            throw err;
    }
    let inverseExpr = null;
    let inverseLatex = null;
    let knownOneToOne = null;
    if (rp) {
        const degP = rp.num.length - 1;
        const degQ = rp.den.length - 1;
        // Constant -> NOT injective
        if (degP <= 0 && degQ === 0) {
            return {
                isOneToOne: false,
                isMonotonic: false,
                direction: 'non-monotonic',
                isExact: true,
                inverseExpr: null,
                inverseLatex: null,
                inverseFunction: null,
                inverseDomain: img,
                inverseRange: dom,
            };
        }
        // Linear / Homographic: (a*x + b)/(c*x + d)
        if (degP <= 1 && degQ <= 1) {
            const a = rp.num[1] ?? RAT_ZERO;
            const b = rp.num[0] ?? RAT_ZERO;
            const c = rp.den[1] ?? RAT_ZERO;
            const d = rp.den[0] ?? RAT_ZERO;
            const det = ratSub(ratMul(a, d), ratMul(b, c));
            if (det.num === 0n) {
                return {
                    isOneToOne: false,
                    isMonotonic: false,
                    direction: 'non-monotonic',
                    isExact: true,
                    inverseExpr: null,
                    inverseLatex: null,
                    inverseFunction: null,
                    inverseDomain: img,
                    inverseRange: dom,
                };
            }
            // y = (a*x + b)/(c*x + d) => x = (-d*y + b)/(c*y - a)
            const built = buildLinearQuotientExpr(ratNeg(d), b, c, ratNeg(a));
            inverseExpr = built.expr;
            inverseLatex = built.latex;
            knownOneToOne = true;
        }
        else if (degP === 2 && degQ === 0) {
            // Quadratic a*x^2 + b*x + c
            const a = rp.num[2];
            const b = rp.num[1] ?? RAT_ZERO;
            const c = rp.num[0] ?? RAT_ZERO;
            const xv = ratNeg(ratDiv(b, ratMul({ num: 2n, den: 1n }, a)));
            const xvNum = ratToNumber(xv);
            const onRight = dom.intervals.every((iv) => iv.start >= xvNum - 1e-10);
            const onLeft = dom.intervals.every((iv) => iv.end <= xvNum + 1e-10);
            if (!onRight && !onLeft) {
                return {
                    isOneToOne: false,
                    isMonotonic: false,
                    direction: 'non-monotonic',
                    isExact: true,
                    inverseExpr: null,
                    inverseLatex: null,
                    inverseFunction: null,
                    inverseDomain: img,
                    inverseRange: dom,
                };
            }
            // a*(x - xv)^2 + yv = y => x = xv ± sqrt((y - yv)/a)
            const yv = ratAdd(ratMul(a, ratMul(xv, xv)), ratAdd(ratMul(b, xv), c));
            const xIdent = { kind: 'ident', name: 'x' };
            const diffY = yv.num === 0n
                ? xIdent
                : yv.num > 0n
                    ? { kind: 'binary', op: '-', left: xIdent, right: astFromBigRat(yv) }
                    : { kind: 'binary', op: '+', left: xIdent, right: astFromBigRat(ratNeg(yv)) };
            const radicand = a.num === 1n && a.den === 1n
                ? diffY
                : { kind: 'binary', op: '/', left: diffY, right: astFromBigRat(a) };
            const radNode = { kind: 'call', name: 'sqrt', arg: radicand };
            const signedRad = onLeft ? { kind: 'unary', op: '-', arg: radNode } : radNode;
            const fullAst = xv.num === 0n
                ? signedRad
                : onLeft
                    ? { kind: 'binary', op: '-', left: astFromBigRat(xv), right: radNode }
                    : { kind: 'binary', op: '+', left: astFromBigRat(xv), right: radNode };
            const clean = simplifyAstNode(fullAst);
            inverseExpr = formatAstExpr(clean);
            inverseLatex = formatAstLatex(clean);
            knownOneToOne = true;
        }
        else if (degQ === 0 && degP > 2) {
            // Polynomial degree >= 3: check derivative roots inside interior of domain intervals
            const dp = polyDerivativeCoeffs(rp.num);
            const solvedCrit = solvePolyCoeffsExact(dp, operation);
            const hasTurningPointInDomain = solvedCrit.algSolutions.some((pt) => {
                const v = algValue(pt);
                // Check if v is strictly inside some domain interval and derivative changes sign
                return dom.intervals.some((iv) => v > iv.start + 1e-9 && v < iv.end - 1e-9);
            });
            if (hasTurningPointInDomain) {
                // Verify whether derivative actually changes sign (e.g. x^3 has root at 0 but doesn't change sign!)
                const testDir = checkMonotonicityFromSamples(resolved.fn, dom);
                if (testDir === 'non-monotonic') {
                    return {
                        isOneToOne: false,
                        isMonotonic: false,
                        direction: 'non-monotonic',
                        isExact: true,
                        inverseExpr: null,
                        inverseLatex: null,
                        inverseFunction: null,
                        inverseDomain: img,
                        inverseRange: dom,
                    };
                }
            }
        }
    }
    // Try peeling single-occurrence onion AST if we don't already have an inverseExpr
    if (!inverseExpr && countVarOccurrences(resolved.ast, varName) === 1) {
        const peeled = peelSingleOccurrenceInverse(resolved.ast, varName, { kind: 'ident', name: 'x' }, dom, operation);
        if (peeled) {
            const clean = combineLikeAdditiveTerms(simplifyAstNode(peeled));
            inverseExpr = formatAstExpr(clean);
            inverseLatex = formatAstLatex(clean);
            knownOneToOne = true;
        }
    }
    if (!inverseExpr)
        return null;
    // Verify round-trip f_inv(f(x)) ~= x on sample points in effective domain
    const compiledInv = compileExpression(inverseExpr);
    const testXs = [];
    for (const iv of dom.intervals) {
        const lo = Number.isFinite(iv.start) ? iv.start + (iv.startOpen ? 0.05 : 0) : -3;
        const hi = Number.isFinite(iv.end) ? iv.end - (iv.endOpen ? 0.05 : 0) : 3;
        if (lo <= hi) {
            for (let k = 0; k <= 4; k += 1) {
                testXs.push(lo + ((hi - lo) * k) / 4);
            }
        }
    }
    let verified = testXs.length > 0;
    let checkedCount = 0;
    for (const x of testXs) {
        const y = resolved.fn(x);
        if (!Number.isFinite(y))
            continue;
        const xBack = compiledInv({ x: y });
        if (!Number.isFinite(xBack) || Math.abs(xBack - x) > 1e-5 * Math.max(1, Math.abs(x))) {
            verified = false;
            break;
        }
        checkedCount += 1;
    }
    if (!verified || checkedCount === 0) {
        return {
            isOneToOne: false,
            isMonotonic: false,
            direction: 'non-monotonic',
            isExact: false,
            inverseExpr: null,
            inverseLatex: null,
            inverseFunction: null,
            inverseDomain: img,
            inverseRange: dom,
        };
    }
    const singleIv = dom.intervals.length === 1;
    const dir = singleIv ? checkMonotonicityFromSamples(resolved.fn, dom) : 'non-monotonic';
    const isMonotonic = singleIv && (dir === 'increasing' || dir === 'decreasing');
    const invBounds = img.intervals.length === 1 &&
        Number.isFinite(img.intervals[0].start) &&
        Number.isFinite(img.intervals[0].end)
        ? [img.intervals[0].start, img.intervals[0].end]
        : undefined;
    const inverseFunction = createFunction(inverseExpr, {
        ...(invBounds ? { domain: invBounds } : {}),
    });
    return {
        isOneToOne: knownOneToOne ?? true,
        isMonotonic,
        direction: dir,
        isExact: rangeAnalysis.isExact,
        inverseExpr,
        inverseLatex,
        inverseFunction,
        inverseDomain: img,
        inverseRange: dom,
    };
}
