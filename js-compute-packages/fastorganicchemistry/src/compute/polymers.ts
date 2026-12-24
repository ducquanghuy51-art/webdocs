import { deepFreeze } from '../internal/utils/freeze.js';
import { assertPlainObject, validatePositive } from '../internal/validation/index.js';
import type {
  PolymerAnalysisInput,
  PolymerAnalysisResult,
  PolymerMaterialClass,
} from '../types/index.js';

const APPLICATIONS_BY_CLASS: Readonly<Record<PolymerMaterialClass, readonly string[]>> = {
  plastic: [
    'Màng bọc, chai lọ, ống dẫn nước (PE, PP, PVC)',
    'Thủy tinh hữu cơ PMMA, hộp xốp PS, nhựa nhiệt rắn PPF',
  ],
  fiber: [
    'Tơ tự nhiên (bông, tơ tằm) & tơ bán tổng hợp (visco, cellulose acetate)',
    'Tơ tổng hợp bền cơ học: nylon-6,6, tơ capron, tơ nitron (olon)',
  ],
  rubber: [
    'Lốp xe, gioăng chịu lực/chịu dầu (cao su thiên nhiên, buna, buna-S, buna-N, isopren, chloropren)',
    'Lưu hóa cao su tạo cầu nối đisulfide (-S-S-) tăng độ bền và đàn hồi',
  ],
  adhesive: ['Keo dán epoxy, keo nhựa ure-formaldehyde, keo dán tổng hợp'],
  composite: ['Vật liệu cốt sợi thủy tinh/carbon nền nhựa polymer siêu nhẹ, bền cơ học'],
};

export function analyzePolymer(input: PolymerAnalysisInput): PolymerAnalysisResult {
  assertPlainObject(input, 'analyzePolymer', 'input');
  const unitMass = validatePositive(input.repeatUnitMass, 'analyzePolymer', 'repeatUnitMass');

  let degreeN: number;
  let averageM: number;
  if (input.averageMolarMass !== undefined) {
    averageM = validatePositive(input.averageMolarMass, 'analyzePolymer', 'averageMolarMass');
    degreeN = Math.max(1, Math.round(averageM / unitMass));
  } else if (input.degreeN !== undefined) {
    degreeN = Math.round(validatePositive(input.degreeN, 'analyzePolymer', 'degreeN'));
    averageM = Number((degreeN * unitMass).toFixed(2));
  } else {
    degreeN = 1000;
    averageM = Number((degreeN * unitMass).toFixed(2));
  }

  let copolymerMassFractionA: number | null = null;
  if (input.copolymerMonomerBMass !== undefined && input.copolymerRatioAtoB !== undefined) {
    const mB = validatePositive(input.copolymerMonomerBMass, 'analyzePolymer', 'copolymerMonomerBMass');
    const ratio = validatePositive(input.copolymerRatioAtoB, 'analyzePolymer', 'copolymerRatioAtoB');
    const massA = ratio * unitMass;
    copolymerMassFractionA = Number(((massA / (massA + mB)) * 100).toFixed(2));
  }

  return deepFreeze({
    kind: 'polymer-analysis-result',
    name: input.name,
    code: input.code,
    mechanism: input.mechanism,
    materialClass: input.materialClass,
    degreeOfPolymerization: degreeN,
    averageMolarMass: averageM,
    copolymerMassFractionA,
    typicalApplications: APPLICATIONS_BY_CLASS[input.materialClass],
  });
}
