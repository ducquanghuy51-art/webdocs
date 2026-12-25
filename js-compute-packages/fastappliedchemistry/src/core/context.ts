import { FastAppliedChemistryError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import {
  assertPlainObject,
  rejectUnknownKeys,
  validatePositive,
  validateRange,
} from '../internal/validation/index.js';
import { isThemeId } from '../themes/index.js';
import type { FastAppliedChemistryContext, GlobalSetupOptions } from '../types/index.js';
import { getGlobalSetup } from './config.js';

const ALLOWED_CTX_KEYS = [
  'locale',
  'theme',
  'tolerance',
  'seed',
  'angleUnit',
  'precision',
] as const;

export function createContext(
  options?: GlobalSetupOptions
): FastAppliedChemistryContext {
  const base = getGlobalSetup();
  if (options === undefined) {
    return deepFreeze({
      kind: 'context',
      locale: base.locale,
      theme: base.theme,
      tolerance: base.tolerance,
      seed: base.seed,
      angleUnit: base.angleUnit,
      precision: base.precision,
    });
  }
  const raw = assertPlainObject(options, 'createContext', 'options');
  rejectUnknownKeys(raw, ALLOWED_CTX_KEYS, 'createContext');

  const locale = options.locale ?? base.locale;
  if (locale !== 'vi' && locale !== 'en') {
    throw new FastAppliedChemistryError(
      'INVALID_OPTION',
      'createContext',
      'locale phải là "vi" hoặc "en".',
      { field: 'locale', received: locale }
    );
  }
  const theme = options.theme ?? base.theme;
  if (!isThemeId(theme)) {
    throw new FastAppliedChemistryError(
      'INVALID_OPTION',
      'createContext',
      `ThemeId không hợp lệ: "${String(theme)}".`,
      { field: 'theme', received: theme }
    );
  }
  const tolerance =
    options.tolerance !== undefined
      ? validatePositive(options.tolerance, 'createContext', 'tolerance')
      : base.tolerance;
  const seed =
    options.seed !== undefined
      ? options.seed === null
        ? null
        : validateRange(options.seed, 0, 2147483647, 'createContext', 'seed')
      : base.seed;
  const angleUnit = options.angleUnit ?? base.angleUnit;
  if (angleUnit !== 'deg' && angleUnit !== 'rad') {
    throw new FastAppliedChemistryError(
      'INVALID_OPTION',
      'createContext',
      'angleUnit phải là "deg" hoặc "rad".',
      { field: 'angleUnit', received: angleUnit }
    );
  }
  const precision =
    options.precision !== undefined
      ? Math.round(validateRange(options.precision, 0, 12, 'createContext', 'precision'))
      : base.precision;

  return deepFreeze({
    kind: 'context',
    locale,
    theme,
    tolerance,
    seed,
    angleUnit,
    precision,
  });
}

export const defaultContext: FastAppliedChemistryContext = createContext();
