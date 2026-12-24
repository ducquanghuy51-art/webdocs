import { ORGANIC_CONSTANTS, computeDegreeOfUnsaturation } from '../core/factories.js';
import { FastOrganicChemistryError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import {
  assertPlainObject,
  validateNonNegative,
  validatePositive,
} from '../internal/validation/index.js';
import type {
  BigRat,
  ClassificationResult,
  ElementalAnalysisInput,
  EmpiricalFormulaResult,
  FunctionalGroupType,
  IrAnalysisResult,
  IrBandMatch,
  IrSpectrumEntity,
  IsomerEnumerationResult,
  IsomerRecord,
  IupacNameResult,
  IupacNameSpec,
  MolecularFormulaResult,
  MsAnalysisResult,
  MsSpectrumEntity,
  OrganicFormulaEntity,
  OrganicMoleculeEntity,
  PurificationInput,
  PurificationRecommendation,
} from '../types/index.js';

function gcdBigInt(a: bigint, b: bigint): bigint {
  let x = a < 0n ? -a : a;
  let y = b < 0n ? -b : b;
  while (y !== 0n) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x === 0n ? 1n : x;
}

function makeBigRat(num: bigint, den: bigint): BigRat {
  const g = gcdBigInt(num, den);
  return { num: num / g, den: den / g };
}

export function classifyOrganicCompound(
  entity: OrganicMoleculeEntity | OrganicFormulaEntity,
): ClassificationResult {
  if (entity.kind === 'organic-molecule') {
    let primary = 0;
    let secondary = 0;
    let tertiary = 0;
    let quaternary = 0;
    for (const atom of entity.atoms) {
      if (atom.element === 'C') {
        if (atom.carbonDegree === 1) primary += 1;
        else if (atom.carbonDegree === 2) secondary += 1;
        else if (atom.carbonDegree === 3) tertiary += 1;
        else if (atom.carbonDegree === 4) quaternary += 1;
      }
    }
    const groups = entity.functionalGroups;
    const primaryClass: FunctionalGroupType | 'hydrocarbon-derivative' =
      groups[0] ?? 'alkane';
    const k = entity.degreeOfUnsaturation;
    const seriesMap: Record<string, string> = {
      alkane: 'CnH2n+2 (n ≥ 1)',
      alkene: 'CnH2n (n ≥ 2)',
      alkyne: 'CnH2n-2 (n ≥ 2)',
      arene: 'CnH2n-6 (n ≥ 6)',
      alcohol: 'CnH2n+1OH (n ≥ 1)',
      phenol: 'CnH2n-7OH (n ≥ 6)',
      aldehyde: 'CnH2nO (n ≥ 1)',
      ketone: 'CnH2nO (n ≥ 3)',
      carboxylic_acid: 'CnH2nO2 (n ≥ 1)',
      ester: 'CnH2nO2 (n ≥ 2)',
      amine: 'CnH2n+3N (n ≥ 1)',
      amino_acid: 'H2N-R-COOH',
    };
    return deepFreeze({
      kind: 'classification-result',
      formula: entity.formula,
      primaryClass,
      functionalGroups: [...groups],
      degreeOfUnsaturation: k,
      piBondsAndRingsSummary:
        k === 0
          ? 'Mạch hở no (0 liên kết π, 0 vòng)'
          : `Tổng số liên kết π + vòng = ${k}`,
      carbonDegrees: { primary, secondary, tertiary, quaternary },
      homologousSeries: seriesMap[primaryClass] ?? 'Dẫn xuất hydrocarbon',
    });
  }

  if (entity.kind === 'organic-formula') {
    const c = entity.counts;
    const k = entity.degreeOfUnsaturation;
    const groups: FunctionalGroupType[] = [];
    if (c.O === 0 && c.N === 0 && c.Cl === 0 && c.Br === 0 && c.I === 0 && c.F === 0) {
      if (k === 0) groups.push('alkane');
      else if (k === 1) groups.push('alkene');
      else if (k === 2) groups.push('alkyne');
      else if (k >= 4 && c.C >= 6) groups.push('arene');
    } else if (c.N > 0 && c.O >= 2) {
      groups.push('amino_acid');
    } else if (c.N > 0) {
      groups.push('amine');
    } else if (c.O === 1 && k === 0) {
      groups.push('alcohol', 'ether');
    } else if (c.O === 1 && k === 1) {
      groups.push('aldehyde', 'ketone');
    } else if (c.O === 1 && k >= 4 && c.C >= 6) {
      groups.push('phenol');
    } else if (c.O === 2 && k === 1) {
      groups.push('carboxylic_acid', 'ester');
    } else if (c.Cl + c.Br + c.I + c.F > 0) {
      groups.push('haloalkane');
    }
    const primaryClass: FunctionalGroupType | 'hydrocarbon-derivative' =
      groups[0] ?? 'hydrocarbon-derivative';

    return deepFreeze({
      kind: 'classification-result',
      formula: entity.formulaString,
      primaryClass,
      functionalGroups: groups,
      degreeOfUnsaturation: k,
      piBondsAndRingsSummary:
        k === 0
          ? 'No, mạch hở (k = 0)'
          : `Độ bất bão hòa k = ${k} (tổng π + vòng)`,
      carbonDegrees: { primary: 0, secondary: 0, tertiary: 0, quaternary: 0 },
      homologousSeries:
        primaryClass === 'alkane'
          ? 'CnH2n+2'
          : primaryClass === 'alkene'
            ? 'CnH2n'
            : primaryClass === 'arene'
              ? 'CnH2n-6'
              : 'Xác định theo nhóm chức',
    });
  }

  throw new FastOrganicChemistryError(
    'WRONG_KIND',
    'classifyOrganicCompound',
    'Expected OrganicMoleculeEntity or OrganicFormulaEntity.',
  );
}

export function selectPurificationMethod(
  input: PurificationInput,
): PurificationRecommendation {
  assertPlainObject(input, 'selectPurificationMethod', 'input');
  if (!Array.isArray(input.components) || input.components.length < 2) {
    throw new FastOrganicChemistryError(
      'INVALID_INPUT',
      'selectPurificationMethod',
      'Mixture must include at least 2 components.',
    );
  }
  const [a, b] = input.components;
  if (!a || !b) {
    throw new FastOrganicChemistryError('INVALID_INPUT', 'selectPurificationMethod', 'Missing components.');
  }

  if (input.heatSensitive || (a.polarity && b.polarity && a.polarity !== b.polarity && a.state === 'solid' && b.state === 'solid' && a.solubilityWater === b.solubilityWater)) {
    return deepFreeze({
      kind: 'purification-recommendation',
      method: 'column-chromatography',
      methodVi: 'Sắc ký cột (Column Chromatography)',
      rationale:
        'Các chất có độ phân cực / tốc độ hấp phụ khác nhau trên pha tĩnh hoặc kém bền nhiệt nên tách tốt bằng sắc ký cột.',
      conditions: [
        'Pha tĩnh: silica gel hoặc Al2O3',
        'Pha động: hệ dung môi rửa giải phù hợp độ phân cực',
        'Không cần đun nóng ở nhiệt độ cao',
      ],
      deltaBoilingPointC: null,
    });
  }

  if (a.state === 'solid' && b.state === 'solid') {
    return deepFreeze({
      kind: 'purification-recommendation',
      method: 'recrystallization',
      methodVi: 'Kết tinh lại (Recrystallization)',
      rationale:
        'Hỗn hợp chất rắn có độ tan khác nhau nhiều theo nhiệt độ trong cùng một dung môi thích hợp.',
      conditions: [
        'Hòa tan bão hòa ở nhiệt độ cao',
        'Lọc nóng loại tạp không tan',
        'Làm lạnh chậm để chất tinh khiết kết tinh lại',
      ],
      deltaBoilingPointC: null,
    });
  }

  if (a.state === 'liquid' && b.state === 'liquid') {
    if (input.miscible === false) {
      return deepFreeze({
        kind: 'purification-recommendation',
        method: 'liquid-extraction',
        methodVi: 'Chiết lỏng – lỏng (Phễu chiết)',
        rationale:
          'Hai chất lỏng không hòa tan vào nhau (tách lớp theo khối lượng riêng) nên tách trực tiếp bằng phễu chiết.',
        conditions: [
          'Hai pha lỏng không trộn lẫn (ví dụ nước và hexane/dầu ăn)',
          'Để yên phân lớp rõ rồi mở khóa phễu chiết lấy lớp dưới trước',
        ],
        deltaBoilingPointC: null,
      });
    }

    const bpA = a.boilingPointC;
    const bpB = b.boilingPointC;
    if (bpA !== undefined && bpB !== undefined) {
      const delta = Math.abs(bpA - bpB);
      if (delta >= 25) {
        return deepFreeze({
          kind: 'purification-recommendation',
          method: 'simple-distillation',
          methodVi: 'Chưng cất thường (Simple Distillation)',
          rationale: `Hai chất lỏng tan lẫn có chênh lệch nhiệt độ sôi lớn (Δt_s = ${delta.toFixed(1)} °C ≥ 25 °C).`,
          conditions: [
            'Δt_s lớn (≥ 25 °C)',
            'Chất sôi thấp bay hơi trước và ngưng tụ trong ống sinh hàn',
          ],
          deltaBoilingPointC: Number(delta.toFixed(1)),
        });
      }
      return deepFreeze({
        kind: 'purification-recommendation',
        method: 'fractional-distillation',
        methodVi: 'Chưng cất phân đoạn (Fractional Distillation)',
        rationale: `Hai chất lỏng tan lẫn có nhiệt độ sôi gần nhau (Δt_s = ${delta.toFixed(1)} °C < 25 °C), cần cột phân đoạn.`,
        conditions: [
          'Sử dụng cột phân đoạn (Vigreux / tháp chưng cất)',
          'Kiểm soát nhiệt độ đỉnh cột chính xác',
        ],
        deltaBoilingPointC: Number(delta.toFixed(1)),
      });
    }
  }

  return deepFreeze({
    kind: 'purification-recommendation',
    method: 'liquid-extraction',
    methodVi: 'Chiết lỏng – rắn / Chiết dung môi',
    rationale: 'Chọn dung môi hòa tan chọn lọc một cấu tử rồi tách pha và cô đuổi dung môi.',
    conditions: ['Dung môi dễ bay hơi, không phản ứng với chất cần tách'],
    deltaBoilingPointC: null,
  });
}

export function determineEmpiricalFormula(
  input: ElementalAnalysisInput,
): EmpiricalFormulaResult {
  assertPlainObject(input, 'determineEmpiricalFormula', 'input');
  const m = ORGANIC_CONSTANTS.atomicMasses;
  const moles: Record<string, number> = {};
  const percents: Record<string, number> = {};

  if (input.mode === 'percent') {
    const pC = validatePositive(input.percentC, 'determineEmpiricalFormula', 'percentC');
    const pH = validateNonNegative(input.percentH ?? 0, 'determineEmpiricalFormula', 'percentH');
    const pN = validateNonNegative(input.percentN ?? 0, 'determineEmpiricalFormula', 'percentN');
    const pCl = validateNonNegative(input.percentCl ?? 0, 'determineEmpiricalFormula', 'percentCl');
    const pBr = validateNonNegative(input.percentBr ?? 0, 'determineEmpiricalFormula', 'percentBr');
    const sumOther = pC + pH + pN + pCl + pBr;
    const pO =
      input.percentO !== undefined
        ? validateNonNegative(input.percentO, 'determineEmpiricalFormula', 'percentO')
        : Math.max(0, Number((100 - sumOther).toFixed(4)));

    const total = sumOther + pO;
    if (total > 101.5 || total < 98.5) {
      throw new FastOrganicChemistryError(
        'INVALID_INPUT',
        'determineEmpiricalFormula',
        `Elemental percentages must sum to ~100%, received ${total.toFixed(2)}%.`,
      );
    }

    moles['C'] = pC / m.C;
    percents['C'] = Number(pC.toFixed(2));
    if (pH > 0) {
      moles['H'] = pH / m.H;
      percents['H'] = Number(pH.toFixed(2));
    }
    if (pO > 0.05) {
      moles['O'] = pO / m.O;
      percents['O'] = Number(pO.toFixed(2));
    }
    if (pN > 0) {
      moles['N'] = pN / m.N;
      percents['N'] = Number(pN.toFixed(2));
    }
    if (pCl > 0) {
      moles['Cl'] = pCl / m.Cl;
      percents['Cl'] = Number(pCl.toFixed(2));
    }
    if (pBr > 0) {
      moles['Br'] = pBr / m.Br;
      percents['Br'] = Number(pBr.toFixed(2));
    }
  } else if (input.mode === 'combustion') {
    const sampleMass = validatePositive(input.sampleMassG, 'determineEmpiricalFormula', 'sampleMassG');
    const mCO2 = validatePositive(input.massCO2G, 'determineEmpiricalFormula', 'massCO2G');
    const mH2O = validateNonNegative(input.massH2OG ?? 0, 'determineEmpiricalFormula', 'massH2OG');
    const vN2 = validateNonNegative(input.volumeN2L_dkc ?? 0, 'determineEmpiricalFormula', 'volumeN2L_dkc');
    const vm = input.molarVolumeL ?? ORGANIC_CONSTANTS.molarVolumeDkcL;

    const nC = mCO2 / 44;
    const nH = (mH2O / 18) * 2;
    const nN = (vN2 / vm) * 2;
    const massKnown = nC * m.C + nH * m.H + nN * m.N;
    if (massKnown > sampleMass + 0.05) {
      throw new FastOrganicChemistryError(
        'COMPUTATION_FAILED',
        'determineEmpiricalFormula',
        `Combustion C+H+N mass (${massKnown.toFixed(3)} g) exceeds sample mass (${sampleMass.toFixed(3)} g).`,
      );
    }
    const massO = Math.max(0, sampleMass - massKnown);
    const nO = massO / m.O;

    moles['C'] = nC;
    percents['C'] = Number((((nC * m.C) / sampleMass) * 100).toFixed(2));
    if (nH > 1e-6) {
      moles['H'] = nH;
      percents['H'] = Number((((nH * m.H) / sampleMass) * 100).toFixed(2));
    }
    if (nO > 1e-4 && (massO / sampleMass) * 100 > 0.2) {
      moles['O'] = nO;
      percents['O'] = Number(((massO / sampleMass) * 100).toFixed(2));
    }
    if (nN > 1e-6) {
      moles['N'] = nN;
      percents['N'] = Number((((nN * m.N) / sampleMass) * 100).toFixed(2));
    }
  } else {
    throw new FastOrganicChemistryError(
      'INVALID_OPTION',
      'determineEmpiricalFormula',
      `Mode must be "percent" or "combustion", received "${String(input.mode)}".`,
    );
  }

  const positiveValues = Object.values(moles).filter((v) => v > 1e-9);
  const minMol = Math.min(...positiveValues);
  const rawRatios: Record<string, number> = {};
  for (const [el, n] of Object.entries(moles)) {
    rawRatios[el] = n / minMol;
  }

  let bestMult = 1;
  let bestErr = Number.POSITIVE_INFINITY;
  for (let mult = 1; mult <= 12; mult++) {
    let err = 0;
    for (const r of Object.values(rawRatios)) {
      const scaled = r * mult;
      err += Math.abs(scaled - Math.round(scaled));
    }
    if (err < bestErr - 1e-4) {
      bestErr = err;
      bestMult = mult;
      if (err < 0.04 * Object.keys(rawRatios).length) {
        break;
      }
    }
  }

  const counts: Record<string, number> = {};
  const exactRatios: Record<string, BigRat> = {};
  const order = ['C', 'H', 'O', 'N', 'Cl', 'Br'];
  let empiricalFormula = '';
  let empiricalMolarMass = 0;

  for (const el of order) {
    const r = rawRatios[el];
    if (r !== undefined) {
      const count = Math.max(1, Math.round(r * bestMult));
      counts[el] = count;
      exactRatios[el] = makeBigRat(BigInt(count), BigInt(bestMult));
      empiricalFormula += count === 1 ? el : `${el}${count}`;
      empiricalMolarMass += count * (m[el as keyof typeof m] ?? 0);
    }
  }

  return deepFreeze({
    kind: 'empirical-formula-result',
    empiricalFormula,
    counts,
    exactRatios,
    empiricalMolarMass: Number(empiricalMolarMass.toFixed(2)),
    elementalPercents: percents,
  });
}

export function determineMolecularFormula(
  empirical: EmpiricalFormulaResult,
  molarMassOrMs: number | MsSpectrumEntity,
): MolecularFormulaResult {
  const targetM =
    typeof molarMassOrMs === 'number'
      ? validatePositive(molarMassOrMs, 'determineMolecularFormula', 'molarMass')
      : molarMassOrMs.molecularIonMz;

  const ratio = targetM / empirical.empiricalMolarMass;
  const n = Math.max(1, Math.round(ratio));
  if (Math.abs(ratio - n) > 0.15) {
    throw new FastOrganicChemistryError(
      'COMPUTATION_FAILED',
      'determineMolecularFormula',
      `Molar mass ${targetM} is not an integer multiple of empirical mass ${empirical.empiricalMolarMass} (ratio = ${ratio.toFixed(3)}).`,
    );
  }

  const counts: Record<string, number> = {};
  let molecularFormula = '';
  for (const el of ['C', 'H', 'O', 'N', 'Cl', 'Br']) {
    const base = empirical.counts[el];
    if (base !== undefined) {
      const scaled = base * n;
      counts[el] = scaled;
      molecularFormula += scaled === 1 ? el : `${el}${scaled}`;
    }
  }

  const k = computeDegreeOfUnsaturation({
    C: counts['C'] ?? 0,
    H: counts['H'] ?? 0,
    O: counts['O'] ?? 0,
    N: counts['N'] ?? 0,
    Cl: counts['Cl'] ?? 0,
    Br: counts['Br'] ?? 0,
  });

  return deepFreeze({
    kind: 'molecular-formula-result',
    empiricalFormula: empirical.empiricalFormula,
    molecularFormula,
    multiplierN: n,
    molarMass: Number((empirical.empiricalMolarMass * n).toFixed(2)),
    degreeOfUnsaturation: k,
    counts,
  });
}

export function analyzeIrSpectrum(spectrum: IrSpectrumEntity): IrAnalysisResult {
  if (spectrum.kind !== 'ir-spectrum') {
    throw new FastOrganicChemistryError('WRONG_KIND', 'analyzeIrSpectrum', 'Expected IrSpectrumEntity.');
  }

  const matches: IrBandMatch[] = [];
  const detectedSet = new Set<string>();
  const hasCarbonyl = spectrum.peaks.some((p) => p.wavenumber >= 1680 && p.wavenumber <= 1760);

  for (const peak of spectrum.peaks) {
    const wn = peak.wavenumber;
    if (wn >= 3200 && wn <= 3600 && peak.shape === 'broad') {
      matches.push({
        wavenumber: wn,
        transmittance: peak.transmittance,
        bond: 'O-H (alcohol/phenol)',
        functionalGroup: 'alcohol',
        description: 'Đỉnh tù rộng đặc trưng liên kết hydrogen của nhóm -OH (3200–3600 cm⁻¹)',
        confidence: 'high',
      });
      detectedSet.add('-OH (Alcohol / Phenol)');
    } else if (wn >= 2500 && wn <= 3250 && peak.shape === 'broad' && hasCarbonyl) {
      matches.push({
        wavenumber: wn,
        transmittance: peak.transmittance,
        bond: 'O-H (carboxylic acid)',
        functionalGroup: 'carboxylic_acid',
        description: 'Dải rộng 2500–3300 cm⁻¹ đi kèm C=O xác nhận nhóm -COOH',
        confidence: 'high',
      });
      detectedSet.add('-COOH (Carboxylic acid)');
    } else if (wn >= 3300 && wn <= 3500 && peak.shape !== 'broad') {
      matches.push({
        wavenumber: wn,
        transmittance: peak.transmittance,
        bond: 'N-H',
        functionalGroup: 'amine',
        description: 'Dao động hóa trị N-H của nhóm amine / amide (3300–3500 cm⁻¹)',
        confidence: 'high',
      });
      detectedSet.add('-NH2 / -NH- (Amine)');
    } else if (wn >= 2100 && wn <= 2260) {
      matches.push({
        wavenumber: wn,
        transmittance: peak.transmittance,
        bond: 'C≡C',
        functionalGroup: 'C#C',
        description: 'Liên kết ba C≡C của alkyne (2100–2260 cm⁻¹)',
        confidence: 'high',
      });
      detectedSet.add('C≡C (Alkyne)');
    } else if (wn >= 1680 && wn <= 1760) {
      const fg: FunctionalGroupType =
        wn >= 1735 ? 'ester' : wn >= 1720 ? 'aldehyde' : hasCarbonyl && spectrum.peaks.some((p) => p.wavenumber >= 2500 && p.wavenumber <= 3250 && p.shape === 'broad') ? 'carboxylic_acid' : 'ketone';
      matches.push({
        wavenumber: wn,
        transmittance: peak.transmittance,
        bond: 'C=O',
        functionalGroup: fg,
        description: `Đỉnh nhọn mạnh đặc trưng nhóm carbonyl C=O (${wn} cm⁻¹)`,
        confidence: 'high',
      });
      detectedSet.add(
        fg === 'ester'
          ? 'C=O (Ester)'
          : fg === 'carboxylic_acid'
            ? 'C=O (Carboxylic acid)'
            : 'C=O (Aldehyde / Ketone)',
      );
    } else if (wn >= 1620 && wn <= 1679) {
      matches.push({
        wavenumber: wn,
        transmittance: peak.transmittance,
        bond: 'C=C',
        functionalGroup: 'C=C',
        description: 'Liên kết đôi C=C của alkene (1620–1680 cm⁻¹)',
        confidence: 'medium',
      });
      detectedSet.add('C=C (Alkene)');
    } else if (wn >= 2850 && wn <= 3000) {
      matches.push({
        wavenumber: wn,
        transmittance: peak.transmittance,
        bond: 'C-H (sp3)',
        functionalGroup: 'C-H',
        description: 'Dao động hóa trị C-H no (2850–3000 cm⁻¹)',
        confidence: 'medium',
      });
    } else if (wn >= 1050 && wn <= 1300) {
      matches.push({
        wavenumber: wn,
        transmittance: peak.transmittance,
        bond: 'C-O',
        functionalGroup: hasCarbonyl ? 'ester' : 'alcohol',
        description: 'Dao động hóa trị C-O vùng 1050–1300 cm⁻¹',
        confidence: 'medium',
      });
    }
  }

  const detectedGroups = [...detectedSet];
  return deepFreeze({
    kind: 'ir-analysis-result',
    compoundName: spectrum.compoundName,
    matches,
    detectedGroups,
    summary:
      detectedGroups.length > 0
        ? `Nhận diện nhóm chức đặc trưng: ${detectedGroups.join(', ')}.`
        : 'Chỉ xuất hiện tín hiệu khung C-H / vùng dấu vân tay.',
  });
}

const COMMON_MS_LOSSES: Readonly<Record<number, string>> = {
  15: 'Mất gốc -CH3 (m/z 15)',
  17: 'Mất gốc -OH (m/z 17)',
  18: 'Mất phân tử H2O (m/z 18)',
  28: 'Mất CO hoặc C2H4 (m/z 28)',
  29: 'Mất gốc -CHO hoặc -C2H5 (m/z 29)',
  31: 'Mất gốc -OCH3 hoặc -CH2OH (m/z 31)',
  43: 'Mất gốc CH3CO- hoặc C3H7- (m/z 43)',
  45: 'Mất gốc -COOH hoặc -OC2H5 (m/z 45)',
};

export function analyzeMsSpectrum(spectrum: MsSpectrumEntity): MsAnalysisResult {
  if (spectrum.kind !== 'ms-spectrum') {
    throw new FastOrganicChemistryError('WRONG_KIND', 'analyzeMsSpectrum', 'Expected MsSpectrumEntity.');
  }

  let basePeak = spectrum.fragments[0]!;
  for (const f of spectrum.fragments) {
    if (f.intensity > basePeak.intensity) {
      basePeak = f;
    }
  }
  const mPlus = spectrum.molecularIonMz;
  const nitrogenRule = Math.round(mPlus) % 2 === 1 ? 'odd-nitrogens' : 'even-or-zero-nitrogens';

  const neutralLosses: {
    readonly deltaMz: number;
    readonly fromMz: number;
    readonly toMz: number;
    readonly candidateLoss: string;
  }[] = [];

  for (const f of spectrum.fragments) {
    if (f.mz < mPlus) {
      const delta = Math.round(mPlus - f.mz);
      const loss = COMMON_MS_LOSSES[delta];
      if (loss) {
        neutralLosses.push({
          deltaMz: delta,
          fromMz: mPlus,
          toMz: f.mz,
          candidateLoss: loss,
        });
      }
    }
  }

  return deepFreeze({
    kind: 'ms-analysis-result',
    compoundName: spectrum.compoundName,
    molecularIonMz: mPlus,
    basePeakMz: basePeak.mz,
    nitrogenRule,
    neutralLosses,
  });
}

const ISOMER_CATALOG: Readonly<Record<string, readonly IsomerRecord[]>> = {
  C4H10: [
    { id: 'c4h10-1', iupacName: 'butane', condensedFormula: 'CH3-CH2-CH2-CH3', category: 'chain', hasCisTrans: false, functionalGroup: 'alkane' },
    { id: 'c4h10-2', iupacName: '2-methylpropane', condensedFormula: 'CH3-CH(CH3)-CH3', category: 'chain', hasCisTrans: false, functionalGroup: 'alkane' },
  ],
  C5H12: [
    { id: 'c5h12-1', iupacName: 'pentane', condensedFormula: 'CH3-(CH2)3-CH3', category: 'chain', hasCisTrans: false, functionalGroup: 'alkane' },
    { id: 'c5h12-2', iupacName: '2-methylbutane', condensedFormula: 'CH3-CH(CH3)-CH2-CH3', category: 'chain', hasCisTrans: false, functionalGroup: 'alkane' },
    { id: 'c5h12-3', iupacName: '2,2-dimethylpropane', condensedFormula: 'C(CH3)4', category: 'chain', hasCisTrans: false, functionalGroup: 'alkane' },
  ],
  C6H14: [
    { id: 'c6h14-1', iupacName: 'hexane', condensedFormula: 'CH3-(CH2)4-CH3', category: 'chain', hasCisTrans: false, functionalGroup: 'alkane' },
    { id: 'c6h14-2', iupacName: '2-methylpentane', condensedFormula: 'CH3-CH(CH3)-(CH2)2-CH3', category: 'chain', hasCisTrans: false, functionalGroup: 'alkane' },
    { id: 'c6h14-3', iupacName: '3-methylpentane', condensedFormula: 'CH3-CH2-CH(CH3)-CH2-CH3', category: 'chain', hasCisTrans: false, functionalGroup: 'alkane' },
    { id: 'c6h14-4', iupacName: '2,2-dimethylbutane', condensedFormula: 'CH3-C(CH3)2-CH2-CH3', category: 'chain', hasCisTrans: false, functionalGroup: 'alkane' },
    { id: 'c6h14-5', iupacName: '2,3-dimethylbutane', condensedFormula: 'CH3-CH(CH3)-CH(CH3)-CH3', category: 'chain', hasCisTrans: false, functionalGroup: 'alkane' },
  ],
  C4H8: [
    { id: 'c4h8-1', iupacName: 'but-1-ene', condensedFormula: 'CH2=CH-CH2-CH3', category: 'position', hasCisTrans: false, functionalGroup: 'alkene' },
    { id: 'c4h8-2', iupacName: 'but-2-ene (cis & trans)', condensedFormula: 'CH3-CH=CH-CH3', category: 'cis-trans', hasCisTrans: true, functionalGroup: 'alkene' },
    { id: 'c4h8-3', iupacName: '2-methylpropene', condensedFormula: 'CH2=C(CH3)2', category: 'chain', hasCisTrans: false, functionalGroup: 'alkene' },
  ],
  C5H10: [
    { id: 'c5h10-1', iupacName: 'pent-1-ene', condensedFormula: 'CH2=CH-CH2-CH2-CH3', category: 'position', hasCisTrans: false, functionalGroup: 'alkene' },
    { id: 'c5h10-2', iupacName: 'pent-2-ene (cis & trans)', condensedFormula: 'CH3-CH=CH-CH2-CH3', category: 'cis-trans', hasCisTrans: true, functionalGroup: 'alkene' },
    { id: 'c5h10-3', iupacName: '2-methylbut-1-ene', condensedFormula: 'CH2=C(CH3)-CH2-CH3', category: 'chain', hasCisTrans: false, functionalGroup: 'alkene' },
    { id: 'c5h10-4', iupacName: '3-methylbut-1-ene', condensedFormula: 'CH2=CH-CH(CH3)2', category: 'chain', hasCisTrans: false, functionalGroup: 'alkene' },
    { id: 'c5h10-5', iupacName: '2-methylbut-2-ene', condensedFormula: 'CH3-C(CH3)=CH-CH3', category: 'chain', hasCisTrans: false, functionalGroup: 'alkene' },
  ],
  C4H6: [
    { id: 'c4h6-1', iupacName: 'but-1-yne', condensedFormula: 'HC≡C-CH2-CH3', category: 'position', hasCisTrans: false, functionalGroup: 'alkyne' },
    { id: 'c4h6-2', iupacName: 'but-2-yne', condensedFormula: 'CH3-C≡C-CH3', category: 'position', hasCisTrans: false, functionalGroup: 'alkyne' },
    { id: 'c4h6-3', iupacName: 'buta-1,3-diene', condensedFormula: 'CH2=CH-CH=CH2', category: 'functional', hasCisTrans: false, functionalGroup: 'alkene' },
  ],
  C3H8O: [
    { id: 'c3h8o-1', iupacName: 'propan-1-ol', condensedFormula: 'CH3-CH2-CH2-OH', category: 'position', hasCisTrans: false, functionalGroup: 'alcohol' },
    { id: 'c3h8o-2', iupacName: 'propan-2-ol', condensedFormula: 'CH3-CH(OH)-CH3', category: 'position', hasCisTrans: false, functionalGroup: 'alcohol' },
    { id: 'c3h8o-3', iupacName: 'methoxyethane', condensedFormula: 'CH3-O-CH2-CH3', category: 'functional', hasCisTrans: false, functionalGroup: 'ether' },
  ],
  C4H10O: [
    { id: 'c4h10o-1', iupacName: 'butan-1-ol', condensedFormula: 'CH3-(CH2)3-OH', category: 'position', hasCisTrans: false, functionalGroup: 'alcohol' },
    { id: 'c4h10o-2', iupacName: 'butan-2-ol', condensedFormula: 'CH3-CH(OH)-CH2-CH3', category: 'position', hasCisTrans: false, functionalGroup: 'alcohol' },
    { id: 'c4h10o-3', iupacName: '2-methylpropan-1-ol', condensedFormula: '(CH3)2CH-CH2-OH', category: 'chain', hasCisTrans: false, functionalGroup: 'alcohol' },
    { id: 'c4h10o-4', iupacName: '2-methylpropan-2-ol', condensedFormula: '(CH3)3C-OH', category: 'chain', hasCisTrans: false, functionalGroup: 'alcohol' },
    { id: 'c4h10o-5', iupacName: 'ethoxyethane', condensedFormula: 'C2H5-O-C2H5', category: 'functional', hasCisTrans: false, functionalGroup: 'ether' },
    { id: 'c4h10o-6', iupacName: '1-methoxypropane', condensedFormula: 'CH3-O-CH2-CH2-CH3', category: 'functional', hasCisTrans: false, functionalGroup: 'ether' },
    { id: 'c4h10o-7', iupacName: '2-methoxypropane', condensedFormula: 'CH3-O-CH(CH3)2', category: 'functional', hasCisTrans: false, functionalGroup: 'ether' },
  ],
  C4H8O2: [
    { id: 'c4h8o2-1', iupacName: 'butanoic acid', condensedFormula: 'CH3-CH2-CH2-COOH', category: 'functional', hasCisTrans: false, functionalGroup: 'carboxylic_acid' },
    { id: 'c4h8o2-2', iupacName: '2-methylpropanoic acid', condensedFormula: '(CH3)2CH-COOH', category: 'chain', hasCisTrans: false, functionalGroup: 'carboxylic_acid' },
    { id: 'c4h8o2-3', iupacName: 'propyl methanoate', condensedFormula: 'HCOO-CH2-CH2-CH3', category: 'functional', hasCisTrans: false, functionalGroup: 'ester' },
    { id: 'c4h8o2-4', iupacName: 'isopropyl methanoate', condensedFormula: 'HCOO-CH(CH3)2', category: 'chain', hasCisTrans: false, functionalGroup: 'ester' },
    { id: 'c4h8o2-5', iupacName: 'ethyl ethanoate', condensedFormula: 'CH3-COO-C2H5', category: 'functional', hasCisTrans: false, functionalGroup: 'ester' },
    { id: 'c4h8o2-6', iupacName: 'methyl propanoate', condensedFormula: 'C2H5-COO-CH3', category: 'functional', hasCisTrans: false, functionalGroup: 'ester' },
  ],
  C3H9N: [
    { id: 'c3h9n-1', iupacName: 'propan-1-amine', condensedFormula: 'CH3-CH2-CH2-NH2', category: 'position', hasCisTrans: false, functionalGroup: 'amine' },
    { id: 'c3h9n-2', iupacName: 'propan-2-amine', condensedFormula: 'CH3-CH(NH2)-CH3', category: 'position', hasCisTrans: false, functionalGroup: 'amine' },
    { id: 'c3h9n-3', iupacName: 'N-methylethanamine', condensedFormula: 'CH3-NH-CH2-CH3', category: 'functional', hasCisTrans: false, functionalGroup: 'amine' },
    { id: 'c3h9n-4', iupacName: 'N,N-dimethylmethanamine', condensedFormula: '(CH3)3N', category: 'functional', hasCisTrans: false, functionalGroup: 'amine' },
  ],
};

export function enumerateIsomers(
  formulaOrEntity: string | OrganicFormulaEntity,
  options?: { readonly filterGroup?: FunctionalGroupType | undefined },
): IsomerEnumerationResult {
  const formula =
    typeof formulaOrEntity === 'string'
      ? formulaOrEntity.trim()
      : formulaOrEntity.formulaString;

  const baseList = ISOMER_CATALOG[formula];
  if (!baseList) {
    throw new FastOrganicChemistryError(
      'NOT_FOUND',
      'enumerateIsomers',
      `Formula "${formula}" is not in the built-in isomer enumeration catalog. Supported formulas: ${Object.keys(ISOMER_CATALOG).join(', ')}.`,
    );
  }

  const filtered =
    options?.filterGroup !== undefined
      ? baseList.filter((item) => item.functionalGroup === options.filterGroup)
      : baseList;

  const extraStereo = filtered.filter((i) => i.hasCisTrans).length;
  const k =
    typeof formulaOrEntity === 'string'
      ? formula === 'C4H8' || formula === 'C5H10' || formula === 'C4H8O2'
        ? 1
        : formula === 'C4H6'
          ? 2
          : 0
      : formulaOrEntity.degreeOfUnsaturation;

  return deepFreeze({
    kind: 'isomer-enumeration-result',
    formula,
    degreeOfUnsaturation: k,
    totalStructuralIsomers: filtered.length,
    totalWithStereoisomers: filtered.length + extraStereo,
    isomers: filtered.map((i) => ({ ...i })),
  });
}

const ROOT_CHAINS: readonly string[] = [
  '',
  'meth',
  'eth',
  'prop',
  'but',
  'pent',
  'hex',
  'hept',
  'oct',
  'non',
  'dec',
];

const MULTIPLIERS: readonly string[] = ['', '', 'di', 'tri', 'tetra', 'penta'];

export function nameIupac(spec: IupacNameSpec): IupacNameResult {
  assertPlainObject(spec, 'nameIupac', 'spec');
  const n = Math.trunc(validatePositive(spec.mainChainCarbons, 'nameIupac', 'mainChainCarbons'));
  if (n > 10) {
    throw new FastOrganicChemistryError(
      'LIMIT_EXCEEDED',
      'nameIupac',
      `Supported main chain length is 1..10 carbons, received ${n}.`,
    );
  }
  const root = ROOT_CHAINS[n]!;

  // Group substituents alphabetically
  const grouped = new Map<string, number[]>();
  for (const sub of spec.substituents ?? []) {
    const arr = grouped.get(sub.group) ?? [];
    arr.push(sub.locant);
    grouped.set(sub.group, arr);
  }
  const subParts = [...grouped.entries()]
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([group, locs]) => {
      const sorted = [...locs].sort((a, b) => a - b);
      const mult = MULTIPLIERS[sorted.length] ?? '';
      return `${sorted.join(',')}-${mult}${group}`;
    });
  const prefixStr = subParts.length > 0 ? `${subParts.join('-')}` : '';
  const stereoPrefix = spec.stereo ? `${spec.stereo}-` : '';

  let suffix = 'ane';
  let fullName = '';
  let numberingRule = 'Đánh số mạch chính sao cho tổng chỉ số nhánh nhỏ nhất.';

  switch (spec.classType) {
    case 'alkane':
      suffix = 'ane';
      fullName = `${prefixStr}${root}ane`;
      break;
    case 'alkene': {
      const loc = spec.principalLocant ?? 1;
      suffix = n <= 3 ? 'ene' : `-${loc}-ene`;
      fullName = `${stereoPrefix}${prefixStr}${root}${suffix}`;
      numberingRule = 'Ưu tiên đánh số từ đầu gần liên kết đôi C=C nhất.';
      break;
    }
    case 'alkyne': {
      const loc = spec.principalLocant ?? 1;
      suffix = n <= 3 ? 'yne' : `-${loc}-yne`;
      fullName = `${prefixStr}${root}${suffix}`;
      numberingRule = 'Ưu tiên đánh số từ đầu gần liên kết ba C≡C nhất.';
      break;
    }
    case 'alcohol': {
      const loc = spec.principalLocant ?? 1;
      suffix = n <= 2 ? 'anol' : `an-${loc}-ol`;
      fullName = `${prefixStr}${root}${suffix}`;
      numberingRule = 'Ưu tiên đánh số từ đầu gần nhóm -OH nhất.';
      break;
    }
    case 'aldehyde':
      suffix = 'anal';
      fullName = `${prefixStr}${root}anal`;
      numberingRule = 'Carbon nhóm -CHO luôn là C1.';
      break;
    case 'ketone': {
      const loc = spec.principalLocant ?? 2;
      suffix = `an-${loc}-one`;
      fullName = `${prefixStr}${root}${suffix}`;
      numberingRule = 'Ưu tiên đánh số từ đầu gần nhóm C=O nhất.';
      break;
    }
    case 'carboxylic_acid':
      suffix = 'anoic acid';
      fullName = `${prefixStr}${root}anoic acid`;
      numberingRule = 'Carbon nhóm -COOH luôn là C1.';
      break;
    case 'ester': {
      const alkN = spec.alkoxyCarbons ?? 1;
      const alkRoot = ROOT_CHAINS[alkN] ?? 'alkyl';
      suffix = 'anoate';
      fullName = `${alkRoot}yl ${prefixStr}${root}anoate`;
      numberingRule = 'Gọi tên gốc R′ (từ alcohol) + tên gốc acid RCOO- đổi đuôi -ic thành -ate.';
      break;
    }
    case 'amine': {
      const loc = spec.principalLocant ?? 1;
      suffix = n <= 2 ? 'anamine' : `an-${loc}-amine`;
      fullName = `${prefixStr}${root}${suffix}`;
      numberingRule = 'Ưu tiên chỉ số nhỏ nhất cho carbon gắn nhóm -NH2.';
      break;
    }
    case 'arene': {
      suffix = 'benzene';
      fullName = `${prefixStr}benzene`;
      numberingRule = 'Đánh số vòng benzene sao cho các nhóm thế có chỉ số nhỏ nhất (hoặc o-/m-/p-).';
      break;
    }
  }

  return deepFreeze({
    kind: 'iupac-name-result',
    iupacName: fullName,
    rootChain: root,
    suffix,
    numberingRule,
  });
}
