import { ORGANIC_CONSTANTS } from '../core/factories.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertPlainObject, validateNonNegative, validatePositive, validateRange } from '../internal/validation/index.js';
import type {
  EsterHydrolysisInput,
  EsterHydrolysisResult,
  LipidIndicesInput,
  LipidIndicesResult,
  SurfactantAnalysisResult,
  SurfactantInput,
} from '../types/index.js';

export function computeEsterHydrolysis(
  input: EsterHydrolysisInput,
): EsterHydrolysisResult {
  assertPlainObject(input, 'computeEsterHydrolysis', 'input');
  const esterM = validatePositive(input.esterMolarMass, 'computeEsterHydrolysis', 'esterMolarMass');
  const esterMol = validatePositive(input.esterMoles, 'computeEsterHydrolysis', 'esterMoles');
  const yieldPct = validateRange(input.yieldPercent ?? 100, 0, 100, 'computeEsterHydrolysis', 'yieldPercent');
  const eff = yieldPct / 100;

  const stoich =
    input.esterType === 'monoester'
      ? 1
      : input.esterType === 'diester'
        ? 2
        : input.esterType === 'triester'
          ? 3
          : 2; // phenyl-ester consumes 2 mol NaOH/KOH (1 for ester + 1 for phenol)

  if (input.medium === 'acid') {
    const reacted = esterMol * eff;
    const h2oConsumed = reacted * (input.esterType === 'triester' ? 3 : input.esterType === 'diester' ? 2 : 1);
    const totalMass = reacted * esterM + h2oConsumed * 18;
    return deepFreeze({
      kind: 'ester-hydrolysis-result',
      esterName: input.esterName,
      medium: 'acid',
      reversible: true,
      stoichiometryRatioAlkaliToEster: 0,
      alkaliConsumedMoles: 0,
      saltMassG: 0,
      alcoholOrWaterMassG: Number((h2oConsumed * 18).toFixed(3)),
      massConservationCheck: {
        value: Number(totalMass.toFixed(3)),
        display: `${totalMass.toFixed(3)} g (m_ester + m_H2O = m_acid + m_alcohol)`,
      },
      productsSummary: 'Phản ứng thuận nghịch trong môi trường acid H2SO4 loãng tạo Carboxylic acid + Alcohol (hoặc Phenol).',
    });
  }

  const alkali = input.alkali ?? 'NaOH';
  const alkaliM = alkali === 'NaOH' ? 40 : 56;
  const maxAlkaliNeeded = esterMol * stoich;
  const availAlkali = input.alkaliMoles !== undefined
    ? validatePositive(input.alkaliMoles, 'computeEsterHydrolysis', 'alkaliMoles')
    : maxAlkaliNeeded;

  const reactedEster = Math.min(esterMol, availAlkali / stoich) * eff;
  const alkaliConsumed = reactedEster * stoich;
  const esterMassReacted = reactedEster * esterM;
  const alkaliMassConsumed = alkaliConsumed * alkaliM;

  let alcoholOrWaterMassG: number;
  if (input.esterType === 'phenyl-ester') {
    alcoholOrWaterMassG = reactedEster * 18; // 1 mol H2O per mol phenyl ester
  } else if (input.esterType === 'triester') {
    alcoholOrWaterMassG = reactedEster * 92; // glycerol C3H5(OH)3 = 92
  } else if (input.alcoholPartMass !== undefined) {
    alcoholOrWaterMassG = reactedEster * input.alcoholPartMass;
  } else {
    // Default methanol/ethanol average estimate if not given
    alcoholOrWaterMassG = reactedEster * 46;
  }

  const saltMassG = Math.max(0, esterMassReacted + alkaliMassConsumed - alcoholOrWaterMassG);
  const lhsMass = esterMassReacted + alkaliMassConsumed;

  return deepFreeze({
    kind: 'ester-hydrolysis-result',
    esterName: input.esterName,
    medium: 'alkali',
    reversible: false,
    stoichiometryRatioAlkaliToEster: stoich,
    alkaliConsumedMoles: Number(alkaliConsumed.toFixed(4)),
    saltMassG: Number(saltMassG.toFixed(3)),
    alcoholOrWaterMassG: Number(alcoholOrWaterMassG.toFixed(3)),
    massConservationCheck: {
      value: Number(lhsMass.toFixed(3)),
      display: `${lhsMass.toFixed(3)} g = ${saltMassG.toFixed(3)} g (muối) + ${alcoholOrWaterMassG.toFixed(3)} g (${input.esterType === 'phenyl-ester' ? 'H2O' : input.esterType === 'triester' ? 'glycerol' : 'alcohol'})`,
    },
    productsSummary:
      input.esterType === 'phenyl-ester'
        ? `Xà phòng hóa 1 chiều tỉ lệ 1:2 với ${alkali} tạo hỗn hợp 2 muối (RCOO⁻ + C6H5O⁻) và H2O.`
        : input.esterType === 'triester'
          ? `Xà phòng hóa 1 chiều tỉ lệ 1:3 với ${alkali} tạo muối béo (xà phòng) + glycerol C3H5(OH)3.`
          : `Xà phòng hóa 1 chiều tỉ lệ 1:${stoich} với ${alkali} tạo muối carboxylate + alcohol.`,
  });
}

export function analyzeLipidIndices(input: LipidIndicesInput): LipidIndicesResult {
  assertPlainObject(input, 'analyzeLipidIndices', 'input');
  const M = validatePositive(input.molarMass, 'analyzeLipidIndices', 'molarMass');
  const db = validateNonNegative(input.doubleBondsPerMolecule, 'analyzeLipidIndices', 'doubleBondsPerMolecule');
  const acidValue = validateNonNegative(input.freeFattyAcidMgKohPerG ?? 0, 'analyzeLipidIndices', 'freeFattyAcidMgKohPerG');
  const sampleMassG = validatePositive(input.sampleMassG ?? 100, 'analyzeLipidIndices', 'sampleMassG');

  // Ester value = mg KOH to saponify 1 g pure triglyceride = (3 * 56.11 * 1000) / M
  const esterValue = (3 * 56.11 * 1000) / M;
  const saponificationValue = acidValue + esterValue;
  // Iodine value = g I2 absorbed per 100 g lipid = (db * 253.8 * 100) / M
  const iodineValue = (db * 253.8 * 100) / M;

  const lipidMoles = sampleMassG / M;
  const h2Moles = lipidMoles * db;
  const h2VolumeDkcl = h2Moles * ORGANIC_CONSTANTS.molarVolumeDkcL;

  return deepFreeze({
    kind: 'lipid-indices-result',
    name: input.name,
    acidValue: Number(acidValue.toFixed(2)),
    esterValue: Number(esterValue.toFixed(2)),
    saponificationValue: Number(saponificationValue.toFixed(2)),
    iodineValue: Number(iodineValue.toFixed(2)),
    h2MolesForHydrogenation: Number(h2Moles.toFixed(4)),
    h2VolumeDkcl: Number(h2VolumeDkcl.toFixed(3)),
    stateAtRoomTemp: db > 0 ? 'liquid-oil' : 'solid-fat',
  });
}

export function analyzeSurfactantMicelle(
  input: SurfactantInput,
): SurfactantAnalysisResult {
  assertPlainObject(input, 'analyzeSurfactantMicelle', 'input');
  const tailC = Math.trunc(validatePositive(input.tailCarbons, 'analyzeSurfactantMicelle', 'tailCarbons'));
  const isSoap = input.kind === 'soap';

  return deepFreeze({
    kind: 'surfactant-analysis-result',
    name: input.name,
    hydrophilicHead: `${input.headGroup} (đầu phân cực / ion ưa nước, hướng ra ngoài dung dịch)`,
    hydrophobicTail: `Mạch hydrocarbon C${tailC} (đuôi không phân cực kỵ nước, ưa dầu mỡ)`,
    hardWaterPrecipitate: isSoap,
    hardWaterNote: isSoap
      ? 'Xà phòng (RCOO⁻Na⁺) tạo kết tủa muối (RCOO)2Ca / (RCOO)2Mg với nước cứng làm giảm tác dụng giặt rửa.'
      : 'Chất giặt rửa tổng hợp (R-SO3⁻Na⁺ / R-OSO3⁻Na⁺) tạo muối Ca2+/Mg2+ tan nên dùng được trong nước cứng.',
    micelleMechanism: [
      '1. Đuôi kỵ nước (mạch hydrocarbon dài) xâm nhập vào giọt dầu mỡ bám trên sợi vải.',
      '2. Đầu ưa nước (nhóm ion -COO⁻ hoặc -SO3⁻) hướng ra phía nước nhờ tương tác ion–lưỡng cực.',
      '3. Hình thành hạt micelle bao bọc vết bẩn dầu mỡ và phân tán đều vào nước (nhũ hóa), bị cuốn trôi khi xả nước.',
    ],
  });
}
