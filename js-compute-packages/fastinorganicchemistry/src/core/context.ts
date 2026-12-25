import { FastInorganicChemistryError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertPlainObject, rejectUnknownKeys, validateRange } from '../internal/validation/index.js';
import type { FastInorganicChemistryContext, GlobalSetupOptions, ThemeId } from '../types/index.js';
import { getGlobalSetup } from './config.js';

const VALID_THEMES: ReadonlySet<string> = new Set<ThemeId>([
  'sgk-vietnam',
  'nordic-textbook',
  'ams-classic',
  'swiss-editorial',
  'architect-sketch',
  'manuscript-parchment',
  'exam-universal',
  'blueprint-cad',
  'chalkboard-atelier',
  'cinema-dark',
  'obsidian-glass',
  'risograph-studio',
]);

export function createContext(options?: GlobalSetupOptions): FastInorganicChemistryContext {
  const op = 'createContext';
  const base = getGlobalSetup();
  if (options === undefined) {
    return deepFreeze({
      kind: 'FastInorganicChemistryContext',
      locale: base.locale,
      theme: base.theme,
      tolerance: base.tolerance,
      seed: base.seed,
      angleUnit: base.angleUnit,
      precision: base.precision,
    });
  }

  const obj = assertPlainObject(options, op, 'options');
  rejectUnknownKeys(
    obj,
    ['locale', 'theme', 'tolerance', 'seed', 'angleUnit', 'precision'],
    op,
  );

  const locale = options.locale ?? base.locale;
  if (locale !== 'vi' && locale !== 'en') {
    throw new FastInorganicChemistryError(
      'INVALID_OPTION',
      op,
      `Invalid locale "${String(locale)}".`,
      { field: 'locale', expected: "'vi' | 'en'", received: locale },
    );
  }

  const theme = options.theme ?? base.theme;
  if (!VALID_THEMES.has(theme)) {
    throw new FastInorganicChemistryError(
      'INVALID_OPTION',
      op,
      `Invalid theme "${String(theme)}".`,
      { field: 'theme', received: theme },
    );
  }

  const tolerance =
    options.tolerance !== undefined
      ? validateRange(options.tolerance, 1e-12, 1e-1, op, 'tolerance')
      : base.tolerance;

  const seed = options.seed !== undefined ? options.seed : base.seed;
  if (seed !== null) {
    validateRange(seed, -2147483648, 2147483647, op, 'seed');
  }

  const angleUnit = options.angleUnit ?? base.angleUnit;
  if (angleUnit !== 'deg' && angleUnit !== 'rad') {
    throw new FastInorganicChemistryError(
      'INVALID_OPTION',
      op,
      `Invalid angleUnit "${String(angleUnit)}".`,
      { field: 'angleUnit', expected: "'deg' | 'rad'", received: angleUnit },
    );
  }

  const precision =
    options.precision !== undefined
      ? Math.round(validateRange(options.precision, 0, 10, op, 'precision'))
      : base.precision;

  return deepFreeze({
    kind: 'FastInorganicChemistryContext',
    locale,
    theme,
    tolerance,
    seed,
    angleUnit,
    precision,
  });
}

export const defaultContext: FastInorganicChemistryContext = createContext();
