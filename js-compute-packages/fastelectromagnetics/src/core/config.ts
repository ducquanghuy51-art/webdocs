import { FastElectromagneticsError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import {
  assertPlainObject,
  rejectUnknownKeys,
  validatePositive,
  validateRange,
} from '../internal/validation/index.js';
import { isThemeId } from '../themes/index.js';
import type { GlobalSetupOptions, ResolvedGlobalSetup } from '../types/index.js';

export const VERSION = '2.0.0' as const;
export const VERSION_DATE = '2026-12-12' as const;

let currentGlobalSetup: ResolvedGlobalSetup = deepFreeze({
  locale: 'vi',
  theme: 'sgk-vietnam',
  tolerance: 1e-9,
  seed: null,
  angleUnit: 'rad',
  precision: 4,
});

function parseSemver(version: string, operation: string): readonly [number, number, number] {
  const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(version.trim());
  if (match === null || match[1] === undefined || match[2] === undefined || match[3] === undefined) {
    throw new FastElectromagneticsError(
      'PARSE_ERROR',
      operation,
      `Invalid semver version string "${version}". Expected "major.minor.patch".`,
      { version },
    );
  }
  return [
    Number.parseInt(match[1], 10),
    Number.parseInt(match[2], 10),
    Number.parseInt(match[3], 10),
  ] as const;
}

export function requireVersion(minVersion: string): true {
  const current = parseSemver(VERSION, 'requireVersion');
  const required = parseSemver(minVersion, 'requireVersion');
  const isSatisfied =
    current[0] > required[0] ||
    (current[0] === required[0] && current[1] > required[1]) ||
    (current[0] === required[0] && current[1] === required[1] && current[2] >= required[2]);

  if (!isSatisfied) {
    throw new FastElectromagneticsError(
      'INVALID_OPTION',
      'requireVersion',
      `fastelectromagnetics v${VERSION} does not satisfy required minimum v${minVersion}.`,
      { current: VERSION, minVersion },
    );
  }
  return true;
}

export function configureGlobal(options: GlobalSetupOptions): ResolvedGlobalSetup {
  assertPlainObject(options, 'configureGlobal', 'options');
  rejectUnknownKeys(
    options as Record<string, unknown>,
    ['locale', 'theme', 'tolerance', 'seed', 'angleUnit', 'precision'],
    'configureGlobal',
  );

  let locale = currentGlobalSetup.locale;
  if (options.locale !== undefined) {
    if (options.locale !== 'vi' && options.locale !== 'en') {
      throw new FastElectromagneticsError(
        'INVALID_OPTION',
        'configureGlobal',
        `Unsupported locale "${String(options.locale)}". Expected "vi" or "en".`,
      );
    }
    locale = options.locale;
  }

  let theme = currentGlobalSetup.theme;
  if (options.theme !== undefined) {
    if (!isThemeId(options.theme)) {
      throw new FastElectromagneticsError(
        'INVALID_OPTION',
        'configureGlobal',
        `Unknown theme "${String(options.theme)}".`,
      );
    }
    theme = options.theme;
  }

  const tolerance =
    options.tolerance !== undefined
      ? validatePositive(options.tolerance, 'configureGlobal', 'tolerance')
      : currentGlobalSetup.tolerance;

  let seed: number | null = currentGlobalSetup.seed;
  if (options.seed !== undefined) {
    const rawSeed: unknown = options.seed;
    if (rawSeed === null) {
      seed = null;
    } else if (typeof rawSeed === 'number' && Number.isInteger(rawSeed) && Number.isFinite(rawSeed)) {
      seed = rawSeed;
    } else {
      throw new FastElectromagneticsError(
        'INVALID_OPTION',
        'configureGlobal',
        'Seed must be a finite integer or null.',
      );
    }
  }

  let angleUnit = currentGlobalSetup.angleUnit;
  if (options.angleUnit !== undefined) {
    if (options.angleUnit !== 'rad' && options.angleUnit !== 'deg') {
      throw new FastElectromagneticsError(
        'INVALID_OPTION',
        'configureGlobal',
        `Unsupported angleUnit "${String(options.angleUnit)}". Expected "rad" or "deg".`,
      );
    }
    angleUnit = options.angleUnit;
  }

  const precision =
    options.precision !== undefined
      ? Math.round(validateRange(options.precision, 0, 12, 'configureGlobal', 'precision'))
      : currentGlobalSetup.precision;

  currentGlobalSetup = deepFreeze({
    locale,
    theme,
    tolerance,
    seed,
    angleUnit,
    precision,
  });
  return currentGlobalSetup;
}

export function getGlobalSetup(): ResolvedGlobalSetup {
  return currentGlobalSetup;
}
