import { METALS_DATABASE } from '../core/data.js';
import { FastInorganicChemistryError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import {
  assertPlainObject,
  rejectUnknownKeys,
  roundTo,
  validateNonEmptyString,
  validatePositive,
  validateRange,
} from '../internal/validation/index.js';
import type { Payload } from '../types/index.js';

export type NitrogenMoleculeAnalysis = Payload<
  'NitrogenMoleculeAnalysis',
  {
    readonly formula: 'N2';
    readonly bondOrder: 3;
    readonly bondEnergyKJmol: 945;
    readonly bondLengthPm: 109.8;
    readonly inertnessExplanationVi: string;
    readonly highTempReactions: readonly { readonly equation: string; readonly roleOfN2: string; readonly condition: string }[];
  }
>;

export function analyzeNitrogenMolecule(): NitrogenMoleculeAnalysis {
  return deepFreeze({
    kind: 'NitrogenMoleculeAnalysis',
    formula: 'N2',
    bondOrder: 3,
    bondEnergyKJmol: 945,
    bondLengthPm: 109.8,
    inertnessExplanationVi:
      'Phân tử N2 có liên kết ba bền vững (N≡N, năng lượng liên kết 945 kJ/mol) và không phân cực nên rất trơ ở nhiệt độ thường.',
    highTempReactions: [
      { equation: 'N2 + 3H2 ⇌ 2NH3 (ΔrH° = -91.8 kJ)', roleOfN2: 'Chất oxi hóa (0 → -3)', condition: '400–450°C, 200 bar, xt Fe' },
      { equation: 'N2 + O2 ⇌ 2NO (ΔrH° = +180 kJ)', roleOfN2: 'Chất khử (0 → +2)', condition: '3000°C hoặc tia lửa điện (sấm sét)' },
      { equation: 'N2 + 3Mg → Mg3N2', roleOfN2: 'Chất oxi hóa (0 → -3)', condition: 'Đun nóng' },
    ],
  });
}

export interface HaberBoschInput {
  readonly n2Moles: number;
  readonly h2Moles: number;
  readonly conversionEfficiencyPercent: number;
  readonly temperatureC?: number | undefined;
  readonly pressureBar?: number | undefined;
}

export type HaberBoschResult = Payload<
  'HaberBoschResult',
  {
    readonly limitingReactant: 'N2' | 'H2' | 'stoichiometric';
    readonly maxNh3Moles: number;
    readonly actualNh3Moles: number;
    readonly remainingN2Moles: number;
    readonly remainingH2Moles: number;
    readonly totalMolesAfter: number;
    readonly enthalpyReleasedKJ: number;
    readonly leChatelierAdviceVi: string;
  }
>;

export function computeHaberBoschEquilibrium(input: HaberBoschInput): HaberBoschResult {
  const op = 'computeHaberBoschEquilibrium';
  const obj = assertPlainObject(input, op, 'input');
  rejectUnknownKeys(
    obj,
    ['n2Moles', 'h2Moles', 'conversionEfficiencyPercent', 'temperatureC', 'pressureBar'],
    op,
  );

  const n2 = validatePositive(input.n2Moles, op, 'n2Moles');
  const h2 = validatePositive(input.h2Moles, op, 'h2Moles');
  const eff = validateRange(input.conversionEfficiencyPercent, 0, 100, op, 'conversionEfficiencyPercent');
  const tempC = input.temperatureC !== undefined ? validateRange(input.temperatureC, 200, 900, op, 'temperatureC') : 450;
  const bar = input.pressureBar !== undefined ? validateRange(input.pressureBar, 1, 1000, op, 'pressureBar') : 200;

  const h2Ratio = h2 / 3;
  const limitingReactant: 'N2' | 'H2' | 'stoichiometric' =
    Math.abs(n2 - h2Ratio) < 1e-9 ? 'stoichiometric' : n2 < h2Ratio ? 'N2' : 'H2';

  const limitingBase = Math.min(n2, h2Ratio);
  const maxNh3 = limitingBase * 2;
  const reactedN2 = limitingBase * (eff / 100);
  const actualNh3 = reactedN2 * 2;
  const remN2 = n2 - reactedN2;
  const remH2 = h2 - 3 * reactedN2;
  const enthalpyReleasedKJ = reactedN2 * 91.8;

  return deepFreeze({
    kind: 'HaberBoschResult',
    limitingReactant,
    maxNh3Moles: roundTo(maxNh3, 4),
    actualNh3Moles: roundTo(actualNh3, 4),
    remainingN2Moles: roundTo(remN2, 4),
    remainingH2Moles: roundTo(remH2, 4),
    totalMolesAfter: roundTo(remN2 + remH2 + actualNh3, 4),
    enthalpyReleasedKJ: roundTo(enthalpyReleasedKJ, 3),
    leChatelierAdviceVi: `Tại ${tempC}°C và ${bar} bar: Tăng áp suất và hóa lỏng tách NH3 làm cân bằng chuyển dịch sang phải; dùng xúc tác Fe và ~450°C để dung hòa tốc độ và hiệu suất (phản ứng tỏa nhiệt ΔH < 0).`,
  });
}

export type AmmoniaAmmoniumAnalysis = Payload<
  'AmmoniaAmmoniumAnalysis',
  {
    readonly geometry: 'Chóp tam giác (lai hóa sp3, góc H-N-H ≈ 107°)';
    readonly basicityEquation: 'NH3 + H2O ⇌ NH4+ + OH-';
    readonly reducingReactions: readonly string[];
    readonly ammoniumTestEquation: 'NH4+ + OH- → NH3↑ + H2O (đun nhẹ, làm xanh giấy quỳ ẩm)';
    readonly thermalDecompositionExamples: readonly string[];
  }
>;

export function analyzeAmmoniaAndAmmonium(): AmmoniaAmmoniumAnalysis {
  return deepFreeze({
    kind: 'AmmoniaAmmoniumAnalysis',
    geometry: 'Chóp tam giác (lai hóa sp3, góc H-N-H ≈ 107°)',
    basicityEquation: 'NH3 + H2O ⇌ NH4+ + OH-',
    reducingReactions: [
      '4NH3 + 3O2 → 2N2 + 6H2O (đốt cháy)',
      '4NH3 + 5O2 → 4NO + 6H2O (850°C, xúc tác Pt – sản xuất HNO3)',
      '2NH3 + 3CuO → 3Cu + N2 + 3H2O (t°)',
    ],
    ammoniumTestEquation: 'NH4+ + OH- → NH3↑ + H2O (đun nhẹ, làm xanh giấy quỳ ẩm)',
    thermalDecompositionExamples: [
      'NH4Cl → NH3↑ + HCl↑ (t°)',
      'NH4HCO3 → NH3↑ + CO2↑ + H2O (t°, bột nở)',
      'NH4NO3 → N2O↑ + 2H2O (t°)',
    ],
  });
}

export type Hno3Condition = 'dilute' | 'concentrated-cold' | 'concentrated-hot';

export type NitricAcidReactionResult = Payload<
  'NitricAcidReactionResult',
  {
    readonly reactant: string;
    readonly condition: Hno3Condition;
    readonly reacts: boolean;
    readonly passivated: boolean;
    readonly majorGasProduct: string | null;
    readonly equation: string;
    readonly noteVi: string;
  }
>;

export function analyzeNitricAcidReaction(
  reactant: string,
  condition: Hno3Condition,
): NitricAcidReactionResult {
  const op = 'analyzeNitricAcidReaction';
  const clean = validateNonEmptyString(reactant, op, 'reactant');

  if (clean === 'Au' || clean === 'Pt') {
    return deepFreeze({
      kind: 'NitricAcidReactionResult',
      reactant: clean,
      condition,
      reacts: false,
      passivated: false,
      majorGasProduct: null,
      equation: `${clean} + HNO3 → Không phản ứng`,
      noteVi: 'Au và Pt không tan trong HNO3 ở mọi nồng độ (chỉ tan trong nước cường toan HCl : HNO3 = 3 : 1).',
    });
  }

  if (condition === 'concentrated-cold' && (clean === 'Fe' || clean === 'Al' || clean === 'Cr')) {
    return deepFreeze({
      kind: 'NitricAcidReactionResult',
      reactant: clean,
      condition,
      reacts: false,
      passivated: true,
      majorGasProduct: null,
      equation: `${clean} + HNO3 (đặc, nguội) → Thụ động hóa (không phản ứng)`,
      noteVi: `Kim loại ${clean} bị thụ động hóa trong HNO3 đặc, nguội do hình thành lớp màng oxide siêu mỏng bảo vệ bề mặt.`,
    });
  }

  if (clean === 'C' || clean === 'S' || clean === 'P') {
    const eqMap: Record<string, string> = {
      C: 'C + 4HNO3 (đặc, t°) → CO2↑ + 4NO2↑ + 2H2O',
      S: 'S + 6HNO3 (đặc, t°) → H2SO4 + 6NO2↑ + 2H2O',
      P: 'P + 5HNO3 (đặc, t°) → H3PO4 + 5NO2↑ + H2O',
    };
    return deepFreeze({
      kind: 'NitricAcidReactionResult',
      reactant: clean,
      condition,
      reacts: true,
      passivated: false,
      majorGasProduct: 'NO2',
      equation: eqMap[clean]!,
      noteVi: 'HNO3 đặc nóng oxi hóa phi kim lên mức oxi hóa cao nhất và giải phóng khí NO2 màu nâu đỏ.',
    });
  }

  const metal = METALS_DATABASE[clean];
  if (!metal) {
    throw new FastInorganicChemistryError(
      'NOT_FOUND',
      op,
      `Reactant "${clean}" not supported. Use a metal symbol (Cu, Fe, Al, Mg, Zn, Ag, ...) or nonmetal (C, S, P).`,
      { field: 'reactant', received: clean },
    );
  }

  const n = metal.maxAcidValence;
  if (condition === 'concentrated-hot' || condition === 'concentrated-cold') {
    const eq = `${clean} + ${2 * n}HNO3 (đặc) → ${clean}(NO3)${n > 1 ? n : ''} + ${n}NO2↑ + ${n}H2O`;
    return deepFreeze({
      kind: 'NitricAcidReactionResult',
      reactant: clean,
      condition,
      reacts: true,
      passivated: false,
      majorGasProduct: 'NO2',
      equation: eq,
      noteVi: `HNO3 đặc oxi hóa ${clean} lên mức oxi hóa cao nhất (+${n}) và tạo khí NO2 màu nâu đỏ.`,
    });
  }

  const eqDilute =
    n === 3
      ? `${clean} + 4HNO3 (loãng) → ${clean}(NO3)3 + NO↑ + 2H2O`
      : n === 2
        ? `3${clean} + 8HNO3 (loãng) → 3${clean}(NO3)2 + 2NO↑ + 4H2O`
        : `3${clean} + 4HNO3 (loãng) → 3${clean}NO3 + NO↑ + 2H2O`;

  return deepFreeze({
    kind: 'NitricAcidReactionResult',
    reactant: clean,
    condition,
    reacts: true,
    passivated: false,
    majorGasProduct: 'NO',
    equation: eqDilute,
    noteVi: `HNO3 loãng thường tạo khí NO không màu (hóa nâu ngoài không khí); kim loại hoạt động mạnh (Mg, Al, Zn) còn có thể tạo N2O, N2 hoặc NH4NO3.`,
  });
}

export type EnvironmentalPhenomenon = 'acid-rain' | 'eutrophication';

export type EnvironmentalImpactAnalysis = Payload<
  'EnvironmentalImpactAnalysis',
  {
    readonly phenomenon: EnvironmentalPhenomenon;
    readonly titleVi: string;
    readonly primaryPollutants: readonly string[];
    readonly chemicalEquations: readonly string[];
    readonly thresholdIndicator: string;
    readonly mitigationVi: readonly string[];
  }
>;

export function analyzeEnvironmentalImpact(
  phenomenon: EnvironmentalPhenomenon,
): EnvironmentalImpactAnalysis {
  const op = 'analyzeEnvironmentalImpact';
  if (phenomenon === 'acid-rain') {
    return deepFreeze({
      kind: 'EnvironmentalImpactAnalysis',
      phenomenon,
      titleVi: 'Hiện tượng Mưa Acid (pH nước mưa < 5.6)',
      primaryPollutants: ['SO2', 'NO', 'NO2'],
      chemicalEquations: [
        '2SO2 + O2 + 2H2O → 2H2SO4 (xúc tác bụi/NOx)',
        '4NO2 + O2 + 2H2O → 4HNO3',
      ],
      thresholdIndicator: 'pH < 5.6 (nước mưa bình thường pH ≈ 5.6 do hòa tan CO2)',
      mitigationVi: [
        'Khử lưu huỳnh trong nhiên liệu hóa thạch và khí thải nhà máy nhiệt điện (FGD bằng CaCO3/CaO)',
        'Lắp bộ chuyển đổi xúc tác xử lý NOx trên phương tiện giao thông',
        'Chuyển dịch sang năng lượng tái tạo',
      ],
    });
  }
  if (phenomenon === 'eutrophication') {
    return deepFreeze({
      kind: 'EnvironmentalImpactAnalysis',
      phenomenon,
      titleVi: 'Hiện tượng Phú dưỡng nguồn nước (Eutrophication)',
      primaryPollutants: ['NO3-', 'NH4+', 'PO4^3-'],
      chemicalEquations: [
        'Dư thừa N, P → Tảo nở hoa (algal bloom) → Phân hủy kỵ khí tiêu thụ mạnh O2 hòa tan (DO giảm)',
      ],
      thresholdIndicator: 'Tổng N > 0.3 mg/L và Tổng P > 0.02 mg/L trong ao hồ kín',
      mitigationVi: [
        'Bón phân đạm, lân đúng liều lượng và đúng thời điểm tránh rửa trôi',
        'Xử lý nước thải sinh hoạt và chăn nuôi trước khi xả ra sông hồ',
        'Khơi thông dòng chảy và kiểm soát sinh học tảo',
      ],
    });
  }
  throw new FastInorganicChemistryError(
    'INVALID_OPTION',
    op,
    `Unsupported environmental phenomenon "${String(phenomenon)}".`,
    { field: 'phenomenon', received: phenomenon },
  );
}

export type SulfurRedoxResult = Payload<
  'SulfurRedoxResult',
  {
    readonly species: 'S' | 'SO2';
    readonly oxidationState: 0 | 4;
    readonly asOxidizer: readonly { readonly reagent: string; readonly equation: string; readonly productOxidation: number }[];
    readonly asReducer: readonly { readonly reagent: string; readonly equation: string; readonly productOxidation: number }[];
    readonly summaryVi: string;
  }
>;

export function analyzeSulfurRedox(species: 'S' | 'SO2'): SulfurRedoxResult {
  const op = 'analyzeSulfurRedox';
  if (species === 'S') {
    return deepFreeze({
      kind: 'SulfurRedoxResult',
      species: 'S',
      oxidationState: 0,
      asOxidizer: [
        { reagent: 'Fe', equation: 'Fe + S → FeS (t°)', productOxidation: -2 },
        { reagent: 'Hg', equation: 'Hg + S → HgS (nhiệt độ thường – xử lý thủy ngân rơi vãi)', productOxidation: -2 },
        { reagent: 'H2', equation: 'H2 + S → H2S (t°)', productOxidation: -2 },
      ],
      asReducer: [
        { reagent: 'O2', equation: 'S + O2 → SO2 (t°, ngọn lửa xanh lam)', productOxidation: 4 },
        { reagent: 'F2', equation: 'S + 3F2 → SF6', productOxidation: 6 },
      ],
      summaryVi: 'Lưu huỳnh có số oxi hóa trung gian 0 (giữa -2 và +4/+6) nên vừa có tính oxi hóa vừa có tính khử.',
    });
  }
  if (species === 'SO2') {
    return deepFreeze({
      kind: 'SulfurRedoxResult',
      species: 'SO2',
      oxidationState: 4,
      asOxidizer: [
        { reagent: 'H2S', equation: 'SO2 + 2H2S → 3S↓ (vàng) + 2H2O', productOxidation: 0 },
      ],
      asReducer: [
        { reagent: 'O2', equation: '2SO2 + O2 ⇌ 2SO3 (450°C, xt V2O5)', productOxidation: 6 },
        { reagent: 'Br2 + H2O', equation: 'SO2 + Br2 + 2H2O → H2SO4 + 2HBr (mất màu nước bromine)', productOxidation: 6 },
        { reagent: 'NO2', equation: 'SO2 + NO2 → SO3 + NO', productOxidation: 6 },
      ],
      summaryVi: 'SO2 có số oxi hóa +4 trung gian nên vừa thể hiện tính oxi hóa (với H2S) vừa thể hiện tính khử (với O2, Br2, KMnO4).',
    });
  }
  throw new FastInorganicChemistryError(
    'INVALID_OPTION',
    op,
    `Expected species "S" or "SO2", received "${String(species)}".`,
    { field: 'species', received: species },
  );
}

export type SulfuricAcidMode = 'dilute' | 'concentrated-cold' | 'concentrated-hot' | 'dehydration' | 'dilution-safety';

export type SulfuricAcidReactionResult = Payload<
  'SulfuricAcidReactionResult',
  {
    readonly reactant: string;
    readonly mode: SulfuricAcidMode;
    readonly reacts: boolean;
    readonly equation: string;
    readonly noteVi: string;
  }
>;

export function analyzeSulfuricAcidReaction(
  reactant: string,
  mode: SulfuricAcidMode,
): SulfuricAcidReactionResult {
  const op = 'analyzeSulfuricAcidReaction';
  const clean = validateNonEmptyString(reactant, op, 'reactant');

  if (mode === 'dilution-safety') {
    return deepFreeze({
      kind: 'SulfuricAcidReactionResult',
      reactant: 'H2SO4 đặc + H2O',
      mode,
      reacts: true,
      equation: 'Rót từ từ H2SO4 đặc vào nước dọc theo đũa thủy tinh và khuấy đều',
      noteVi: 'Tuyệt đối KHÔNG rót nước vào H2SO4 đặc vì tỏa nhiệt rất lớn làm nước sôi đột ngột, bắn acid gây bỏng nặng.',
    });
  }

  if (mode === 'dehydration') {
    return deepFreeze({
      kind: 'SulfuricAcidReactionResult',
      reactant: clean,
      mode,
      reacts: true,
      equation: 'C12H22O11 (saccharose) + H2SO4 (đặc) → 12C (than đen xốp) + 11H2O; sau đó C + 2H2SO4 → CO2↑ + 2SO2↑ + 2H2O',
      noteVi: 'H2SO4 đặc có tính háo nước cực mạnh, than hóa carbohydrate tạo cột than đen trào lên do khí CO2, SO2.',
    });
  }

  if (mode === 'concentrated-cold' && (clean === 'Fe' || clean === 'Al' || clean === 'Cr')) {
    return deepFreeze({
      kind: 'SulfuricAcidReactionResult',
      reactant: clean,
      mode,
      reacts: false,
      equation: `${clean} + H2SO4 (đặc, nguội) → Thụ động hóa`,
      noteVi: `${clean} không phản ứng với H2SO4 đặc nguội (dùng bình thép chuyên chở H2SO4 đặc).`,
    });
  }

  const metal = METALS_DATABASE[clean];
  if (!metal) {
    throw new FastInorganicChemistryError(
      'NOT_FOUND',
      op,
      `Metal "${clean}" not found in database.`,
      { field: 'reactant', received: clean },
    );
  }

  if (mode === 'dilute') {
    if (metal.standardPotentialV >= 0) {
      return deepFreeze({
        kind: 'SulfuricAcidReactionResult',
        reactant: clean,
        mode,
        reacts: false,
        equation: `${clean} + H2SO4 (loãng) → Không phản ứng`,
        noteVi: `${clean} đứng sau H trong dãy hoạt động (E° = ${metal.standardPotentialV} V ≥ 0) nên không đẩy được H2.`,
      });
    }
    const eq =
      metal.valence === 2
        ? `${clean} + H2SO4 (loãng) → ${clean}SO4 + H2↑`
        : metal.valence === 3
          ? `2${clean} + 3H2SO4 (loãng) → ${clean}2(SO4)3 + 3H2↑`
          : `2${clean} + H2SO4 (loãng) → ${clean}2SO4 + H2↑`;
    return deepFreeze({
      kind: 'SulfuricAcidReactionResult',
      reactant: clean,
      mode,
      reacts: true,
      equation: eq,
      noteVi: `H2SO4 loãng thể hiện tính oxi hóa bởi ion H+, đưa ${clean} lên mức oxi hóa thấp (+${metal.valence}).`,
    });
  }

  if (clean === 'Au' || clean === 'Pt') {
    return deepFreeze({
      kind: 'SulfuricAcidReactionResult',
      reactant: clean,
      mode,
      reacts: false,
      equation: `${clean} + H2SO4 (đặc, nóng) → Không phản ứng`,
      noteVi: 'Au và Pt không phản ứng với H2SO4 đặc nóng.',
    });
  }

  const n = metal.maxAcidValence;
  const eqHot =
    n === 2
      ? `${clean} + 2H2SO4 (đặc, t°) → ${clean}SO4 + SO2↑ + 2H2O`
      : n === 3
        ? `2${clean} + 6H2SO4 (đặc, t°) → ${clean}2(SO4)3 + 3SO2↑ + 6H2O`
        : `2${clean} + 2H2SO4 (đặc, t°) → ${clean}2SO4 + SO2↑ + 2H2O`;

  return deepFreeze({
    kind: 'SulfuricAcidReactionResult',
    reactant: clean,
    mode,
    reacts: true,
    equation: eqHot,
    noteVi: `H2SO4 đặc nóng thể hiện tính oxi hóa mạnh bởi S(+6), đưa ${clean} lên hóa trị cao nhất (+${n}) và giải phóng SO2.`,
  });
}

export type SulfateIdentificationResult = Payload<
  'SulfateIdentificationResult',
  {
    readonly reagent: 'BaCl2 hoặc Ba(NO3)2 trong môi trường acid loãng';
    readonly ionicEquation: 'Ba2+ + SO4^2- → BaSO4↓ (trắng)';
    readonly precipitateMassGrams: number;
    readonly sulfateMoles: number;
    readonly distinguishesFromCarbonateVi: string;
  }
>;

export function identifySulfateWithBa2(sulfateMoles: number): SulfateIdentificationResult {
  const op = 'identifySulfateWithBa2';
  const n = validatePositive(sulfateMoles, op, 'sulfateMoles');
  const massBaSO4 = roundTo(n * 233.39, 4);
  return deepFreeze({
    kind: 'SulfateIdentificationResult',
    reagent: 'BaCl2 hoặc Ba(NO3)2 trong môi trường acid loãng',
    ionicEquation: 'Ba2+ + SO4^2- → BaSO4↓ (trắng)',
    precipitateMassGrams: massBaSO4,
    sulfateMoles: roundTo(n, 6),
    distinguishesFromCarbonateVi:
      'Kết tủa BaSO4 màu trắng không tan trong HCl hoặc HNO3 loãng dư, phân biệt hoàn toàn với BaCO3/BaSO3 (tan kèm sủi bọt khí).',
  });
}
