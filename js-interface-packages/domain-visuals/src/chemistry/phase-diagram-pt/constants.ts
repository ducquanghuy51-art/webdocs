import { plainFormula } from './model.js';

/** Nhiệt độ (K) và áp suất (Pa). */
export interface Condition {
  readonly t?: number;
  readonly p?: number;
}

interface Substance {
  readonly triplePoint: Required<Condition>;
  readonly criticalPoint: Required<Condition>;
}

const at = (t: number, p: number) => ({ t, p });
/** Điểm ba và điểm tới hạn của các chất hay dùng trong bài học. */
const SUBSTANCES: Readonly<Record<string, Substance>> = {
  h2o: { triplePoint: at(273.16, 611.7), criticalPoint: at(647.1, 22.064e6) },
  co2: { triplePoint: at(216.59, 5.18e5), criticalPoint: at(304.13, 7.377e6) },
  n2: { triplePoint: at(63.15, 12.52e3), criticalPoint: at(126.19, 3.396e6) },
  o2: { triplePoint: at(54.36, 146.3), criticalPoint: at(154.58, 5.043e6) },
  nh3: { triplePoint: at(195.4, 6.06e3), criticalPoint: at(405.5, 11.33e6) },
};

export const knownSubstance = (substance: string | undefined): Substance | undefined => {
  if (!substance) return undefined;
  const name = plainFormula(substance).toLowerCase();
  const key = name === 'nước' ? 'h2o' : name;
  return Object.hasOwn(SUBSTANCES, key) ? SUBSTANCES[key] : undefined;
};

const PASCALS: Readonly<Record<string, number>> = { Pa: 1, kPa: 1e3, MPa: 1e6, GPa: 1e9, mbar: 100, bar: 1e5, atm: 101325, mmHg: 133.322, Torr: 133.322 };
const NUMBER = String.raw`(\d{1,3}(?:[ \u00a0]\d{3})+|\d+)(?:[.,](\d+))?`;
const valueOf = (whole: string, decimals: string | undefined) => Number(`${whole.replace(/\s/g, '')}.${decimals ?? 0}`);

/** Nhiệt độ, áp suất người soạn ghi trong nhãn, ví dụ "(0,01 °C; 611 Pa)". */
export function writtenCondition(label: string | undefined): Condition {
  if (!label) return {};
  const t = label.match(new RegExp(String.raw`([−-]\s*)?${NUMBER}\s*(°C|K)(?![A-Za-z])`));
  const p = label.match(new RegExp(String.raw`${NUMBER}\s*(kPa|MPa|GPa|Pa|mbar|bar|atm|mmHg|Torr)(?![A-Za-z])`));
  return {
    ...(t ? { t: (t[1] ? -1 : 1) * valueOf(t[2], t[3]) + (t[4] === '°C' ? 273.15 : 0) } : {}),
    ...(p ? { p: valueOf(p[1], p[2]) * PASCALS[p[3]] } : {}),
  };
}

/** Số trong sách được làm tròn: lệch 2 K hoặc 5% áp suất vẫn nhận. */
export const sameTemperature = (a: number, b: number) => Math.abs(a - b) <= 2;
export const samePressure = (a: number, b: number) => Math.abs(a - b) <= b * 0.05;
