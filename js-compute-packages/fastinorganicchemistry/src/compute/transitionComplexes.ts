import { TRANSITION_METALS_3D } from '../core/data.js';
import { createCoordinationComplex } from '../core/factories.js';
import { FastInorganicChemistryError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import {
  assertKind,
  assertPlainObject,
  rejectUnknownKeys,
  roundTo,
  validateNonEmptyString,
  validatePositive,
} from '../internal/validation/index.js';
import type { CoordinationComplex, Payload, TransitionMetalRecord } from '../types/index.js';

export type TransitionMetalAnalysis = Payload<
  'TransitionMetalAnalysis',
  {
    readonly record: TransitionMetalRecord;
    readonly unpairedElectronsNeutral: number;
    readonly isTrueTransitionElement: boolean;
    readonly characteristicNoteVi: string;
  }
>;

export function analyzeTransitionMetal(symbolOrZ: string | number): TransitionMetalAnalysis {
  const op = 'analyzeTransitionMetal';
  const match =
    typeof symbolOrZ === 'number'
      ? TRANSITION_METALS_3D.find((m) => m.atomicNumber === symbolOrZ)
      : TRANSITION_METALS_3D.find(
          (m) =>
            m.symbol.toLowerCase() ===
            validateNonEmptyString(symbolOrZ, op, 'symbolOrZ').toLowerCase(),
        );

  if (!match) {
    throw new FastInorganicChemistryError(
      'NOT_FOUND',
      op,
      `First-row transition metal "${String(symbolOrZ)}" not found (expected Sc..Zn or Z = 21..30).`,
      { field: 'symbolOrZ', received: symbolOrZ },
    );
  }

  const dUnpaired = match.dElectrons <= 5 ? match.dElectrons : 10 - match.dElectrons;
  const sUnpaired = match.isException ? 1 : 0;
  const unpaired = dUnpaired + sUnpaired;

  let note = `${match.symbol} (Z=${match.atomicNumber}): cấu hình ${match.shortConfig}, có ${match.oxidationStates.length} trạng thái oxi hóa phổ biến (${match.oxidationStates.map((s) => `+${s}`).join(', ')}).`;
  if (match.isException) {
    note += ` Ngoại lệ điền electron (bán bão hòa 3d5 ở Cr hoặc bão hòa 3d10 ở Cu) giúp phân lớp 3d bền vững hơn.`;
  }
  if (match.symbol === 'Zn') {
    note += ' Lưu ý: Zn có phân lớp 3d10 bão hòa trong cả nguyên tử lẫn ion Zn2+ nên dung dịch không màu và chỉ có số oxi hóa +2.';
  }

  return deepFreeze({
    kind: 'TransitionMetalAnalysis',
    record: match,
    unpairedElectronsNeutral: unpaired,
    isTrueTransitionElement: match.symbol !== 'Zn',
    characteristicNoteVi: note,
  });
}

export interface PermanganateTitrationInput {
  readonly fe2VolumeMl: number;
  readonly kmno4Molarity: number;
  readonly kmno4VolumeMl: number;
}

export type PermanganateTitrationResult = Payload<
  'PermanganateTitrationResult',
  {
    readonly ionicEquation: '5Fe2+ + MnO4- + 8H+ → 5Fe3+ + Mn2+ + 4H2O';
    readonly kmno4Moles: number;
    readonly fe2Moles: number;
    readonly fe2Molarity: number;
    readonly feSO4MassGramsInSample: number;
    readonly hPlusMinimumMoles: number;
    readonly endpointIndicatorVi: string;
  }
>;

export function solvePermanganateTitration(
  input: PermanganateTitrationInput,
): PermanganateTitrationResult {
  const op = 'solvePermanganateTitration';
  const obj = assertPlainObject(input, op, 'input');
  rejectUnknownKeys(obj, ['fe2VolumeMl', 'kmno4Molarity', 'kmno4VolumeMl'], op);

  const vFe = validatePositive(input.fe2VolumeMl, op, 'fe2VolumeMl');
  const cMn = validatePositive(input.kmno4Molarity, op, 'kmno4Molarity');
  const vMn = validatePositive(input.kmno4VolumeMl, op, 'kmno4VolumeMl');

  const nKMnO4 = cMn * (vMn / 1000);
  const nFe2 = 5 * nKMnO4;
  const cFe2 = nFe2 / (vFe / 1000);
  const massFeSO4 = nFe2 * 151.908;
  const nHPlus = 8 * nKMnO4;

  return deepFreeze({
    kind: 'PermanganateTitrationResult',
    ionicEquation: '5Fe2+ + MnO4- + 8H+ → 5Fe3+ + Mn2+ + 4H2O',
    kmno4Moles: roundTo(nKMnO4, 6),
    fe2Moles: roundTo(nFe2, 6),
    fe2Molarity: roundTo(cFe2, 5),
    feSO4MassGramsInSample: roundTo(massFeSO4, 5),
    hPlusMinimumMoles: roundTo(nHPlus, 6),
    endpointIndicatorVi:
      'KMnO4 tự chỉ thị: điểm tương đương nhận biết khi dung dịch xuất hiện màu hồng nhạt bền trong ~20–30 giây (dư 1 giọt MnO4-). Dùng H2SO4 loãng tạo môi trường acid (không dùng HCl vì Cl- bị oxi hóa thành Cl2).',
  });
}

export type CoordinationComplexAnalysis = Payload<
  'CoordinationComplexAnalysis',
  {
    readonly formula: string;
    readonly centralAtom: string;
    readonly centralOxidationState: number;
    readonly coordinationNumber: 2 | 4 | 6;
    readonly geometry: CoordinationComplex['geometry'];
    readonly geometryVi: string;
    readonly bondAnglesDeg: readonly number[];
    readonly totalLigandCount: number;
    readonly ligandSummary: readonly string[];
    readonly netCharge: number;
    readonly colorVi: string;
  }
>;

export function analyzeCoordinationComplex(
  complex: CoordinationComplex,
): CoordinationComplexAnalysis {
  const op = 'analyzeCoordinationComplex';
  assertKind(complex, 'CoordinationComplex', op, 'complex');

  const geoMap: Record<CoordinationComplex['geometry'], { vi: string; angles: readonly number[] }> = {
    linear: { vi: 'Đường thẳng (Linear)', angles: [180] },
    tetrahedral: { vi: 'Tứ diện (Tetrahedral)', angles: [109.5] },
    'square-planar': { vi: 'Vuông phẳng (Square Planar)', angles: [90, 180] },
    octahedral: { vi: 'Bát diện (Octahedral)', angles: [90, 180] },
  };
  const g = geoMap[complex.geometry];

  return deepFreeze({
    kind: 'CoordinationComplexAnalysis',
    formula: complex.formula,
    centralAtom: complex.centralMetal,
    centralOxidationState: complex.oxidationState,
    coordinationNumber: complex.coordinationNumber,
    geometry: complex.geometry,
    geometryVi: g.vi,
    bondAnglesDeg: g.angles,
    totalLigandCount: complex.ligands.reduce((acc, l) => acc + l.count, 0),
    ligandSummary: complex.ligands.map((l) => `${l.count} × ${l.formula} (${l.name}, điện tích ${l.charge})`),
    netCharge: complex.netCharge,
    colorVi: complex.color,
  });
}

export type LigandSubstitutionPreset =
  | 'Cu_H2O_to_NH3'
  | 'Cu_H2O_to_Cl'
  | 'Co_H2O_to_Cl'
  | 'AgCl_to_NH3'
  | 'Fe_H2O_to_SCN';

export type LigandSubstitutionResult = Payload<
  'LigandSubstitutionResult',
  {
    readonly preset: LigandSubstitutionPreset;
    readonly reactantComplex: CoordinationComplex;
    readonly productComplex: CoordinationComplex;
    readonly incomingLigand: string;
    readonly equation: string;
    readonly colorShiftVi: string;
    readonly beforeHex: string;
    readonly afterHex: string;
  }
>;

export function predictLigandSubstitution(
  preset: LigandSubstitutionPreset,
): LigandSubstitutionResult {
  const op = 'predictLigandSubstitution';
  if (preset === 'Cu_H2O_to_NH3') {
    const before = createCoordinationComplex('CuAqua', {
      formula: '[Cu(H2O)6]2+',
      centralMetal: 'Cu',
      oxidationState: 2,
      ligands: [{ formula: 'H2O', count: 6 }],
      geometry: 'octahedral',
      color: 'Xanh lam nhạt',
      colorHex: '#0284C7',
    });
    const after = createCoordinationComplex('CuAmmine', {
      formula: '[Cu(NH3)4(H2O)2]2+',
      centralMetal: 'Cu',
      oxidationState: 2,
      ligands: [
        { formula: 'NH3', count: 4 },
        { formula: 'H2O', count: 2 },
      ],
      geometry: 'octahedral',
      color: 'Xanh thẫm (xanh lam đậm)',
      colorHex: '#1E3A8A',
    });
    return deepFreeze({
      kind: 'LigandSubstitutionResult',
      preset,
      reactantComplex: before,
      productComplex: after,
      incomingLigand: 'NH3',
      equation: '[Cu(H2O)6]2+ + 4NH3 ⇌ [Cu(NH3)4(H2O)2]2+ + 4H2O',
      colorShiftVi: 'Dung dịch chuyển từ màu xanh lam nhạt sang màu xanh thẫm đặc trưng.',
      beforeHex: '#0284C7',
      afterHex: '#1E3A8A',
    });
  }

  if (preset === 'Cu_H2O_to_Cl') {
    const before = createCoordinationComplex('CuAqua', {
      formula: '[Cu(H2O)6]2+',
      centralMetal: 'Cu',
      oxidationState: 2,
      ligands: [{ formula: 'H2O', count: 6 }],
      geometry: 'octahedral',
      color: 'Xanh lam',
      colorHex: '#0284C7',
    });
    const after = createCoordinationComplex('CuChloro', {
      formula: '[CuCl4]2-',
      centralMetal: 'Cu',
      oxidationState: 2,
      ligands: [{ formula: 'Cl-', count: 4 }],
      geometry: 'tetrahedral',
      color: 'Vàng lục / Vàng',
      colorHex: '#CA8A04',
    });
    return deepFreeze({
      kind: 'LigandSubstitutionResult',
      preset,
      reactantComplex: before,
      productComplex: after,
      incomingLigand: 'Cl- (HCl đặc)',
      equation: '[Cu(H2O)6]2+ + 4Cl- ⇌ [CuCl4]2- + 6H2O',
      colorShiftVi: 'Chuyển từ bát diện màu xanh lam sang tứ diện màu vàng (khi pha loãng trung gian có màu xanh lục).',
      beforeHex: '#0284C7',
      afterHex: '#CA8A04',
    });
  }

  if (preset === 'Co_H2O_to_Cl') {
    const before = createCoordinationComplex('CoAqua', {
      formula: '[Co(H2O)6]2+',
      centralMetal: 'Co',
      oxidationState: 2,
      ligands: [{ formula: 'H2O', count: 6 }],
      geometry: 'octahedral',
      color: 'Hồng phấn',
      colorHex: '#F472B6',
    });
    const after = createCoordinationComplex('CoChloro', {
      formula: '[CoCl4]2-',
      centralMetal: 'Co',
      oxidationState: 2,
      ligands: [{ formula: 'Cl-', count: 4 }],
      geometry: 'tetrahedral',
      color: 'Xanh lam đậm',
      colorHex: '#1D4ED8',
    });
    return deepFreeze({
      kind: 'LigandSubstitutionResult',
      preset,
      reactantComplex: before,
      productComplex: after,
      incomingLigand: 'Cl-',
      equation: '[Co(H2O)6]2+ + 4Cl- ⇌ [CoCl4]2- + 6H2O',
      colorShiftVi: 'Chuyển từ phức bát diện màu hồng sang phức tứ diện màu xanh lam đậm.',
      beforeHex: '#F472B6',
      afterHex: '#1D4ED8',
    });
  }

  if (preset === 'AgCl_to_NH3') {
    const before = createCoordinationComplex('AgAqua', {
      formula: '[Ag(H2O)2]+',
      centralMetal: 'Ag',
      oxidationState: 1,
      ligands: [{ formula: 'H2O', count: 2 }],
      geometry: 'linear',
      color: 'Kết tủa trắng AgCl',
      colorHex: '#E2E8F0',
    });
    const after = createCoordinationComplex('AgDiammine', {
      formula: '[Ag(NH3)2]+',
      centralMetal: 'Ag',
      oxidationState: 1,
      ligands: [{ formula: 'NH3', count: 2 }],
      geometry: 'linear',
      color: 'Dung dịch không màu trong suốt',
      colorHex: '#F8FAFC',
    });
    return deepFreeze({
      kind: 'LigandSubstitutionResult',
      preset,
      reactantComplex: before,
      productComplex: after,
      incomingLigand: 'NH3',
      equation: 'AgCl↓ + 2NH3 → [Ag(NH3)2]+ + Cl-',
      colorShiftVi: 'Kết tủa trắng AgCl tan hoàn toàn tạo dung dịch phức tuyến tính [Ag(NH3)2]+ không màu.',
      beforeHex: '#CBD5E1',
      afterHex: '#F8FAFC',
    });
  }

  if (preset === 'Fe_H2O_to_SCN') {
    const before = createCoordinationComplex('FeAqua', {
      formula: '[Fe(H2O)6]3+',
      centralMetal: 'Fe',
      oxidationState: 3,
      ligands: [{ formula: 'H2O', count: 6 }],
      geometry: 'octahedral',
      color: 'Vàng nhạt',
      colorHex: '#FDE047',
    });
    const after = createCoordinationComplex('FeThiocyanato', {
      formula: '[Fe(H2O)5(SCN)]2+',
      centralMetal: 'Fe',
      oxidationState: 3,
      ligands: [
        { formula: 'H2O', count: 5 },
        { formula: 'SCN-', name: 'thiocyanato', charge: -1, denticity: 1, count: 1 },
      ],
      geometry: 'octahedral',
      color: 'Đỏ máu đặc trưng',
      colorHex: '#B91C1C',
    });
    return deepFreeze({
      kind: 'LigandSubstitutionResult',
      preset,
      reactantComplex: before,
      productComplex: after,
      incomingLigand: 'SCN-',
      equation: '[Fe(H2O)6]3+ + SCN- ⇌ [Fe(H2O)5(SCN)]2+ + H2O',
      colorShiftVi: 'Dung dịch chuyển ngay sang màu đỏ máu rất nhạy dùng để nhận biết ion Fe3+.',
      beforeHex: '#FDE047',
      afterHex: '#B91C1C',
    });
  }

  throw new FastInorganicChemistryError('INVALID_OPTION', op, `Unknown ligand substitution preset "${String(preset)}".`);
}
