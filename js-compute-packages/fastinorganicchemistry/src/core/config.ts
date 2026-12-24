import { FastInorganicChemistryError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertPlainObject, rejectUnknownKeys, validateRange } from '../internal/validation/index.js';
import type { AngleUnit, GlobalSetupOptions, Locale, ThemeId } from '../types/index.js';

export const VERSION = '2.0.0' as const;
export const VERSION_DATE = '2026-12-12' as const;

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

interface InternalGlobalSetup {
  readonly locale: Locale;
  readonly theme: ThemeId;
  readonly tolerance: number;
  readonly seed: number | null;
  readonly angleUnit: AngleUnit;
  readonly precision: number;
}

let globalSetup: InternalGlobalSetup = deepFreeze({
  locale: 'vi',
  theme: 'sgk-vietnam',
  tolerance: 1e-6,
  seed: null,
  angleUnit: 'deg',
  precision: 4,
});

function parseSemver(ver: string, operation: string): readonly [number, number, number] {
  const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(ver.trim());
  if (!match) {
    throw new FastInorganicChemistryError(
      'PARSE_ERROR',
      operation,
      `Invalid semver string "${ver}". Expected "MAJOR.MINOR.PATCH".`,
      { field: 'minVersion', expected: 'MAJOR.MINOR.PATCH', received: ver },
    );
  }
  return [Number(match[1]), Number(match[2]), Number(match[3])];
}

export function requireVersion(minVersion: string): boolean {
  const op = 'requireVersion';
  const [reqMaj, reqMin, reqPat] = parseSemver(minVersion, op);
  const [curMaj, curMin, curPat] = parseSemver(VERSION, op);
  const ok =
    curMaj > reqMaj ||
    (curMaj === reqMaj && (curMin > reqMin || (curMin === reqMin && curPat >= reqPat)));

  if (!ok) {
    throw new FastInorganicChemistryError(
      'INVALID_OPTION',
      op,
      `Required version >= ${minVersion}, but current version is ${VERSION}.`,
      { expected: `>= ${minVersion}`, received: VERSION },
    );
  }
  return true;
}

export function configureGlobal(options: GlobalSetupOptions): InternalGlobalSetup {
  const op = 'configureGlobal';
  const obj = assertPlainObject(options, op, 'options');
  rejectUnknownKeys(
    obj,
    ['locale', 'theme', 'tolerance', 'seed', 'angleUnit', 'precision'],
    op,
  );

  let locale = globalSetup.locale;
  if (options.locale !== undefined) {
    if (options.locale !== 'vi' && options.locale !== 'en') {
      throw new FastInorganicChemistryError(
        'INVALID_OPTION',
        op,
        `Unsupported locale "${String(options.locale)}".`,
        { field: 'locale', expected: "'vi' | 'en'", received: options.locale },
      );
    }
    locale = options.locale;
  }

  let theme = globalSetup.theme;
  if (options.theme !== undefined) {
    if (!VALID_THEMES.has(options.theme)) {
      throw new FastInorganicChemistryError(
        'INVALID_OPTION',
        op,
        `Unknown theme "${String(options.theme)}".`,
        { field: 'theme', received: options.theme },
      );
    }
    theme = options.theme;
  }

  let tolerance = globalSetup.tolerance;
  if (options.tolerance !== undefined) {
    tolerance = validateRange(options.tolerance, 1e-12, 1e-1, op, 'tolerance');
  }

  let seed = globalSetup.seed;
  if (options.seed !== undefined) {
    if (options.seed !== null) {
      validateRange(options.seed, -2147483648, 2147483647, op, 'seed');
    }
    seed = options.seed;
  }

  let angleUnit = globalSetup.angleUnit;
  if (options.angleUnit !== undefined) {
    if (options.angleUnit !== 'deg' && options.angleUnit !== 'rad') {
      throw new FastInorganicChemistryError(
        'INVALID_OPTION',
        op,
        `Unsupported angleUnit "${String(options.angleUnit)}".`,
        { field: 'angleUnit', expected: "'deg' | 'rad'", received: options.angleUnit },
      );
    }
    angleUnit = options.angleUnit;
  }

  let precision = globalSetup.precision;
  if (options.precision !== undefined) {
    precision = Math.round(validateRange(options.precision, 0, 10, op, 'precision'));
  }

  globalSetup = deepFreeze({
    locale,
    theme,
    tolerance,
    seed,
    angleUnit,
    precision,
  });

  return globalSetup;
}

export function getGlobalSetup(): InternalGlobalSetup {
  return globalSetup;
}
