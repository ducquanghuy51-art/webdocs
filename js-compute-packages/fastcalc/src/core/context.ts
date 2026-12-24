import { FastCalcError, FASTCALC_ERROR_CODES } from '../errors/index.js';
import type {
  BaseEntity,
  ContextOptions,
  ContextSettings,
  ContextStore,
  CoreEntityKind,
  Identifier,
} from '../types/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import {
  assertPlainObject,
  rejectUnknownKeys,
  validateEntityKind,
  validateFinite,
  validateId,
} from '../internal/validation/index.js';
import { getGlobalSetup } from './config.js';

const ALLOWED_KINDS: readonly CoreEntityKind[] = Object.freeze([
  'function',
  'piecewise',
  'parametric',
  'polar',
  'implicit',
  'conic',
  'polyline',
  'spline',
  'polynomial',
  'interval-set',
  'sequence',
]);

/**
 * Standard 10-method Thin Context Store for fastcalc.
 */
export class FastCalcContext<T extends BaseEntity<CoreEntityKind> = BaseEntity<CoreEntityKind>>
  implements ContextStore<T>
{
  #store = new Map<Identifier, T>();
  #settings: ContextSettings;

  constructor(options: ContextOptions = {}) {
    assertPlainObject(options, 'FastCalcContext');
    rejectUnknownKeys(options as Record<string, unknown>, ['locale', 'theme', 'tolerance', 'angleUnit'], 'FastCalcContext');
    const base = getGlobalSetup();
    const angleUnit = options.angleUnit ?? base.angleUnit;
    if (angleUnit !== 'rad' && angleUnit !== 'deg') {
      throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'FastCalcContext', `Unsupported angleUnit "${String(angleUnit)}". Expected "rad" or "deg".`);
    }
    this.#settings = deepFreeze({
      locale: options.locale ?? base.locale,
      theme: options.theme ?? base.theme,
      tolerance:
        options.tolerance !== undefined
          ? validateFinite(options.tolerance, 'FastCalcContext', 'tolerance')
          : base.tolerance,
      angleUnit,
    });
  }

  register(entity: T): T {
    validateEntityKind(entity, ALLOWED_KINDS, 'FastCalcContext.register');
    const id = validateId(entity.id, 'FastCalcContext.register');
    const frozen = deepFreeze(entity) as T;
    this.#store.set(id, frozen);
    return frozen;
  }

  set(id: Identifier, entity: T): T {
    const validId = validateId(id, 'FastCalcContext.set');
    validateEntityKind(entity, ALLOWED_KINDS, 'FastCalcContext.set');
    const normalized = deepFreeze({ ...entity, id: validId }) as T;
    this.#store.set(validId, normalized);
    return normalized;
  }

  get(id: Identifier): T | undefined {
    return this.#store.get(id);
  }

  has(id: Identifier): boolean {
    return this.#store.has(id);
  }

  delete(id: Identifier): boolean {
    return this.#store.delete(id);
  }

  list(): readonly Identifier[] {
    return Object.freeze([...this.#store.keys()]);
  }

  clear(): void {
    this.#store.clear();
  }

  clone(): FastCalcContext<T> {
    const copy = new FastCalcContext<T>(this.#settings);
    for (const [k, v] of this.#store.entries()) {
      copy.set(k, v);
    }
    return copy;
  }

  configure(options: ContextOptions): ContextSettings {
    assertPlainObject(options, 'FastCalcContext.configure');
    rejectUnknownKeys(options as Record<string, unknown>, ['locale', 'theme', 'tolerance', 'angleUnit'], 'FastCalcContext.configure');
    const locale = options.locale ?? this.#settings.locale;
    if (locale !== 'vi' && locale !== 'en') {
      throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'FastCalcContext.configure', `Unsupported locale "${String(locale)}".`);
    }
    const theme = options.theme ?? this.#settings.theme;
    const tolerance =
      options.tolerance !== undefined
        ? validateFinite(options.tolerance, 'FastCalcContext.configure', 'tolerance')
        : this.#settings.tolerance;
    const angleUnit = options.angleUnit ?? this.#settings.angleUnit;
    if (angleUnit !== 'rad' && angleUnit !== 'deg') {
      throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'FastCalcContext.configure', `Unsupported angleUnit "${String(angleUnit)}". Expected "rad" or "deg".`);
    }
    this.#settings = deepFreeze({ locale, theme, tolerance, angleUnit });
    return this.#settings;
  }

  getSettings(): ContextSettings {
    return this.#settings;
  }
}

/** Create an isolated FastCalcContext store instance. */
export function createContext<T extends BaseEntity<CoreEntityKind> = BaseEntity<CoreEntityKind>>(
  options: ContextOptions = {},
): FastCalcContext<T> {
  return new FastCalcContext<T>(options);
}

/** Shared default context instance. */
export const defaultContext: FastCalcContext = createContext();
