import { METALS_DATABASE } from '../core/data.js';
import { FastInorganicChemistryError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import {
  assertKind,
  assertPlainObject,
  rejectUnknownKeys,
  roundTo,
  validateNonEmptyString,
  validateNonNegative,
  validatePositive,
} from '../internal/validation/index.js';
import type { AlloySpec, CrystalLatticeType, MetalSample, Payload } from '../types/index.js';

export type CrystalLatticeAnalysis = Payload<
  'CrystalLatticeAnalysis',
  {
    readonly lattice: CrystalLatticeType;
    readonly nameVi: string;
    readonly atomsPerUnitCell: number;
    readonly coordinationNumber: number;
    readonly packingEfficiencyPercent: number;
    readonly voidPercent: number;
    readonly edgeToRadiusRelation: string;
    readonly exampleMetals: readonly string[];
    readonly metallicBondNoteVi: string;
  }
>;

export function analyzeCrystalLattice(lattice: CrystalLatticeType): CrystalLatticeAnalysis {
  const op = 'analyzeCrystalLattice';
  const map: Record<CrystalLatticeType, Omit<CrystalLatticeAnalysis, 'kind' | 'lattice'>> = {
    BCC: {
      nameVi: 'Lập phương tâm khối (LPTK – Body-Centered Cubic)',
      atomsPerUnitCell: 2,
      coordinationNumber: 8,
      packingEfficiencyPercent: 68.02,
      voidPercent: 31.98,
      edgeToRadiusRelation: 'a = 4r / √3',
      exampleMetals: ['Li', 'Na', 'K', 'Ba', 'Cr', 'Fe (α-Fe)'],
      metallicBondNoteVi: 'Độ đặc khít 68%, mật độ nguyên tử thấp hơn LPTD; các ion dương đặt tại 8 đỉnh và 1 tâm khối.',
    },
    FCC: {
      nameVi: 'Lập phương tâm diện (LPTD – Face-Centered Cubic)',
      atomsPerUnitCell: 4,
      coordinationNumber: 12,
      packingEfficiencyPercent: 74.05,
      voidPercent: 25.95,
      edgeToRadiusRelation: 'a = 2√2 · r',
      exampleMetals: ['Al', 'Ca', 'Cu', 'Ag', 'Au', 'Ni', 'Pb'],
      metallicBondNoteVi: 'Độ đặc khít cực đại 74%, nhiều hệ mặt trượt nên kim loại rất dẻo (Au, Ag, Cu, Al).',
    },
    HCP: {
      nameVi: 'Lục phương chặt khít (Hexagonal Close-Packed)',
      atomsPerUnitCell: 6,
      coordinationNumber: 12,
      packingEfficiencyPercent: 74.05,
      voidPercent: 25.95,
      edgeToRadiusRelation: 'a = 2r, c ≈ 1.633a',
      exampleMetals: ['Be', 'Mg', 'Zn', 'Ti'],
      metallicBondNoteVi: 'Độ đặc khít cực đại 74% theo xếp lớp ABAB..., ít mặt trượt hơn FCC nên kém dẻo hơn ở nhiệt độ thường.',
    },
  };

  const spec = map[lattice];
  if (!spec) {
    throw new FastInorganicChemistryError(
      'INVALID_OPTION',
      op,
      `Unknown crystal lattice "${String(lattice)}". Expected BCC, FCC, or HCP.`,
      { field: 'lattice', received: lattice },
    );
  }

  return deepFreeze({
    kind: 'CrystalLatticeAnalysis',
    lattice,
    ...spec,
  });
}

export type AcidKind = 'HCl' | 'H2SO4_dilute' | 'HNO3_dilute_NO' | 'HNO3_conc_NO2' | 'H2SO4_conc_SO2';

export type MetalAcidReactionResult = Payload<
  'MetalAcidReactionResult',
  {
    readonly metal: string;
    readonly acid: AcidKind;
    readonly reacts: boolean;
    readonly electronsTransferredMol: number;
    readonly gasFormula: string | null;
    readonly gasMoles: number;
    readonly gasVolumeLitersAt25C: number;
    readonly saltMassGrams: number;
    readonly equation: string;
  }
>;

export function solveMetalAcidReaction(
  sample: MetalSample,
  acid: AcidKind,
): MetalAcidReactionResult {
  const op = 'solveMetalAcidReaction';
  assertKind(sample, 'MetalSample', op, 'sample');
  const db = METALS_DATABASE[sample.symbol];
  if (!db) {
    throw new FastInorganicChemistryError('NOT_FOUND', op, `Metal "${sample.symbol}" missing from DB.`);
  }

  const MOLAR_VOLUME_25C_1BAR = 24.79;

  if (acid === 'HCl' || acid === 'H2SO4_dilute') {
    if (db.standardPotentialV >= 0) {
      return deepFreeze({
        kind: 'MetalAcidReactionResult',
        metal: sample.symbol,
        acid,
        reacts: false,
        electronsTransferredMol: 0,
        gasFormula: null,
        gasMoles: 0,
        gasVolumeLitersAt25C: 0,
        saltMassGrams: 0,
        equation: `${sample.symbol} + ${acid === 'HCl' ? 'HCl' : 'H2SO4 (loãng)'} → Không phản ứng`,
      });
    }
    const nE = sample.moles * db.valence;
    const nH2 = nE / 2;
    const saltMass =
      acid === 'HCl'
        ? sample.massGrams + nE * 35.45
        : sample.massGrams + (nE / 2) * 96.06;
    return deepFreeze({
      kind: 'MetalAcidReactionResult',
      metal: sample.symbol,
      acid,
      reacts: true,
      electronsTransferredMol: roundTo(nE, 6),
      gasFormula: 'H2',
      gasMoles: roundTo(nH2, 6),
      gasVolumeLitersAt25C: roundTo(nH2 * MOLAR_VOLUME_25C_1BAR, 4),
      saltMassGrams: roundTo(saltMass, 4),
      equation:
        acid === 'HCl'
          ? `${sample.symbol} + ${db.valence}HCl → ${sample.symbol}Cl${db.valence > 1 ? db.valence : ''} + ${db.valence / 2}H2↑`
          : `2${sample.symbol} + ${db.valence}H2SO4 → ${sample.symbol}2(SO4)${db.valence} + ${db.valence}H2↑`,
    });
  }

  if (sample.symbol === 'Au' || sample.symbol === 'Pt') {
    return deepFreeze({
      kind: 'MetalAcidReactionResult',
      metal: sample.symbol,
      acid,
      reacts: false,
      electronsTransferredMol: 0,
      gasFormula: null,
      gasMoles: 0,
      gasVolumeLitersAt25C: 0,
      saltMassGrams: 0,
      equation: `${sample.symbol} + ${acid} → Không phản ứng`,
    });
  }

  const nE = sample.moles * db.maxAcidValence;
  const gasSpec: Record<'HNO3_dilute_NO' | 'HNO3_conc_NO2' | 'H2SO4_conc_SO2', { gas: string; ePerGas: number; anionMassPerE: number }> = {
    HNO3_dilute_NO: { gas: 'NO', ePerGas: 3, anionMassPerE: 62.004 },
    HNO3_conc_NO2: { gas: 'NO2', ePerGas: 1, anionMassPerE: 62.004 },
    H2SO4_conc_SO2: { gas: 'SO2', ePerGas: 2, anionMassPerE: 96.06 / 2 },
  };
  const gs = gasSpec[acid];
  const nGas = nE / gs.ePerGas;
  const saltMass = sample.massGrams + nE * gs.anionMassPerE;

  return deepFreeze({
    kind: 'MetalAcidReactionResult',
    metal: sample.symbol,
    acid,
    reacts: true,
    electronsTransferredMol: roundTo(nE, 6),
    gasFormula: gs.gas,
    gasMoles: roundTo(nGas, 6),
    gasVolumeLitersAt25C: roundTo(nGas * MOLAR_VOLUME_25C_1BAR, 4),
    saltMassGrams: roundTo(saltMass, 4),
    equation: `${sample.symbol} + ${acid} → Muối ${sample.symbol}(+${db.maxAcidValence}) + ${gs.gas}↑ + H2O`,
  });
}

export interface MetalSaltDisplacementInput {
  readonly stripMetal: string;
  readonly stripInitialMassGrams: number;
  readonly saltCationMetal: string;
  readonly saltMoles: number;
}

export type MetalSaltDisplacementResult = Payload<
  'MetalSaltDisplacementResult',
  {
    readonly reacts: boolean;
    readonly reactedStripMoles: number;
    readonly depositedMetalMoles: number;
    readonly massChangeGrams: number;
    readonly finalStripMassGrams: number;
    readonly directionVi: string;
    readonly equation: string;
  }
>;

export function solveMetalSaltDisplacement(
  input: MetalSaltDisplacementInput,
): MetalSaltDisplacementResult {
  const op = 'solveMetalSaltDisplacement';
  const obj = assertPlainObject(input, op, 'input');
  rejectUnknownKeys(
    obj,
    ['stripMetal', 'stripInitialMassGrams', 'saltCationMetal', 'saltMoles'],
    op,
  );

  const m1Sym = validateNonEmptyString(input.stripMetal, op, 'stripMetal');
  const m2Sym = validateNonEmptyString(input.saltCationMetal, op, 'saltCationMetal');
  const initialMass = validatePositive(input.stripInitialMassGrams, op, 'stripInitialMassGrams');
  const saltMoles = validatePositive(input.saltMoles, op, 'saltMoles');

  const m1 = METALS_DATABASE[m1Sym];
  const m2 = METALS_DATABASE[m2Sym];
  if (!m1 || !m2) {
    throw new FastInorganicChemistryError('NOT_FOUND', op, `Metal "${m1Sym}" or "${m2Sym}" not found.`);
  }

  if (m1.reactsWithColdWater) {
    return deepFreeze({
      kind: 'MetalSaltDisplacementResult',
      reacts: false,
      reactedStripMoles: 0,
      depositedMetalMoles: 0,
      massChangeGrams: 0,
      finalStripMassGrams: initialMass,
      directionVi: `${m1.symbol} phản ứng với nước trước tạo dung dịch kiềm và H2, không đẩy trực tiếp kim loại bám lên thanh.`,
      equation: `${m1.symbol} + H2O → Kiềm + H2↑ (sau đó tạo kết tủa hydroxide)`,
    });
  }

  if (m1.standardPotentialV >= m2.standardPotentialV) {
    return deepFreeze({
      kind: 'MetalSaltDisplacementResult',
      reacts: false,
      reactedStripMoles: 0,
      depositedMetalMoles: 0,
      massChangeGrams: 0,
      finalStripMassGrams: initialMass,
      directionVi: `Không xảy ra phản ứng vì E°(${m1.symbol}) = ${m1.standardPotentialV} V ≥ E°(${m2.symbol}) = ${m2.standardPotentialV} V.`,
      equation: `${m1.symbol} + ${m2.symbol}^${m2.valence}+ → Không phản ứng`,
    });
  }

  const stripTotalMoles = initialMass / m1.atomicMass;
  const maxEFromStrip = stripTotalMoles * m1.valence;
  const maxEFromSalt = saltMoles * m2.valence;
  const transferredE = Math.min(maxEFromStrip, maxEFromSalt);

  const reactedStripMoles = transferredE / m1.valence;
  const depositedMoles = transferredE / m2.valence;
  const deltaM = depositedMoles * m2.atomicMass - reactedStripMoles * m1.atomicMass;
  const finalMass = initialMass + deltaM;

  return deepFreeze({
    kind: 'MetalSaltDisplacementResult',
    reacts: true,
    reactedStripMoles: roundTo(reactedStripMoles, 6),
    depositedMetalMoles: roundTo(depositedMoles, 6),
    massChangeGrams: roundTo(deltaM, 4),
    finalStripMassGrams: roundTo(finalMass, 4),
    directionVi:
      deltaM > 0
        ? `Khối lượng thanh ${m1.symbol} tăng ${roundTo(deltaM, 4)} g.`
        : deltaM < 0
          ? `Khối lượng thanh ${m1.symbol} giảm ${roundTo(Math.abs(deltaM), 4)} g.`
          : 'Khối lượng thanh kim loại không đổi.',
    equation: `${m2.valence}${m1.symbol} + ${m1.valence}${m2.symbol}^${m2.valence}+ → ${m2.valence}${m1.symbol}^${m1.valence}+ + ${m1.valence}${m2.symbol}↓`,
  });
}

export interface ElectronConservationInput {
  readonly metals: readonly { readonly symbol: string; readonly moles: number; readonly finalValence?: number | undefined }[];
  readonly oxygenMolesInOxide?: number | undefined;
  readonly reductionProduct: 'NO' | 'NO2' | 'N2O' | 'N2' | 'SO2' | 'H2';
}

export type ElectronConservationResult = Payload<
  'ElectronConservationResult',
  {
    readonly totalElectronsLostMol: number;
    readonly electronsAcceptedByOxygenMol: number;
    readonly netElectronsForAcidMol: number;
    readonly gasProduct: string;
    readonly gasMoles: number;
    readonly gasVolumeLitersAt25C: number;
    readonly equationSummaryVi: string;
  }
>;

export function solveElectronConservation(
  input: ElectronConservationInput,
): ElectronConservationResult {
  const op = 'solveElectronConservation';
  const obj = assertPlainObject(input, op, 'input');
  rejectUnknownKeys(obj, ['metals', 'oxygenMolesInOxide', 'reductionProduct'], op);

  if (!Array.isArray(input.metals) || input.metals.length === 0) {
    throw new FastInorganicChemistryError('INVALID_INPUT', op, 'Provide at least one metal in mixture.');
  }

  let eLost = 0;
  for (let i = 0; i < input.metals.length; i += 1) {
    const item = input.metals[i]!;
    const db = METALS_DATABASE[item.symbol];
    if (!db) {
      throw new FastInorganicChemistryError('NOT_FOUND', op, `Unknown metal "${item.symbol}".`);
    }
    const n = validatePositive(item.moles, op, `metals[${i}].moles`);
    const val = item.finalValence ?? (input.reductionProduct === 'H2' ? db.valence : db.maxAcidValence);
    eLost += n * val;
  }

  const oMoles = input.oxygenMolesInOxide !== undefined
    ? validateNonNegative(input.oxygenMolesInOxide, op, 'oxygenMolesInOxide')
    : 0;
  const eOxygen = oMoles * 2;
  const netE = eLost - eOxygen;
  if (netE < 0) {
    throw new FastInorganicChemistryError(
      'COMPUTATION_FAILED',
      op,
      'Oxygen electrons exceed total metal electrons lost (mixture already over-oxidized).',
      { eLost, eOxygen },
    );
  }

  const ePerMolMap: Record<ElectronConservationInput['reductionProduct'], number> = {
    NO: 3,
    NO2: 1,
    N2O: 8,
    N2: 10,
    SO2: 2,
    H2: 2,
  };
  const ePerGas = ePerMolMap[input.reductionProduct];
  const gasMoles = netE / ePerGas;

  return deepFreeze({
    kind: 'ElectronConservationResult',
    totalElectronsLostMol: roundTo(eLost, 6),
    electronsAcceptedByOxygenMol: roundTo(eOxygen, 6),
    netElectronsForAcidMol: roundTo(netE, 6),
    gasProduct: input.reductionProduct,
    gasMoles: roundTo(gasMoles, 6),
    gasVolumeLitersAt25C: roundTo(gasMoles * 24.79, 4),
    equationSummaryVi: `Bảo toàn e: n_e(nhường) = ${roundTo(eLost, 4)} = 2·n_O (${roundTo(eOxygen, 4)}) + ${ePerGas}·n(${input.reductionProduct}) ⇒ n(${input.reductionProduct}) = ${roundTo(gasMoles, 4)} mol.`,
  });
}

export type MetalExtractionRecommendation = Payload<
  'MetalExtractionRecommendation',
  {
    readonly metal: string;
    readonly method: 'molten-electrolysis' | 'pyrometallurgy' | 'hydrometallurgy' | 'aqueous-electrolysis';
    readonly methodNameVi: string;
    readonly oreOrFeedstock: string;
    readonly representativeEquation: string;
    readonly rationaleVi: string;
  }
>;

export function recommendMetalExtraction(metalSymbol: string): MetalExtractionRecommendation {
  const op = 'recommendMetalExtraction';
  const clean = validateNonEmptyString(metalSymbol, op, 'metalSymbol');
  const db = METALS_DATABASE[clean];
  if (!db) {
    throw new FastInorganicChemistryError('NOT_FOUND', op, `Unknown metal "${clean}".`);
  }

  if (db.extractionMethod === 'molten-electrolysis') {
    const eq =
      clean === 'Al'
        ? '2Al2O3 (nóng chảy, criolit Na3AlF6) → 4Al + 3O2↑'
        : `2${clean}Cl${db.valence > 1 ? db.valence : ''} (nóng chảy) → 2${clean} + ${db.valence}Cl2↑`;
    return deepFreeze({
      kind: 'MetalExtractionRecommendation',
      metal: clean,
      method: 'molten-electrolysis',
      methodNameVi: 'Điện phân nóng chảy',
      oreOrFeedstock: clean === 'Al' ? 'Quặng boxit (Al2O3·2H2O) + criolit' : `Muối halide nóng chảy (${clean}Cl${db.valence > 1 ? db.valence : ''})`,
      representativeEquation: eq,
      rationaleVi: `${clean} là kim loại hoạt động mạnh (E° = ${db.standardPotentialV} V), chỉ tách được bằng điện phân nóng chảy.`,
    });
  }

  if (db.extractionMethod === 'pyrometallurgy') {
    return deepFreeze({
      kind: 'MetalExtractionRecommendation',
      metal: clean,
      method: 'pyrometallurgy',
      methodNameVi: 'Nhiệt luyện (khử oxide ở nhiệt độ cao)',
      oreOrFeedstock: clean === 'Fe' ? 'Quặng hematit (Fe2O3) / manhetit (Fe3O4)' : `Oxide kim loại sau khi đốt quặng sulfide`,
      representativeEquation:
        clean === 'Fe'
          ? 'Fe2O3 + 3CO → 2Fe + 3CO2 (lò cao)'
          : `${clean}O + C/CO → ${clean} + CO/CO2 (t°)`,
      rationaleVi: `${clean} là kim loại hoạt động trung bình (sau Al), khử oxide bằng C, CO, H2 hoặc Al ở nhiệt độ cao.`,
    });
  }

  if (db.extractionMethod === 'aqueous-electrolysis') {
    return deepFreeze({
      kind: 'MetalExtractionRecommendation',
      metal: clean,
      method: 'aqueous-electrolysis',
      methodNameVi: 'Điện phân dung dịch / Thủy luyện',
      oreOrFeedstock: 'Quặng chalcopyrit (CuFeS2) → dung dịch CuSO4',
      representativeEquation: '2CuSO4 + 2H2O → 2Cu + 2H2SO4 + O2↑ (đpdd)',
      rationaleVi: `${clean} đứng sau H (E° = +${db.standardPotentialV} V), tinh luyện đạt độ tinh khiết cao bằng điện phân dung dịch hoặc đẩy bằng Fe.`,
    });
  }

  return deepFreeze({
    kind: 'MetalExtractionRecommendation',
    metal: clean,
    method: 'hydrometallurgy',
    methodNameVi: 'Thủy luyện (hòa tan chọn lọc + khử bằng Zn)',
    oreOrFeedstock: `Quặng tự sinh ${clean} hòa tan bằng dung dịch NaCN/O2`,
    representativeEquation: `2[${clean}(CN)2]- + Zn → [Zn(CN)4]2- + 2${clean}↓`,
    rationaleVi: `${clean} là kim loại quý kém hoạt động (E° = +${db.standardPotentialV} V), tách hiệu quả bằng phương pháp thủy luyện.`,
  });
}

export type AlloyAnalysisResult = Payload<
  'AlloyAnalysisResult',
  {
    readonly alloyName: string;
    readonly classificationVi: string;
    readonly baseMetal: string;
    readonly carbonPercent: number | null;
    readonly keyAdvantagesVi: readonly string[];
  }
>;

export function analyzeAlloy(alloy: AlloySpec): AlloyAnalysisResult {
  const op = 'analyzeAlloy';
  assertKind(alloy, 'AlloySpec', op, 'alloy');
  const sorted = [...alloy.components].sort((a, b) => b.massPercent - a.massPercent);
  const baseMetal = sorted[0]?.symbol ?? 'Unknown';
  const cPct = alloy.carbonPercent ?? null;

  let classificationVi = 'Hợp kim kỹ thuật';
  if (baseMetal === 'Fe' && cPct !== null) {
    if (cPct >= 2 && cPct <= 5) {
      classificationVi = 'Gang (hợp kim Fe–C chứa 2% – 5% C, cứng và giòn)';
    } else if (cPct < 2) {
      const hasCrNi = alloy.components.some((c) => c.symbol === 'Cr' || c.symbol === 'Ni');
      classificationVi = hasCrNi
        ? 'Thép không gỉ (Inox – hợp kim Fe–C–Cr–Ni chống ăn mòn)'
        : 'Thép carbon (hợp kim Fe–C chứa < 2% C, dẻo và chịu lực tốt)';
    }
  } else if (baseMetal === 'Al' || baseMetal === 'Ti' || baseMetal === 'Mg') {
    classificationVi = 'Hợp kim nhẹ (như Duralumin Al–Cu–Mg–Mn dùng trong hàng không)';
  } else if (baseMetal === 'Cu') {
    classificationVi = 'Hợp kim đồng (đồng thau Cu–Zn hoặc đồng thanh Cu–Sn)';
  }

  return deepFreeze({
    kind: 'AlloyAnalysisResult',
    alloyName: alloy.name,
    classificationVi,
    baseMetal,
    carbonPercent: cPct,
    keyAdvantagesVi: alloy.properties,
  });
}

export interface CorrosionAnalysisInput {
  readonly primaryMetal: string;
  readonly secondaryConductiveMaterial?: string | undefined;
  readonly environment: 'dry-gas' | 'moist-air' | 'acid-solution' | 'seawater';
  readonly protectorMetal?: string | undefined;
}

export type CorrosionAnalysisResult = Payload<
  'CorrosionAnalysisResult',
  {
    readonly corrosionType: 'chemical' | 'electrochemical';
    readonly anodeMetal: string;
    readonly cathodeMaterial: string;
    readonly anodeHalfReaction: string;
    readonly cathodeHalfReaction: string;
    readonly sacrificialProtectionWorks: boolean | null;
    readonly protectionAdviceVi: string;
  }
>;

export function analyzeCorrosionAndProtection(
  input: CorrosionAnalysisInput,
): CorrosionAnalysisResult {
  const op = 'analyzeCorrosionAndProtection';
  const obj = assertPlainObject(input, op, 'input');
  rejectUnknownKeys(
    obj,
    ['primaryMetal', 'secondaryConductiveMaterial', 'environment', 'protectorMetal'],
    op,
  );

  const m1Sym = validateNonEmptyString(input.primaryMetal, op, 'primaryMetal');
  const m1 = METALS_DATABASE[m1Sym];
  if (!m1) {
    throw new FastInorganicChemistryError('NOT_FOUND', op, `Unknown metal "${m1Sym}".`);
  }

  if (input.environment === 'dry-gas' || !input.secondaryConductiveMaterial) {
    return deepFreeze({
      kind: 'CorrosionAnalysisResult',
      corrosionType: 'chemical',
      anodeMetal: m1.symbol,
      cathodeMaterial: 'Không tạo pin điện hóa',
      anodeHalfReaction: `${m1.symbol} → ${m1.symbol}^${m1.valence}+ + ${m1.valence}e (trao đổi electron trực tiếp với môi trường)`,
      cathodeHalfReaction: 'O2 + 4e → 2O^2- (tại nhiệt độ cao)',
      sacrificialProtectionWorks: null,
      protectionAdviceVi: 'Ăn mòn hóa học: phủ sơn chịu nhiệt, mạ Cr/Ni hoặc dùng hợp kim chịu oxi hóa.',
    });
  }

  const m2Sym = input.secondaryConductiveMaterial;
  const m2 = METALS_DATABASE[m2Sym];
  const m2Potential = m2 ? m2.standardPotentialV : 0.6; // Carbon/graphite acts as noble cathode

  const anodeSym = m1.standardPotentialV <= m2Potential ? m1.symbol : m2Sym;
  const cathodeSym = anodeSym === m1.symbol ? m2Sym : m1.symbol;
  const anodeVal = METALS_DATABASE[anodeSym]?.valence ?? 2;

  const cathodeHalf =
    input.environment === 'acid-solution'
      ? '2H+ + 2e → H2↑'
      : 'O2 + 2H2O + 4e → 4OH-';

  let sacrificialWorks: boolean | null = null;
  let advice = `Ăn mòn điện hóa: ${anodeSym} là cực âm (anot) bị oxi hóa ăn mòn nhanh; ${cathodeSym} là cực dương (catot). Dùng sơn phủ, mạ bảo vệ hoặc gắn vật hy sinh có E° < E°(${anodeSym}).`;

  if (input.protectorMetal) {
    const prot = METALS_DATABASE[input.protectorMetal];
    if (!prot) {
      throw new FastInorganicChemistryError('NOT_FOUND', op, `Unknown protectorMetal "${input.protectorMetal}".`);
    }
    sacrificialWorks = prot.standardPotentialV < m1.standardPotentialV;
    advice = sacrificialWorks
      ? `Bảo vệ điện hóa (vật hy sinh) HIỆU QUẢ: ${prot.symbol} (E° = ${prot.standardPotentialV} V) hoạt động mạnh hơn ${m1.symbol} (E° = ${m1.standardPotentialV} V) nên ${prot.symbol} làm anot bị ăn mòn thay cho ${m1.symbol}.`
      : `Bảo vệ bằng ${prot.symbol} KHÔNG HIỆU QUẢ: E°(${prot.symbol}) ≥ E°(${m1.symbol}), gắn vào sẽ làm ${m1.symbol} bị ăn mòn nhanh hơn!`;
  }

  return deepFreeze({
    kind: 'CorrosionAnalysisResult',
    corrosionType: 'electrochemical',
    anodeMetal: anodeSym,
    cathodeMaterial: cathodeSym,
    anodeHalfReaction: `${anodeSym} → ${anodeSym}^${anodeVal}+ + ${anodeVal}e`,
    cathodeHalfReaction: cathodeHalf,
    sacrificialProtectionWorks: sacrificialWorks,
    protectionAdviceVi: advice,
  });
}
