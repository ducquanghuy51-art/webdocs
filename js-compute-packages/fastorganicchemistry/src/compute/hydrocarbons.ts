import { FastOrganicChemistryError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertPlainObject, validatePositive } from '../internal/validation/index.js';
import type {
  AlkaneHalogenationResult,
  AreneSubstitutionResult,
  CrackingOctaneInput,
  CrackingOctaneResult,
  MarkovnikovInput,
  MarkovnikovResult,
} from '../types/index.js';

export type SupportedAlkaneName =
  | 'methane'
  | 'ethane'
  | 'propane'
  | 'butane'
  | 'isobutane'
  | 'pentane'
  | 'isopentane'
  | 'neopentane';

interface SymmetryPosition {
  readonly carbonLabel: string;
  readonly carbonDegree: 1 | 2 | 3;
  readonly equivalentHydrogens: number;
  readonly productTemplate: (halo: string) => string;
}

const ALKANE_SYMMETRY: Readonly<Record<SupportedAlkaneName, readonly SymmetryPosition[]>> = {
  methane: [{ carbonLabel: 'C1', carbonDegree: 1, equivalentHydrogens: 4, productTemplate: (h) => `${h}methane` }],
  ethane: [{ carbonLabel: 'C1/C2', carbonDegree: 1, equivalentHydrogens: 6, productTemplate: (h) => `${h}ethane` }],
  propane: [
    { carbonLabel: 'C1/C3 (bậc I)', carbonDegree: 1, equivalentHydrogens: 6, productTemplate: (h) => `1-${h}propane` },
    { carbonLabel: 'C2 (bậc II)', carbonDegree: 2, equivalentHydrogens: 2, productTemplate: (h) => `2-${h}propane` },
  ],
  butane: [
    { carbonLabel: 'C1/C4 (bậc I)', carbonDegree: 1, equivalentHydrogens: 6, productTemplate: (h) => `1-${h}butane` },
    { carbonLabel: 'C2/C3 (bậc II)', carbonDegree: 2, equivalentHydrogens: 4, productTemplate: (h) => `2-${h}butane` },
  ],
  isobutane: [
    { carbonLabel: '3 nhóm -CH3 (bậc I)', carbonDegree: 1, equivalentHydrogens: 9, productTemplate: (h) => `1-${h}-2-methylpropane` },
    { carbonLabel: 'C2 (bậc III)', carbonDegree: 3, equivalentHydrogens: 1, productTemplate: (h) => `2-${h}-2-methylpropane` },
  ],
  pentane: [
    { carbonLabel: 'C1/C5 (bậc I)', carbonDegree: 1, equivalentHydrogens: 6, productTemplate: (h) => `1-${h}pentane` },
    { carbonLabel: 'C2/C4 (bậc II)', carbonDegree: 2, equivalentHydrogens: 4, productTemplate: (h) => `2-${h}pentane` },
    { carbonLabel: 'C3 (bậc II)', carbonDegree: 2, equivalentHydrogens: 2, productTemplate: (h) => `3-${h}pentane` },
  ],
  isopentane: [
    { carbonLabel: 'C1/C5 (bậc I)', carbonDegree: 1, equivalentHydrogens: 6, productTemplate: (h) => `1-${h}-2-methylbutane` },
    { carbonLabel: 'C2 (bậc III)', carbonDegree: 3, equivalentHydrogens: 1, productTemplate: (h) => `2-${h}-2-methylbutane` },
    { carbonLabel: 'C3 (bậc II)', carbonDegree: 2, equivalentHydrogens: 2, productTemplate: (h) => `2-${h}-3-methylbutane` },
    { carbonLabel: 'C4 (bậc I)', carbonDegree: 1, equivalentHydrogens: 3, productTemplate: (h) => `1-${h}-3-methylbutane` },
  ],
  neopentane: [
    { carbonLabel: '4 nhóm -CH3 đối xứng (bậc I)', carbonDegree: 1, equivalentHydrogens: 12, productTemplate: (h) => `1-${h}-2,2-dimethylpropane` },
  ],
};

export function analyzeAlkaneHalogenation(
  alkaneName: SupportedAlkaneName,
  halogen: 'Cl2' | 'Br2' = 'Cl2',
): AlkaneHalogenationResult {
  const sym = ALKANE_SYMMETRY[alkaneName];
  if (!sym) {
    throw new FastOrganicChemistryError(
      'NOT_FOUND',
      'analyzeAlkaneHalogenation',
      `Unknown alkane "${String(alkaneName)}".`,
    );
  }

  // Relative radical halogenation reactivity 1° : 2° : 3°
  const selectivity: Record<1 | 2 | 3, number> =
    halogen === 'Cl2' ? { 1: 1, 2: 3.8, 3: 5.0 } : { 1: 1, 2: 82, 3: 1600 };
  const haloPrefix = halogen === 'Cl2' ? 'chloro' : 'bromo';

  const weighted = sym.map((pos) => ({
    ...pos,
    weight: pos.equivalentHydrogens * selectivity[pos.carbonDegree],
  }));
  const totalWeight = weighted.reduce((acc, item) => acc + item.weight, 0);

  const positions = weighted.map((item) => ({
    carbonLabel: item.carbonLabel,
    carbonDegree: item.carbonDegree,
    equivalentHydrogens: item.equivalentHydrogens,
    relativeRate: selectivity[item.carbonDegree],
    percentage: Number(((item.weight / totalWeight) * 100).toFixed(1)),
    productName: item.productTemplate(haloPrefix),
  }));

  let major = positions[0]!;
  for (const p of positions) {
    if (p.percentage > major.percentage) {
      major = p;
    }
  }

  return deepFreeze({
    kind: 'alkane-halogenation-result',
    alkaneName,
    halogen,
    distinctMonoProducts: positions.length,
    positions,
    majorProduct: major.productName,
  });
}

export function computeCrackingAndOctane(
  input: CrackingOctaneInput,
): CrackingOctaneResult {
  assertPlainObject(input, 'computeCrackingAndOctane', 'input');
  const pairs: { readonly alkane: string; readonly alkene: string; readonly equation: string }[] = [];

  if (input.alkaneCarbons !== undefined) {
    const n = Math.trunc(validatePositive(input.alkaneCarbons, 'computeCrackingAndOctane', 'alkaneCarbons'));
    if (n < 3) {
      throw new FastOrganicChemistryError(
        'INVALID_INPUT',
        'computeCrackingAndOctane',
        'Cracking requires alkane with at least 3 carbons.',
      );
    }
    for (let a = 1; a <= n - 2; a++) {
      const b = n - a;
      const alkane = `C${a}H${2 * a + 2}`;
      const alkene = `C${b}H${2 * b}`;
      pairs.push({
        alkane,
        alkene,
        equation: `C${n}H${2 * n + 2} → ${alkane} + ${alkene}`,
      });
    }
  }

  let ron = 95;
  if (input.blend && input.blend.length > 0) {
    const totalFrac = input.blend.reduce((s, item) => s + item.volumeFraction, 0);
    if (totalFrac <= 0) {
      throw new FastOrganicChemistryError('INVALID_INPUT', 'computeCrackingAndOctane', 'Total volumeFraction must be > 0.');
    }
    ron = input.blend.reduce((s, item) => s + (item.volumeFraction / totalFrac) * item.octaneRating, 0);
  }

  const roundedRon = Number(ron.toFixed(1));
  const antiknockGrade =
    roundedRon >= 95
      ? 'RON 95+ (Chống kích nổ cao)'
      : roundedRon >= 92
        ? 'RON 92 (Xăng tiêu chuẩn)'
        : 'RON < 92 (Cần reforming tăng phân nhánh / vòng thơm)';

  return deepFreeze({
    kind: 'cracking-octane-result',
    crackingPairs: pairs,
    blendOctaneNumber: {
      value: roundedRon,
      display: `RON ${roundedRon}`,
    },
    antiknockGrade,
  });
}

export function predictMarkovnikovAddition(
  input: MarkovnikovInput,
): MarkovnikovResult {
  assertPlainObject(input, 'predictMarkovnikovAddition', 'input');
  const { substrate, substrateType, leftSubstituentsH, rightSubstituentsH, reagent } = input;

  if (reagent === 'AgNO3/NH3') {
    const positive = substrateType === 'alkyne' && input.isTerminalAlkyne === true;
    return deepFreeze({
      kind: 'markovnikov-result',
      substrate,
      reagent,
      ruleApplied: 'Phản ứng thế ion kim loại của alk-1-yne',
      majorProduct: positive ? `Kết tủa vàng nhạt R-C≡CAg` : 'Không xảy ra phản ứng',
      minorProduct: null,
      observation: positive
        ? 'Xuất hiện kết tủa màu vàng nhạt đặc trưng để nhận biết alk-1-yne.'
        : 'Không có hiện tượng (không chứa nguyên tử H linh động ở C≡C đầu mạch).',
      equation: positive
        ? `${substrate} + AgNO3 + NH3 → R-C≡CAg↓ + NH4NO3`
        : `${substrate} + AgNO3/NH3 → Không phản ứng`,
    });
  }

  if (reagent === 'KMnO4') {
    return deepFreeze({
      kind: 'markovnikov-result',
      substrate,
      reagent,
      ruleApplied: 'Oxi hóa không hoàn toàn liên kết bội bằng KMnO4 loãng',
      majorProduct: substrateType === 'alkene' ? 'Diol (R-CH(OH)-CH2OH) + MnO2↓ + KOH' : 'Muối carboxylate + MnO2↓ + KOH',
      minorProduct: null,
      observation: 'Làm mất màu tím dung dịch KMnO4 và xuất hiện kết tủa nâu đen MnO2.',
      equation: `3${substrate} + 2KMnO4 + 4H2O → 3Diol + 2MnO2↓ + 2KOH`,
    });
  }

  if (reagent === 'H2' || reagent === 'Br2' || reagent === 'Cl2') {
    const desc =
      reagent === 'H2'
        ? substrateType === 'alkyne'
          ? 'Alkane (xúc tác Ni) hoặc Alkene (xúc tác Lindlar Pd/PbCO3)'
          : 'Alkane tương ứng (xúc tác Ni, t°)'
        : `Dẫn xuất đihalogen (${reagent}) — làm mất màu dung dịch nước bromine`;
    return deepFreeze({
      kind: 'markovnikov-result',
      substrate,
      reagent,
      ruleApplied: 'Phản ứng cộng tác nhân đối xứng',
      majorProduct: desc,
      minorProduct: null,
      observation:
        reagent === 'Br2'
          ? 'Làm mất màu nước bromine màu vàng nâu ngay ở điều kiện thường.'
          : 'Phản ứng cộng xảy ra hoàn toàn phá vỡ liên kết π.',
      equation: `${substrate} + ${reagent} → Sản phẩm cộng đối xứng`,
    });
  }

  // Asymmetric reagent: HBr, HCl, H2O -> Markovnikov rule
  const isSymmetric = leftSubstituentsH === rightSubstituentsH;
  const hSide = leftSubstituentsH >= rightSubstituentsH ? 'carbon bậc thấp (nhiều H hơn)' : 'carbon bậc thấp (nhiều H hơn)';
  const xSide = 'carbon bậc cao (ít H hơn)';
  const anion = reagent === 'H2O' ? '-OH' : reagent.slice(1);

  return deepFreeze({
    kind: 'markovnikov-result',
    substrate,
    reagent,
    ruleApplied: isSymmetric
      ? 'Tác nhân bất đối xứng cộng vào liên kết bội đối xứng (1 sản phẩm duy nhất)'
      : 'Quy tắc Markovnikov: H cộng vào C nhiều H hơn, X/OH cộng vào C ít H hơn',
    majorProduct:
      substrateType === 'alkyne' && reagent === 'H2O'
        ? 'Ketone (hoặc CH3CHO nếu là acetylene) qua enol kém bền'
        : isSymmetric
          ? `Sản phẩm cộng ${reagent} duy nhất`
          : `Sản phẩm chính: H vào ${hSide}, ${anion} vào ${xSide} (qua carbocation bền hơn)`,
    minorProduct: isSymmetric
      ? null
      : `Sản phẩm phụ: ${anion} vào ${hSide}, H vào ${xSide}`,
    observation:
      reagent === 'H2O'
        ? 'Cần xúc tác acid H+ (H2SO4 / H3PO4 loãng) hoặc HgSO4/H2SO4 với alkyne.'
        : 'Tạo hỗn hợp sản phẩm với sản phẩm chính chiếm ưu thế theo Markovnikov.',
    equation: `${substrate} + ${reagent} → Sản phẩm chính (Markovnikov)`,
  });
}

const ARENE_DIRECTORS: Readonly<
  Record<
    string,
    {
      readonly effect: 'ortho-para-activating' | 'ortho-para-deactivating' | 'meta-deactivating';
      readonly reactivity: 'faster' | 'slower' | 'reference';
      readonly sideChain: string | null;
    }
  >
> = {
  '-H': { effect: 'ortho-para-activating', reactivity: 'reference', sideChain: null },
  '-CH3': { effect: 'ortho-para-activating', reactivity: 'faster', sideChain: 'C6H5-COOK (acid hóa thu benzoic acid C6H5COOH)' },
  '-C2H5': { effect: 'ortho-para-activating', reactivity: 'faster', sideChain: 'C6H5-COOK + K2CO3 (cắt mạch tạo benzoic acid)' },
  '-OH': { effect: 'ortho-para-activating', reactivity: 'faster', sideChain: null },
  '-NH2': { effect: 'ortho-para-activating', reactivity: 'faster', sideChain: null },
  '-Cl': { effect: 'ortho-para-deactivating', reactivity: 'slower', sideChain: null },
  '-NO2': { effect: 'meta-deactivating', reactivity: 'slower', sideChain: null },
  '-COOH': { effect: 'meta-deactivating', reactivity: 'slower', sideChain: null },
  '-CHO': { effect: 'meta-deactivating', reactivity: 'slower', sideChain: 'C6H5-COOH' },
};

export function predictAreneSubstitution(
  substituent: '-H' | '-CH3' | '-C2H5' | '-OH' | '-NH2' | '-Cl' | '-NO2' | '-COOH' | '-CHO',
  electrophile: 'Br2/FeBr3' | 'HNO3/H2SO4' | 'H2SO4' = 'HNO3/H2SO4',
): AreneSubstitutionResult {
  const info = ARENE_DIRECTORS[substituent];
  if (!info) {
    throw new FastOrganicChemistryError(
      'NOT_FOUND',
      'predictAreneSubstitution',
      `Unsupported benzene substituent "${String(substituent)}".`,
    );
  }
  const incoming =
    electrophile === 'Br2/FeBr3' ? 'bromo' : electrophile === 'HNO3/H2SO4' ? 'nitro' : 'sulfo';

  const majorPositions: readonly ('ortho' | 'meta' | 'para')[] =
    info.effect === 'meta-deactivating' ? ['meta'] : ['ortho', 'para'];

  const majorProducts =
    substituent === '-H'
      ? [`${incoming}benzene`]
      : majorPositions.map((pos) => `${pos}-${incoming} dẫn xuất của C6H5${substituent}`);

  return deepFreeze({
    kind: 'arene-substitution-result',
    substituent,
    directingEffect: info.effect,
    reactivityVsBenzene: info.reactivity,
    majorPositions,
    majorProducts,
    sideChainOxidationProduct: info.sideChain,
  });
}
