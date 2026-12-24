import { FastAppliedChemistryError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import {
  assertPlainObject,
  rejectUnknownKeys,
  validatePositive,
  validateRange,
} from '../internal/validation/index.js';
import { isThemeId } from '../themes/index.js';
import type { AngleUnit, GlobalSetupOptions, Locale, ThemeId } from '../types/index.js';

export const VERSION = '2.0.0' as const;
export const VERSION_DATE = '2026-12-13' as const;

interface InternalGlobalSetup {
  readonly locale: Locale;
  readonly theme: ThemeId;
  readonly tolerance: number;
  readonly seed: number | null;
  readonly angleUnit: AngleUnit;
  readonly precision: number;
}

let currentSetup: InternalGlobalSetup = deepFreeze({
  locale: 'vi',
  theme: 'sgk-vietnam',
  tolerance: 1e-6,
  seed: null,
  angleUnit: 'deg',
  precision: 4,
});

const ALLOWED_SETUP_KEYS = [
  'locale',
  'theme',
  'tolerance',
  'seed',
  'angleUnit',
  'precision',
] as const;

function parseSemver(ver: string): readonly [number, number, number] {
  const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(ver.trim());
  if (!match) {
    throw new FastAppliedChemistryError(
      'PARSE_ERROR',
      'requireVersion',
      `Phiên bản semver không hợp lệ: "${ver}".`,
      { field: 'minVersion', expected: 'MAJOR.MINOR.PATCH', received: ver }
    );
  }
  return [Number(match[1]), Number(match[2]), Number(match[3])];
}

export function requireVersion(minVersion: string): true {
  const [reqMaj, reqMin, reqPatch] = parseSemver(minVersion);
  const [curMaj, curMin, curPatch] = parseSemver(VERSION);
  const ok =
    curMaj > reqMaj ||
    (curMaj === reqMaj && curMin > reqMin) ||
    (curMaj === reqMaj && curMin === reqMin && curPatch >= reqPatch);
  if (!ok) {
    throw new FastAppliedChemistryError(
      'INVALID_OPTION',
      'requireVersion',
      `Yêu cầu fastappliedchemistry >= ${minVersion}, nhưng phiên bản hiện tại là ${VERSION}.`,
      { expected: `>= ${minVersion}`, received: VERSION }
    );
  }
  return true;
}

export function configureGlobal(options: GlobalSetupOptions): InternalGlobalSetup {
  const raw = assertPlainObject(options, 'configureGlobal', 'options');
  rejectUnknownKeys(raw, ALLOWED_SETUP_KEYS, 'configureGlobal');

  const locale =
    options.locale !== undefined
      ? (() => {
          if (options.locale !== 'vi' && options.locale !== 'en') {
            throw new FastAppliedChemistryError(
              'INVALID_OPTION',
              'configureGlobal',
              'locale phải là "vi" hoặc "en".',
              { field: 'locale', received: options.locale }
            );
          }
          return options.locale;
        })()
      : currentSetup.locale;

  const theme =
    options.theme !== undefined
      ? (() => {
          if (!isThemeId(options.theme)) {
            throw new FastAppliedChemistryError(
              'INVALID_OPTION',
              'configureGlobal',
              `ThemeId không hợp lệ: "${String(options.theme)}".`,
              { field: 'theme', received: options.theme }
            );
          }
          return options.theme;
        })()
      : currentSetup.theme;

  const tolerance =
    options.tolerance !== undefined
      ? validatePositive(options.tolerance, 'configureGlobal', 'tolerance')
      : currentSetup.tolerance;

  const seed =
    options.seed !== undefined
      ? options.seed === null
        ? null
        : validateRange(options.seed, 0, 2147483647, 'configureGlobal', 'seed')
      : currentSetup.seed;

  const angleUnit =
    options.angleUnit !== undefined
      ? (() => {
          if (options.angleUnit !== 'deg' && options.angleUnit !== 'rad') {
            throw new FastAppliedChemistryError(
              'INVALID_OPTION',
              'configureGlobal',
              'angleUnit phải là "deg" hoặc "rad".',
              { field: 'angleUnit', received: options.angleUnit }
            );
          }
          return options.angleUnit;
        })()
      : currentSetup.angleUnit;

  const precision =
    options.precision !== undefined
      ? Math.round(validateRange(options.precision, 0, 12, 'configureGlobal', 'precision'))
      : currentSetup.precision;

  currentSetup = deepFreeze({
    locale,
    theme,
    tolerance,
    seed,
    angleUnit,
    precision,
  });

  return currentSetup;
}

export function getGlobalSetup(): InternalGlobalSetup {
  return currentSetup;
}
