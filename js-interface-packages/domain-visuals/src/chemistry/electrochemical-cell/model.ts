import type { ElectrochemicalCellData } from './types.js';

/** Thế điện cực chuẩn ở 25 °C của các cặp Mⁿ⁺/M hay gặp, đơn vị V; cùng số liệu với fastgeneralchemistry. */
const STANDARD_POTENTIALS: Readonly<Record<string, readonly [charge: number, volts: number]>> = {
  Li: [1, -3.04],
  K: [1, -2.93],
  Ca: [2, -2.87],
  Na: [1, -2.71],
  Mg: [2, -2.37],
  Al: [3, -1.66],
  Mn: [2, -1.18],
  Zn: [2, -0.76],
  Cr: [3, -0.74],
  Fe: [2, -0.44],
  Co: [2, -0.28],
  Ni: [2, -0.26],
  Sn: [2, -0.14],
  Pb: [2, -0.13],
  Cu: [2, 0.34],
  Ag: [1, 0.8],
  Au: [3, 1.5],
};

/** E° của điện cực kim loại ghi trong nhãn; `undefined` với điện cực khí, điện cực trơ hoặc cặp ion khác. */
export function standardPotential(label: string): number | undefined {
  const [metal, ...ions] = label
    .normalize('NFC')
    .split('|')
    .map((part) => part.trim().replace(/\((?:r|s|aq|dd)\)/g, ''))
    .sort((a, b) => Number(/[⁺+]/.test(a)) - Number(/[⁺+]/.test(b)));
  const entry = Object.hasOwn(STANDARD_POTENTIALS, metal) ? STANDARD_POTENTIALS[metal] : undefined;
  if (!entry) return undefined;
  const [charge, volts] = entry;
  const expected = `${metal}${['⁺', '²⁺', '³⁺'][charge - 1]}`;
  return ions.every((ion) => ion.replace(/\s*\(.*\)$/, '') === expected) ? volts : undefined;
}

/** Suất điện động: số đã ghi, hoặc E° cực dương trừ E° cực âm. */
export function cellPotential({ cellPotentialV, anodePotentialV, cathodePotentialV }: ElectrochemicalCellData): number | undefined {
  if (cellPotentialV !== undefined) return cellPotentialV;
  return anodePotentialV === undefined || cathodePotentialV === undefined ? undefined : Number((cathodePotentialV - anodePotentialV).toFixed(4));
}
