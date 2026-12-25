import { FastOrganicChemistryError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertPlainObject, rejectUnknownKeys, validateRange } from '../internal/validation/index.js';
import { THEME_IDS } from '../themes/index.js';
import type { FastOrganicChemistryContext, GlobalSetupOptions } from '../types/index.js';
import { getGlobalSetup } from './config.js';

export function createContext(
  options?: GlobalSetupOptions,
): FastOrganicChemistryContext {
  const base = getGlobalSetup();
  if (options === undefined) {
    return deepFreeze({ ...base });
  }
  assertPlainObject(options, 'createContext', 'options');
  rejectUnknownKeys(
    options as Record<string, unknown>,
    ['locale', 'theme', 'tolerance', 'seed', 'angleUnit', 'precision'],
    'createContext',
  );

  const locale = options.locale ?? base.locale;
  if (locale !== 'vi' && locale !== 'en') {
    throw new FastOrganicChemistryError('INVALID_OPTION', 'createContext', `Unsupported locale "${String(locale)}".`);
  }

  const theme = options.theme ?? base.theme;
  if (!THEME_IDS.includes(theme)) {
    throw new FastOrganicChemistryError('INVALID_OPTION', 'createContext', `Unsupported theme "${String(theme)}".`);
  }

  const tolerance =
    options.tolerance !== undefined
      ? validateRange(options.tolerance, 1e-12, 1e-1, 'createContext', 'tolerance')
      : base.tolerance;

  const angleUnit = options.angleUnit ?? base.angleUnit;
  if (angleUnit !== 'deg' && angleUnit !== 'rad') {
    throw new FastOrganicChemistryError('INVALID_OPTION', 'createContext', `Unsupported angleUnit "${String(angleUnit)}".`);
  }

  const precision =
    options.precision !== undefined
      ? Math.round(validateRange(options.precision, 0, 12, 'createContext', 'precision'))
      : base.precision;

  const seed =
    options.seed !== undefined
      ? options.seed === null
        ? null
        : Math.trunc(validateRange(options.seed, 0, 2147483647, 'createContext', 'seed'))
      : base.seed;

  return deepFreeze({
    locale,
    theme,
    tolerance,
    seed,
    angleUnit,
    precision,
  });
}

export const defaultContext: FastOrganicChemistryContext = createContext();
