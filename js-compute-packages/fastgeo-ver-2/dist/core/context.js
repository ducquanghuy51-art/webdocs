import { FastGeoError, FASTGEO_ERROR_CODES } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertPlainObject, rejectUnknownKeys, validateEntityKind, validateFinite, validateId, } from '../internal/validation/index.js';
import { getGlobalSetup, hasGlobalSeed, nextGlobalRandom, nextMulberry32 } from './config.js';
import { createCircle, createPoint, createRealizedTriangle, createSphere, generateRandomPointsInternal, } from './entities.js';
const ALLOWED_KINDS = Object.freeze([
    'point',
    'line',
    'circle',
    'arc',
    'sector',
    'triangle',
    'vector',
    'conic',
    'plane',
    'sphere',
]);
const MAX_STACK_DEPTH = 256;
/**
 * Standard Thin Context Store + Workspace Scope/Setup/PRNG/Realization manager for fastgeo.
 */
export class FastGeoContext {
    #store = new Map();
    #settings;
    #prngState;
    #setupStack = [];
    #scopeStack = [];
    constructor(options = {}) {
        assertPlainObject(options, 'FastGeoContext');
        rejectUnknownKeys(options, ['locale', 'theme', 'tolerance', 'seed', 'angleUnit', 'precision'], 'FastGeoContext');
        const base = getGlobalSetup();
        const locale = options.locale ?? base.locale;
        if (locale !== 'vi' && locale !== 'en') {
            throw new FastGeoError(FASTGEO_ERROR_CODES.INVALID_INPUT, 'FastGeoContext', `Unsupported locale "${String(locale)}".`);
        }
        const tolerance = options.tolerance !== undefined
            ? validateFinite(options.tolerance, 'FastGeoContext', 'tolerance')
            : base.tolerance;
        if (tolerance <= 0) {
            throw new FastGeoError(FASTGEO_ERROR_CODES.INVALID_INPUT, 'FastGeoContext', 'Tolerance must be > 0.');
        }
        const angleUnit = options.angleUnit ?? base.angleUnit;
        if (angleUnit !== undefined && angleUnit !== 'rad' && angleUnit !== 'deg') {
            throw new FastGeoError(FASTGEO_ERROR_CODES.INVALID_OPTION, 'FastGeoContext', `Unsupported angleUnit "${String(angleUnit)}".`);
        }
        let precision = base.precision;
        if (options.precision !== undefined) {
            const p = validateFinite(options.precision, 'FastGeoContext', 'precision');
            if (!Number.isInteger(p) || p < 0 || p > 15) {
                throw new FastGeoError(FASTGEO_ERROR_CODES.INVALID_INPUT, 'FastGeoContext', 'Precision must be an integer between 0 and 15.');
            }
            precision = p;
        }
        let seed = base.seed;
        if (options.seed === null) {
            seed = undefined;
        }
        else if (options.seed !== undefined) {
            seed = Math.floor(validateFinite(options.seed, 'FastGeoContext', 'seed')) >>> 0;
        }
        if (seed !== undefined) {
            this.#prngState = seed;
        }
        this.#settings = deepFreeze({
            locale,
            theme: options.theme ?? base.theme,
            tolerance,
            ...(seed !== undefined ? { seed } : {}),
            ...(angleUnit !== undefined ? { angleUnit } : {}),
            ...(precision !== undefined ? { precision } : {}),
        });
    }
    register(entity) {
        validateEntityKind(entity, ALLOWED_KINDS, 'FastGeoContext.register');
        const id = validateId(entity.id, 'FastGeoContext.register');
        const frozen = deepFreeze(entity);
        this.#store.set(id, frozen);
        return frozen;
    }
    set(id, entity) {
        const validId = validateId(id, 'FastGeoContext.set');
        validateEntityKind(entity, ALLOWED_KINDS, 'FastGeoContext.set');
        const normalized = deepFreeze({ ...entity, id: validId });
        this.#store.set(validId, normalized);
        return normalized;
    }
    get(id) {
        return this.#store.get(id);
    }
    has(id) {
        return this.#store.has(id);
    }
    delete(id) {
        return this.#store.delete(id);
    }
    list() {
        return Object.freeze([...this.#store.keys()]);
    }
    clear() {
        this.#store.clear();
    }
    clone() {
        const copy = new FastGeoContext(this.#settings);
        for (const [k, v] of this.#store.entries()) {
            copy.set(k, v);
        }
        copy.#prngState = this.#prngState;
        copy.#setupStack = this.#setupStack.map((s) => ({ ...s }));
        return copy;
    }
    #applyConfigure(options, op) {
        assertPlainObject(options, op);
        rejectUnknownKeys(options, ['locale', 'theme', 'tolerance', 'seed', 'angleUnit', 'precision'], op);
        const locale = options.locale ?? this.#settings.locale;
        if (locale !== 'vi' && locale !== 'en') {
            throw new FastGeoError(FASTGEO_ERROR_CODES.INVALID_INPUT, op, `Unsupported locale "${String(locale)}".`);
        }
        const theme = options.theme ?? this.#settings.theme;
        if (typeof theme !== 'string' || theme.length === 0) {
            throw new FastGeoError(FASTGEO_ERROR_CODES.INVALID_INPUT, op, 'Theme id must be a non-empty string.');
        }
        const tolerance = options.tolerance !== undefined
            ? validateFinite(options.tolerance, op, 'tolerance')
            : this.#settings.tolerance;
        if (tolerance <= 0) {
            throw new FastGeoError(FASTGEO_ERROR_CODES.INVALID_INPUT, op, 'Tolerance must be > 0.');
        }
        const angleUnit = options.angleUnit ?? this.#settings.angleUnit;
        if (angleUnit !== undefined && angleUnit !== 'rad' && angleUnit !== 'deg') {
            throw new FastGeoError(FASTGEO_ERROR_CODES.INVALID_OPTION, op, `Unsupported angleUnit "${String(angleUnit)}".`);
        }
        let precision = this.#settings.precision;
        if (options.precision !== undefined) {
            const p = validateFinite(options.precision, op, 'precision');
            if (!Number.isInteger(p) || p < 0 || p > 15) {
                throw new FastGeoError(FASTGEO_ERROR_CODES.INVALID_INPUT, op, 'Precision must be an integer between 0 and 15.');
            }
            precision = p;
        }
        let seed = this.#settings.seed;
        if (options.seed === null) {
            seed = undefined;
            this.#prngState = undefined;
        }
        else if (options.seed !== undefined) {
            const normalized = Math.floor(validateFinite(options.seed, op, 'seed')) >>> 0;
            seed = normalized;
            this.#prngState = normalized;
        }
        this.#settings = deepFreeze({
            locale,
            theme,
            tolerance,
            ...(seed !== undefined ? { seed } : {}),
            ...(angleUnit !== undefined ? { angleUnit } : {}),
            ...(precision !== undefined ? { precision } : {}),
        });
        return this.#settings;
    }
    configure(options) {
        return this.#applyConfigure(options, 'FastGeoContext.configure');
    }
    getSettings() {
        return this.#settings;
    }
    /** Push current settings onto setup stack and optionally apply temporary overrides (\GeoSetupPush). */
    pushSetup(options = {}) {
        const op = 'FastGeoContext.pushSetup';
        if (this.#setupStack.length >= MAX_STACK_DEPTH) {
            throw new FastGeoError(FASTGEO_ERROR_CODES.LIMIT_EXCEEDED, op, `Setup stack exceeded maximum depth (${MAX_STACK_DEPTH}).`);
        }
        this.#setupStack.push({ settings: this.#settings, prngState: this.#prngState });
        return this.#applyConfigure(options, op);
    }
    /** Restore settings popped from top of setup stack (\GeoSetupPop). */
    popSetup() {
        const op = 'FastGeoContext.popSetup';
        const prev = this.#setupStack.pop();
        if (!prev) {
            throw new FastGeoError(FASTGEO_ERROR_CODES.COMPUTATION_FAILED, op, 'Cannot pop from an empty setup stack.', { reason: 'empty-setup-stack' });
        }
        this.#settings = prev.settings;
        this.#prngState = prev.prngState;
        return this.#settings;
    }
    /** Execute callback inside a temporary pushSetup/popSetup frame. */
    withSetup(options, fn) {
        const active = this.pushSetup(options);
        try {
            return fn(active, this);
        }
        finally {
            this.popSetup();
        }
    }
    getSetupDepth() {
        return this.#setupStack.length;
    }
    /** Begin an isolated workspace scope (\GeoScopeBegin). */
    beginScope(options = {}) {
        const op = 'FastGeoContext.beginScope';
        assertPlainObject(options, op);
        rejectUnknownKeys(options, ['restoreSetup', 'isolateSeed'], op);
        if (this.#scopeStack.length >= MAX_STACK_DEPTH) {
            throw new FastGeoError(FASTGEO_ERROR_CODES.LIMIT_EXCEEDED, op, `Scope stack exceeded maximum depth (${MAX_STACK_DEPTH}).`);
        }
        this.#scopeStack.push({
            entities: new Map(this.#store),
            settings: this.#settings,
            setupStack: this.#setupStack.map((s) => ({ ...s })),
            prngState: this.#prngState,
            restoreSetup: options.restoreSetup ?? true,
            isolateSeed: options.isolateSeed ?? false,
        });
        return this.#scopeStack.length;
    }
    /** End active workspace scope and restore outer entities/settings (\GeoScopeEnd). */
    endScope() {
        const op = 'FastGeoContext.endScope';
        const snap = this.#scopeStack.pop();
        if (!snap) {
            throw new FastGeoError(FASTGEO_ERROR_CODES.COMPUTATION_FAILED, op, 'Cannot end scope when no workspace scope is active.', { reason: 'empty-scope-stack' });
        }
        this.#store = snap.entities;
        if (snap.restoreSetup) {
            this.#settings = snap.settings;
            this.#setupStack = snap.setupStack;
        }
        if (snap.isolateSeed) {
            this.#prngState = snap.prngState;
        }
        return this.#scopeStack.length;
    }
    /** Execute callback inside an isolated beginScope/endScope frame. */
    withScope(fn, options = {}) {
        this.beginScope(options);
        try {
            return fn(this);
        }
        finally {
            this.endScope();
        }
    }
    getScopeDepth() {
        return this.#scopeStack.length;
    }
    /** Set or clear deterministic Mulberry32 PRNG seed on this workspace (\GeoSetSeed). */
    setSeed(seed) {
        const op = 'FastGeoContext.setSeed';
        if (seed === null) {
            this.#prngState = undefined;
            const base = { ...this.#settings };
            delete base.seed;
            this.#settings = deepFreeze(base);
            return undefined;
        }
        const normalized = Math.floor(validateFinite(seed, op, 'seed')) >>> 0;
        this.#prngState = normalized;
        this.#settings = deepFreeze({ ...this.#settings, seed: normalized });
        return normalized;
    }
    /** Draw next uniform number in [0, 1) from context PRNG (or global PRNG / Math.random if unseeded). */
    nextRandom() {
        if (this.#prngState !== undefined) {
            const [nextState, val] = nextMulberry32(this.#prngState);
            this.#prngState = nextState;
            return val;
        }
        if (hasGlobalSeed()) {
            return nextGlobalRandom();
        }
        return Math.random();
    }
    /** Generate a random point using the workspace PRNG stream (and register unless register: false). */
    randomPoint(id, spec, options = {}) {
        const op = 'FastGeoContext.randomPoint';
        assertPlainObject(options, op);
        rejectUnknownKeys(options, ['register', 'meta'], op);
        const validId = validateId(id, op);
        const pt = generateRandomPointsInternal(spec, 1, {
            id: validId,
            seed: spec.seed,
            rand: () => this.nextRandom(),
            meta: options.meta,
        }, op)[0];
        if (options.register !== false) {
            this.register(pt);
        }
        return pt;
    }
    realize(spec) {
        const op = 'FastGeoContext.realize';
        if (Array.isArray(spec)) {
            return deepFreeze(spec.map((item) => this.realize(item)));
        }
        assertPlainObject(spec, op);
        const s = spec;
        const kind = s.kind ?? 'triangle';
        const shouldRegister = s.register !== false;
        if (kind === 'triangle') {
            const ts = s;
            const { kind: _k, register: _r, ...rest } = ts;
            const tri = createRealizedTriangle(rest);
            if (shouldRegister)
                this.register(tri);
            return tri;
        }
        if (kind === 'circle') {
            const cs = s;
            rejectUnknownKeys(cs, ['kind', 'id', 'center', 'radius', 'diameter', 'area', 'circumference', 'normal', 'register', 'meta'], op);
            const validId = validateId(cs.id, op);
            let r;
            if (cs.radius !== undefined) {
                r = validateFinite(cs.radius, op, 'radius');
            }
            else if (cs.diameter !== undefined) {
                r = validateFinite(cs.diameter, op, 'diameter') / 2;
            }
            else if (cs.circumference !== undefined) {
                r = validateFinite(cs.circumference, op, 'circumference') / (2 * Math.PI);
            }
            else if (cs.area !== undefined) {
                const areaVal = validateFinite(cs.area, op, 'area');
                if (areaVal <= 0) {
                    throw new FastGeoError(FASTGEO_ERROR_CODES.INVALID_INPUT, op, 'Circle area must be > 0.');
                }
                r = Math.sqrt(areaVal / Math.PI);
            }
            else {
                throw new FastGeoError(FASTGEO_ERROR_CODES.MISSING_FIELD, op, 'realize circle requires radius, diameter, circumference, or area.');
            }
            if (r <= 0) {
                throw new FastGeoError(FASTGEO_ERROR_CODES.INVALID_INPUT, op, 'Realized circle radius must be > 0.');
            }
            const circle = createCircle({
                id: validId,
                center: cs.center ?? [0, 0],
                radius: r,
                ...(cs.normal !== undefined ? { normal: cs.normal } : {}),
                ...(cs.meta !== undefined ? { meta: cs.meta } : {}),
            });
            if (shouldRegister)
                this.register(circle);
            return circle;
        }
        if (kind === 'sphere') {
            const ss = s;
            rejectUnknownKeys(ss, ['kind', 'id', 'center', 'radius', 'diameter', 'surfaceArea', 'volume', 'register', 'meta'], op);
            const validId = validateId(ss.id, op);
            let r;
            if (ss.radius !== undefined) {
                r = validateFinite(ss.radius, op, 'radius');
            }
            else if (ss.diameter !== undefined) {
                r = validateFinite(ss.diameter, op, 'diameter') / 2;
            }
            else if (ss.surfaceArea !== undefined) {
                const sa = validateFinite(ss.surfaceArea, op, 'surfaceArea');
                if (sa <= 0) {
                    throw new FastGeoError(FASTGEO_ERROR_CODES.INVALID_INPUT, op, 'Sphere surfaceArea must be > 0.');
                }
                r = Math.sqrt(sa / (4 * Math.PI));
            }
            else if (ss.volume !== undefined) {
                const vol = validateFinite(ss.volume, op, 'volume');
                if (vol <= 0) {
                    throw new FastGeoError(FASTGEO_ERROR_CODES.INVALID_INPUT, op, 'Sphere volume must be > 0.');
                }
                r = Math.cbrt((3 * vol) / (4 * Math.PI));
            }
            else {
                throw new FastGeoError(FASTGEO_ERROR_CODES.MISSING_FIELD, op, 'realize sphere requires radius, diameter, surfaceArea, or volume.');
            }
            if (r <= 0) {
                throw new FastGeoError(FASTGEO_ERROR_CODES.INVALID_INPUT, op, 'Realized sphere radius must be > 0.');
            }
            const sph = createSphere(validId, ss.center ?? [0, 0, 0], r, ss.meta !== undefined ? { meta: ss.meta } : {});
            if (shouldRegister)
                this.register(sph);
            return sph;
        }
        if (kind === 'point') {
            const ps = s;
            rejectUnknownKeys(ps, ['kind', 'id', 'point', 'random', 'register', 'meta'], op);
            const validId = validateId(ps.id, op);
            let pt;
            if (ps.random !== undefined) {
                pt = this.randomPoint(validId, ps.random, { register: shouldRegister, meta: ps.meta });
                return pt;
            }
            if (ps.point !== undefined) {
                if (Array.isArray(ps.point)) {
                    const arr = ps.point;
                    const px = validateFinite(arr[0], op, 'point[0]');
                    const py = validateFinite(arr[1], op, 'point[1]');
                    if (arr.length === 3 && arr[2] !== undefined) {
                        const pz = validateFinite(arr[2], op, 'point[2]');
                        pt = createPoint(validId, px, py, pz, ps.meta !== undefined ? { meta: ps.meta } : {});
                    }
                    else {
                        pt = createPoint(validId, px, py, ps.meta !== undefined ? { meta: ps.meta } : {});
                    }
                }
                else {
                    validateEntityKind(ps.point, ['point'], op);
                    const pe = ps.point;
                    pt =
                        pe.z !== undefined
                            ? createPoint(validId, pe.x, pe.y, pe.z, ps.meta !== undefined ? { meta: ps.meta } : {})
                            : createPoint(validId, pe.x, pe.y, ps.meta !== undefined ? { meta: ps.meta } : {});
                }
            }
            else {
                throw new FastGeoError(FASTGEO_ERROR_CODES.MISSING_FIELD, op, 'realize point requires point or random.');
            }
            if (shouldRegister)
                this.register(pt);
            return pt;
        }
        if (kind === 'regular-polygon') {
            const rp = s;
            rejectUnknownKeys(rp, ['kind', 'idPrefix', 'sides', 'sideLength', 'circumradius', 'radius', 'apothem', 'area', 'center', 'rotation', 'unit', 'register', 'meta'], op);
            const n = Math.floor(validateFinite(rp.sides, op, 'sides'));
            if (n < 3 || n > 360) {
                throw new FastGeoError(FASTGEO_ERROR_CODES.INVALID_INPUT, op, 'Regular polygon sides must be between 3 and 360.');
            }
            let R;
            const radOpt = rp.circumradius ?? rp.radius;
            if (radOpt !== undefined) {
                R = validateFinite(radOpt, op, 'circumradius');
            }
            else if (rp.sideLength !== undefined) {
                const sLen = validateFinite(rp.sideLength, op, 'sideLength');
                R = sLen / (2 * Math.sin(Math.PI / n));
            }
            else if (rp.apothem !== undefined) {
                const ap = validateFinite(rp.apothem, op, 'apothem');
                R = ap / Math.cos(Math.PI / n);
            }
            else if (rp.area !== undefined) {
                const areaVal = validateFinite(rp.area, op, 'area');
                if (areaVal <= 0) {
                    throw new FastGeoError(FASTGEO_ERROR_CODES.INVALID_INPUT, op, 'Regular polygon area must be > 0.');
                }
                R = Math.sqrt((2 * areaVal) / (n * Math.sin((2 * Math.PI) / n)));
            }
            else {
                throw new FastGeoError(FASTGEO_ERROR_CODES.MISSING_FIELD, op, 'realize regular-polygon requires circumradius, radius, sideLength, apothem, or area.');
            }
            if (R <= 0) {
                throw new FastGeoError(FASTGEO_ERROR_CODES.INVALID_INPUT, op, 'Realized circumradius must be > 0.');
            }
            const unit = rp.unit ?? 'rad';
            const rot = rp.rotation !== undefined ? validateFinite(rp.rotation, op, 'rotation') : 0;
            const rotRad = unit === 'deg' ? (rot * Math.PI) / 180 : rot;
            let cx = 0;
            let cy = 0;
            let cz;
            if (rp.center !== undefined) {
                if (Array.isArray(rp.center)) {
                    cx = validateFinite(rp.center[0], op, 'center[0]');
                    cy = validateFinite(rp.center[1], op, 'center[1]');
                    if (rp.center.length === 3 && rp.center[2] !== undefined) {
                        cz = validateFinite(rp.center[2], op, 'center[2]');
                    }
                }
                else {
                    validateEntityKind(rp.center, ['point'], op);
                    cx = rp.center.x;
                    cy = rp.center.y;
                    cz = rp.center.z;
                }
            }
            const prefix = rp.idPrefix ?? 'P';
            validateId(prefix, op);
            const pts = [];
            for (let i = 0; i < n; i += 1) {
                const theta = rotRad + (2 * Math.PI * i) / n;
                const pid = `${prefix}${i + 1}`;
                const px = cx + R * Math.cos(theta);
                const py = cy + R * Math.sin(theta);
                const pt = cz !== undefined
                    ? createPoint(pid, px, py, cz, rp.meta !== undefined ? { meta: rp.meta } : {})
                    : createPoint(pid, px, py, rp.meta !== undefined ? { meta: rp.meta } : {});
                if (shouldRegister)
                    this.register(pt);
                pts.push(pt);
            }
            return deepFreeze(pts);
        }
        throw new FastGeoError(FASTGEO_ERROR_CODES.INVALID_OPTION, op, `Unsupported realize kind "${String(kind)}".`);
    }
}
/** Create an isolated FastGeoContext store instance. */
export function createContext(options = {}) {
    return new FastGeoContext(options);
}
/** Shared default context instance. */
export const defaultContext = createContext();
