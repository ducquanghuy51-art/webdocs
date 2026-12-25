import { FastNuclearQuantumError } from '../errors/index.js';
import { validateFinite } from '../internal/validation/index.js';
import type { ActivityUnit, EnergyUnit, LengthUnit, MassUnit, TimeUnit } from '../types/index.js';
import { PHYSICS_CONSTANTS } from './constants.js';

const ENERGY_TO_JOULE: Readonly<Record<EnergyUnit, number>> = {
  J: 1,
  eV: PHYSICS_CONSTANTS.e,
  keV: PHYSICS_CONSTANTS.e * 1e3,
  MeV: PHYSICS_CONSTANTS.e * 1e6,
  GeV: PHYSICS_CONSTANTS.e * 1e9,
};

const LENGTH_TO_METER: Readonly<Record<LengthUnit, number>> = {
  m: 1,
  um: 1e-6,
  nm: 1e-9,
  A: 1e-10,
  fm: 1e-15,
};

const ACTIVITY_TO_BQ: Readonly<Record<ActivityUnit, number>> = {
  Bq: 1,
  kBq: 1e3,
  MBq: 1e6,
  GBq: 1e9,
  Ci: PHYSICS_CONSTANTS.Ci_Bq,
  mCi: PHYSICS_CONSTANTS.Ci_Bq * 1e-3,
  uCi: PHYSICS_CONSTANTS.Ci_Bq * 1e-6,
};

const TIME_TO_SECOND: Readonly<Record<TimeUnit, number>> = {
  s: 1,
  min: 60,
  h: 3600,
  day: PHYSICS_CONSTANTS.day_s,
  year: PHYSICS_CONSTANTS.year_s,
};

const MASS_TO_KG: Readonly<Record<MassUnit, number>> = {
  kg: 1,
  u: PHYSICS_CONSTANTS.u,
  MeV_c2: PHYSICS_CONSTANTS.u / PHYSICS_CONSTANTS.u_MeV,
};

function getFactor<U extends string>(
  table: Readonly<Record<U, number>>,
  unit: U,
  operation: string,
  field: string,
): number {
  const factor = (table as Record<string, number | undefined>)[unit];
  if (factor === undefined) {
    throw new FastNuclearQuantumError(
      'INVALID_OPTION',
      operation,
      `Unsupported unit "${String(unit)}" for "${field}".`,
      { field, expected: Object.keys(table).join(', '), received: unit },
    );
  }
  return factor;
}

export function convertEnergy(value: number, from: EnergyUnit, to: EnergyUnit): number {
  const v = validateFinite(value, 'convertEnergy', 'value');
  const fFrom = getFactor(ENERGY_TO_JOULE, from, 'convertEnergy', 'from');
  const fTo = getFactor(ENERGY_TO_JOULE, to, 'convertEnergy', 'to');
  return (v * fFrom) / fTo;
}

export function convertLength(value: number, from: LengthUnit, to: LengthUnit): number {
  const v = validateFinite(value, 'convertLength', 'value');
  const fFrom = getFactor(LENGTH_TO_METER, from, 'convertLength', 'from');
  const fTo = getFactor(LENGTH_TO_METER, to, 'convertLength', 'to');
  return (v * fFrom) / fTo;
}

export function convertActivity(value: number, from: ActivityUnit, to: ActivityUnit): number {
  const v = validateFinite(value, 'convertActivity', 'value');
  const fFrom = getFactor(ACTIVITY_TO_BQ, from, 'convertActivity', 'from');
  const fTo = getFactor(ACTIVITY_TO_BQ, to, 'convertActivity', 'to');
  return (v * fFrom) / fTo;
}

export function convertTime(value: number, from: TimeUnit, to: TimeUnit): number {
  const v = validateFinite(value, 'convertTime', 'value');
  const fFrom = getFactor(TIME_TO_SECOND, from, 'convertTime', 'from');
  const fTo = getFactor(TIME_TO_SECOND, to, 'convertTime', 'to');
  return (v * fFrom) / fTo;
}

export function convertMass(value: number, from: MassUnit, to: MassUnit): number {
  const v = validateFinite(value, 'convertMass', 'value');
  const fFrom = getFactor(MASS_TO_KG, from, 'convertMass', 'from');
  const fTo = getFactor(MASS_TO_KG, to, 'convertMass', 'to');
  return (v * fFrom) / fTo;
}
