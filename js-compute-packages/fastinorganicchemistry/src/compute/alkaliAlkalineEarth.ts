import { FLAME_TEST_COLORS, METALS_DATABASE } from '../core/data.js';
import { FastInorganicChemistryError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import {
  assertKind,
  assertPlainObject,
  rejectUnknownKeys,
  roundTo,
  validateNonNegative,
  validatePositive,
  validateRange,
} from '../internal/validation/index.js';
import type { HardWaterSample, Payload } from '../types/index.js';

export type GroupIAIIATrendsResult = Payload<
  'GroupIAIIATrendsResult',
  {
    readonly group: 'IA' | 'IIA';
    readonly elements: readonly {
      readonly symbol: string;
      readonly name: string;
      readonly meltingPointC: number;
      readonly densityGcm3: number;
      readonly standardPotentialV: number;
      readonly waterReactionVi: string;
      readonly flameColorVi: string;
    }[];
    readonly keyTrendsVi: string;
  }
>;

export function analyzeGroupIA_IIATrends(group: 'IA' | 'IIA'): GroupIAIIATrendsResult {
  const op = 'analyzeGroupIA_IIATrends';
  if (group !== 'IA' && group !== 'IIA') {
    throw new FastInorganicChemistryError(
      'INVALID_OPTION',
      op,
      `Expected group "IA" or "IIA", received "${String(group)}".`,
      { field: 'group', received: group },
    );
  }

  const symbols = group === 'IA' ? ['Li', 'Na', 'K'] : ['Be', 'Mg', 'Ca', 'Sr', 'Ba'];
  const elements = symbols.map((sym) => {
    const db = METALS_DATABASE[sym]!;
    const flame = FLAME_TEST_COLORS.find((f) => f.symbol === sym);
    let waterReactionVi = 'Phản ứng mãnh liệt với nước ở nhiệt độ thường tạo kiềm và H2.';
    if (sym === 'Be') waterReactionVi = 'Không phản ứng với nước ngay cả ở nhiệt độ cao (màng BeO bền).';
    if (sym === 'Mg') waterReactionVi = 'Phản ứng rất chậm với nước lạnh, phản ứng nhanh với hơi nước nóng tạo MgO + H2.';
    if (sym === 'Ca' || sym === 'Sr' || sym === 'Ba') {
      waterReactionVi = `Phản ứng mạnh với nước ở nhiệt độ thường tạo ${sym}(OH)2 và H2↑.`;
    }
    return {
      symbol: db.symbol,
      name: db.name,
      meltingPointC: db.meltingPointC,
      densityGcm3: db.densityGcm3,
      standardPotentialV: db.standardPotentialV,
      waterReactionVi,
      flameColorVi: flame ? flame.colorVi : 'Không màu đặc trưng',
    };
  });

  return deepFreeze({
    kind: 'GroupIAIIATrendsResult',
    group,
    elements,
    keyTrendsVi:
      group === 'IA'
        ? 'Nhóm IA (ns1): Mềm, khối lượng riêng nhỏ, nhiệt độ nóng chảy giảm dần từ Li → Cs, tính khử rất mạnh và tăng dần xuống dưới.'
        : 'Nhóm IIA (ns2): Cứng và nhiệt độ nóng chảy cao hơn IA (nhưng biến đổi không đều do khác kiểu mạng tinh thể), độ tan hydroxide tăng dần từ Be(OH)2 đến Ba(OH)2.',
  });
}

export type SolvayProcessResult = Payload<
  'SolvayProcessResult',
  {
    readonly rawMaterials: readonly string[];
    readonly steps: readonly { readonly step: number; readonly nameVi: string; readonly equation: string }[];
    readonly targetNa2CO3MassKg: number;
    readonly requiredNaClMassKg: number;
    readonly requiredCaCO3MassKg: number;
    readonly recycledReagents: readonly string[];
  }
>;

export function analyzeSolvayProcess(targetNa2CO3MassKg: number, efficiencyPercent = 100): SolvayProcessResult {
  const op = 'analyzeSolvayProcess';
  const massKg = validatePositive(targetNa2CO3MassKg, op, 'targetNa2CO3MassKg');
  const eff = validateRange(efficiencyPercent, 1, 100, op, 'efficiencyPercent');

  const nNa2CO3Kmol = massKg / 105.988;
  const effFactor = 100 / eff;
  const reqNaClKg = nNa2CO3Kmol * 2 * 58.44 * effFactor;
  const reqCaCO3Kg = nNa2CO3Kmol * 100.09 * effFactor;

  return deepFreeze({
    kind: 'SolvayProcessResult',
    rawMaterials: ['Muối ăn NaCl (nước muối bão hòa)', 'Đá vôi CaCO3', 'Ammonia NH3 (tuần hoàn)'],
    steps: [
      { step: 1, nameVi: 'Bão hòa NH3 và sục CO2 vào dung dịch NaCl bão hòa', equation: 'NaCl + NH3 + CO2 + H2O ⇌ NaHCO3↓ + NH4Cl' },
      { step: 2, nameVi: 'Lọc tách và nung NaHCO3 thu soda Na2CO3', equation: '2NaHCO3 → Na2CO3 + CO2↑ + H2O (t°)' },
      { step: 3, nameVi: 'Nung đá vôi cấp CO2 và CaO', equation: 'CaCO3 → CaO + CO2↑ (t°)' },
      { step: 4, nameVi: 'Tái sinh NH3 từ NH4Cl và sữa vôi Ca(OH)2', equation: '2NH4Cl + Ca(OH)2 → 2NH3↑ + CaCl2 + 2H2O' },
    ],
    targetNa2CO3MassKg: roundTo(massKg, 3),
    requiredNaClMassKg: roundTo(reqNaClKg, 3),
    requiredCaCO3MassKg: roundTo(reqCaCO3Kg, 3),
    recycledReagents: ['NH3', 'CO2 (sinh ra từ nhiệt phân NaHCO3)'],
  });
}

export interface Co2IntoAlkaliInput {
  readonly co2Moles: number;
  readonly ohMoles?: number | undefined;
  readonly caOrBaOH2Moles?: number | undefined;
  readonly naOrKOHMoles?: number | undefined;
  readonly alkalineEarthCation?: 'Ca2+' | 'Ba2+' | undefined;
}

export type Co2IntoAlkaliResult = Payload<
  'Co2IntoAlkaliResult',
  {
    readonly co2Moles: number;
    readonly totalOHMoles: number;
    readonly alkalineEarthMoles: number;
    readonly ratioOHtoCO2: number;
    readonly carbonateMoles: number;
    readonly bicarbonateMoles: number;
    readonly precipitateFormula: 'CaCO3' | 'BaCO3' | null;
    readonly precipitateMoles: number;
    readonly precipitateMassGrams: number;
    readonly regimeVi: string;
    readonly vertices: readonly { readonly nCO2: number; readonly nPrecipitate: number; readonly label: string }[];
  }
>;

export function solveCo2IntoAlkali(input: Co2IntoAlkaliInput): Co2IntoAlkaliResult {
  const op = 'solveCo2IntoAlkali';
  const obj = assertPlainObject(input, op, 'input');
  rejectUnknownKeys(
    obj,
    ['co2Moles', 'ohMoles', 'caOrBaOH2Moles', 'naOrKOHMoles', 'alkalineEarthCation'],
    op,
  );

  const nCO2 = validateNonNegative(input.co2Moles, op, 'co2Moles');
  const nM2 = input.caOrBaOH2Moles !== undefined ? validateNonNegative(input.caOrBaOH2Moles, op, 'caOrBaOH2Moles') : 0;
  const nM1 = input.naOrKOHMoles !== undefined ? validateNonNegative(input.naOrKOHMoles, op, 'naOrKOHMoles') : 0;
  const totalOH = input.ohMoles !== undefined ? validatePositive(input.ohMoles, op, 'ohMoles') : 2 * nM2 + nM1;

  if (totalOH <= 0) {
    throw new FastInorganicChemistryError(
      'INVALID_INPUT',
      op,
      'Total OH- moles must be > 0 (provide ohMoles, caOrBaOH2Moles, or naOrKOHMoles).',
    );
  }

  const ratio = nCO2 > 0 ? totalOH / nCO2 : Number.POSITIVE_INFINITY;
  let nCO3 = 0;
  let nHCO3 = 0;
  let regimeVi = '';

  if (nCO2 === 0) {
    regimeVi = 'Chưa sục CO2, dung dịch chỉ chứa kiềm dư.';
  } else if (totalOH >= 2 * nCO2) {
    nCO3 = nCO2;
    nHCO3 = 0;
    regimeVi = 'T = n(OH-)/n(CO2) ≥ 2: Chỉ tạo muối trung hòa CO3^2- (OH- còn dư hoặc vừa đủ).';
  } else if (totalOH > nCO2) {
    nCO3 = totalOH - nCO2;
    nHCO3 = 2 * nCO2 - totalOH;
    regimeVi = '1 < T < 2: Tạo hỗn hợp hai muối CO3^2- và HCO3-.';
  } else {
    nCO3 = 0;
    nHCO3 = totalOH;
    regimeVi = 'T ≤ 1: Chỉ tạo muối acid HCO3- (kết tủa đã hòa tan hoàn toàn nếu có).';
  }

  const cation = input.alkalineEarthCation ?? 'Ca2+';
  const precipitateFormula: 'CaCO3' | 'BaCO3' | null = nM2 > 0 ? (cation === 'Ba2+' ? 'BaCO3' : 'CaCO3') : null;
  const molarMassPpt = cation === 'Ba2+' ? 197.34 : 100.09;
  const nPpt = nM2 > 0 ? Math.min(nM2, nCO3) : 0;
  const pptMass = nPpt * molarMassPpt;

  const vertices: { nCO2: number; nPrecipitate: number; label: string }[] = [];
  if (nM2 > 0) {
    const startPlateau = nM2;
    const endPlateau = totalOH - nM2;
    vertices.push({ nCO2: 0, nPrecipitate: 0, label: 'O(0, 0)' });
    vertices.push({ nCO2: roundTo(startPlateau, 4), nPrecipitate: roundTo(nM2, 4), label: 'Đạt cực đại' });
    if (endPlateau > startPlateau + 1e-9) {
      vertices.push({ nCO2: roundTo(endPlateau, 4), nPrecipitate: roundTo(nM2, 4), label: 'Bắt đầu tan' });
    }
    vertices.push({ nCO2: roundTo(totalOH, 4), nPrecipitate: 0, label: 'Tan hoàn toàn' });
  }

  return deepFreeze({
    kind: 'Co2IntoAlkaliResult',
    co2Moles: roundTo(nCO2, 6),
    totalOHMoles: roundTo(totalOH, 6),
    alkalineEarthMoles: roundTo(nM2, 6),
    ratioOHtoCO2: Number.isFinite(ratio) ? roundTo(ratio, 4) : 999,
    carbonateMoles: roundTo(nCO3, 6),
    bicarbonateMoles: roundTo(nHCO3, 6),
    precipitateFormula,
    precipitateMoles: roundTo(nPpt, 6),
    precipitateMassGrams: roundTo(pptMass, 4),
    regimeVi,
    vertices,
  });
}

export type CarbonateSaltFormula = 'Na2CO3' | 'K2CO3' | 'NaHCO3' | 'CaCO3' | 'MgCO3' | 'BaCO3' | 'Ca(HCO3)2';

export type CarbonateThermolysisResult = Payload<
  'CarbonateThermolysisResult',
  {
    readonly salt: CarbonateSaltFormula;
    readonly decomposesOnHeating: boolean;
    readonly equation: string;
    readonly solidResidueFormula: string;
    readonly solidResidueMassGrams: number;
    readonly co2ReleasedMoles: number;
    readonly co2VolumeLitersAt25C: number;
    readonly massLossGrams: number;
  }
>;

export function solveCarbonateThermolysis(
  salt: CarbonateSaltFormula,
  massGrams: number,
): CarbonateThermolysisResult {
  const op = 'solveCarbonateThermolysis';
  const m = validatePositive(massGrams, op, 'massGrams');

  const specs: Record<
    CarbonateSaltFormula,
    { M: number; dec: boolean; eq: string; residue: string; resM: number; resCoeff: number; co2Coeff: number; saltCoeff: number }
  > = {
    Na2CO3: { M: 105.988, dec: false, eq: 'Na2CO3 → Không bị nhiệt phân', residue: 'Na2CO3', resM: 105.988, resCoeff: 1, co2Coeff: 0, saltCoeff: 1 },
    K2CO3: { M: 138.205, dec: false, eq: 'K2CO3 → Không bị nhiệt phân', residue: 'K2CO3', resM: 138.205, resCoeff: 1, co2Coeff: 0, saltCoeff: 1 },
    NaHCO3: { M: 84.007, dec: true, eq: '2NaHCO3 → Na2CO3 + CO2↑ + H2O↑ (t°)', residue: 'Na2CO3', resM: 105.988, resCoeff: 1, co2Coeff: 1, saltCoeff: 2 },
    CaCO3: { M: 100.09, dec: true, eq: 'CaCO3 → CaO + CO2↑ (~900°C)', residue: 'CaO', resM: 56.077, resCoeff: 1, co2Coeff: 1, saltCoeff: 1 },
    MgCO3: { M: 84.314, dec: true, eq: 'MgCO3 → MgO + CO2↑ (~540°C)', residue: 'MgO', resM: 40.304, resCoeff: 1, co2Coeff: 1, saltCoeff: 1 },
    BaCO3: { M: 197.34, dec: true, eq: 'BaCO3 → BaO + CO2↑ (~1360°C)', residue: 'BaO', resM: 153.33, resCoeff: 1, co2Coeff: 1, saltCoeff: 1 },
    'Ca(HCO3)2': { M: 162.11, dec: true, eq: 'Ca(HCO3)2 → CaCO3↓ + CO2↑ + H2O (đun sôi)', residue: 'CaCO3', resM: 100.09, resCoeff: 1, co2Coeff: 1, saltCoeff: 1 },
  };

  const sp = specs[salt];
  if (!sp) {
    throw new FastInorganicChemistryError('INVALID_INPUT', op, `Unsupported carbonate salt "${String(salt)}".`);
  }

  const nSalt = m / sp.M;
  const nCO2 = (nSalt / sp.saltCoeff) * sp.co2Coeff;
  const resMass = (nSalt / sp.saltCoeff) * sp.resCoeff * sp.resM;

  return deepFreeze({
    kind: 'CarbonateThermolysisResult',
    salt,
    decomposesOnHeating: sp.dec,
    equation: sp.eq,
    solidResidueFormula: sp.residue,
    solidResidueMassGrams: roundTo(resMass, 4),
    co2ReleasedMoles: roundTo(nCO2, 6),
    co2VolumeLitersAt25C: roundTo(nCO2 * 24.79, 4),
    massLossGrams: roundTo(m - resMass, 4),
  });
}

export type HardWaterType = 'soft' | 'temporary' | 'permanent' | 'total';

export type HardWaterClassification = Payload<
  'HardWaterClassification',
  {
    readonly sampleId: string;
    readonly hardnessType: HardWaterType;
    readonly hardnessTypeVi: string;
    readonly totalHardnessMmolL: number;
    readonly temporaryHardnessMmolL: number;
    readonly permanentHardnessMmolL: number;
    readonly effectsVi: readonly string[];
    readonly chargeBalanced: boolean;
  }
>;

export function classifyHardWater(sample: HardWaterSample): HardWaterClassification {
  const op = 'classifyHardWater';
  assertKind(sample, 'HardWaterSample', op, 'sample');

  const totalM2 = sample.caMolar + sample.mgMolar;
  const hasHardCations = totalM2 > 1e-6;
  const hasHco3 = sample.hco3Molar > 1e-6;
  const hasPermAnions = sample.clMolar > 1e-6 || sample.so4Molar > 1e-6;

  let hardnessType: HardWaterType = 'soft';
  let hardnessTypeVi = 'Nước mềm (hàm lượng Ca2+, Mg2+ rất thấp)';

  if (hasHardCations) {
    if (hasHco3 && hasPermAnions) {
      hardnessType = 'total';
      hardnessTypeVi = 'Nước cứng toàn phần (chứa cả HCO3- và Cl-/SO4^2-)';
    } else if (hasHco3) {
      hardnessType = 'temporary';
      hardnessTypeVi = 'Nước cứng tạm thời (chứa ion HCO3-)';
    } else {
      hardnessType = 'permanent';
      hardnessTypeVi = 'Nước cứng vĩnh cửu (chứa ion Cl- và/hoặc SO4^2-)';
    }
  }

  const tempHardness = Math.min(totalM2, sample.hco3Molar / 2) * 1000;
  const permHardness = Math.max(0, totalM2 * 1000 - tempHardness);

  return deepFreeze({
    kind: 'HardWaterClassification',
    sampleId: sample.id,
    hardnessType,
    hardnessTypeVi,
    totalHardnessMmolL: roundTo(totalM2 * 1000, 4),
    temporaryHardnessMmolL: roundTo(tempHardness, 4),
    permanentHardnessMmolL: roundTo(permHardness, 4),
    effectsVi: [
      'Đóng cặn CaCO3/MgCO3 trong nồi hơi, đường ống dẫn nhiệt gây tốn nhiên liệu và nguy cơ nổ nồi hơi',
      'Giảm tác dụng giặt rửa của xà phòng do tạo kết tủa muối calcium/magnesium của acid béo',
      'Làm giảm hương vị trà và thực phẩm nấu chín lâu hơn',
    ],
    chargeBalanced: Math.abs(sample.chargeBalanceDelta) < 1e-4,
  });
}

export type WaterSofteningMethod = 'boiling' | 'Na2CO3' | 'Na3PO4' | 'Ca(OH)2' | 'ion-exchange';

export type WaterSofteningResult = Payload<
  'WaterSofteningResult',
  {
    readonly method: WaterSofteningMethod;
    readonly effectiveForSample: boolean;
    readonly reagentMolesRequired: number;
    readonly reagentMassGrams: number;
    readonly precipitateFormedMoles: number;
    readonly ionicEquation: string;
    readonly noteVi: string;
  }
>;

export function computeWaterSoftening(
  sample: HardWaterSample,
  method: WaterSofteningMethod,
): WaterSofteningResult {
  const op = 'computeWaterSoftening';
  assertKind(sample, 'HardWaterSample', op, 'sample');

  const cls = classifyHardWater(sample);
  const nM2Total = (sample.caMolar + sample.mgMolar) * sample.volumeLiters;
  const nHCO3 = sample.hco3Molar * sample.volumeLiters;

  if (method === 'boiling') {
    const effective = cls.hardnessType === 'temporary' || cls.hardnessType === 'soft';
    const nPpt = Math.min(nM2Total, nHCO3 / 2);
    return deepFreeze({
      kind: 'WaterSofteningResult',
      method,
      effectiveForSample: effective,
      reagentMolesRequired: 0,
      reagentMassGrams: 0,
      precipitateFormedMoles: roundTo(nPpt, 6),
      ionicEquation: 'Ca2+ + 2HCO3- → CaCO3↓ + CO2↑ + H2O (t°)',
      noteVi: effective
        ? 'Đun sôi làm mềm hoàn toàn nước cứng tạm thời bằng cách phân hủy muối hydrocarbonate.'
        : 'Đun sôi chỉ loại bỏ phần độ cứng tạm thời, không xử lý được phần vĩnh cửu (Cl-, SO4^2-).',
    });
  }

  if (method === 'Ca(OH)2') {
    const effective = cls.hardnessType === 'temporary';
    // Ca(OH)2 just enough to convert HCO3- to CO3^2-: n(OH-) = n(HCO3-) => n(Ca(OH)2) = n(HCO3-)/2
    const nCaOH2 = nHCO3 / 2;
    const mass = nCaOH2 * 74.093;
    return deepFreeze({
      kind: 'WaterSofteningResult',
      method,
      effectiveForSample: effective,
      reagentMolesRequired: roundTo(nCaOH2, 6),
      reagentMassGrams: roundTo(mass, 4),
      precipitateFormedMoles: roundTo(nHCO3, 6),
      ionicEquation: 'Ca2+ + HCO3- + OH- → CaCO3↓ + H2O',
      noteVi: effective
        ? 'Dùng lượng VỪA ĐỦ Ca(OH)2 để làm mềm nước cứng tạm thời (tránh dư Ca2+).'
        : 'Ca(OH)2 chỉ xử lý độ cứng tạm thời, không làm mềm được nước cứng vĩnh cửu/toàn phần.',
    });
  }

  if (method === 'Na2CO3') {
    const mass = nM2Total * 105.988;
    return deepFreeze({
      kind: 'WaterSofteningResult',
      method,
      effectiveForSample: true,
      reagentMolesRequired: roundTo(nM2Total, 6),
      reagentMassGrams: roundTo(mass, 4),
      precipitateFormedMoles: roundTo(nM2Total, 6),
      ionicEquation: 'M2+ + CO3^2- → MCO3↓ (M = Ca, Mg)',
      noteVi: 'Na2CO3 kết tủa trực tiếp toàn bộ Ca2+ và Mg2+, làm mềm hiệu quả mọi loại nước cứng.',
    });
  }

  if (method === 'Na3PO4') {
    const nReagent = (2 / 3) * nM2Total;
    const mass = nReagent * 163.94;
    return deepFreeze({
      kind: 'WaterSofteningResult',
      method,
      effectiveForSample: true,
      reagentMolesRequired: roundTo(nReagent, 6),
      reagentMassGrams: roundTo(mass, 4),
      precipitateFormedMoles: roundTo(nM2Total / 3, 6),
      ionicEquation: '3M2+ + 2PO4^3- → M3(PO4)2↓ (M = Ca, Mg)',
      noteVi: 'Na3PO4 làm mềm hoàn toàn cả nước cứng tạm thời, vĩnh cửu và toàn phần.',
    });
  }

  if (method === 'ion-exchange') {
    const naExchanged = 2 * nM2Total;
    return deepFreeze({
      kind: 'WaterSofteningResult',
      method,
      effectiveForSample: true,
      reagentMolesRequired: roundTo(naExchanged, 6),
      reagentMassGrams: roundTo(naExchanged * 58.44, 4), // NaCl equiv for resin regeneration
      precipitateFormedMoles: 0,
      ionicEquation: '2R-Na + M2+ ⇌ R2-M + 2Na+ (nhựa trao đổi cationit)',
      noteVi: 'Phương pháp trao đổi ion (zeolite / nhựa cationit) làm mềm triệt để mọi loại nước cứng mà không tạo bùn kết tủa.',
    });
  }

  throw new FastInorganicChemistryError('INVALID_OPTION', op, `Unknown softening method "${String(method)}".`);
}
