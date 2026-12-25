import { FastAppliedChemistryError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { makeMathValue } from '../internal/utils/math.js';
import {
  assertEntityKind,
  assertPlainObject,
  rejectUnknownKeys,
  validatePositive,
  validateRange,
} from '../internal/validation/index.js';
import type {
  CropFertilizerPlanInput,
  CropFertilizerPlanResult,
  Fertilizer,
  FertilizerCompatibilityResult,
  FertilizerIncompatibility,
  FertilizerNutritionResult,
  NpkBlendInput,
  NpkBlendResult,
} from '../types/index.js';

/**
 * Computes effective nutrient grade (%N, %P2O5, %K2O) adjusted by purity if overridden.
 */
export function computeFertilizerNutrition(
  fertilizer: Fertilizer,
  overridePurityPct?: number
): FertilizerNutritionResult {
  assertEntityKind(fertilizer, 'fertilizer', 'computeFertilizerNutrition', 'fertilizer');
  const purity =
    overridePurityPct !== undefined
      ? validateRange(overridePurityPct, 0.1, 100, 'computeFertilizerNutrition', 'overridePurityPct')
      : fertilizer.purityPct;

  const scale = purity / fertilizer.purityPct;
  const nVal = Math.min(100, fertilizer.nPct * scale);
  const pVal = Math.min(100, fertilizer.p2o5Pct * scale);
  const kVal = Math.min(100, fertilizer.k2oPct * scale);
  const total = nVal + pVal + kVal;

  const gradeLabel = `${nVal.toFixed(1)}-${pVal.toFixed(1)}-${kVal.toFixed(1)}`;
  const classMap: Record<Fertilizer['category'], string> = {
    nitrogen: 'Phân đạm (cung cấp N)',
    phosphorus: 'Phân lân (đánh giá theo %P₂O₅)',
    potassium: 'Phân kali (đánh giá theo %K₂O)',
    'npk-complex': 'Phân hỗn hợp / phức hợp NPK',
    micronutrient: 'Phân vi lượng (B, Zn, Cu, Mn, Mo)',
    amendment: 'Chất cải tạo đất / khử chua',
  };

  return deepFreeze({
    kind: 'fertilizer-nutrition',
    fertilizerId: fertilizer.id,
    name: fertilizer.name,
    formula: fertilizer.chemicalFormula,
    purityPct: Number(purity.toFixed(2)),
    nPct: makeMathValue(nVal, '% N', 2),
    p2o5Pct: makeMathValue(pVal, '% P₂O₅', 2),
    k2oPct: makeMathValue(kVal, '% K₂O', 2),
    totalNutritionPct: makeMathValue(total, '%', 2),
    gradeLabel,
    classification: classMap[fertilizer.category],
  });
}

function solve3x3(
  a: readonly [readonly [number, number, number], readonly [number, number, number], readonly [number, number, number]],
  b: readonly [number, number, number]
): readonly [number, number, number] | null {
  const m = [
    [a[0][0], a[0][1], a[0][2], b[0]],
    [a[1][0], a[1][1], a[1][2], b[1]],
    [a[2][0], a[2][1], a[2][2], b[2]],
  ];

  for (let col = 0; col < 3; col += 1) {
    let pivotRow = col;
    for (let r = col + 1; r < 3; r += 1) {
      if (Math.abs(m[r]![col]!) > Math.abs(m[pivotRow]![col]!)) {
        pivotRow = r;
      }
    }
    if (Math.abs(m[pivotRow]![col]!) < 1e-10) {
      return null;
    }
    const tmp = m[col]!;
    m[col] = m[pivotRow]!;
    m[pivotRow] = tmp;

    const pivot = m[col]![col]!;
    for (let j = col; j < 4; j += 1) {
      m[col]![j] = m[col]![j]! / pivot;
    }
    for (let r = 0; r < 3; r += 1) {
      if (r === col) continue;
      const factor = m[r]![col]!;
      for (let j = col; j < 4; j += 1) {
        m[r]![j] = m[r]![j]! - factor * m[col]![j]!;
      }
    }
  }
  return [m[0]![3]!, m[1]![3]!, m[2]![3]!];
}

/**
 * Formulates an NPK blend from three fertilizer sources by solving the exact
 * 3x3 nutrient mass-balance system (N, P2O5, K2O) and checking chemical compatibility.
 */
export function formulateNpkBlend(input: NpkBlendInput): NpkBlendResult {
  const raw = assertPlainObject(input, 'formulateNpkBlend', 'input');
  rejectUnknownKeys(
    raw,
    [
      'nitrogenSource',
      'phosphorusSource',
      'potassiumSource',
      'targetN_Kg',
      'targetP2O5_Kg',
      'targetK2O_Kg',
      'totalBatchKg',
    ],
    'formulateNpkBlend'
  );

  const f1 = input.nitrogenSource;
  const f2 = input.phosphorusSource;
  const f3 = input.potassiumSource;
  assertEntityKind(f1, 'fertilizer', 'formulateNpkBlend', 'nitrogenSource');
  assertEntityKind(f2, 'fertilizer', 'formulateNpkBlend', 'phosphorusSource');
  assertEntityKind(f3, 'fertilizer', 'formulateNpkBlend', 'potassiumSource');

  const targetN = validateRange(input.targetN_Kg, 0, 1e6, 'formulateNpkBlend', 'targetN_Kg');
  const targetP = validateRange(input.targetP2O5_Kg, 0, 1e6, 'formulateNpkBlend', 'targetP2O5_Kg');
  const targetK = validateRange(input.targetK2O_Kg, 0, 1e6, 'formulateNpkBlend', 'targetK2O_Kg');

  const matrix = [
    [f1.nPct / 100, f2.nPct / 100, f3.nPct / 100] as const,
    [f1.p2o5Pct / 100, f2.p2o5Pct / 100, f3.p2o5Pct / 100] as const,
    [f1.k2oPct / 100, f2.k2oPct / 100, f3.k2oPct / 100] as const,
  ] as const;

  const solved = solve3x3(matrix, [targetN, targetP, targetK]);
  if (solved === null) {
    throw new FastAppliedChemistryError(
      'COMPUTATION_FAILED',
      'formulateNpkBlend',
      'Ba nguồn phân bón không độc lập tuyến tính về N–P₂O₅–K₂O nên không giải được hệ phối trộn.',
      { hint: 'Chọn 3 loại phân bón có hàm lượng N, P2O5, K2O khác biệt độc lập.' }
    );
  }

  const [m1, m2, m3] = solved;
  const sumActive = m1 + m2 + m3;
  const totalBatchKg =
    input.totalBatchKg !== undefined
      ? validatePositive(input.totalBatchKg, 'formulateNpkBlend', 'totalBatchKg')
      : sumActive;

  const fillerMassKg = totalBatchKg - sumActive;
  const feasible = m1 >= -1e-6 && m2 >= -1e-6 && m3 >= -1e-6 && fillerMassKg >= -1e-6;

  const warnings: string[] = [];
  if (m1 < 0 || m2 < 0 || m3 < 0) {
    warnings.push('Tồn tại khối lượng âm: tổ hợp phân phức hợp vượt quá tỉ lệ dinh dưỡng mục tiêu.');
  }
  if (fillerMassKg < -1e-6) {
    warnings.push(
      `Tổng khối lượng nguyên liệu (${sumActive.toFixed(2)} kg) lớn hơn mẻ yêu cầu (${totalBatchKg.toFixed(2)} kg).`
    );
  }

  const compat = checkFertilizerCompatibility([f1, f2, f3]);
  for (const issue of compat.issues) {
    warnings.push(`${issue.pair[0]} + ${issue.pair[1]}: ${issue.mechanism}`);
  }

  const actualTotal = Math.max(totalBatchKg, sumActive);
  const achievedN = (targetN / actualTotal) * 100;
  const achievedP = (targetP / actualTotal) * 100;
  const achievedK = (targetK / actualTotal) * 100;

  const minNonZero = Math.min(
    ...[achievedN, achievedP, achievedK].filter((v) => v > 0.01)
  );
  const norm = Number.isFinite(minNonZero) && minNonZero > 0 ? minNonZero : 1;
  const npkRatio = `${(achievedN / norm).toFixed(1)} : ${(achievedP / norm).toFixed(1)} : ${(achievedK / norm).toFixed(1)}`;

  const list = [
    { fertilizer: f1, mass: Math.max(0, m1) },
    { fertilizer: f2, mass: Math.max(0, m2) },
    { fertilizer: f3, mass: Math.max(0, m3) },
  ].map(({ fertilizer, mass }) => ({
    fertilizerId: fertilizer.id,
    name: fertilizer.name,
    massKg: Number(mass.toFixed(2)),
    massFractionPct: Number(((mass / actualTotal) * 100).toFixed(2)),
  }));

  return deepFreeze({
    kind: 'npk-blend',
    feasible,
    components: list,
    fillerMassKg: Number(Math.max(0, fillerMassKg).toFixed(2)),
    totalMassKg: Number(actualTotal.toFixed(2)),
    achievedN_Pct: makeMathValue(achievedN, '% N', 2),
    achievedP2O5_Pct: makeMathValue(achievedP, '% P₂O₅', 2),
    achievedK2O_Pct: makeMathValue(achievedK, '% K₂O', 2),
    npkRatio,
    warnings,
  });
}

/**
 * Checks chemical compatibility across a list of fertilizers to prevent
 * ammonia volatilization, phosphate retrogradation, or hygroscopic caking.
 */
export function checkFertilizerCompatibility(
  fertilizers: readonly Fertilizer[]
): FertilizerCompatibilityResult {
  if (!Array.isArray(fertilizers) || fertilizers.length < 2) {
    throw new FastAppliedChemistryError(
      'INVALID_INPUT',
      'checkFertilizerCompatibility',
      'Cần ít nhất 2 loại phân bón để kiểm tra tương kỵ.',
      { field: 'fertilizers', expected: 'length >= 2' }
    );
  }
  for (let i = 0; i < fertilizers.length; i += 1) {
    assertEntityKind(fertilizers[i], 'fertilizer', 'checkFertilizerCompatibility', `fertilizers[${i}]`);
  }

  const issues: FertilizerIncompatibility[] = [];
  for (let i = 0; i < fertilizers.length; i += 1) {
    for (let j = i + 1; j < fertilizers.length; j += 1) {
      const a = fertilizers[i]!;
      const b = fertilizers[j]!;

      // Rule 1: Ammonium fertilizer + Lime/Alkali -> NH3 gas loss
      if (
        (a.containsAmmonium && b.containsLimeOrAlkali) ||
        (b.containsAmmonium && a.containsLimeOrAlkali)
      ) {
        issues.push({
          pair: [a.name, b.name],
          severity: 'critical',
          mechanism: 'Phản ứng trao đổi ion tạo khí NH₃ bay hơi, gây thất thoát nghiêm trọng đạm.',
          reactionEquation: '2NH₄⁺ + Ca(OH)₂ → 2NH₃↑ + 2H₂O + Ca²⁺',
          recommendation: 'Bón vôi trước khi bón phân đạm ammonium ít nhất 7–15 ngày.',
        });
      }

      // Rule 2: Water-soluble superphosphate + Lime/Alkali -> insoluble Ca3(PO4)2
      if (
        (a.containsWaterSolublePhosphate && b.containsLimeOrAlkali) ||
        (b.containsWaterSolublePhosphate && a.containsLimeOrAlkali)
      ) {
        issues.push({
          pair: [a.name, b.name],
          severity: 'critical',
          mechanism:
            'Phân lân tan chuyển hóa ngược thành kết tủa Ca₃(PO₄)₂ khó tan, làm giảm hiệu quả hấp thu lân của cây.',
          reactionEquation: 'Ca(H₂PO₄)₂ + 2Ca(OH)₂ → Ca₃(PO₄)₂↓ + 4H₂O',
          recommendation: 'Không trộn trực tiếp supephotphat với vôi hoặc tro bếp.',
        });
      }

      // Rule 3: Urea + Superphosphate or Ammonium Nitrate -> hygroscopic caking
      const hasUrea = /urea|\(NH2\)2CO/i.test(a.chemicalFormula + a.name) || /urea|\(NH2\)2CO/i.test(b.chemicalFormula + b.name);
      const hasAmmoniumNitrate = a.containsNitrate && a.containsAmmonium || (b.containsNitrate && b.containsAmmonium);
      if (hasUrea && hasAmmoniumNitrate) {
        issues.push({
          pair: [a.name, b.name],
          severity: 'caution',
          mechanism: 'Hỗn hợp Urea và NH₄NO₃ hút ẩm rất mạnh, dễ chảy rữa và đóng cục khi bảo quản.',
          recommendation: 'Chỉ trộn ngay trước khi bón, không lưu kho hỗn hợp.',
        });
      }
    }
  }

  const compatible = issues.every((iss) => iss.severity !== 'critical');
  const summary =
    issues.length === 0
      ? `Cả ${fertilizers.length} loại phân bón đều tương thích hóa học, có thể phối trộn an toàn.`
      : `Phát hiện ${issues.length} cảnh báo tương kỵ khi trộn (${issues.filter((i) => i.severity === 'critical').length} nghiêm trọng).`;

  return deepFreeze({
    kind: 'fertilizer-compatibility',
    compatible,
    checkedCount: fertilizers.length,
    issues,
    summary,
  });
}

/**
 * Calculates required fertilizer mass by crop area and evaluates environmental risks
 * (nitrate groundwater leaching & surface-water eutrophication).
 */
export function computeCropFertilizerPlan(
  input: CropFertilizerPlanInput
): CropFertilizerPlanResult {
  const raw = assertPlainObject(input, 'computeCropFertilizerPlan', 'input');
  rejectUnknownKeys(
    raw,
    [
      'cropName',
      'areaHectares',
      'targetN_KgPerHa',
      'targetP2O5_KgPerHa',
      'targetK2O_KgPerHa',
      'soilRainfallMmPerYear',
      'fertilizers',
    ],
    'computeCropFertilizerPlan'
  );

  const area = validatePositive(input.areaHectares, 'computeCropFertilizerPlan', 'areaHectares');
  const nPerHa = validateRange(input.targetN_KgPerHa, 0, 1000, 'computeCropFertilizerPlan', 'targetN_KgPerHa');
  const pPerHa = validateRange(input.targetP2O5_KgPerHa, 0, 1000, 'computeCropFertilizerPlan', 'targetP2O5_KgPerHa');
  const kPerHa = validateRange(input.targetK2O_KgPerHa, 0, 1000, 'computeCropFertilizerPlan', 'targetK2O_KgPerHa');
  const rainfall = input.soilRainfallMmPerYear ?? 1800;

  if (!Array.isArray(input.fertilizers) || input.fertilizers.length !== 3) {
    throw new FastAppliedChemistryError(
      'INVALID_INPUT',
      'computeCropFertilizerPlan',
      'Cần truyền bộ 3 nguồn phân bón [đạm, lân, kali].',
      { field: 'fertilizers' }
    );
  }

  const totalN = area * nPerHa;
  const totalP = area * pPerHa;
  const totalK = area * kPerHa;

  const blend = formulateNpkBlend({
    nitrogenSource: input.fertilizers[0],
    phosphorusSource: input.fertilizers[1],
    potassiumSource: input.fertilizers[2],
    targetN_Kg: totalN,
    targetP2O5_Kg: totalP,
    targetK2O_Kg: totalK,
  });

  const hasNitrate = input.fertilizers.some((f) => f.containsNitrate);
  const leachingScore = nPerHa * (rainfall / 1500) * (hasNitrate ? 1.35 : 1.0);
  const nitrateLeachingRisk =
    leachingScore > 220 ? 'high' : leachingScore > 120 ? 'moderate' : 'low';
  const eutrophicationRisk =
    nPerHa + pPerHa > 260 ? 'high' : nPerHa + pPerHa > 150 ? 'moderate' : 'low';

  const environmentalNotes: string[] = [
    `Nguy cơ rửa trôi nitrate (NO₃⁻): ${nitrateLeachingRisk.toUpperCase()} (lượng mưa ${rainfall} mm/năm).`,
    `Nguy cơ phú dưỡng nguồn nước mặt (dư thừa N, P): ${eutrophicationRisk.toUpperCase()}.`,
    'Chia nhỏ lượng phân đạm thành 2–3 lần bón thúc theo giai đoạn sinh trưởng để tăng hiệu suất hấp thu và giảm tồn dư NO₃⁻.',
  ];

  return deepFreeze({
    kind: 'crop-fertilizer-plan',
    cropName: String(input.cropName),
    areaHectares: Number(area.toFixed(3)),
    totalN_Kg: makeMathValue(totalN, 'kg N', 2),
    totalP2O5_Kg: makeMathValue(totalP, 'kg P₂O₅', 2),
    totalK2O_Kg: makeMathValue(totalK, 'kg K₂O', 2),
    recommendedDoses: blend.components.map((c) => ({
      fertilizerName: c.name,
      massKg: c.massKg,
      kgPerHa: Number((c.massKg / area).toFixed(2)),
    })),
    nitrateLeachingRisk,
    eutrophicationRisk,
    environmentalNotes,
  });
}
