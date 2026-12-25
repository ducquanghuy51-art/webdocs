import { markCharges, markScripts } from '../shared/chem-notation.js';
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

/** Anion của các muối tan hay dùng làm dung dịch điện cực, kèm độ lớn điện tích. */
const ANIONS: Readonly<Record<string, number>> = { SO4: 2, Cl: 1, NO3: 1, ClO4: 1, CH3COO: 1 };

/** Điện cực không phải cặp ion–kim loại: dạng oxi hóa, dạng khử, E° và độ lệch cho phép giữa các bảng. */
const COUPLES: readonly (readonly [oxidised: string, reduced: string, volts: number, tolerance: number, otherTabulated?: number])[] = [
  // Các bảng ghi 1,33 V hoặc 1,36 V cho cặp này; nhận cả hai (chủ dự án duyệt).
  ['Cr2O7^{2−}', 'Cr^{3+}', 1.33, 0.02, 1.36],
  ['MnO4^{−}', 'Mn^{2+}', 1.51, 0.02],
  ['Fe^{3+}', 'Fe^{2+}', 0.77, 0.02],
  ['Sn^{4+}', 'Sn^{2+}', 0.15, 0.02],
  ['F2', 'F^{−}', 2.87, 0.02],
  ['Cl2', 'Cl^{−}', 1.36, 0.02],
  ['Br2', 'Br^{−}', 1.07, 0.03],
  ['I2', 'I^{−}', 0.54, 0.02],
  ['O2', 'H2O', 1.23, 0.02],
  ['O2', 'OH^{−}', 0.4, 0.02],
  ['H^{+}', 'H2', 0, 0.02],
];

/** Các bảng thế của kim loại lệch nhau tới vài phần trăm vôn. */
const METAL_TOLERANCE = 0.06;

/** Tên các chất trong nhãn, đã bỏ thể, nồng độ, áp suất; `Cu2+`, `Cu^2+`, `Cu²⁺` cho cùng một chuỗi. */
const speciesOf = (label: string): readonly string[] =>
  label
    .normalize('NFC')
    .split(/[|,]/)
    .map((part) => {
      const bare = part
        .replace(/\((?:r|s|l|k|g|aq|dd|[\d.,\s]*(?:M|bar|atm))\)/g, '')
        .replace(/(?:^|\s)\d+(?:[.,]\d+)?\s*(?:M|mol\/L|bar|atm)(?=\s|$)/g, ' ')
        .trim();
      return markScripts(markCharges(bare)).replace(/_\{(\d+)\}/g, '$1');
    })
    .filter(Boolean);

/** `CuSO4`, `Zn(NO3)2` là dung dịch của ion kim loại mang điện tích `charge`. */
function isSaltOf(species: string, metal: string, charge: number): boolean {
  const match = species.match(new RegExp(`^${metal}(\\d?)(?:\\((SO4|NO3|ClO4|CH3COO)\\)(\\d)|(SO4|NO3|ClO4|CH3COO)|Cl(\\d?))$`));
  if (!match) return false;
  const [, metals, grouped, groups, single, chlorides] = match;
  const anion = grouped ?? single ?? 'Cl';
  return (ANIONS[anion] * Number(groups ?? (anion === 'Cl' ? chlorides || 1 : 1))) / Number(metals || 1) === charge;
}

export interface StandardCouple {
  readonly volts: number;
  readonly tolerance: number;
  /** Giá trị khác mà bảng tra thông dụng ghi cho cùng cặp. */
  readonly otherTabulated?: number;
}

/** E° của điện cực ghi trong nhãn; `undefined` khi không nhận ra chắc chắn. */
export function standardCouple(label: string): StandardCouple | undefined {
  const species = speciesOf(label);
  const couple = COUPLES.find(([oxidised, reduced]) => species.includes(oxidised) && species.includes(reduced));
  if (couple) return { volts: couple[2], tolerance: couple[3], otherTabulated: couple[4] };
  const metal = species.find((name) => Object.hasOwn(STANDARD_POTENTIALS, name));
  if (!metal) return undefined;
  const [charge, volts] = STANDARD_POTENTIALS[metal];
  const ion = `${metal}^{${charge === 1 ? '' : charge}+}`;
  return species.every((name) => name === metal || name === ion || isSaltOf(name, metal, charge)) ? { volts, tolerance: METAL_TOLERANCE } : undefined;
}

export const standardPotential = (label: string): number | undefined => standardCouple(label)?.volts;

/** Suất điện động: số đã ghi, hoặc E° cực dương trừ E° cực âm. */
export function cellPotential({ cellPotentialV, anodePotentialV, cathodePotentialV }: ElectrochemicalCellData): number | undefined {
  if (cellPotentialV !== undefined) return cellPotentialV;
  return anodePotentialV === undefined || cathodePotentialV === undefined ? undefined : Number((cathodePotentialV - anodePotentialV).toFixed(4));
}
