import { FastNuclearQuantumError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertPlainObject, rejectUnknownKeys, validateInteger, validatePositive } from '../internal/validation/index.js';
import { isThemeId } from '../themes/index.js';
import type { FastNuclearQuantumContext, FastNuclearQuantumContextOptions } from '../types/index.js';
import { getGlobalSetup } from './config.js';

const ALLOWED_CTX_KEYS = ['locale', 'theme', 'tolerance', 'seed', 'angleUnit', 'precision'] as const;

export function createContext(
  options?: FastNuclearQuantumContextOptions,
): FastNuclearQuantumContext {
  const base = getGlobalSetup();
  if (options === undefined) {
    return deepFreeze({
      kind: 'context' as const,
      ...base,
    });
  }

  const obj = assertPlainObject(options, 'createContext', 'options');
  rejectUnknownKeys(obj, ALLOWED_CTX_KEYS, 'createContext');

  const locale = options.locale ?? base.locale;
  if (locale !== 'vi' && locale !== 'en') {
    throw new FastNuclearQuantumError('INVALID_OPTION', 'createContext', 'locale must be "vi" or "en".', {
      field: 'locale',
      received: locale,
    });
  }

  const theme = options.theme ?? base.theme;
  if (!isThemeId(theme)) {
    throw new FastNuclearQuantumError('INVALID_OPTION', 'createContext', `Invalid theme "${String(theme)}".`, {
      field: 'theme',
      received: theme,
    });
  }

  const tolerance =
    options.tolerance !== undefined
      ? validatePositive(options.tolerance, 'createContext', 'tolerance')
      : base.tolerance;

  const seed =
    options.seed !== undefined
      ? options.seed === null
        ? null
        : validateInteger(options.seed, 'createContext', 'seed')
      : base.seed;

  const angleUnit = options.angleUnit ?? base.angleUnit;
  if (angleUnit !== 'rad' && angleUnit !== 'deg') {
    throw new FastNuclearQuantumError('INVALID_OPTION', 'createContext', 'angleUnit must be "rad" or "deg".', {
      field: 'angleUnit',
      received: angleUnit,
    });
  }

  const precision =
    options.precision !== undefined
      ? validateInteger(options.precision, 'createContext', 'precision', 1, 15)
      : base.precision;

  return deepFreeze({
    kind: 'context' as const,
    locale,
    theme,
    tolerance,
    seed,
    angleUnit,
    precision,
  });
}

export const defaultContext: FastNuclearQuantumContext = createContext();
