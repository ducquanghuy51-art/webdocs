import { FastElectromagneticsError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { validateFinite } from '../internal/validation/index.js';
import type { MathValue, PhysicalUnit, UnitConversionResult } from '../types/index.js';

/**
 * Standard SI Physical Constants for Electromagnetics (CODATA / THPT & University Physics).
 */
export const PHYSICAL_CONSTANTS = deepFreeze({
  /** Coulomb constant k = 1 / (4 * pi * epsilon0) in N·m^2/C^2 */
  k: 8.9875517923e9,
  /** Vacuum permittivity epsilon_0 in F/m (C^2/(N·m^2)) */
  epsilon0: 8.8541878128e-12,
  /** Vacuum permeability mu_0 in H/m (T·m/A) */
  mu0: 4 * Math.PI * 1e-7,
  /** Elementary charge e in C */
  e: 1.602176634e-19,
  /** Electron rest mass m_e in kg */
  m_e: 9.1093837015e-31,
  /** Proton rest mass m_p in kg */
  m_p: 1.67262192369e-27,
  /** Speed of light in vacuum c in m/s */
  c: 299792458,
  /** Planck constant h in J·s */
  h: 6.62607015e-34,
  /** Standard gravitational acceleration g in m/s^2 */
  g: 9.80665,
  /** Faraday constant F in C/mol */
  faraday: 96485.33212,
} as const);

interface UnitDefinition {
  readonly quantity: string;
  readonly toSiFactor: number;
}

const UNIT_TABLE: Readonly<Record<PhysicalUnit, UnitDefinition>> = {
  // Electric charge
  C: { quantity: 'charge', toSiFactor: 1 },
  mC: { quantity: 'charge', toSiFactor: 1e-3 },
  uC: { quantity: 'charge', toSiFactor: 1e-6 },
  nC: { quantity: 'charge', toSiFactor: 1e-9 },
  pC: { quantity: 'charge', toSiFactor: 1e-12 },

  // Electric field
  'V/m': { quantity: 'electric-field', toSiFactor: 1 },
  'kV/m': { quantity: 'electric-field', toSiFactor: 1e3 },
  'N/C': { quantity: 'electric-field', toSiFactor: 1 },

  // Voltage / Electric potential
  V: { quantity: 'voltage', toSiFactor: 1 },
  mV: { quantity: 'voltage', toSiFactor: 1e-3 },
  kV: { quantity: 'voltage', toSiFactor: 1e3 },

  // Capacitance
  F: { quantity: 'capacitance', toSiFactor: 1 },
  mF: { quantity: 'capacitance', toSiFactor: 1e-3 },
  uF: { quantity: 'capacitance', toSiFactor: 1e-6 },
  nF: { quantity: 'capacitance', toSiFactor: 1e-9 },
  pF: { quantity: 'capacitance', toSiFactor: 1e-12 },

  // Resistance
  Ohm: { quantity: 'resistance', toSiFactor: 1 },
  kOhm: { quantity: 'resistance', toSiFactor: 1e3 },
  MOhm: { quantity: 'resistance', toSiFactor: 1e6 },

  // Electric current
  A: { quantity: 'current', toSiFactor: 1 },
  mA: { quantity: 'current', toSiFactor: 1e-3 },
  uA: { quantity: 'current', toSiFactor: 1e-6 },

  // Magnetic flux density
  T: { quantity: 'magnetic-field', toSiFactor: 1 },
  mT: { quantity: 'magnetic-field', toSiFactor: 1e-3 },
  uT: { quantity: 'magnetic-field', toSiFactor: 1e-6 },
  G: { quantity: 'magnetic-field', toSiFactor: 1e-4 },

  // Magnetic flux
  Wb: { quantity: 'magnetic-flux', toSiFactor: 1 },
  mWb: { quantity: 'magnetic-flux', toSiFactor: 1e-3 },
  uWb: { quantity: 'magnetic-flux', toSiFactor: 1e-6 },

  // Inductance
  H: { quantity: 'inductance', toSiFactor: 1 },
  mH: { quantity: 'inductance', toSiFactor: 1e-3 },
  uH: { quantity: 'inductance', toSiFactor: 1e-6 },

  // Frequency
  Hz: { quantity: 'frequency', toSiFactor: 1 },
  kHz: { quantity: 'frequency', toSiFactor: 1e3 },
  MHz: { quantity: 'frequency', toSiFactor: 1e6 },
  GHz: { quantity: 'frequency', toSiFactor: 1e9 },

  // Length
  m: { quantity: 'length', toSiFactor: 1 },
  cm: { quantity: 'length', toSiFactor: 1e-2 },
  mm: { quantity: 'length', toSiFactor: 1e-3 },
  um: { quantity: 'length', toSiFactor: 1e-6 },
  nm: { quantity: 'length', toSiFactor: 1e-9 },
};

export function formatMathValue(value: number, unit: string, precision = 4, exact?: string): MathValue {
  if (!Number.isFinite(value)) {
    return deepFreeze({
      value: null,
      exact,
      display: `NaN ${unit}`.trim(),
    });
  }
  const abs = Math.abs(value);
  let numStr: string;
  if (abs === 0) {
    numStr = '0';
  } else if (abs >= 1e5 || abs < 1e-3) {
    numStr = value.toExponential(precision);
  } else {
    numStr = Number(value.toPrecision(precision + 1)).toString();
  }
  return deepFreeze({
    value,
    exact,
    display: unit.length > 0 ? `${numStr} ${unit}` : numStr,
  });
}

export function convertUnit(
  value: number,
  from: PhysicalUnit,
  to: PhysicalUnit,
): UnitConversionResult {
  const num = validateFinite(value, 'convertUnit', 'value');
  const fromDef = UNIT_TABLE[from];
  const toDef = UNIT_TABLE[to];

  if (fromDef === undefined) {
    throw new FastElectromagneticsError('INVALID_INPUT', 'convertUnit', `Unsupported source unit "${String(from)}".`, { from });
  }
  if (toDef === undefined) {
    throw new FastElectromagneticsError('INVALID_INPUT', 'convertUnit', `Unsupported target unit "${String(to)}".`, { to });
  }
  if (fromDef.quantity !== toDef.quantity) {
    throw new FastElectromagneticsError(
      'INVALID_INPUT',
      'convertUnit',
      `Incompatible unit conversion from "${from}" (${fromDef.quantity}) to "${to}" (${toDef.quantity}).`,
      { from, to, fromQuantity: fromDef.quantity, toQuantity: toDef.quantity },
    );
  }

  const siValue = num * fromDef.toSiFactor;
  const converted = siValue / toDef.toSiFactor;
  const formatted = formatMathValue(converted, to, 5);

  return deepFreeze({
    kind: 'unit-conversion',
    input: num,
    from,
    to,
    value: converted,
    quantity: fromDef.quantity,
    display: formatted.display,
  });
}
