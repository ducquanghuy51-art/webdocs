import { FastNuclearQuantumError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertPlainObject, rejectUnknownKeys, validateInteger, validatePositive } from '../internal/validation/index.js';
import { isThemeId } from '../themes/index.js';
import type { GlobalSetupOptions, ResolvedGlobalSetup } from '../types/index.js';

export const VERSION = '2.0.0' as const;
export const VERSION_DATE = '2026-12-12' as const;

let globalSetup: ResolvedGlobalSetup = deepFreeze({
  locale: 'vi',
  theme: 'sgk-vietnam',
  tolerance: 1e-9,
  seed: null,
  angleUnit: 'deg',
  precision: 6,
});

function parseSemver(version: string, operation: string): readonly [number, number, number] {
  const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(version.trim());
  if (!match) {
    throw new FastNuclearQuantumError(
      'PARSE_ERROR',
      operation,
      `Invalid semver version "${version}". Expected MAJOR.MINOR.PATCH.`,
      { field: 'minVersion', received: version },
    );
  }
  return [
    Number.parseInt(match[1] ?? '0', 10),
    Number.parseInt(match[2] ?? '0', 10),
    Number.parseInt(match[3] ?? '0', 10),
  ] as const;
}

export function requireVersion(minVersion: string): boolean {
  const [reqMaj, reqMin, reqPat] = parseSemver(minVersion, 'requireVersion');
  const [curMaj, curMin, curPat] = parseSemver(VERSION, 'requireVersion');

  const ok =
    curMaj > reqMaj ||
    (curMaj === reqMaj && curMin > reqMin) ||
    (curMaj === reqMaj && curMin === reqMin && curPat >= reqPat);

  if (!ok) {
    throw new FastNuclearQuantumError(
      'LIMIT_EXCEEDED',
      'requireVersion',
      `fastnuclearquantum v${VERSION} does not satisfy minimum required version v${minVersion}.`,
      { expected: `>= ${minVersion}`, received: VERSION },
    );
  }
  return true;
}

const ALLOWED_SETUP_KEYS = ['locale', 'theme', 'tolerance', 'seed', 'angleUnit', 'precision'] as const;

export function configureGlobal(options: GlobalSetupOptions): ResolvedGlobalSetup {
  const obj = assertPlainObject(options, 'configureGlobal', 'options');
  rejectUnknownKeys(obj, ALLOWED_SETUP_KEYS, 'configureGlobal');

  const nextLocale = options.locale ?? globalSetup.locale;
  if (nextLocale !== 'vi' && nextLocale !== 'en') {
    throw new FastNuclearQuantumError('INVALID_OPTION', 'configureGlobal', 'locale must be "vi" or "en".', {
      field: 'locale',
      received: nextLocale,
    });
  }

  const nextTheme = options.theme ?? globalSetup.theme;
  if (!isThemeId(nextTheme)) {
    throw new FastNuclearQuantumError('INVALID_OPTION', 'configureGlobal', `Unknown theme "${String(nextTheme)}".`, {
      field: 'theme',
      received: nextTheme,
    });
  }

  const nextTolerance =
    options.tolerance !== undefined
      ? validatePositive(options.tolerance, 'configureGlobal', 'tolerance')
      : globalSetup.tolerance;

  const nextSeed =
    options.seed !== undefined
      ? options.seed === null
        ? null
        : validateInteger(options.seed, 'configureGlobal', 'seed')
      : globalSetup.seed;

  const nextAngleUnit = options.angleUnit ?? globalSetup.angleUnit;
  if (nextAngleUnit !== 'rad' && nextAngleUnit !== 'deg') {
    throw new FastNuclearQuantumError(
      'INVALID_OPTION',
      'configureGlobal',
      'angleUnit must be "rad" or "deg".',
      { field: 'angleUnit', received: nextAngleUnit },
    );
  }

  const nextPrecision =
    options.precision !== undefined
      ? validateInteger(options.precision, 'configureGlobal', 'precision', 1, 15)
      : globalSetup.precision;

  globalSetup = deepFreeze({
    locale: nextLocale,
    theme: nextTheme,
    tolerance: nextTolerance,
    seed: nextSeed,
    angleUnit: nextAngleUnit,
    precision: nextPrecision,
  });

  return globalSetup;
}

export function getGlobalSetup(): ResolvedGlobalSetup {
  return globalSetup;
}
