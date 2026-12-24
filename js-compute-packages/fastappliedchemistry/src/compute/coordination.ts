import { FastAppliedChemistryError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { makeMathValue } from '../internal/utils/math.js';
import {
  assertEntityKind,
  assertPlainObject,
  rejectUnknownKeys,
  validateFinite,
  validatePositive,
  validateRange,
} from '../internal/validation/index.js';
import type {
  ComplexCFTResult,
  ComplexEquilibriumInput,
  ComplexEquilibriumResult,
  ComplexGeometry,
  ComplexVBResult,
  CoordinationComplex,
  HybridizationType,
} from '../types/index.js';

function countOctahedralElectrons(
  d: number,
  lowSpin: boolean
): { readonly t2g: number; readonly eg: number; readonly unpaired: number } {
  if (d <= 3) return { t2g: d, eg: 0, unpaired: d };
  if (d >= 8) {
    const eg = d - 6;
    return { t2g: 6, eg, unpaired: 4 - eg };
  }
  if (lowSpin) {
    // d4..d7 low spin fills t2g first (up to 6), remainder in eg
    const t2g = Math.min(6, d);
    const eg = Math.max(0, d - 6);
    const unpaired = (t2g <= 3 ? t2g : 6 - t2g) + (eg <= 2 ? eg : 4 - eg);
    return { t2g, eg, unpaired };
  }
  // High spin: fill t2g (3), then eg (2), then pair t2g
  if (d === 4) return { t2g: 3, eg: 1, unpaired: 4 };
  if (d === 5) return { t2g: 3, eg: 2, unpaired: 5 };
  if (d === 6) return { t2g: 4, eg: 2, unpaired: 4 };
  return { t2g: 5, eg: 2, unpaired: 3 }; // d7
}

function countTetrahedralElectrons(d: number): { readonly e: number; readonly t2: number; readonly unpaired: number } {
  // Tetrahedral complexes are almost always high-spin because Δ_t ≈ (4/9) Δ_o < P
  if (d <= 2) return { e: d, t2: 0, unpaired: d };
  if (d <= 5) return { e: 2, t2: d - 2, unpaired: d };
  if (d <= 7) return { e: d - 3, t2: 3, unpaired: 10 - d };
  return { e: 4, t2: d - 4, unpaired: 10 - d };
}

/**
 * Applies Valence Bond (VB) theory to predict hybridization (sp, sp3, dsp2, d2sp3, sp3d2),
 * coordination geometry, unpaired electrons, magnetic moment (BM), and magnetism.
 */
export function analyzeComplexVB(complex: CoordinationComplex): ComplexVBResult {
  assertEntityKind(complex, 'coordination-complex', 'analyzeComplexVB', 'complex');

  const d = complex.dElectrons;
  const cn = complex.coordinationNumber;
  const strong = complex.ligandFieldStrength === 'strong';

  let hybridization: HybridizationType = 'sp3d2';
  let geometry: ComplexGeometry = 'octahedral';
  let orbitalType: 'inner-orbital' | 'outer-orbital' | 'standard' = 'standard';
  let unpaired = 0;

  if (cn === 2) {
    hybridization = 'sp';
    geometry = 'linear';
    orbitalType = 'standard';
    unpaired = d <= 5 ? d : 10 - d;
  } else if (cn === 4) {
    // d8 + strong field (e.g., [Ni(CN)4]2-, [PtCl4]2-) or d9 Cu2+ moderate/strong -> square planar dsp2
    if ((d === 8 && strong) || (d === 9 && strong)) {
      hybridization = 'dsp2';
      geometry = 'square-planar';
      orbitalType = 'inner-orbital';
      unpaired = d === 8 ? 0 : 1;
    } else {
      hybridization = 'sp3';
      geometry = 'tetrahedral';
      orbitalType = 'outer-orbital';
      unpaired = countTetrahedralElectrons(d).unpaired;
    }
  } else {
    // cn === 6 (octahedral)
    geometry = 'octahedral';
    if (d <= 3) {
      hybridization = 'd2sp3';
      orbitalType = 'inner-orbital';
      unpaired = d;
    } else if (d >= 4 && d <= 6 && strong) {
      hybridization = 'd2sp3';
      orbitalType = 'inner-orbital';
      unpaired = countOctahedralElectrons(d, true).unpaired;
    } else if (d === 7 && strong) {
      hybridization = 'd2sp3';
      orbitalType = 'inner-orbital';
      unpaired = 1;
    } else {
      hybridization = 'sp3d2';
      orbitalType = 'outer-orbital';
      unpaired = countOctahedralElectrons(d, false).unpaired;
    }
  }

  const muBM = Math.sqrt(unpaired * (unpaired + 2));
  const magnetism = unpaired > 0 ? 'paramagnetic' : 'diamagnetic';
  const signStr = complex.oxidationState >= 0 ? `${complex.oxidationState}+` : `${Math.abs(complex.oxidationState)}-`;
  const metalIon = `${complex.centralMetal}${signStr}`;

  const explanation =
    `Ion trung tâm ${metalIon} (cấu hình d^${d}) phối trí với ${cn} vị trí phối tử ${complex.ligand} (trường ${complex.ligandFieldStrength}) ` +
    `→ lai hóa ${hybridization} (${orbitalType}), hình học ${geometry}, có ${unpaired} electron độc thân → ${magnetism === 'paramagnetic' ? 'thuận từ' : 'nghịch từ'}.`;

  return deepFreeze({
    kind: 'complex-vb-analysis',
    formula: complex.formula,
    centralMetalIon: metalIon,
    dElectrons: d,
    hybridization,
    geometry,
    orbitalType,
    unpairedElectrons: unpaired,
    magnetism,
    spinOnlyMagneticMomentBM: makeMathValue(muBM, 'BM', 2),
    explanation,
  });
}

function wavelengthToColors(lambdaNm: number | null): {
  readonly absorbed: string;
  readonly observed: string;
  readonly hex: string;
} {
  if (lambdaNm === null || !Number.isFinite(lambdaNm) || lambdaNm < 380 || lambdaNm > 760) {
    return { absorbed: 'Ngoài vùng khả kiến (UV/IR)', observed: 'Không màu / Trắng', hex: '#E2E8F0' };
  }
  if (lambdaNm < 435) {
    return { absorbed: 'Tím (380–435 nm)', observed: 'Vàng lục', hex: '#A3E635' };
  }
  if (lambdaNm < 480) {
    return { absorbed: 'Xanh lam (435–480 nm)', observed: 'Vàng', hex: '#FACC15' };
  }
  if (lambdaNm < 500) {
    return { absorbed: 'Lam lục (480–500 nm)', observed: 'Cam', hex: '#FB923C' };
  }
  if (lambdaNm < 560) {
    return { absorbed: 'Lục (500–560 nm)', observed: 'Đỏ tía (Tím hồng)', hex: '#E11D48' };
  }
  if (lambdaNm < 595) {
    return { absorbed: 'Vàng lục / Vàng (560–595 nm)', observed: 'Tím', hex: '#7C3AED' };
  }
  if (lambdaNm < 650) {
    return { absorbed: 'Cam (595–650 nm)', observed: 'Xanh lam (Blue)', hex: '#2563EB' };
  }
  return { absorbed: 'Đỏ (650–760 nm)', observed: 'Xanh lục lam (Cyan-Green)', hex: '#0D9488' };
}

/**
 * Applies Crystal Field Theory (CFT) to compute d-orbital energy splitting (Δ_o or Δ_t),
 * high-spin vs low-spin electronic configuration, CFSE, absorption wavelength, and observed color.
 */
export function analyzeComplexCFT(complex: CoordinationComplex): ComplexCFTResult {
  assertEntityKind(complex, 'coordination-complex', 'analyzeComplexCFT', 'complex');

  const d = complex.dElectrons;
  const isTetrahedral = complex.coordinationNumber === 4 && !(d === 8 && complex.ligandFieldStrength === 'strong');
  const isSquarePlanar = complex.coordinationNumber === 4 && !isTetrahedral;
  const geometry: 'octahedral' | 'tetrahedral' | 'square-planar' = isTetrahedral
    ? 'tetrahedral'
    : isSquarePlanar
      ? 'square-planar'
      : 'octahedral';

  // Default spectrochemical Δ_o (cm^-1) if not explicitly provided
  const defaultDeltaO =
    complex.ligandFieldStrength === 'strong'
      ? 26500
      : complex.ligandFieldStrength === 'moderate'
        ? 18500
        : 12000;
  const defaultP = 18000; // Typical 3d pairing energy ~18000 cm^-1

  const deltaCm1 =
    complex.deltaSplittingCm1 ??
    (isTetrahedral ? Math.round((4 / 9) * defaultDeltaO) : defaultDeltaO);
  const pairingP = complex.pairingEnergyCm1 ?? defaultP;

  // Convert cm^-1 to kJ/mol: 1 cm^-1 = 0.0119627 kJ/mol
  const CM1_TO_KJMOL = 0.0119627;
  const deltaKJ = deltaCm1 * CM1_TO_KJMOL;

  let spinState: 'high-spin' | 'low-spin' | 'unique' = 'unique';
  let lowerE = 0;
  let upperE = 0;
  let unpaired = 0;
  let cfseDelta = 0;
  let configuration = '';

  if (geometry === 'tetrahedral') {
    const c = countTetrahedralElectrons(d);
    lowerE = c.e;
    upperE = c.t2;
    unpaired = c.unpaired;
    spinState = d >= 3 && d <= 6 ? 'high-spin' : 'unique';
    // CFSE = (-0.6 * e + 0.4 * t2) Δ_t
    cfseDelta = -0.6 * lowerE + 0.4 * upperE;
    configuration = `e^${lowerE} t₂^${upperE}`;
  } else if (geometry === 'square-planar') {
    lowerE = Math.min(8, d);
    upperE = Math.max(0, d - 8);
    unpaired = d === 8 ? 0 : d === 9 ? 1 : 0;
    spinState = 'low-spin';
    cfseDelta = -2.456; // Approximate d8 square planar CFSE in Δ_o units
    configuration = `(d_xz,d_yz)⁴ (d_z²)² (d_xy)² (d_x²-y²)^${upperE}`;
  } else {
    const canChooseSpin = d >= 4 && d <= 7;
    const isLowSpin = canChooseSpin
      ? complex.deltaSplittingCm1 !== undefined
        ? deltaCm1 > pairingP
        : complex.ligandFieldStrength === 'strong'
      : false;
    spinState = canChooseSpin ? (isLowSpin ? 'low-spin' : 'high-spin') : 'unique';
    const c = countOctahedralElectrons(d, isLowSpin);
    lowerE = c.t2g;
    upperE = c.eg;
    unpaired = c.unpaired;
    // CFSE = (-0.4 * t2g + 0.6 * eg) Δ_o
    cfseDelta = -0.4 * lowerE + 0.6 * upperE;
    configuration = `t₂g^${lowerE} eg^${upperE}`;
  }

  const cfseKJ = cfseDelta * deltaKJ;
  // d-d transition possible only when 1 <= d <= 9
  const absorbedNm = d >= 1 && d <= 9 ? 1e7 / deltaCm1 : null;
  const colorInfo = wavelengthToColors(absorbedNm);

  return deepFreeze({
    kind: 'complex-cft-analysis',
    formula: complex.formula,
    geometry,
    spinState,
    dElectrons: d,
    configuration,
    lowerOrbitalsElectrons: lowerE,
    upperOrbitalsElectrons: upperE,
    unpairedElectrons: unpaired,
    deltaCm1: makeMathValue(deltaCm1, 'cm⁻¹', 0),
    deltaKJPerMol: makeMathValue(deltaKJ, 'kJ/mol', 2),
    cfseInDelta: makeMathValue(cfseDelta, geometry === 'tetrahedral' ? 'Δ_t' : 'Δ_o', 2),
    cfseKJPerMol: makeMathValue(cfseKJ, 'kJ/mol', 2),
    absorbedWavelengthNm: makeMathValue(absorbedNm, 'nm', 1),
    absorbedColor: colorInfo.absorbed,
    observedColor: colorInfo.observed,
    observedHex: colorInfo.hex,
  });
}

/**
 * Computes complex formation equilibrium using overall stability constant (β),
 * free metal concentration [M], pM, and chelate (EDTA) titration volume.
 */
export function computeComplexEquilibrium(
  input: ComplexEquilibriumInput
): ComplexEquilibriumResult {
  const raw = assertPlainObject(input, 'computeComplexEquilibrium', 'input');
  rejectUnknownKeys(
    raw,
    [
      'metalName',
      'ligandName',
      'metalConcentrationM',
      'ligandConcentrationM',
      'stoichiometryN',
      'logBeta',
      'isChelate',
      'analyteVolumeMl',
    ],
    'computeComplexEquilibrium'
  );

  const cM = validatePositive(input.metalConcentrationM, 'computeComplexEquilibrium', 'metalConcentrationM');
  const cL = validatePositive(input.ligandConcentrationM, 'computeComplexEquilibrium', 'ligandConcentrationM');
  const n = Math.round(validateRange(input.stoichiometryN, 1, 6, 'computeComplexEquilibrium', 'stoichiometryN'));
  const logBeta = validateFinite(input.logBeta, 'computeComplexEquilibrium', 'logBeta');
  if (logBeta > 60 || logBeta < -20) {
    throw new FastAppliedChemistryError(
      'LIMIT_EXCEEDED',
      'computeComplexEquilibrium',
      'Giá trị logBeta phải nằm trong khoảng [-20, 60].',
      { field: 'logBeta', received: logBeta }
    );
  }

  const beta = Math.pow(10, logBeta);
  // Solve equilibrium M + nL <=> ML_n using bisection on x = [ML_n] in [0, min(cM, cL/n)]
  const maxX = Math.min(cM, cL / n);
  let lo = 0;
  let hi = maxX;
  for (let iter = 0; iter < 90; iter += 1) {
    const mid = (lo + hi) / 2;
    const freeM = Math.max(0, cM - mid);
    const freeL = Math.max(0, cL - n * mid);
    const q = mid / (Math.max(1e-300, freeM) * Math.max(1e-300, Math.pow(freeL, n)));
    if (q < beta) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  const complexM = (lo + hi) / 2;
  const freeM = Math.max(1e-30, cM - complexM);
  const pM = -Math.log10(freeM);
  const formationPct = (complexM / cM) * 100;

  const isChelate = Boolean(input.isChelate || /edta|en\b|ox|bipy/i.test(input.ligandName));
  const chelateStabilization = isChelate
    ? 'Hiệu ứng càng cua (Chelate Effect): tăng entropy ΔS° > 0 khi 1 phối tử đa càng thay thế nhiều phân tử H₂O, tạo phức cực bền (log β lớn).'
    : 'Phức phối tử đơn càng: độ bền phụ thuộc chủ yếu vào tương tác tĩnh điện và trường phối tử.';

  const eqVolMl =
    input.analyteVolumeMl !== undefined
      ? (cM * validatePositive(input.analyteVolumeMl, 'computeComplexEquilibrium', 'analyteVolumeMl') * n) / cL
      : undefined;

  const complexFormula =
    n === 1
      ? `[${input.metalName}(${input.ligandName})]`
      : `[${input.metalName}(${input.ligandName})_${n}]`;

  return deepFreeze({
    kind: 'complex-equilibrium',
    complexFormula,
    logBeta,
    betaValue: makeMathValue(beta, '', 2, `10^${logBeta.toFixed(2)}`),
    freeMetalConcentrationM: makeMathValue(freeM, 'M', 6, freeM.toExponential(3) + ' M'),
    complexConcentrationM: makeMathValue(complexM, 'M', 5),
    pM: makeMathValue(pM, 'pM', 2),
    formationPct: makeMathValue(formationPct, '%', 2),
    chelateStabilization,
    ...(eqVolMl !== undefined ? { equivalenceVolumeMl: makeMathValue(eqVolMl, 'mL', 2) } : {}),
    applications: [
      'Chuẩn độ complexon (EDTA) xác định độ cứng của nước (Ca²⁺, Mg²⁺).',
      'Y sinh: giải độc kim loại nặng (Pb²⁺, Hg²⁺), thuốc chống ung thư Cisplatin [Pt(NH₃)₂Cl₂].',
      'Xúc tác đồng thể trong công nghiệp hóa dầu & tổng hợp hữu cơ (xúc tác Wilkinson).',
    ],
  });
}
