import { FastOrganicChemistryError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertPlainObject, rejectUnknownKeys, validateRange } from '../internal/validation/index.js';
import { THEME_IDS } from '../themes/index.js';
import type { GlobalSetupOptions, GlobalSetupState, ThemeId } from '../types/index.js';

export const VERSION = '2.0.0' as const;
export const VERSION_DATE = '2026-12-12' as const;

let currentGlobalSetup: GlobalSetupState = deepFreeze({
  locale: 'vi',
  theme: 'sgk-vietnam',
  tolerance: 1e-6,
  seed: null,
  angleUnit: 'deg',
  precision: 4,
});

function parseSemver(version: string): readonly [number, number, number] {
  const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(version.trim());
  if (!match || !match[1] || !match[2] || !match[3]) {
    throw new FastOrganicChemistryError(
      'INVALID_INPUT',
      'requireVersion',
      `Invalid semver string "${version}". Expected "major.minor.patch".`,
    );
  }
  return [
    Number.parseInt(match[1], 10),
    Number.parseInt(match[2], 10),
    Number.parseInt(match[3], 10),
  ] as const;
}

export function requireVersion(minVersion: string): boolean {
  const [reqMaj, reqMin, reqPat] = parseSemver(minVersion);
  const [curMaj, curMin, curPat] = parseSemver(VERSION);
  const ok =
    curMaj > reqMaj ||
    (curMaj === reqMaj && curMin > reqMin) ||
    (curMaj === reqMaj && curMin === reqMin && curPat >= reqPat);

  if (!ok) {
    throw new FastOrganicChemistryError(
      'INVALID_OPTION',
      'requireVersion',
      `FastOrganicChemistry v${VERSION} does not satisfy required minimum v${minVersion}.`,
      { expected: `>= ${minVersion}`, received: VERSION },
    );
  }
  return true;
}

export function configureGlobal(options: GlobalSetupOptions): GlobalSetupState {
  assertPlainObject(options, 'configureGlobal', 'options');
  rejectUnknownKeys(
    options as Record<string, unknown>,
    ['locale', 'theme', 'tolerance', 'seed', 'angleUnit', 'precision'],
    'configureGlobal',
  );

  const locale = options.locale ?? currentGlobalSetup.locale;
  if (locale !== 'vi' && locale !== 'en') {
    throw new FastOrganicChemistryError('INVALID_OPTION', 'configureGlobal', `Unsupported locale "${String(locale)}".`);
  }

  const theme: ThemeId = options.theme ?? currentGlobalSetup.theme;
  if (!THEME_IDS.includes(theme)) {
    throw new FastOrganicChemistryError('INVALID_OPTION', 'configureGlobal', `Unsupported theme "${String(theme)}".`);
  }

  const tolerance =
    options.tolerance !== undefined
      ? validateRange(options.tolerance, 1e-12, 1e-1, 'configureGlobal', 'tolerance')
      : currentGlobalSetup.tolerance;

  const angleUnit = options.angleUnit ?? currentGlobalSetup.angleUnit;
  if (angleUnit !== 'deg' && angleUnit !== 'rad') {
    throw new FastOrganicChemistryError('INVALID_OPTION', 'configureGlobal', `Unsupported angleUnit "${String(angleUnit)}".`);
  }

  const precision =
    options.precision !== undefined
      ? Math.round(validateRange(options.precision, 0, 12, 'configureGlobal', 'precision'))
      : currentGlobalSetup.precision;

  const seed =
    options.seed !== undefined
      ? options.seed === null
        ? null
        : Math.trunc(validateRange(options.seed, 0, 2147483647, 'configureGlobal', 'seed'))
      : currentGlobalSetup.seed;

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

export function getGlobalSetup(): GlobalSetupState {
  return currentGlobalSetup;
}
