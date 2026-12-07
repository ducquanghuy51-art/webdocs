import { FastCalcError, FASTCALC_ERROR_CODES } from '../errors/index.js';
import { compileExpression, extractVariables, getCallArgs, makeCallNode, parseExpression, } from '../internal/parser/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertPlainObject, rejectUnknownKeys, validateFinite, validateId, validateRange, } from '../internal/validation/index.js';
import { getGlobalSetup } from './config.js';
import { defaultContext } from './context.js';
let autoIdCounter = 0;
function nextAutoId(prefix) {
    autoIdCounter += 1;
    return `${prefix}_${autoIdCounter}`;
}
function registerIfIdProvided(entity, providedId, ctx) {
    const frozen = deepFreeze(entity);
    if (providedId !== undefined) {
        return ctx.register(frozen);
    }
    return frozen;
}
function validateParamsMap(params, operation) {
    if (params === undefined)
        return deepFreeze({});
    assertPlainObject(params, operation);
    const out = {};
    for (const [k, v] of Object.entries(params)) {
        out[k] = validateFinite(v, operation, `params.${k}`);
    }
    return deepFreeze(out);
}
function toEvaluator(exprOrFn, varName, baseParams, operation, angleUnit = 'rad') {
    if (typeof exprOrFn === 'function') {
        return {
            expr: undefined,
            fn: (x, overrideParams) => exprOrFn(x, overrideParams ? { ...baseParams, ...overrideParams } : baseParams),
        };
    }
    if (typeof exprOrFn === 'string') {
        const compiled = compileExpression(exprOrFn, angleUnit);
        return {
            expr: exprOrFn.trim(),
            fn: (x, overrideParams) => compiled(overrideParams ? { ...baseParams, ...overrideParams, [varName]: x } : { ...baseParams, [varName]: x }),
        };
    }
    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, 'Expected a math expression string or evaluator function.');
}
export function createFunction(exprOrFn, options = {}) {
    assertPlainObject(options, 'createFunction');
    rejectUnknownKeys(options, ['id', 'variable', 'params', 'domain', 'angleUnit', 'context', 'meta'], 'createFunction');
    const id = options.id !== undefined ? validateId(options.id, 'createFunction') : nextAutoId('fn');
    const variable = options.variable ?? 'x';
    const params = validateParamsMap(options.params, 'createFunction');
    const domain = options.domain !== undefined ? validateRange(options.domain, 'createFunction') : undefined;
    const ctx = options.context ?? defaultContext;
    const angleUnit = options.angleUnit ??
        (options.context ? options.context.getSettings().angleUnit : getGlobalSetup().angleUnit);
    if (angleUnit !== 'rad' && angleUnit !== 'deg') {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, 'createFunction', `Unsupported angleUnit "${String(angleUnit)}". Expected "rad" or "deg".`);
    }
    const { expr, fn } = toEvaluator(exprOrFn, variable, params, 'createFunction', angleUnit);
    const entity = {
        kind: 'function',
        id,
        expr,
        variable,
        params,
        domain,
        evaluate: fn,
        meta: options.meta,
    };
    return registerIfIdProvided(entity, options.id, ctx);
}
export function createPiecewise(branches, options = {}) {
    assertPlainObject(options, 'createPiecewise');
    rejectUnknownKeys(options, ['id', 'params', 'context', 'meta'], 'createPiecewise');
    if (!Array.isArray(branches) || branches.length === 0) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'createPiecewise', 'Piecewise function requires at least one branch.');
    }
    const id = options.id !== undefined ? validateId(options.id, 'createPiecewise') : nextAutoId('pw');
    const params = validateParamsMap(options.params, 'createPiecewise');
    const ctx = options.context ?? defaultContext;
    const compiledBranches = branches.map((b, idx) => {
        const raw = b;
        assertPlainObject(raw, 'createPiecewise');
        rejectUnknownKeys(raw, ['condition', 'range', 'expr'], 'createPiecewise');
        const brInput = b;
        const range = brInput.range !== undefined ? validateRange(brInput.range, 'createPiecewise') : undefined;
        if (brInput.condition === undefined && range === undefined) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.MISSING_FIELD, 'createPiecewise', `Branch ${idx} must specify either "condition" or "range".`);
        }
        const { expr, fn } = toEvaluator(brInput.expr, 'x', params, 'createPiecewise');
        return {
            condition: brInput.condition,
            range,
            expr,
            evaluate: fn,
        };
    });
    const evaluate = (x, overrideParams) => {
        for (let i = 0; i < compiledBranches.length; i += 1) {
            const br = compiledBranches[i];
            if (!br)
                continue;
            const inRange = br.range ? x >= br.range[0] && x <= br.range[1] : true;
            const condOk = br.condition ? br.condition(x) : true;
            if (inRange && condOk) {
                return br.evaluate(x, overrideParams);
            }
        }
        return Number.NaN;
    };
    const entity = {
        kind: 'piecewise',
        id,
        branches: compiledBranches,
        evaluate,
        meta: options.meta,
    };
    return registerIfIdProvided(entity, options.id, ctx);
}
export function createParametric(xExprOrFn, yExprOrFn, options = {}) {
    assertPlainObject(options, 'createParametric');
    rejectUnknownKeys(options, ['id', 'tRange', 'params', 'context', 'meta'], 'createParametric');
    const id = options.id !== undefined ? validateId(options.id, 'createParametric') : nextAutoId('param');
    const params = validateParamsMap(options.params, 'createParametric');
    const tRange = options.tRange !== undefined ? validateRange(options.tRange, 'createParametric') : [0, 2 * Math.PI];
    const xEval = toEvaluator(xExprOrFn, 't', params, 'createParametric');
    const yEval = toEvaluator(yExprOrFn, 't', params, 'createParametric');
    const ctx = options.context ?? defaultContext;
    const entity = {
        kind: 'parametric',
        id,
        xExpr: xEval.expr,
        yExpr: yEval.expr,
        tRange,
        params,
        evaluate: (t, overrideParams) => Object.freeze([xEval.fn(t, overrideParams), yEval.fn(t, overrideParams)]),
        meta: options.meta,
    };
    return registerIfIdProvided(entity, options.id, ctx);
}
export function createPolar(rExprOrFn, options = {}) {
    assertPlainObject(options, 'createPolar');
    rejectUnknownKeys(options, ['id', 'thetaRange', 'params', 'context', 'meta'], 'createPolar');
    const id = options.id !== undefined ? validateId(options.id, 'createPolar') : nextAutoId('polar');
    const params = validateParamsMap(options.params, 'createPolar');
    const thetaRange = options.thetaRange !== undefined ? validateRange(options.thetaRange, 'createPolar') : [0, 2 * Math.PI];
    const rEval = toEvaluator(rExprOrFn, 'theta', params, 'createPolar');
    const evalR = (theta, overrideParams) => rEval.fn(theta, overrideParams ? { t: theta, ...overrideParams } : { t: theta });
    const ctx = options.context ?? defaultContext;
    const entity = {
        kind: 'polar',
        id,
        rExpr: rEval.expr,
        thetaRange,
        params,
        evaluateRadius: evalR,
        evaluate: (theta, overrideParams) => {
            const r = evalR(theta, overrideParams);
            return Object.freeze([r * Math.cos(theta), r * Math.sin(theta)]);
        },
        meta: options.meta,
    };
    return registerIfIdProvided(entity, options.id, ctx);
}
export function createImplicit(exprOrFn, options = {}) {
    assertPlainObject(options, 'createImplicit');
    rejectUnknownKeys(options, ['id', 'params', 'bounds', 'context', 'meta'], 'createImplicit');
    const id = options.id !== undefined ? validateId(options.id, 'createImplicit') : nextAutoId('imp');
    const params = validateParamsMap(options.params, 'createImplicit');
    const bounds = options.bounds
        ? {
            x: validateRange(options.bounds.x, 'createImplicit'),
            y: validateRange(options.bounds.y, 'createImplicit'),
        }
        : { x: [-5, 5], y: [-5, 5] };
    const ctx = options.context ?? defaultContext;
    let expr;
    let evaluate;
    if (typeof exprOrFn === 'function') {
        evaluate = (x, y, overrideParams) => exprOrFn(x, y, overrideParams ? { ...params, ...overrideParams } : params);
    }
    else if (typeof exprOrFn === 'string') {
        expr = exprOrFn.trim();
        const compiled = compileExpression(expr);
        evaluate = (x, y, overrideParams) => compiled(overrideParams ? { ...params, ...overrideParams, x, y } : { ...params, x, y });
    }
    else {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'createImplicit', 'Expected an expression string or function (x, y) => number.');
    }
    const entity = {
        kind: 'implicit',
        id,
        expr,
        params,
        bounds,
        evaluate,
        meta: options.meta,
    };
    return registerIfIdProvided(entity, options.id, ctx);
}
export function createConic(spec, options = {}) {
    assertPlainObject(spec, 'createConic');
    assertPlainObject(options, 'createConic');
    rejectUnknownKeys(options, ['id', 'context', 'meta'], 'createConic');
    rejectUnknownKeys(spec, ['type', 'center', 'radius', 'a', 'b', 'p', 'rotation', 'orientation', 'coeffs'], 'createConic');
    const id = options.id !== undefined ? validateId(options.id, 'createConic') : nextAutoId('conic');
    const ctx = options.context ?? defaultContext;
    const conicType = spec.type ?? (spec.coeffs ? 'general' : spec.radius !== undefined ? 'circle' : 'ellipse');
    const cx = spec.center ? validateFinite(spec.center[0], 'createConic', 'center[0]') : 0;
    const cy = spec.center ? validateFinite(spec.center[1], 'createConic', 'center[1]') : 0;
    const rotation = spec.rotation !== undefined ? validateFinite(spec.rotation, 'createConic', 'rotation') : 0;
    const orientation = spec.orientation ?? 'vertical';
    if (orientation !== 'vertical' && orientation !== 'horizontal') {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, 'createConic', `Conic orientation must be "vertical" or "horizontal".`);
    }
    let A = 0;
    let B = 0;
    let C = 0;
    let D = 0;
    let E = 0;
    let F = 0;
    if (spec.coeffs) {
        A = spec.coeffs.A !== undefined ? validateFinite(spec.coeffs.A, 'createConic', 'coeffs.A') : 0;
        B = spec.coeffs.B !== undefined ? validateFinite(spec.coeffs.B, 'createConic', 'coeffs.B') : 0;
        C = spec.coeffs.C !== undefined ? validateFinite(spec.coeffs.C, 'createConic', 'coeffs.C') : 0;
        D = spec.coeffs.D !== undefined ? validateFinite(spec.coeffs.D, 'createConic', 'coeffs.D') : 0;
        E = spec.coeffs.E !== undefined ? validateFinite(spec.coeffs.E, 'createConic', 'coeffs.E') : 0;
        F = spec.coeffs.F !== undefined ? validateFinite(spec.coeffs.F, 'createConic', 'coeffs.F') : 0;
    }
    else {
        let A0 = 0;
        let C0 = 0;
        let D0 = 0;
        let E0 = 0;
        let F0 = 0;
        if (conicType === 'circle') {
            const r = validateFinite(spec.radius ?? 1, 'createConic', 'radius');
            if (r <= 0) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'createConic', 'Circle radius must be > 0.');
            }
            A0 = 1;
            C0 = 1;
            F0 = -(r * r);
        }
        else if (conicType === 'ellipse') {
            const a = validateFinite(spec.a ?? 2, 'createConic', 'a');
            const b = validateFinite(spec.b ?? 1, 'createConic', 'b');
            if (a <= 0 || b <= 0) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'createConic', 'Ellipse semi-axes a, b must be > 0.');
            }
            A0 = 1 / (a * a);
            C0 = 1 / (b * b);
            F0 = -1;
        }
        else if (conicType === 'hyperbola') {
            const a = validateFinite(spec.a ?? 1, 'createConic', 'a');
            const b = validateFinite(spec.b ?? 1, 'createConic', 'b');
            if (a <= 0 || b <= 0) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'createConic', 'Hyperbola semi-axes a, b must be > 0.');
            }
            A0 = 1 / (a * a);
            C0 = -1 / (b * b);
            F0 = -1;
        }
        else if (conicType === 'parabola') {
            const p = validateFinite(spec.p ?? 1, 'createConic', 'p');
            if (p === 0) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'createConic', 'Parabola parameter p must be non-zero.');
            }
            if (orientation === 'horizontal') {
                // (v)^2 = 4pu => v^2 - 4pu = 0
                C0 = 1;
                D0 = -4 * p;
            }
            else {
                // (u)^2 = 4pv => u^2 - 4pv = 0
                A0 = 1;
                E0 = -4 * p;
            }
        }
        const cosT = Math.cos(rotation);
        const sinT = Math.sin(rotation);
        A = A0 * cosT * cosT + C0 * sinT * sinT;
        B = 2 * (A0 - C0) * cosT * sinT;
        C = A0 * sinT * sinT + C0 * cosT * cosT;
        if (Math.abs(B) < 1e-14)
            B = 0;
        const dLoc = D0 * cosT - E0 * sinT;
        const eLoc = D0 * sinT + E0 * cosT;
        D = -2 * A * cx - B * cy + dLoc;
        E = -B * cx - 2 * C * cy + eLoc;
        F = A * cx * cx + B * cx * cy + C * cy * cy - dLoc * cx - eLoc * cy + F0;
    }
    const entity = {
        kind: 'conic',
        id,
        conicType,
        coeffs: { A, B, C, D, E, F },
        center: spec.coeffs ? undefined : [cx, cy],
        a: spec.a,
        b: spec.b,
        radius: spec.radius,
        p: spec.p,
        rotation: spec.rotation,
        orientation: spec.orientation,
        evaluate: (x, y) => A * x * x + B * x * y + C * y * y + D * x + E * y + F,
        meta: options.meta,
    };
    return registerIfIdProvided(entity, options.id, ctx);
}
export function createPolyline(points, options = {}) {
    assertPlainObject(options, 'createPolyline');
    rejectUnknownKeys(options, ['id', 'closed', 'context', 'meta'], 'createPolyline');
    if (!Array.isArray(points) || points.length < 2) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'createPolyline', 'Polyline requires at least 2 points.');
    }
    const cleanPoints = points.map((pt, i) => {
        if (!Array.isArray(pt) || pt.length !== 2) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'createPolyline', `Invalid point at index ${i}.`);
        }
        return [validateFinite(pt[0], 'createPolyline', `points[${i}][0]`), validateFinite(pt[1], 'createPolyline', `points[${i}][1]`)];
    });
    const id = options.id !== undefined ? validateId(options.id, 'createPolyline') : nextAutoId('poly');
    const ctx = options.context ?? defaultContext;
    const entity = {
        kind: 'polyline',
        id,
        points: cleanPoints,
        closed: options.closed ?? false,
        meta: options.meta,
    };
    return registerIfIdProvided(entity, options.id, ctx);
}
export function createSpline(points, options = {}) {
    assertPlainObject(options, 'createSpline');
    rejectUnknownKeys(options, ['id', 'tension', 'closed', 'mode', 'slopes', 'context', 'meta'], 'createSpline');
    if (!Array.isArray(points) || points.length < 2) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'createSpline', 'Spline requires at least 2 control points.');
    }
    const cleanPoints = points.map((pt, i) => {
        if (!Array.isArray(pt) || pt.length !== 2) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'createSpline', `Invalid point at index ${i}.`);
        }
        return [validateFinite(pt[0], 'createSpline', `points[${i}][0]`), validateFinite(pt[1], 'createSpline', `points[${i}][1]`)];
    });
    const mode = options.mode ?? (options.slopes !== undefined ? 'hermite' : 'catmull-rom');
    if (mode !== 'catmull-rom' && mode !== 'hermite') {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, 'createSpline', `Unsupported spline mode "${String(mode)}".`);
    }
    const tension = options.tension !== undefined ? validateFinite(options.tension, 'createSpline', 'tension') : 0.5;
    const closed = mode === 'hermite' ? false : (options.closed ?? false);
    const id = options.id !== undefined ? validateId(options.id, 'createSpline') : nextAutoId('spline');
    const ctx = options.context ?? defaultContext;
    let resolvedSlopes;
    if (mode === 'hermite') {
        for (let i = 1; i < cleanPoints.length; i += 1) {
            if (cleanPoints[i][0] <= cleanPoints[i - 1][0]) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'createSpline', 'Hermite spline requires strictly increasing x-coordinates.');
            }
        }
        if (options.slopes !== undefined) {
            if (!Array.isArray(options.slopes) || options.slopes.length !== cleanPoints.length) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'createSpline', 'Hermite slopes array length must match points length.');
            }
            resolvedSlopes = Object.freeze(options.slopes.map((s, i) => validateFinite(s, 'createSpline', `slopes[${i}]`)));
        }
        else {
            // Estimate slopes with finite differences when omitted
            const n = cleanPoints.length;
            const autoSlopes = [];
            for (let i = 0; i < n; i += 1) {
                if (i === 0) {
                    autoSlopes.push((cleanPoints[1][1] - cleanPoints[0][1]) / (cleanPoints[1][0] - cleanPoints[0][0]));
                }
                else if (i === n - 1) {
                    autoSlopes.push((cleanPoints[n - 1][1] - cleanPoints[n - 2][1]) / (cleanPoints[n - 1][0] - cleanPoints[n - 2][0]));
                }
                else {
                    autoSlopes.push((cleanPoints[i + 1][1] - cleanPoints[i - 1][1]) / (cleanPoints[i + 1][0] - cleanPoints[i - 1][0]));
                }
            }
            resolvedSlopes = Object.freeze(autoSlopes);
        }
    }
    // Interpolation for t in [0, 1]
    const evaluate = (t) => {
        const clamped = Math.max(0, Math.min(1, t));
        const n = cleanPoints.length;
        const segCount = closed ? n : n - 1;
        const scaled = clamped * segCount;
        const seg = Math.min(segCount - 1, Math.floor(scaled));
        const u = scaled - seg;
        if (mode === 'hermite' && resolvedSlopes) {
            const p1 = cleanPoints[seg];
            const p2 = cleanPoints[seg + 1];
            const m1 = resolvedSlopes[seg];
            const m2 = resolvedSlopes[seg + 1];
            const h = p2[0] - p1[0];
            const u2 = u * u;
            const u3 = u2 * u;
            const h00 = 2 * u3 - 3 * u2 + 1;
            const h10 = u3 - 2 * u2 + u;
            const h01 = -2 * u3 + 3 * u2;
            const h11 = u3 - u2;
            const x = p1[0] + u * h;
            const y = h00 * p1[1] + h10 * h * m1 + h01 * p2[1] + h11 * h * m2;
            return Object.freeze([x, y]);
        }
        const getPt = (idx) => {
            if (closed) {
                return cleanPoints[((idx % n) + n) % n];
            }
            return cleanPoints[Math.max(0, Math.min(n - 1, idx))];
        };
        const p0 = getPt(seg - 1);
        const p1 = getPt(seg);
        const p2 = getPt(seg + 1);
        const p3 = getPt(seg + 2);
        const u2 = u * u;
        const u3 = u2 * u;
        const s = tension;
        const interp = (v0, v1, v2, v3) => {
            const m1 = s * (v2 - v0);
            const m2 = s * (v3 - v1);
            return (2 * u3 - 3 * u2 + 1) * v1 + (u3 - 2 * u2 + u) * m1 + (-2 * u3 + 3 * u2) * v2 + (u3 - u2) * m2;
        };
        return Object.freeze([interp(p0[0], p1[0], p2[0], p3[0]), interp(p0[1], p1[1], p2[1], p3[1])]);
    };
    const entity = {
        kind: 'spline',
        id,
        points: cleanPoints,
        tension,
        closed,
        mode,
        ...(resolvedSlopes !== undefined ? { slopes: resolvedSlopes } : {}),
        evaluate,
        meta: options.meta,
    };
    return registerIfIdProvided(entity, options.id, ctx);
}
// ============================================================================
// 2b: Derived Function Factories (4)
// ============================================================================
function nodePrec(node) {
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
function formatFactoryAst(node) {
    switch (node.kind) {
        case 'number': {
            const v = Object.is(node.value, -0) ? 0 : node.value;
            return String(v);
        }
        case 'ident':
            return node.name;
        case 'unary': {
            if (node.op === '+')
                return formatFactoryAst(node.arg);
            const inner = formatFactoryAst(node.arg);
            const p = nodePrec(node.arg);
            return p < 3 || (node.arg.kind === 'binary' && node.arg.op === '^')
                ? `-${inner}`
                : `-(${inner})`;
        }
        case 'call':
            return `${node.name}(${getCallArgs(node).map(formatFactoryAst).join(', ')})`;
        case 'binary': {
            const pSelf = nodePrec(node);
            const lStr = formatFactoryAst(node.left);
            const rStr = formatFactoryAst(node.right);
            const pLeft = nodePrec(node.left);
            const pRight = nodePrec(node.right);
            const leftNeedParen = pLeft < pSelf ||
                (node.op === '^' && (node.left.kind === 'unary' || (node.left.kind === 'number' && node.left.value < 0)));
            const rightNeedParen = pRight < pSelf ||
                (pRight === pSelf && (node.op === '-' || node.op === '/')) ||
                (node.op === '^' && node.right.kind === 'unary') ||
                (node.right.kind === 'number' && node.right.value < 0);
            const leftOut = leftNeedParen ? `(${lStr})` : lStr;
            const rightOut = rightNeedParen ? `(${rStr})` : rStr;
            if (node.op === '+' || node.op === '-') {
                return `${leftOut} ${node.op} ${rightOut}`;
            }
            return `${leftOut}${node.op}${rightOut}`;
        }
    }
}
function substituteFactoryAstVar(node, targetVar, replacement) {
    switch (node.kind) {
        case 'number':
            return node;
        case 'ident':
            return node.name === targetVar ? replacement : node;
        case 'unary':
            return { kind: 'unary', op: node.op, arg: substituteFactoryAstVar(node.arg, targetVar, replacement) };
        case 'call':
            return makeCallNode(node.name, getCallArgs(node).map((a) => substituteFactoryAstVar(a, targetVar, replacement)));
        case 'binary':
            return {
                kind: 'binary',
                op: node.op,
                left: substituteFactoryAstVar(node.left, targetVar, replacement),
                right: substituteFactoryAstVar(node.right, targetVar, replacement),
            };
    }
}
function makeSignedNumNode(n) {
    if (n < 0)
        return { kind: 'unary', op: '-', arg: { kind: 'number', value: Math.abs(n) } };
    return { kind: 'number', value: Object.is(n, -0) ? 0 : n };
}
function buildLinearXAst(xScale, xShift, baseVar = 'x') {
    const xIdent = { kind: 'ident', name: baseVar };
    let scaled;
    if (xScale === 1) {
        scaled = xIdent;
    }
    else if (xScale === -1) {
        scaled = { kind: 'unary', op: '-', arg: xIdent };
    }
    else {
        scaled = { kind: 'binary', op: '*', left: makeSignedNumNode(xScale), right: xIdent };
    }
    if (xShift === 0)
        return scaled;
    if (xShift > 0) {
        return { kind: 'binary', op: '+', left: scaled, right: { kind: 'number', value: xShift } };
    }
    return { kind: 'binary', op: '-', left: scaled, right: { kind: 'number', value: Math.abs(xShift) } };
}
function wrapLinearYAst(inner, yScale, yShift) {
    let out;
    if (yScale === 1) {
        out = inner;
    }
    else if (yScale === -1) {
        out = { kind: 'unary', op: '-', arg: inner };
    }
    else if (yScale === 0) {
        out = { kind: 'number', value: 0 };
    }
    else {
        out = { kind: 'binary', op: '*', left: makeSignedNumNode(yScale), right: inner };
    }
    if (yShift === 0)
        return out;
    if (yShift > 0) {
        return { kind: 'binary', op: '+', left: out, right: { kind: 'number', value: yShift } };
    }
    return { kind: 'binary', op: '-', left: out, right: { kind: 'number', value: Math.abs(yShift) } };
}
function tryCompileSafeExpr(candidate) {
    try {
        parseExpression(candidate);
        return candidate;
    }
    catch {
        return undefined;
    }
}
function resolveScalarFn(target, operation) {
    if (typeof target === 'function') {
        return { fn: target, params: {}, variable: 'x' };
    }
    if (typeof target === 'string') {
        const trimmed = target.trim();
        const compiled = compileExpression(trimmed);
        return {
            fn: (x, p) => compiled(p ? { ...p, x } : { x }),
            params: {},
            expr: trimmed,
            variable: 'x',
        };
    }
    if (target && typeof target === 'object' && 'evaluate' in target && typeof target.evaluate === 'function') {
        const params = 'params' in target && target.params ? target.params : {};
        const expr = 'expr' in target && typeof target.expr === 'string' ? target.expr : undefined;
        const variable = 'variable' in target && typeof target.variable === 'string' ? target.variable : 'x';
        const domain = 'domain' in target && target.domain ? target.domain : undefined;
        return { fn: target.evaluate, params, expr, variable, domain };
    }
    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, operation, 'Expected a function expression, callback, or FunctionEntity/PiecewiseEntity.');
}
function simpsonIntegrate(fn, a, b, n = 200) {
    if (a === b)
        return 0;
    const sign = a > b ? -1 : 1;
    const lo = Math.min(a, b);
    const hi = Math.max(a, b);
    const steps = n % 2 === 0 ? n : n + 1;
    const h = (hi - lo) / steps;
    let sum = fn(lo) + fn(hi);
    for (let i = 1; i < steps; i += 1) {
        const x = lo + i * h;
        sum += (i % 2 === 0 ? 2 : 4) * fn(x);
    }
    return sign * (sum * h) / 3;
}
/** Create an accumulation function entity A(x) = ∫_a^x f(t) dt. */
export function createAccumulation(integrand, options = {}) {
    assertPlainObject(options, 'createAccumulation');
    rejectUnknownKeys(options, ['id', 'lowerBound', 'steps', 'context', 'meta'], 'createAccumulation');
    const a = options.lowerBound !== undefined ? validateFinite(options.lowerBound, 'createAccumulation', 'lowerBound') : 0;
    const steps = options.steps !== undefined ? Math.max(10, Math.round(validateFinite(options.steps, 'createAccumulation', 'steps'))) : 200;
    const { fn, params } = resolveScalarFn(integrand, 'createAccumulation');
    const id = options.id !== undefined ? validateId(options.id, 'createAccumulation') : nextAutoId('accum');
    const ctx = options.context ?? defaultContext;
    const entity = {
        kind: 'function',
        id,
        variable: 'x',
        params,
        evaluate: (x, overrideParams) => simpsonIntegrate((t) => fn(t, overrideParams), a, x, steps),
        meta: options.meta,
    };
    return registerIfIdProvided(entity, options.id, ctx);
}
/** Create a composite function entity (f ∘ g)(x) = f(g(x)). */
export function createComposite(outer, inner, options = {}) {
    assertPlainObject(options, 'createComposite');
    rejectUnknownKeys(options, ['id', 'context', 'meta'], 'createComposite');
    const f = resolveScalarFn(outer, 'createComposite');
    const g = resolveScalarFn(inner, 'createComposite');
    const id = options.id !== undefined ? validateId(options.id, 'createComposite') : nextAutoId('comp');
    const ctx = options.context ?? defaultContext;
    let composedExpr;
    if (f.expr && g.expr) {
        try {
            const fAst = parseExpression(f.expr);
            let gAst = parseExpression(g.expr);
            if (g.variable !== 'x') {
                gAst = substituteFactoryAstVar(gAst, g.variable, { kind: 'ident', name: 'x' });
            }
            const sub = substituteFactoryAstVar(fAst, f.variable, gAst);
            composedExpr = tryCompileSafeExpr(formatFactoryAst(sub));
        }
        catch {
            composedExpr = undefined;
        }
    }
    const entity = {
        kind: 'function',
        id,
        expr: composedExpr,
        variable: 'x',
        params: deepFreeze({ ...g.params, ...f.params }),
        evaluate: (x, overrideParams) => f.fn(g.fn(x, overrideParams), overrideParams),
        meta: options.meta,
    };
    return registerIfIdProvided(entity, options.id, ctx);
}
function normalizeTransformStep(raw, options) {
    const op = 'createTransform';
    if (typeof raw === 'string') {
        switch (raw) {
            case 'absY':
            case 'absX':
            case 'reflectX':
            case 'reflectY':
            case 'reflectOrigin':
                return { kind: raw };
            case 'translate': {
                const dx = options.dx !== undefined ? validateFinite(options.dx, op, 'dx') : 0;
                const dy = options.dy !== undefined ? validateFinite(options.dy, op, 'dy') : 0;
                return { kind: 'translate', dx, dy };
            }
            case 'scale': {
                const kx = options.kx !== undefined ? validateFinite(options.kx, op, 'kx') : 1;
                const ky = options.ky !== undefined ? validateFinite(options.ky, op, 'ky') : 1;
                if (kx === 0) {
                    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Horizontal scale factor "kx" must be non-zero.');
                }
                return { kind: 'scale', kx, ky };
            }
            case 'affine': {
                const xScale = options.xScale !== undefined ? validateFinite(options.xScale, op, 'xScale') : 1;
                const xShift = options.xShift !== undefined ? validateFinite(options.xShift, op, 'xShift') : 0;
                const yScale = options.yScale !== undefined ? validateFinite(options.yScale, op, 'yScale') : 1;
                const yShift = options.yShift !== undefined ? validateFinite(options.yShift, op, 'yShift') : 0;
                if (xScale === 0) {
                    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Affine transform "xScale" must be non-zero.');
                }
                const wrapAbs = options.wrapAbs ?? 'none';
                if (wrapAbs !== 'none' && wrapAbs !== 'absY' && wrapAbs !== 'absX') {
                    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, op, `Invalid wrapAbs "${String(wrapAbs)}".`);
                }
                return { kind: 'affine', xScale, xShift, yScale, yShift, wrapAbs };
            }
            default:
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, op, `Unknown transform "${String(raw)}".`);
        }
    }
    assertPlainObject(raw, op);
    const kind = raw.kind;
    switch (kind) {
        case 'absY':
        case 'absX':
        case 'reflectX':
        case 'reflectY':
        case 'reflectOrigin':
            rejectUnknownKeys(raw, ['kind'], op);
            return { kind };
        case 'translate': {
            rejectUnknownKeys(raw, ['kind', 'dx', 'dy'], op);
            const dx = raw.dx !== undefined ? validateFinite(raw.dx, op, 'transform.dx') : 0;
            const dy = raw.dy !== undefined ? validateFinite(raw.dy, op, 'transform.dy') : 0;
            return { kind: 'translate', dx, dy };
        }
        case 'scale': {
            rejectUnknownKeys(raw, ['kind', 'kx', 'ky'], op);
            const kx = raw.kx !== undefined ? validateFinite(raw.kx, op, 'transform.kx') : 1;
            const ky = raw.ky !== undefined ? validateFinite(raw.ky, op, 'transform.ky') : 1;
            if (kx === 0) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Horizontal scale factor "kx" must be non-zero.');
            }
            return { kind: 'scale', kx, ky };
        }
        case 'affine': {
            rejectUnknownKeys(raw, ['kind', 'xScale', 'xShift', 'yScale', 'yShift', 'wrapAbs'], op);
            const xScale = raw.xScale !== undefined ? validateFinite(raw.xScale, op, 'transform.xScale') : 1;
            const xShift = raw.xShift !== undefined ? validateFinite(raw.xShift, op, 'transform.xShift') : 0;
            const yScale = raw.yScale !== undefined ? validateFinite(raw.yScale, op, 'transform.yScale') : 1;
            const yShift = raw.yShift !== undefined ? validateFinite(raw.yShift, op, 'transform.yShift') : 0;
            if (xScale === 0) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, op, 'Affine transform "xScale" must be non-zero.');
            }
            const wrapAbs = raw.wrapAbs ?? 'none';
            if (wrapAbs !== 'none' && wrapAbs !== 'absY' && wrapAbs !== 'absX') {
                throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, op, `Invalid wrapAbs "${String(wrapAbs)}".`);
            }
            return { kind: 'affine', xScale, xShift, yScale, yShift, wrapAbs };
        }
        default:
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_OPTION, op, `Unsupported graph transform kind "${String(kind)}".`);
    }
}
function applySingleTransformStep(fn, exprAst, varName, domain, step) {
    const replaceInputAst = (replacement) => {
        if (!exprAst)
            return null;
        return substituteFactoryAstVar(exprAst, varName, replacement);
    };
    switch (step.kind) {
        case 'absY':
            return {
                fn: (x, p) => Math.abs(fn(x, p)),
                exprAst: exprAst ? { kind: 'call', name: 'abs', arg: exprAst } : null,
                varName,
                domain,
            };
        case 'absX': {
            let nextDomain = domain;
            if (domain) {
                const [d0, d1] = domain;
                if (d1 >= 0) {
                    const maxAbs = Math.max(Math.abs(d0), Math.abs(d1));
                    nextDomain = [-maxAbs, maxAbs];
                }
            }
            return {
                fn: (x, p) => fn(Math.abs(x), p),
                exprAst: replaceInputAst({ kind: 'call', name: 'abs', arg: { kind: 'ident', name: 'x' } }),
                varName: 'x',
                domain: nextDomain,
            };
        }
        case 'reflectX':
            return {
                fn: (x, p) => -fn(x, p),
                exprAst: exprAst ? { kind: 'unary', op: '-', arg: exprAst } : null,
                varName,
                domain,
            };
        case 'reflectY':
            return {
                fn: (x, p) => fn(-x, p),
                exprAst: replaceInputAst({ kind: 'unary', op: '-', arg: { kind: 'ident', name: 'x' } }),
                varName: 'x',
                domain: domain ? [-domain[1], -domain[0]] : undefined,
            };
        case 'reflectOrigin':
            return {
                fn: (x, p) => -fn(-x, p),
                exprAst: exprAst
                    ? {
                        kind: 'unary',
                        op: '-',
                        arg: substituteFactoryAstVar(exprAst, varName, {
                            kind: 'unary',
                            op: '-',
                            arg: { kind: 'ident', name: 'x' },
                        }),
                    }
                    : null,
                varName: 'x',
                domain: domain ? [-domain[1], -domain[0]] : undefined,
            };
        case 'translate': {
            const dx = step.dx ?? 0;
            const dy = step.dy ?? 0;
            const inAst = buildLinearXAst(1, -dx, 'x');
            const sub = replaceInputAst(inAst);
            return {
                fn: (x, p) => fn(x - dx, p) + dy,
                exprAst: sub ? wrapLinearYAst(sub, 1, dy) : null,
                varName: 'x',
                domain: domain ? [domain[0] + dx, domain[1] + dx] : undefined,
            };
        }
        case 'scale': {
            const kx = step.kx ?? 1;
            const ky = step.ky ?? 1;
            const inAst = buildLinearXAst(kx, 0, 'x');
            const sub = replaceInputAst(inAst);
            let nextDomain = domain;
            if (domain) {
                const b0 = domain[0] / kx;
                const b1 = domain[1] / kx;
                nextDomain = b0 <= b1 ? [b0, b1] : [b1, b0];
            }
            return {
                fn: (x, p) => ky * fn(kx * x, p),
                exprAst: sub ? wrapLinearYAst(sub, ky, 0) : null,
                varName: 'x',
                domain: nextDomain,
            };
        }
        case 'affine': {
            const xScale = step.xScale ?? 1;
            const xShift = step.xShift ?? 0;
            const yScale = step.yScale ?? 1;
            const yShift = step.yShift ?? 0;
            const wrapAbs = step.wrapAbs ?? 'none';
            const innerInputAst = buildLinearXAst(xScale, xShift, 'x');
            const baseArgAst = wrapAbs === 'absX'
                ? substituteFactoryAstVar(innerInputAst, 'x', { kind: 'call', name: 'abs', arg: { kind: 'ident', name: 'x' } })
                : innerInputAst;
            const sub = replaceInputAst(baseArgAst);
            let outAst = sub ? wrapLinearYAst(sub, yScale, yShift) : null;
            if (outAst && wrapAbs === 'absY') {
                outAst = { kind: 'call', name: 'abs', arg: outAst };
            }
            const evalFn = (x, p) => {
                const effX = wrapAbs === 'absX' ? Math.abs(x) : x;
                const val = yScale * fn(xScale * effX + xShift, p) + yShift;
                return wrapAbs === 'absY' ? Math.abs(val) : val;
            };
            let nextDomain = domain;
            if (domain && wrapAbs !== 'absX') {
                const b0 = (domain[0] - xShift) / xScale;
                const b1 = (domain[1] - xShift) / xScale;
                nextDomain = b0 <= b1 ? [b0, b1] : [b1, b0];
            }
            return {
                fn: evalFn,
                exprAst: outAst,
                varName: 'x',
                domain: nextDomain,
            };
        }
    }
}
/**
 * Create a transformed function entity supporting absolute value, reflections,
 * translations f(x - dx) + dy, scaling ky*f(kx*x), affine transformations, and multi-step pipelines.
 */
export function createTransform(target, transform, options = {}) {
    assertPlainObject(options, 'createTransform');
    rejectUnknownKeys(options, ['id', 'context', 'meta', 'dx', 'dy', 'kx', 'ky', 'xScale', 'xShift', 'yScale', 'yShift', 'wrapAbs'], 'createTransform');
    const rawSteps = Array.isArray(transform)
        ? transform
        : [transform];
    if (rawSteps.length === 0) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'createTransform', 'Transform array cannot be empty.');
    }
    const steps = rawSteps.map((s) => normalizeTransformStep(s, options));
    const base = resolveScalarFn(target, 'createTransform');
    const id = options.id !== undefined ? validateId(options.id, 'createTransform') : nextAutoId('tr');
    const ctx = options.context ?? defaultContext;
    let curFn = base.fn;
    let curAst = null;
    if (base.expr) {
        try {
            curAst = parseExpression(base.expr);
        }
        catch {
            curAst = null;
        }
    }
    let curVar = base.variable;
    let curDomain = base.domain;
    for (const step of steps) {
        const next = applySingleTransformStep(curFn, curAst, curVar, curDomain, step);
        curFn = next.fn;
        curAst = next.exprAst;
        curVar = next.varName;
        curDomain = next.domain;
    }
    let outExpr;
    if (curAst) {
        if (curVar !== 'x') {
            curAst = substituteFactoryAstVar(curAst, curVar, { kind: 'ident', name: 'x' });
        }
        outExpr = tryCompileSafeExpr(formatFactoryAst(curAst));
    }
    const entity = {
        kind: 'function',
        id,
        expr: outExpr,
        variable: 'x',
        params: base.params,
        domain: curDomain,
        evaluate: curFn,
        meta: options.meta,
    };
    return registerIfIdProvided(entity, options.id, ctx);
}
/** Extract a single branch from a PiecewiseEntity as a standalone FunctionEntity. */
export function derivePiecewiseBranch(piecewise, branchIndex, options = {}) {
    assertPlainObject(options, 'derivePiecewiseBranch');
    rejectUnknownKeys(options, ['id', 'context', 'meta'], 'derivePiecewiseBranch');
    if (!piecewise || piecewise.kind !== 'piecewise') {
        throw new FastCalcError(FASTCALC_ERROR_CODES.WRONG_KIND, 'derivePiecewiseBranch', 'Expected a PiecewiseEntity.');
    }
    const idx = Math.trunc(validateFinite(branchIndex, 'derivePiecewiseBranch', 'branchIndex'));
    const branch = piecewise.branches[idx];
    if (!branch) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.NOT_FOUND, 'derivePiecewiseBranch', `Branch index ${branchIndex} is out of bounds.`);
    }
    const id = options.id !== undefined ? validateId(options.id, 'derivePiecewiseBranch') : nextAutoId('branch');
    const ctx = options.context ?? defaultContext;
    const entity = {
        kind: 'function',
        id,
        expr: branch.expr,
        variable: 'x',
        params: deepFreeze({}),
        domain: branch.range,
        evaluate: branch.evaluate,
        meta: options.meta,
    };
    return registerIfIdProvided(entity, options.id, ctx);
}
/** Derive parameter names and bound/unbound status from an expression or entity. */
export function deriveParams(target, provided = {}, excludeVars = ['x', 'y', 't']) {
    assertPlainObject(provided, 'deriveParams');
    const excluded = new Set(excludeVars);
    let exprList = [];
    let baseParams = {};
    if (typeof target === 'string') {
        exprList = [target];
    }
    else if (target && typeof target === 'object') {
        if ('params' in target && target.params) {
            baseParams = target.params;
        }
        if ('expr' in target && typeof target.expr === 'string') {
            exprList.push(target.expr);
        }
        if ('xExpr' in target && typeof target.xExpr === 'string') {
            exprList.push(target.xExpr);
        }
        if ('yExpr' in target && typeof target.yExpr === 'string') {
            exprList.push(target.yExpr);
        }
        if ('rExpr' in target && typeof target.rExpr === 'string') {
            exprList.push(target.rExpr);
        }
    }
    else {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'deriveParams', 'Expected an expression string or entity.');
    }
    const found = new Set();
    for (const expr of exprList) {
        const ast = parseExpression(expr);
        for (const v of extractVariables(ast)) {
            if (!excluded.has(v))
                found.add(v);
        }
    }
    for (const k of Object.keys(baseParams)) {
        if (!excluded.has(k))
            found.add(k);
    }
    const merged = { ...baseParams };
    for (const [k, v] of Object.entries(provided)) {
        merged[k] = validateFinite(v, 'deriveParams', `provided.${k}`);
    }
    const names = [...found];
    const unbound = names.filter((n) => merged[n] === undefined);
    return deepFreeze({
        names,
        values: merged,
        unbound,
    });
}
/** Format a number cleanly, normalizing -0 to 0 and handling non-finite values. */
export function formatNumber(value, options = {}) {
    assertPlainObject(options, 'formatNumber');
    rejectUnknownKeys(options, ['decimals', 'trimTrailingZeros', 'locale'], 'formatNumber');
    if (typeof value !== 'number') {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'formatNumber', 'Value must be a number.');
    }
    if (Number.isNaN(value))
        return 'NaN';
    if (value === Infinity)
        return '∞';
    if (value === -Infinity)
        return '-∞';
    const normalized = Math.abs(value) < 1e-15 ? 0 : value;
    const decimals = options.decimals !== undefined ? Math.max(0, Math.min(15, Math.trunc(validateFinite(options.decimals, 'formatNumber', 'decimals')))) : 6;
    const trim = options.trimTrailingZeros ?? true;
    let formatted = normalized.toFixed(decimals);
    if (trim && formatted.includes('.')) {
        formatted = formatted.replace(/\.?0+$/, '');
    }
    if (formatted === '-0')
        formatted = '0';
    if (options.locale === 'vi') {
        formatted = formatted.replace('.', ',');
    }
    return formatted;
}
