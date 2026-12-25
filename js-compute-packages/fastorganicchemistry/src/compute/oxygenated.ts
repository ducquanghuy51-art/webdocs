import { deepFreeze } from '../internal/utils/freeze.js';
import { assertPlainObject, validateNonNegative, validatePositive } from '../internal/validation/index.js';
import type {
  AlcoholAnalysisInput,
  AlcoholAnalysisResult,
  PhenolReactivityResult,
  ZaitsevInput,
  ZaitsevResult,
} from '../types/index.js';

export function predictZaitsevElimination(input: ZaitsevInput): ZaitsevResult {
  assertPlainObject(input, 'predictZaitsevElimination', 'input');

  if (input.medium === 'aqueous-NaOH') {
    const alcoholName = input.haloalkaneName.replace(/chloro|bromo|iodo/i, 'hydroxy-');
    return deepFreeze({
      kind: 'zaitsev-result',
      mechanism: 'SN-hydrolysis',
      majorProduct: `Alcohol tương ứng (${alcoholName}) + Na${input.halogen}`,
      minorProduct: null,
      ruleExplanation:
        'Trong dung dịch NaOH loãng đun nóng, dẫn xuất halogen ưu tiên phản ứng thủy phân (thế -X bằng -OH).',
      equation: `R-${input.halogen} + NaOH (H2O, t°) → R-OH + Na${input.halogen}`,
    });
  }

  const symmetric = input.betaCarbonLeftH === input.betaCarbonRightH;
  const majorAlkene =
    input.majorAlkeneName ??
    (symmetric
      ? 'Alkene duy nhất'
      : 'Alkene nhiều nhóm thế hơn (tách H ở carbon β có ít nguyên tử H hơn)');
  const minorAlkene =
    symmetric
      ? null
      : input.minorAlkeneName ?? 'Alkene ít nhóm thế hơn (sản phẩm phụ Hofmann)';

  return deepFreeze({
    kind: 'zaitsev-result',
    mechanism: 'E-elimination-Zaitsev',
    majorProduct: majorAlkene,
    minorProduct: minorAlkene,
    ruleExplanation:
      'Quy tắc Zaitsev (KOH/C2H5OH, t°): Nguyên tử X tách cùng nguyên tử H ở carbon bên cạnh có bậc cao hơn (ít H hơn) tạo alkene bền hơn.',
    equation: `${input.haloalkaneName} + KOH (EtOH, t°) → ${majorAlkene} + K${input.halogen} + H2O`,
  });
}

export function analyzeAlcoholProperties(
  input: AlcoholAnalysisInput,
): AlcoholAnalysisResult {
  assertPlainObject(input, 'analyzeAlcoholProperties', 'input');
  const c = Math.trunc(validatePositive(input.carbonCount, 'analyzeAlcoholProperties', 'carbonCount'));
  const oh = Math.trunc(validatePositive(input.ohCount, 'analyzeAlcoholProperties', 'ohCount'));
  const moles = validateNonNegative(input.moles ?? 1, 'analyzeAlcoholProperties', 'moles');

  // Empirical boiling point approximation for saturated alcohols (°C)
  const baseBp = 65 + (c - 1) * 18.5 + (oh - 1) * 95 - (input.degree - 1) * 14;
  const cuoOxidationProduct =
    input.degree === 1
      ? 'Aldehyde (R-CHO) + Cu↓ + H2O'
      : input.degree === 2
        ? 'Ketone (R-CO-R′) + Cu↓ + H2O'
        : 'Không bị oxi hóa bởi CuO đun nóng (alcohol bậc III)';

  const dehydration140C =
    oh === 1 ? 'Ether đối xứng (R-O-R) + H2O (H2SO4 đặc, 140 °C)' : 'Ether vòng / đa chức nội phân tử';
  const dehydration170C =
    c >= 2
      ? 'Alkene (theo quy tắc Zaitsev) + H2O (H2SO4 đặc, 170 °C)'
      : 'Không tách nước tạo alkene (chỉ có 1 nguyên tử C)';

  const formsCuOH2Complex = oh >= 2 && input.vicinalOh;

  return deepFreeze({
    kind: 'alcohol-analysis-result',
    name: input.name,
    degree: input.degree,
    hBondStrength: oh >= 2 ? 'strong-polyol' : 'moderate-monol',
    estimatedBoilingPointC: Number(baseBp.toFixed(1)),
    h2MolesWithNa: Number(((moles * oh) / 2).toFixed(4)),
    cuoOxidationProduct,
    dehydration140C,
    dehydration170C,
    formsCuOH2Complex,
  });
}

export function analyzePhenolReactivity(): PhenolReactivityResult {
  return deepFreeze({
    kind: 'phenol-reactivity-result',
    acidStrengthOrder: [
      'C2H5OH (pKa ≈ 15.9)',
      'H2O (pKa = 14.0)',
      'C6H5OH (pKa ≈ 9.95)',
      'H2CO3 (pKa1 ≈ 6.35)',
      'CH3COOH (pKa ≈ 4.76)',
    ],
    pKa: 9.95,
    reactsWithNa: true,
    reactsWithNaOH: true,
    reactsWithNaHCO3: false,
    br2WaterProduct: '2,4,6-tribromophenol (kết tủa trắng) + 3HBr',
    hno3Product: '2,4,6-trinitrophenol (axit picric, kết tủa vàng) + 3H2O',
    mutualInfluenceNote:
      'Vòng benzene hút electron làm tăng độ phân cực liên kết O-H (tính acid yếu mạnh hơn alcohol); ngược lại nhóm -OH đẩy electron làm giàu mật độ e ở vị trí ortho/para khiến phản ứng thế Br2/HNO3 rất dễ xảy ra.',
  });
}
