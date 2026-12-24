import { FastOrganicChemistryError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertPlainObject, validatePositive, validateRange } from '../internal/validation/index.js';
import type {
  AmineAnalysisResult,
  AminoAcidIsoelectricInput,
  AminoAcidIsoelectricResult,
  PeptideHydrolysisInput,
  PeptideHydrolysisResult,
} from '../types/index.js';

export type CommonAmineName =
  | 'methylamine'
  | 'dimethylamine'
  | 'trimethylamine'
  | 'ethylamine'
  | 'aniline';

const AMINE_DB: Readonly<Record<CommonAmineName, Omit<AmineAnalysisResult, 'kind'>>> = {
  methylamine: {
    name: 'Methylamine',
    formula: 'CH3NH2',
    degree: 1,
    isAromatic: false,
    pKb: 3.36,
    baseStrengthVsAmmonia: 'stronger',
    litmusColor: 'blue',
    hno2Product: 'CH3OH + N2↑ + H2O (sủi bọt khí N2 ở nhiệt độ thường)',
    br2WaterObservation: 'Không tạo kết tủa với nước bromine',
  },
  dimethylamine: {
    name: 'Dimethylamine',
    formula: '(CH3)2NH',
    degree: 2,
    isAromatic: false,
    pKb: 3.27,
    baseStrengthVsAmmonia: 'stronger',
    litmusColor: 'blue',
    hno2Product: 'N-nitrosodimethylamine (dầu vàng không sủi bọt khí N2)',
    br2WaterObservation: 'Không tạo kết tủa với nước bromine',
  },
  trimethylamine: {
    name: 'Trimethylamine',
    formula: '(CH3)3N',
    degree: 3,
    isAromatic: false,
    pKb: 4.19,
    baseStrengthVsAmmonia: 'stronger',
    litmusColor: 'blue',
    hno2Product: 'Tạo muối ammonium tan, không sủi bọt khí N2',
    br2WaterObservation: 'Không tạo kết tủa với nước bromine',
  },
  ethylamine: {
    name: 'Ethylamine',
    formula: 'C2H5NH2',
    degree: 1,
    isAromatic: false,
    pKb: 3.25,
    baseStrengthVsAmmonia: 'stronger',
    litmusColor: 'blue',
    hno2Product: 'C2H5OH + N2↑ + H2O (sủi bọt khí N2)',
    br2WaterObservation: 'Không tạo kết tủa với nước bromine',
  },
  aniline: {
    name: 'Aniline',
    formula: 'C6H5NH2',
    degree: 1,
    isAromatic: true,
    pKb: 9.37,
    baseStrengthVsAmmonia: 'weaker',
    litmusColor: 'unchanged',
    hno2Product: 'Muối diazonium [C6H5N2+]Cl− ở 0–5 °C (tạo phenol + N2↑ khi đun nóng)',
    br2WaterObservation: 'Tạo kết tủa trắng 2,4,6-tribromoaniline ngay ở nhiệt độ thường',
  },
};

export function analyzeAmine(amineName: CommonAmineName): AmineAnalysisResult {
  const entry = AMINE_DB[amineName];
  if (!entry) {
    throw new FastOrganicChemistryError(
      'NOT_FOUND',
      'analyzeAmine',
      `Unknown amine "${String(amineName)}".`,
    );
  }
  return deepFreeze({
    kind: 'amine-analysis-result',
    ...entry,
  });
}

export function computeAminoAcidIsoelectric(
  input: AminoAcidIsoelectricInput,
): AminoAcidIsoelectricResult {
  assertPlainObject(input, 'computeAminoAcidIsoelectric', 'input');
  const pKa1 = validateRange(input.pKa1, 0, 14, 'computeAminoAcidIsoelectric', 'pKa1');
  const pKa2 = validateRange(input.pKa2, 0, 14, 'computeAminoAcidIsoelectric', 'pKa2');
  const sideType = input.sideChainType ?? 'neutral';

  let pI: number;
  if (sideType === 'acidic' && input.pKaSideChain !== undefined) {
    pI = (pKa1 + input.pKaSideChain) / 2;
  } else if (sideType === 'basic' && input.pKaSideChain !== undefined) {
    pI = (pKa2 + input.pKaSideChain) / 2;
  } else {
    pI = (pKa1 + pKa2) / 2;
  }
  const roundedPI = Number(pI.toFixed(2));
  const testPh = validateRange(input.testPh ?? 7.0, 0, 14, 'computeAminoAcidIsoelectric', 'testPh');

  let dominantFormAtTestPh: 'cation' | 'zwitterion' | 'anion';
  let netChargeSign: '+' | '0' | '-';
  if (Math.abs(testPh - roundedPI) <= 0.8) {
    dominantFormAtTestPh = 'zwitterion';
    netChargeSign = '0';
  } else if (testPh < roundedPI) {
    dominantFormAtTestPh = 'cation';
    netChargeSign = '+';
  } else {
    dominantFormAtTestPh = 'anion';
    netChargeSign = '-';
  }

  return deepFreeze({
    kind: 'amino-acid-isoelectric-result',
    name: `${input.name} (${input.code})`,
    pI: roundedPI,
    dominantFormAtTestPh,
    netChargeSign,
    testPh,
    polyamideCondensationNote:
      'Các ω-amino acid (như ε-aminocaproic acid, ω-aminoenanthic acid) tham gia phản ứng trùng ngưng tách H2O tạo tơ polyamide (tơ capron / nylon-6, nylon-7).',
  });
}

const AMINO_ACID_MASSES: Readonly<Record<string, number>> = {
  Gly: 75,
  Ala: 89,
  Val: 117,
  Leu: 131,
  Ile: 131,
  Ser: 105,
  Glu: 147,
  Lys: 146,
  Phe: 165,
  Tyr: 181,
};

export function analyzePeptideHydrolysis(
  input: PeptideHydrolysisInput,
): PeptideHydrolysisResult {
  assertPlainObject(input, 'analyzePeptideHydrolysis', 'input');
  if (!Array.isArray(input.sequence) || input.sequence.length < 2) {
    throw new FastOrganicChemistryError(
      'INVALID_INPUT',
      'analyzePeptideHydrolysis',
      'Peptide sequence must contain at least 2 amino acid residues (e.g. ["Gly", "Ala", "Val"]).',
    );
  }
  const moles = validatePositive(input.peptideMoles, 'analyzePeptideHydrolysis', 'peptideMoles');
  const k = input.sequence.length;
  const peptideBonds = k - 1;

  let sumResidueMass = 0;
  for (const code of input.sequence) {
    const m = AMINO_ACID_MASSES[code];
    if (m === undefined) {
      throw new FastOrganicChemistryError(
        'NOT_FOUND',
        'analyzePeptideHydrolysis',
        `Unknown amino acid code "${code}". Supported: ${Object.keys(AMINO_ACID_MASSES).join(', ')}.`,
      );
    }
    sumResidueMass += m;
  }

  const peptideMolarMass = sumResidueMass - peptideBonds * 18;
  const reagent = input.reagent ?? 'H2O';
  const waterConsumedMoles = reagent === 'H2O' || reagent === 'HCl' ? moles * peptideBonds : 0;

  let reagentConsumedMoles = 0;
  let totalProductMassG = 0;
  if (reagent === 'H2O') {
    reagentConsumedMoles = moles * peptideBonds;
    totalProductMassG = moles * sumResidueMass;
  } else if (reagent === 'HCl') {
    // Each residue consumes 1 HCl (plus +1 for Lys)
    const extraBasic = input.sequence.filter((c) => c === 'Lys').length;
    reagentConsumedMoles = moles * (k + extraBasic);
    totalProductMassG = moles * peptideMolarMass + waterConsumedMoles * 18 + reagentConsumedMoles * 36.5;
  } else {
    // NaOH: each residue consumes 1 NaOH (plus +1 for Glu), releases 1 H2O (plus +1 for Glu)
    const extraAcidic = input.sequence.filter((c) => c === 'Glu').length;
    reagentConsumedMoles = moles * (k + extraAcidic);
    const waterFormedMoles = moles * (1 + extraAcidic);
    totalProductMassG = moles * peptideMolarMass + reagentConsumedMoles * 40 - waterFormedMoles * 18;
  }

  const fragLen = input.partialFragmentLength ?? 2;
  const possiblePartialFragments: string[] = [];
  if (fragLen >= 2 && fragLen < k) {
    for (let i = 0; i <= k - fragLen; i++) {
      possiblePartialFragments.push(input.sequence.slice(i, i + fragLen).join('-'));
    }
  }

  return deepFreeze({
    kind: 'peptide-hydrolysis-result',
    sequenceLabel: input.sequence.join('-'),
    residueCount: k,
    peptideBondCount: peptideBonds,
    peptideMolarMass,
    biuretPositive: peptideBonds >= 2,
    waterConsumedMoles: Number(waterConsumedMoles.toFixed(4)),
    reagentConsumedMoles: Number(reagentConsumedMoles.toFixed(4)),
    totalProductMassG: Number(totalProductMassG.toFixed(3)),
    possiblePartialFragments,
  });
}
