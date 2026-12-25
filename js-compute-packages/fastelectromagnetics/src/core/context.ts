import { FastElectromagneticsError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import {
  assertPlainObject,
  rejectUnknownKeys,
  validatePositive,
  validateRange,
} from '../internal/validation/index.js';
import { isThemeId } from '../themes/index.js';
import type { ContextOptions, FastElectromagneticsContext } from '../types/index.js';
import { getGlobalSetup } from './config.js';

export function createContext(options?: ContextOptions): FastElectromagneticsContext {
  const base = getGlobalSetup();
  if (options === undefined) {
    return deepFreeze({
      kind: 'em-context',
      locale: base.locale,
      theme: base.theme,
      tolerance: base.tolerance,
      seed: base.seed,
      angleUnit: base.angleUnit,
      precision: base.precision,
      mediumPermittivity: 1,
      mediumPermeability: 1,
    });
  }

  assertPlainObject(options, 'createContext', 'options');
  rejectUnknownKeys(
    options as Record<string, unknown>,
    [
      'locale',
      'theme',
      'tolerance',
      'seed',
      'angleUnit',
      'precision',
      'mediumPermittivity',
      'mediumPermeability',
    ],
    'createContext',
  );

  let locale = base.locale;
  if (options.locale !== undefined) {
    if (options.locale !== 'vi' && options.locale !== 'en') {
      throw new FastElectromagneticsError('INVALID_OPTION', 'createContext', 'Locale must be "vi" or "en".');
    }
    locale = options.locale;
  }

  let theme = base.theme;
  if (options.theme !== undefined) {
    if (!isThemeId(options.theme)) {
      throw new FastElectromagneticsError('INVALID_OPTION', 'createContext', `Unknown theme "${String(options.theme)}".`);
    }
    theme = options.theme;
  }

  const tolerance =
    options.tolerance !== undefined
      ? validatePositive(options.tolerance, 'createContext', 'tolerance')
      : base.tolerance;

  let seed: number | null = base.seed;
  if (options.seed !== undefined) {
    const rawSeed: unknown = options.seed;
    if (rawSeed === null) {
      seed = null;
    } else if (typeof rawSeed === 'number' && Number.isInteger(rawSeed) && Number.isFinite(rawSeed)) {
      seed = rawSeed;
    } else {
      throw new FastElectromagneticsError('INVALID_OPTION', 'createContext', 'Seed must be a finite integer or null.');
    }
  }

  let angleUnit = base.angleUnit;
  if (options.angleUnit !== undefined) {
    if (options.angleUnit !== 'rad' && options.angleUnit !== 'deg') {
      throw new FastElectromagneticsError('INVALID_OPTION', 'createContext', 'angleUnit must be "rad" or "deg".');
    }
    angleUnit = options.angleUnit;
  }

  const precision =
    options.precision !== undefined
      ? Math.round(validateRange(options.precision, 0, 12, 'createContext', 'precision'))
      : base.precision;

  const mediumPermittivity =
    options.mediumPermittivity !== undefined
      ? validatePositive(options.mediumPermittivity, 'createContext', 'mediumPermittivity')
      : 1;

  const mediumPermeability =
    options.mediumPermeability !== undefined
      ? validatePositive(options.mediumPermeability, 'createContext', 'mediumPermeability')
      : 1;

  return deepFreeze({
    kind: 'em-context',
    locale,
    theme,
    tolerance,
    seed,
    angleUnit,
    precision,
    mediumPermittivity,
    mediumPermeability,
  });
}

export const defaultContext: FastElectromagneticsContext = createContext();
