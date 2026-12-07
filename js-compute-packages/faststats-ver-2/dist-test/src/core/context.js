import { FastStatsError, FASTSTATS_ERROR_CODES } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertPlainObject, rejectUnknownKeys, validateEntityKind, validateFinite, validateId, } from '../internal/validation/index.js';
import { getGlobalSetup } from './config.js';
const ALLOWED_KINDS = Object.freeze(["raw", "freq", "grouped", "categorical", "bivariate", "contingency", "series", "multi-series", "rv"]);
/**
 * Standard 10-method Thin Context Store for faststats.
 */
export class FastStatsContext {
    #store = new Map();
    #settings;
    constructor(options = {}) {
        assertPlainObject(options, 'FastStatsContext');
        rejectUnknownKeys(options, ['locale', 'theme', 'tolerance'], 'FastStatsContext');
        const base = getGlobalSetup();
        this.#settings = deepFreeze({
            locale: options.locale ?? base.locale,
            theme: options.theme ?? base.theme,
            tolerance: options.tolerance !== undefined
                ? validateFinite(options.tolerance, 'FastStatsContext', 'tolerance')
                : base.tolerance,
        });
    }
    register(entity) {
        validateEntityKind(entity, ALLOWED_KINDS, 'FastStatsContext.register');
        const id = validateId(entity.id, 'FastStatsContext.register');
        const frozen = deepFreeze(entity);
        this.#store.set(id, frozen);
        return frozen;
    }
    set(id, entity) {
        const validId = validateId(id, 'FastStatsContext.set');
        validateEntityKind(entity, ALLOWED_KINDS, 'FastStatsContext.set');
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
        const copy = new FastStatsContext(this.#settings);
        for (const [k, v] of this.#store.entries()) {
            copy.set(k, v);
        }
        return copy;
    }
    configure(options) {
        assertPlainObject(options, 'FastStatsContext.configure');
        rejectUnknownKeys(options, ['locale', 'theme', 'tolerance'], 'FastStatsContext.configure');
        const locale = options.locale ?? this.#settings.locale;
        if (locale !== 'vi' && locale !== 'en') {
            throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'FastStatsContext.configure', `Unsupported locale "${String(locale)}".`);
        }
        const theme = options.theme ?? this.#settings.theme;
        const tolerance = options.tolerance !== undefined
            ? validateFinite(options.tolerance, 'FastStatsContext.configure', 'tolerance')
            : this.#settings.tolerance;
        this.#settings = deepFreeze({ locale, theme, tolerance });
        return this.#settings;
    }
    getSettings() {
        return this.#settings;
    }
}
/** Create an isolated FastStatsContext store instance. */
export function createContext(options = {}) {
    return new FastStatsContext(options);
}
/** Shared default context instance. */
export const defaultContext = createContext();
