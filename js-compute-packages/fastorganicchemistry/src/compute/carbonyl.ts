import { FastOrganicChemistryError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertPlainObject, validateNonNegative, validatePositive } from '../internal/validation/index.js';
import type {
  AcidStrengthComparisonResult,
  AcidStrengthItem,
  CarbonylTestInput,
  CarbonylTestResult,
  FischerEsterificationInput,
  FischerEsterificationResult,
} from '../types/index.js';

export function analyzeCarbonylTests(input: CarbonylTestInput): CarbonylTestResult {
  assertPlainObject(input, 'analyzeCarbonylTests', 'input');
  const moles = validateNonNegative(input.moles ?? 1, 'analyzeCarbonylTests', 'moles');

  const isAldehyde = input.groupType === 'aldehyde';
  const isKetone = input.groupType === 'ketone';
  const tollensPositive = isAldehyde;
  const agRatio = isAldehyde ? (input.isFormaldehyde ? 4 : 2) : 0;
  const iodoformPositive = Boolean(input.hasMethylCarbonylOrCarbinol);

  return deepFreeze({
    kind: 'carbonyl-test-result',
    name: input.name,
    reductionProduct: isAldehyde
      ? 'Alcohol bậc I (R-CH2OH) với NaBH4 hoặc LiAlH4'
      : isKetone
        ? 'Alcohol bậc II (R-CH(OH)-R′) với NaBH4 hoặc LiAlH4'
        : 'Không bị khử bởi NaBH4',
    tollensPositive,
    agMolesProduced: Number((moles * agRatio).toFixed(4)),
    cuOH2HeatedPositive: isAldehyde,
    iodoformPositive,
    hcnAdditionProduct:
      isAldehyde || isKetone
        ? 'Cyanohydrin (R-CH(OH)-CN hoặc R2C(OH)-CN)'
        : 'Không cộng HCN',
  });
}

export function compareAcidStrength(
  acids: readonly AcidStrengthItem[],
): AcidStrengthComparisonResult {
  if (!Array.isArray(acids) || acids.length < 2) {
    throw new FastOrganicChemistryError(
      'INVALID_INPUT',
      'compareAcidStrength',
      'Provide at least 2 acids to compare strength.',
    );
  }

  const sorted = [...acids]
    .sort((a, b) => a.pKa - b.pKa)
    .map((item, idx) => ({
      ...item,
      Ka: Number(Math.pow(10, -item.pKa).toExponential(3)),
      rank: idx + 1,
    }));

  return deepFreeze({
    kind: 'acid-strength-comparison',
    rankedStrongestToWeakest: sorted,
    strongest: sorted[0]!.name,
    weakest: sorted[sorted.length - 1]!.name,
  });
}

export function computeFischerEsterification(
  input: FischerEsterificationInput,
): FischerEsterificationResult {
  assertPlainObject(input, 'computeFischerEsterification', 'input');
  const a = validatePositive(input.acidMoles, 'computeFischerEsterification', 'acidMoles');
  const b = validatePositive(input.alcoholMoles, 'computeFischerEsterification', 'alcoholMoles');
  const kc = validatePositive(input.kc ?? 4, 'computeFischerEsterification', 'kc');

  // Solve x^2 / ((a - x)(b - x)) = Kc  =>  (Kc - 1)x^2 - Kc(a + b)x + Kc*a*b = 0
  let xEq: number;
  if (Math.abs(kc - 1) < 1e-9) {
    xEq = (a * b) / (a + b);
  } else {
    const A = kc - 1;
    const B = -kc * (a + b);
    const C = kc * a * b;
    const disc = Math.max(0, B * B - 4 * A * C);
    const r1 = (-B - Math.sqrt(disc)) / (2 * A);
    const r2 = (-B + Math.sqrt(disc)) / (2 * A);
    const limit = Math.min(a, b);
    xEq = r1 >= 0 && r1 <= limit ? r1 : r2;
  }

  const limit = Math.min(a, b);
  const theoreticalYieldPercent = Number(((xEq / limit) * 100).toFixed(2));
  const actualEster = input.actualEsterMoles !== undefined
    ? validateNonNegative(input.actualEsterMoles, 'computeFischerEsterification', 'actualEsterMoles')
    : xEq;
  const actualYieldPercent = Number(((actualEster / limit) * 100).toFixed(2));

  const limitingReagent: 'acid' | 'alcohol' | 'stoichiometric' =
    Math.abs(a - b) < 1e-9 ? 'stoichiometric' : a < b ? 'acid' : 'alcohol';

  return deepFreeze({
    kind: 'fischer-esterification-result',
    esterName: `Ester từ ${input.acidName} + ${input.alcoholName}`,
    kc,
    equilibriumEsterMoles: Number(xEq.toFixed(4)),
    equilibriumAcidMoles: Number((a - xEq).toFixed(4)),
    equilibriumAlcoholMoles: Number((b - xEq).toFixed(4)),
    equilibriumWaterMoles: Number(xEq.toFixed(4)),
    theoreticalYieldPercent,
    actualYieldPercent,
    limitingReagent,
    shiftStrategies: [
      'Dùng dư một trong hai chất đầu (acid hoặc alcohol)',
      'Dùng H2SO4 đặc vừa làm xúc tác vừa hút nước H2O để chuyển dịch cân bằng sang chiều thuận',
      'Chưng cất tách liên tục ester (có nhiệt độ sôi thấp nhất) ra khỏi hỗn hợp',
    ],
  });
}
