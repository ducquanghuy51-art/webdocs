import { FastAppliedChemistryError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import {
  addRat,
  divRat,
  gcdBigInt,
  lcmBigInt,
  makeMathValue,
  mulRat,
  normRat,
  subRat,
} from '../internal/utils/math.js';
import {
  assertEntityKind,
  assertPlainObject,
  rejectUnknownKeys,
  validatePositive,
} from '../internal/validation/index.js';
import type {
  BalancedEquationResult,
  BigRat,
  LabExperimentInput,
  LabExperimentResult,
  MolecularGraphAnalysisResult,
  MolecularMassResult,
  MoleculeGraph,
  TitrationCurveResult,
  TitrationExperiment,
  TitrationPoint,
} from '../types/index.js';

// Average IUPAC atomic weight & monoisotopic mass (most abundant isotope)
const ATOMIC_MASSES: Readonly<Record<string, readonly [number, number]>> = {
  H: [1.008, 1.007825],
  He: [4.0026, 4.002603],
  Li: [6.94, 7.016004],
  Be: [9.0122, 9.012182],
  B: [10.81, 11.009305],
  C: [12.011, 12.0],
  N: [14.007, 14.003074],
  O: [15.999, 15.994915],
  F: [18.9984, 18.998403],
  Ne: [20.1797, 19.99244],
  Na: [22.9898, 22.989769],
  Mg: [24.305, 23.985042],
  Al: [26.9815, 26.981539],
  Si: [28.085, 27.976927],
  P: [30.9738, 30.973762],
  S: [32.06, 31.972071],
  Cl: [35.45, 34.968853],
  Ar: [39.948, 39.962383],
  K: [39.0983, 38.963707],
  Ca: [40.078, 39.962591],
  Ti: [47.867, 47.947946],
  Cr: [51.9961, 51.940508],
  Mn: [54.938, 54.938045],
  Fe: [55.845, 55.934938],
  Co: [58.9332, 58.933195],
  Ni: [58.6934, 57.935343],
  Cu: [63.546, 62.929598],
  Zn: [65.38, 63.929142],
  Br: [79.904, 78.918337],
  Ag: [107.8682, 106.905097],
  Sn: [118.71, 119.902195],
  I: [126.9045, 126.904473],
  Ba: [137.327, 137.905247],
  Pt: [195.084, 194.964791],
  Au: [196.9666, 196.966569],
  Hg: [200.592, 201.970643],
  Pb: [207.2, 207.976652],
};

const DEFAULT_VALENCE: Readonly<Record<string, number>> = {
  C: 4,
  N: 3,
  O: 2,
  S: 2,
  P: 3,
  F: 1,
  Cl: 1,
  Br: 1,
  I: 1,
  B: 3,
};

/**
 * Parses a chemical formula (supporting nested parentheses/brackets & hydrates)
 * into an element count map.
 */
export function parseChemicalFormula(formula: string): Readonly<Record<string, number>> {
  if (typeof formula !== 'string' || formula.trim().length === 0) {
    throw new FastAppliedChemistryError(
      'PARSE_ERROR',
      'parseChemicalFormula',
      'Công thức hóa học không được để trống.',
      { field: 'formula', received: formula }
    );
  }
  const clean = formula.trim().replace(/\s+/g, '');
  // Handle hydrate dot notation (e.g. CuSO4.5H2O or CuSO4·5H2O)
  const hydrateParts = clean.split(/[·.]/);
  const totalCounts: Record<string, number> = {};

  for (const part of hydrateParts) {
    if (!part) continue;
    let partMultiplier = 1;
    let body = part;
    const leadMatch = /^(\d+)(.+)$/.exec(part);
    if (leadMatch) {
      partMultiplier = Number(leadMatch[1]);
      body = leadMatch[2]!;
    }
    const stack: Record<string, number>[] = [{}];
    let i = 0;
    while (i < body.length) {
      const ch = body[i]!;
      if (ch === '(' || ch === '[') {
        stack.push({});
        i += 1;
      } else if (ch === ')' || ch === ']') {
        if (stack.length <= 1) {
          throw new FastAppliedChemistryError(
            'PARSE_ERROR',
            'parseChemicalFormula',
            `Dấu ngoặc đóng dư thừa trong công thức "${formula}".`,
            { field: 'formula', received: formula }
          );
        }
        i += 1;
        let numStr = '';
        while (i < body.length && /\d/.test(body[i]!)) {
          numStr += body[i]!;
          i += 1;
        }
        const mult = numStr ? Number(numStr) : 1;
        const popped = stack.pop()!;
        const top = stack[stack.length - 1]!;
        for (const [el, cnt] of Object.entries(popped)) {
          top[el] = (top[el] ?? 0) + cnt * mult;
        }
      } else if (/[A-Z]/.test(ch)) {
        let symbol = ch;
        i += 1;
        while (i < body.length && /[a-z]/.test(body[i]!)) {
          symbol += body[i]!;
          i += 1;
        }
        if (!(symbol in ATOMIC_MASSES)) {
          throw new FastAppliedChemistryError(
            'PARSE_ERROR',
            'parseChemicalFormula',
            `Ký hiệu nguyên tố không xác định "${symbol}" trong "${formula}".`,
            { field: 'formula', received: symbol }
          );
        }
        let numStr = '';
        while (i < body.length && /\d/.test(body[i]!)) {
          numStr += body[i]!;
          i += 1;
        }
        const cnt = numStr ? Number(numStr) : 1;
        const top = stack[stack.length - 1]!;
        top[symbol] = (top[symbol] ?? 0) + cnt;
      } else {
        throw new FastAppliedChemistryError(
          'PARSE_ERROR',
          'parseChemicalFormula',
          `Ký tự không hợp lệ "${ch}" trong công thức "${formula}".`,
          { field: 'formula', received: formula }
        );
      }
    }
    if (stack.length !== 1) {
      throw new FastAppliedChemistryError(
        'PARSE_ERROR',
        'parseChemicalFormula',
        `Dấu ngoặc mở chưa được đóng trong công thức "${formula}".`,
        { field: 'formula', received: formula }
      );
    }
    for (const [el, cnt] of Object.entries(stack[0]!)) {
      totalCounts[el] = (totalCounts[el] ?? 0) + cnt * partMultiplier;
    }
  }
  return deepFreeze(totalCounts);
}

/**
 * Computes exact monoisotopic mass, standard IUPAC average molar mass,
 * and elemental mass percentages for any chemical formula.
 */
export function computeMolecularMass(formula: string): MolecularMassResult {
  const counts = parseChemicalFormula(formula);
  let avgTotal = 0;
  let monoTotal = 0;

  for (const [el, cnt] of Object.entries(counts)) {
    const masses = ATOMIC_MASSES[el]!;
    avgTotal += masses[0] * cnt;
    monoTotal += masses[1] * cnt;
  }

  const composition = Object.entries(counts).map(([element, count]) => {
    const mass = ATOMIC_MASSES[element]![0] * count;
    return {
      element,
      count,
      massPct: Number(((mass / avgTotal) * 100).toFixed(2)),
    };
  });

  return deepFreeze({
    kind: 'molecular-mass',
    formula: formula.trim(),
    averageMass: makeMathValue(avgTotal, 'g/mol', 3),
    monoisotopicMass: makeMathValue(monoTotal, 'Da', 5),
    atomCounts: counts,
    elementalCompositionPct: composition,
  });
}

/**
 * Balances an arbitrary chemical equation via linear algebra (Gaussian elimination
 * over exact rational BigRat numbers to compute the element-conservation nullspace).
 */
export function balanceChemicalEquation(equation: string): BalancedEquationResult {
  if (typeof equation !== 'string' || !/(->|→|=)/.test(equation)) {
    throw new FastAppliedChemistryError(
      'PARSE_ERROR',
      'balanceChemicalEquation',
      'Phương trình hóa học cần có dấu mũi tên "->" hoặc "→" ngăn cách chất phản ứng và sản phẩm.',
      { field: 'equation', received: equation }
    );
  }
  const sides = equation.split(/->|→|=/);
  if (sides.length !== 2) {
    throw new FastAppliedChemistryError(
      'PARSE_ERROR',
      'balanceChemicalEquation',
      'Phương trình chỉ được có đúng 1 mũi tên phản ứng.',
      { field: 'equation', received: equation }
    );
  }
  const leftRaw = sides[0]!
    .split('+')
    .map((s) => s.trim().replace(/^\d+\s*/, ''))
    .filter(Boolean);
  const rightRaw = sides[1]!
    .split('+')
    .map((s) => s.trim().replace(/^\d+\s*/, ''))
    .filter(Boolean);

  if (leftRaw.length === 0 || rightRaw.length === 0) {
    throw new FastAppliedChemistryError(
      'PARSE_ERROR',
      'balanceChemicalEquation',
      'Cần ít nhất 1 chất tham gia và 1 sản phẩm.',
      { field: 'equation', received: equation }
    );
  }

  const species = [...leftRaw, ...rightRaw];
  const nCols = species.length;
  const parsedList = species.map((sp) => parseChemicalFormula(sp));

  const elementSet = new Set<string>();
  for (const map of parsedList) {
    for (const el of Object.keys(map)) {
      elementSet.add(el);
    }
  }
  const elements = Array.from(elementSet).sort();
  const nRows = elements.length;

  // Build element conservation matrix A (reactants positive, products negative)
  const mat: BigRat[][] = elements.map((el) =>
    parsedList.map((map, colIdx) => {
      const cnt = BigInt(map[el] ?? 0);
      return normRat(colIdx < leftRaw.length ? cnt : -cnt, 1n);
    })
  );

  // Gauss-Jordan RREF over BigRat
  const pivotCols: number[] = [];
  let row = 0;
  for (let col = 0; col < nCols && row < nRows; col += 1) {
    let pivotRow = -1;
    for (let r = row; r < nRows; r += 1) {
      if (mat[r]![col]!.num !== 0n) {
        pivotRow = r;
        break;
      }
    }
    if (pivotRow === -1) continue;
    const tmp = mat[row]!;
    mat[row] = mat[pivotRow]!;
    mat[pivotRow] = tmp;

    const pivotVal = mat[row]![col]!;
    for (let c = col; c < nCols; c += 1) {
      mat[row]![c] = divRat(mat[row]![c]!, pivotVal);
    }
    for (let r = 0; r < nRows; r += 1) {
      if (r === row) continue;
      const factor = mat[r]![col]!;
      if (factor.num === 0n) continue;
      for (let c = col; c < nCols; c += 1) {
        mat[r]![c] = subRat(mat[r]![c]!, mulRat(factor, mat[row]![c]!));
      }
    }
    pivotCols.push(col);
    row += 1;
  }

  const pivotSet = new Set(pivotCols);
  const freeCols: number[] = [];
  for (let c = 0; c < nCols; c += 1) {
    if (!pivotSet.has(c)) freeCols.push(c);
  }

  if (freeCols.length === 0) {
    throw new FastAppliedChemistryError(
      'COMPUTATION_FAILED',
      'balanceChemicalEquation',
      'Không tìm thấy nghiệm cân bằng khác không cho phương trình này.',
      { field: 'equation', received: equation }
    );
  }

  // Construct nullspace solution setting free variables = 1
  const ratSol: BigRat[] = Array.from({ length: nCols }, () => normRat(0n, 1n));
  for (const fc of freeCols) {
    ratSol[fc] = normRat(1n, 1n);
  }
  for (let i = 0; i < pivotCols.length; i += 1) {
    const pCol = pivotCols[i]!;
    let sum = normRat(0n, 1n);
    for (const fc of freeCols) {
      sum = addRat(sum, mulRat(mat[i]![fc]!, ratSol[fc]!));
    }
    ratSol[pCol] = normRat(-sum.num, sum.den);
  }

  // Clear denominators to smallest positive integers
  let commonDen = 1n;
  for (const r of ratSol) {
    commonDen = lcmBigInt(commonDen, r.den);
  }
  let intCoeffs = ratSol.map((r) => (r.num * commonDen) / r.den);
  if (intCoeffs.every((c) => c < 0n)) {
    intCoeffs = intCoeffs.map((c) => -c);
  }
  if (intCoeffs.some((c) => c <= 0n)) {
    throw new FastAppliedChemistryError(
      'COMPUTATION_FAILED',
      'balanceChemicalEquation',
      'Phương trình không thể cân bằng với hệ số nguyên dương hợp lệ (kiểm tra lại công thức các chất).',
      { field: 'equation', received: equation }
    );
  }

  let overallGcd = intCoeffs[0]!;
  for (let i = 1; i < intCoeffs.length; i += 1) {
    overallGcd = gcdBigInt(overallGcd, intCoeffs[i]!);
  }
  const finalInts = intCoeffs.map((c) => Number(c / overallGcd));

  const reactants = leftRaw.map((formula, idx) => ({
    formula,
    coefficient: finalInts[idx]!,
  }));
  const products = rightRaw.map((formula, idx) => ({
    formula,
    coefficient: finalInts[leftRaw.length + idx]!,
  }));

  const fmtTerm = (t: { readonly formula: string; readonly coefficient: number }): string =>
    t.coefficient === 1 ? t.formula : `${t.coefficient}${t.formula}`;
  const balanced = `${reactants.map(fmtTerm).join(' + ')} → ${products.map(fmtTerm).join(' + ')}`;

  return deepFreeze({
    kind: 'balanced-equation',
    input: equation.trim(),
    balanced,
    reactants,
    products,
    coefficientsRat: ratSol,
    elementsConserved: elements,
    method: 'linear-algebra-nullspace-bigrat',
  });
}

/**
 * Generates acid-base or redox (Fe2+ / KMnO4) titration curves, equivalence point,
 * indicator recommendation, and experimental trial error analysis.
 */
export function computeTitrationCurve(
  experiment: TitrationExperiment,
  options?: { readonly steps?: number | undefined }
): TitrationCurveResult {
  assertEntityKind(experiment, 'titration-experiment', 'computeTitrationCurve', 'experiment');
  const steps = options?.steps ?? 60;
  if (steps < 10 || steps > 500) {
    throw new FastAppliedChemistryError(
      'INVALID_OPTION',
      'computeTitrationCurve',
      'Tham số steps phải trong khoảng [10, 500].',
      { field: 'steps', received: steps }
    );
  }

  const va = experiment.analyteVolumeMl;
  const ca = experiment.analyteConcentrationM;
  const ct = experiment.titrantConcentrationM;

  // For Fe2+ + 1/5 KMnO4: 5 mol Fe2+ reacts with 1 mol MnO4-
  const stoichRatio = experiment.kindType === 'redox-fe2-kmno4' ? 5 : 1;
  const veq = (ca * va) / (ct * stoichRatio);
  const vMax = experiment.maxTitrantVolumeMl ?? Math.max(veq * 2.0, 40);

  // Sample dense points around Ve for a crisp vertical jump
  const volumes = new Set<number>();
  for (let i = 0; i <= steps; i += 1) {
    volumes.add(Number(((i / steps) * vMax).toFixed(3)));
  }
  for (const offset of [-0.5, -0.2, -0.05, 0, 0.05, 0.2, 0.5]) {
    const v = veq + offset;
    if (v > 0 && v < vMax) {
      volumes.add(Number(v.toFixed(3)));
    }
  }
  const sortedVols = Array.from(volumes).sort((a, b) => a - b);

  const points: TitrationPoint[] = [];
  let eqY = 7.0;
  let yAxisLabel = 'pH';
  let recommendedIndicator = 'Phenolphthalein (pH 8.2–10.0)';

  if (experiment.kindType === 'strong-acid-strong-base') {
    eqY = 7.0;
    recommendedIndicator = 'Bromothymol blue (6.0–7.6) hoặc Phenolphthalein (8.2–10.0)';
    for (const vb of sortedVols) {
      const totalV = va + vb;
      const diffMol = ca * va - ct * vb;
      let ph = 7.0;
      if (Math.abs(diffMol) < 1e-10) {
        ph = 7.0;
      } else if (diffMol > 0) {
        const hConc = diffMol / totalV;
        ph = -Math.log10(Math.max(1e-14, hConc));
      } else {
        const ohConc = -diffMol / totalV;
        ph = 14 + Math.log10(Math.max(1e-14, ohConc));
      }
      points.push({ volumeMl: vb, yValue: Number(Math.max(0, Math.min(14, ph)).toFixed(3)) });
    }
  } else if (experiment.kindType === 'weak-acid-strong-base') {
    const pKa = experiment.pKa ?? 4.76; // Acetic acid default
    const ka = Math.pow(10, -pKa);
    const kb = 1e-14 / ka;
    const cSaltEq = (ca * va) / (va + veq);
    const ohEq = Math.sqrt(kb * cSaltEq);
    eqY = Number((14 + Math.log10(ohEq)).toFixed(2));
    recommendedIndicator = 'Phenolphthalein (pH 8.2–10.0, phù hợp bước nhảy kiềm)';

    for (const vb of sortedVols) {
      const totalV = va + vb;
      let ph = eqY;
      if (vb === 0) {
        const hInit = (-ka + Math.sqrt(ka * ka + 4 * ka * ca)) / 2;
        ph = -Math.log10(hInit);
      } else if (vb < veq - 1e-6) {
        const nSalt = ct * vb;
        const nAcid = ca * va - nSalt;
        ph = pKa + Math.log10(nSalt / nAcid);
      } else if (Math.abs(vb - veq) <= 1e-6) {
        ph = eqY;
      } else {
        const ohExcess = (ct * vb - ca * va) / totalV;
        ph = 14 + Math.log10(Math.max(1e-14, ohExcess));
      }
      points.push({ volumeMl: vb, yValue: Number(Math.max(0, Math.min(14, ph)).toFixed(3)) });
    }
  } else {
    // redox-fe2-kmno4: E°(Fe3+/Fe2+) = 0.771 V, E°(MnO4-/Mn2+) = 1.507 V
    yAxisLabel = 'Thế điện cực E (V)';
    eqY = Number(((0.771 + 5 * 1.507) / 6).toFixed(3)); // ~1.384 V
    recommendedIndicator = 'Tự chỉ thị (giọt dư KMnO₄ làm dung dịch chuyển màu hồng nhạt bền 30 giây)';

    for (const v of sortedVols) {
      let eVal = eqY;
      if (v === 0) {
        eVal = 0.62;
      } else if (v < veq - 1e-6) {
        const frac = v / veq;
        eVal = 0.771 + 0.05916 * Math.log10(frac / Math.max(1e-6, 1 - frac));
      } else if (Math.abs(v - veq) <= 1e-6) {
        eVal = eqY;
      } else {
        const excess = (v - veq) / veq;
        eVal = 1.507 + (0.05916 / 5) * Math.log10(Math.max(1e-6, excess));
      }
      points.push({ volumeMl: v, yValue: Number(Math.max(0.4, Math.min(1.7, eVal)).toFixed(3)) });
    }
  }

  let trialStats:
    | {
        readonly meanMl: ReturnType<typeof makeMathValue>;
        readonly stdDevMl: ReturnType<typeof makeMathValue>;
        readonly relativeErrorPct: ReturnType<typeof makeMathValue>;
      }
    | undefined;

  if (experiment.trialsMl && experiment.trialsMl.length > 0) {
    const arr = experiment.trialsMl;
    const mean = arr.reduce((s, x) => s + x, 0) / arr.length;
    const variance =
      arr.length > 1
        ? arr.reduce((s, x) => s + (x - mean) * (x - mean), 0) / (arr.length - 1)
        : 0;
    const sd = Math.sqrt(variance);
    const relErr = (Math.abs(mean - veq) / veq) * 100;
    trialStats = {
      meanMl: makeMathValue(mean, 'mL', 2),
      stdDevMl: makeMathValue(sd, 'mL', 3),
      relativeErrorPct: makeMathValue(relErr, '%', 2),
    };
  }

  return deepFreeze({
    kind: 'titration-curve',
    experimentId: experiment.id,
    kindType: experiment.kindType,
    yAxisLabel,
    equivalenceVolumeMl: makeMathValue(veq, 'mL', 2),
    equivalenceYValue: makeMathValue(eqY, experiment.kindType === 'redox-fe2-kmno4' ? 'V' : 'pH', 2),
    recommendedIndicator,
    points,
    ...(trialStats !== undefined ? { trialStats } : {}),
  });
}

/**
 * Designs and evaluates practical high-school / Olympiad lab experiments:
 * ethyl acetate synthesis, saponification, qualitative ID, error analysis, and GHS safety.
 */
export function analyzeLabExperiment(input: LabExperimentInput): LabExperimentResult {
  const raw = assertPlainObject(input, 'analyzeLabExperiment', 'input');
  rejectUnknownKeys(
    raw,
    [
      'kind',
      'acidMol',
      'alcoholMol',
      'equilibriumK',
      'esterFormula',
      'esterMassGrams',
      'naohMol',
      'measuredValues',
      'trueValue',
      'chemicalName',
      'observedTest',
    ],
    'analyzeLabExperiment'
  );

  switch (input.kind) {
    case 'ester-synthesis': {
      const a = input.acidMol ?? 0.5;
      const b = input.alcoholMol ?? 0.5;
      const k = input.equilibriumK ?? 4.0;
      // Solve x^2 / ((a - x)(b - x)) = K => (K - 1)x^2 - K(a + b)x + Kab = 0
      let x = 0;
      if (Math.abs(k - 1) < 1e-9) {
        x = (a * b) / (a + b);
      } else {
        const qa = k - 1;
        const qb = -k * (a + b);
        const qc = k * a * b;
        const disc = Math.sqrt(Math.max(0, qb * qb - 4 * qa * qc));
        x = (-qb - disc) / (2 * qa);
      }
      const limiting = Math.min(a, b);
      const yieldPct = (x / limiting) * 100;
      const massEthylAcetateG = x * 88.11;
      return deepFreeze({
        kind: 'lab-experiment',
        experimentKind: 'ester-synthesis',
        title: 'Điều chế & tinh chế Ethyl Acetate (CH₃COOC₂H₅)',
        primaryMetric: makeMathValue(yieldPct, '% (Hiệu suất cân bằng)', 2),
        secondaryMetric: makeMathValue(massEthylAcetateG, 'g ester thu được', 2),
        procedureSteps: [
          'Cho CH₃COOH, C₂H₅OH và vài giọt H₂SO₄ đặc (xúc tác & hút nước) vào bình cầu có đá bọt.',
          'Đun hồi lưu / chưng cất ở 75–80°C để tách hơi ethyl acetate (t_s = 77°C) ra khỏi hệ.',
          'Lắc sản phẩm với dung dịch NaCl bão hòa để tách lớp, rửa acid dư bằng Na₂CO₃ 5%, làm khan bằng CaCl₂ khan.',
        ],
        ghsPictograms: ['GHS02 (Dễ cháy)', 'GHS05 (Ăn mòn — H₂SO₄ đặc)', 'GHS07 (Kích ứng)'],
        safetyPrecautions: [
          'Đun cách thủy hoặc bếp điện kín, tuyệt đối tránh lửa trần vì ethanol và ethyl acetate rất dễ cháy.',
          'Cho từ từ H₂SO₄ đặc vào hỗn hợp đang làm lạnh, đeo kính bảo hộ và găng tay chống hóa chất.',
        ],
        conclusions: [
          `Số mol ester tại cân bằng (K = ${k}): ${x.toFixed(3)} mol.`,
          'Tăng dư một tác chất hoặc chưng tách ester liên tục giúp chuyển dịch cân bằng theo chiều thuận (Le Chatelier).',
        ],
      });
    }

    case 'saponification': {
      const esterMass = validatePositive(input.esterMassGrams ?? 8.811, 'analyzeLabExperiment', 'esterMassGrams');
      const formula = input.esterFormula ?? 'C4H8O2';
      const molarMass = computeMolecularMass(formula).averageMass.value ?? 88.11;
      const nEster = esterMass / molarMass;
      const nNaOH = input.naohMol ?? nEster * 1.2;
      const nReacted = Math.min(nEster, nNaOH);
      // Assume sodium acetate salt for ethyl acetate or generic RCOONa
      const saltMassG = nReacted * 82.03;
      const excessNaOH = Math.max(0, nNaOH - nReacted);
      return deepFreeze({
        kind: 'lab-experiment',
        experimentKind: 'saponification',
        title: `Phản ứng Xà phòng hóa (${formula} + NaOH)`,
        primaryMetric: makeMathValue(saltMassG, 'g muối carboxylate', 2),
        secondaryMetric: makeMathValue(excessNaOH, 'mol NaOH dư', 3),
        procedureSteps: [
          'Đun sôi nhẹ hỗn hợp ester / chất béo với dung dịch NaOH 20–40% trong bát sứ hoặc bình cầu, khuấy đều.',
          'Bổ sung từng ít nước cất để giữ thể tích hỗn hợp không đổi cho đến khi lớp chất béo tan hoàn toàn.',
          'Thêm dung dịch NaCl bão hòa (salting-out) để tách muối sodium của acid béo nổi lên trên.',
        ],
        ghsPictograms: ['GHS05 (Ăn mòn — NaOH)', 'GHS07 (Kích ứng)'],
        safetyPrecautions: [
          'Dung dịch NaOH đặc nóng ăn mòn mạnh da và mắt; bắt buộc đeo kính bảo hộ.',
        ],
        conclusions: [
          `Số mol ester phản ứng: ${nReacted.toFixed(3)} mol (phản ứng một chiều hoàn toàn).`,
          'Thêm NaCl bão hòa làm giảm độ tan của xà phòng và tăng khối lượng riêng lớp dung dịch dưới.',
        ],
      });
    }

    case 'qualitative-id': {
      const testText = (input.observedTest ?? 'Cu(OH)2 tạo dung dịch xanh lam thẫm').toLowerCase();
      let conclusion = 'Cần đối chiếu thuốc thử chuẩn (AgNO₃, BaCl₂, Cu(OH)₂, Br₂, Tollens).';
      if (testText.includes('cu(oh)2') && testText.includes('xanh')) {
        conclusion = 'Nhận diện hợp chất có nhiều nhóm –OH kề nhau (glycerol, ethylene glycol, glucose, saccharose).';
      } else if (testText.includes('bạc') || testText.includes('tollens') || testText.includes('ag')) {
        conclusion = 'Nhận diện nhóm aldehyde –CHO (glucose, formic acid/formate, aldehyde) tạo kết tủa Ag sáng bóng.';
      } else if (testText.includes('ba') || testText.includes('so4')) {
        conclusion = 'Nhận diện ion SO₄²⁻ tạo kết tủa trắng BaSO₄ không tan trong acid mạnh.';
      } else if (testText.includes('br2') || testText.includes('trắng')) {
        conclusion = 'Nhận diện phenol / aniline (tạo kết tủa trắng 2,4,6-tribromo) hoặc liên kết bội làm mất màu nước Br₂.';
      }
      return deepFreeze({
        kind: 'lab-experiment',
        experimentKind: 'qualitative-id',
        title: 'Nhận biết Định tính Vô cơ – Hữu cơ',
        primaryMetric: makeMathValue(100, '% khớp hiện tượng', 0),
        procedureSteps: [
          'Lấy 1–2 mL mẫu thử vào ống nghiệm sạch, đánh số rõ ràng.',
          'Nhỏ từ từ 3–5 giọt thuốc thử đặc trưng, quan sát kết tủa, khí bay ra hoặc sự đổi màu.',
          'Đối chứng với mẫu trắng để loại trừ nhiễu ion lạ.',
        ],
        ghsPictograms: ['GHS07 (Kích ứng)', 'GHS09 (Nguy hại môi trường nước với muối kim loại nặng)'],
        safetyPrecautions: ['Thu gom chất thải chứa Ag⁺, Ba²⁺, Cu²⁺ vào bình thải vô cơ riêng biệt.'],
        conclusions: [conclusion],
      });
    }

    case 'error-analysis': {
      const vals = input.measuredValues ?? [12.45, 12.50, 12.55];
      if (!Array.isArray(vals) || vals.length === 0) {
        throw new FastAppliedChemistryError(
          'INVALID_INPUT',
          'analyzeLabExperiment',
          'Cần mảng số liệu measuredValues không rỗng để xử lý sai số.',
          { field: 'measuredValues' }
        );
      }
      const mean = vals.reduce((s, v) => s + v, 0) / vals.length;
      const variance =
        vals.length > 1
          ? vals.reduce((s, v) => s + (v - mean) * (v - mean), 0) / (vals.length - 1)
          : 0;
      const sd = Math.sqrt(variance);
      const ref = input.trueValue ?? mean;
      const relErrPct = ref !== 0 ? (Math.abs(mean - ref) / Math.abs(ref)) * 100 : 0;
      return deepFreeze({
        kind: 'lab-experiment',
        experimentKind: 'error-analysis',
        title: 'Xử lý Số liệu & Sai số Thực nghiệm',
        primaryMetric: makeMathValue(mean, `± ${sd.toFixed(3)}`, 3),
        secondaryMetric: makeMathValue(relErrPct, '% (Sai số tương đối)', 2),
        procedureSteps: [
          `Tính giá trị trung bình cộng x̄ từ n = ${vals.length} lần đo lặp lại.`,
          'Tính độ lệch chuẩn mẫu s và sai số ngẫu nhiên theo quy tắc làm tròn chữ số có nghĩa.',
          'So sánh giá trị đo với giá trị lý thuyết để đánh giá sai số hệ thống.',
        ],
        ghsPictograms: ['Không áp dụng (Xử lý số liệu)'],
        safetyPrecautions: ['Kiểm định lại hiệu chuẩn burette/pipette nếu sai số tương đối vượt 2%.'],
        conclusions: [
          `Giá trị trung bình: ${mean.toFixed(3)}, độ lệch chuẩn mẫu s = ${sd.toFixed(4)}.`,
          relErrPct <= 1.0
            ? 'Độ chính xác đạt mức xuất sắc cho thí nghiệm chuẩn độ phân tích (≤ 1%).'
            : 'Cần kiểm tra lại kỹ thuật đọc vạch meniscus và loại bỏ điểm ngoại lai.',
        ],
      });
    }

    case 'ghs-safety': {
      const chem = (input.chemicalName ?? 'H2SO4 đặc').toLowerCase();
      let ghs: string[] = ['GHS07 (Cảnh báo kích ứng)'];
      let precautions: string[] = ['Đeo kính bảo hộ, áo blouse và găng tay nitrile khi thao tác.'];
      if (chem.includes('h2so4') || chem.includes('naoh') || chem.includes('hcl') || chem.includes('hno3')) {
        ghs = ['GHS05 (Ăn mòn kim loại & bỏng da nghiêm trọng)', 'GHS07 (Độc cấp tính / kích ứng)'];
        precautions = [
          'Khi pha loãng H₂SO₄ đặc: LUÔN rót từ từ acid vào nước dọc theo đũa thủy tinh, tuyệt đối không làm ngược lại.',
          'Thao tác trong tủ hút khí độc; trang bị sẵn vòi rửa mắt khẩn cấp.',
        ];
      } else if (chem.includes('kmno4')) {
        ghs = ['GHS03 (Chất oxi hóa mạnh)', 'GHS07 (Có hại khi nuốt)', 'GHS09 (Nguy hại thủy sinh)'];
        precautions = ['Bảo quản xa chất khử, dung môi hữu cơ và nguồn nhiệt.'];
      } else if (chem.includes('ethanol') || chem.includes('xăng') || chem.includes('acetone') || chem.includes('benzene')) {
        ghs = ['GHS02 (Chất lỏng và hơi dễ cháy)', 'GHS07 (Kích ứng mắt)', 'GHS08 (Nguy hại sức khỏe — nếu chứa benzene)'];
        precautions = ['Để xa ngọn lửa trần, tia lửa điện; đóng nắp kín ngay sau khi sử dụng.'];
      }
      return deepFreeze({
        kind: 'lab-experiment',
        experimentKind: 'ghs-safety',
        title: `Phân tích Nhãn An toàn Hóa chất GHS: ${input.chemicalName ?? 'H2SO4 đặc'}`,
        primaryMetric: makeMathValue(ghs.length, 'biểu tượng cảnh báo GHS', 0),
        procedureSteps: [
          'Đọc phiếu an toàn hóa chất (SDS/MSDS) trước khi mở lọ.',
          'Kiểm tra tương thích hóa chất trước khi sắp xếp lưu trữ.',
          'Xử lý sự cố tràn đổ bằng chất hấp thụ trơ hoặc trung hòa thích hợp.',
        ],
        ghsPictograms: ghs,
        safetyPrecautions: precautions,
        conclusions: [`Đã phân loại ${ghs.length} nhóm nguy hại GHS chuẩn Liên Hợp Quốc.`],
      });
    }

    default:
      throw new FastAppliedChemistryError(
        'INVALID_OPTION',
        'analyzeLabExperiment',
        `Loại thí nghiệm không hợp lệ: "${String(input.kind)}".`,
        { field: 'kind', received: input.kind }
      );
  }
}

interface ParsedSmilesGraph {
  readonly atoms: { readonly index: number; readonly element: string; readonly aromatic: boolean }[];
  readonly bonds: { readonly from: number; readonly to: number; readonly order: 1 | 2 | 3 | 1.5 }[];
}

function parseSimplifiedSmiles(smiles: string): ParsedSmilesGraph {
  const s = smiles.trim();
  if (!s) {
    throw new FastAppliedChemistryError('PARSE_ERROR', 'analyzeMolecularGraph', 'Chuỗi SMILES không được rỗng.');
  }
  const atoms: { readonly index: number; readonly element: string; readonly aromatic: boolean }[] = [];
  const bonds: { readonly from: number; readonly to: number; readonly order: 1 | 2 | 3 | 1.5 }[] = [];
  const branchStack: number[] = [];
  const ringOpen = new Map<string, { readonly atomIdx: number; readonly pendingOrder: 1 | 2 | 3 | 1.5 | null }>();

  let prevAtom: number | null = null;
  let pendingBond: 1 | 2 | 3 | 1.5 | null = null;

  let i = 0;
  while (i < s.length) {
    const ch = s[i]!;
    if (ch === '(') {
      if (prevAtom === null) {
        throw new FastAppliedChemistryError('PARSE_ERROR', 'analyzeMolecularGraph', 'Nhánh "(" không có nguyên tử trước đó.');
      }
      branchStack.push(prevAtom);
      i += 1;
    } else if (ch === ')') {
      const popped = branchStack.pop();
      if (popped === undefined) {
        throw new FastAppliedChemistryError('PARSE_ERROR', 'analyzeMolecularGraph', 'Dấu ")" dư thừa trong SMILES.');
      }
      prevAtom = popped;
      pendingBond = null;
      i += 1;
    } else if (ch === '=') {
      pendingBond = 2;
      i += 1;
    } else if (ch === '#') {
      pendingBond = 3;
      i += 1;
    } else if (ch === '-') {
      pendingBond = 1;
      i += 1;
    } else if (ch === ':') {
      pendingBond = 1.5;
      i += 1;
    } else if (/\d/.test(ch)) {
      if (prevAtom === null) {
        throw new FastAppliedChemistryError('PARSE_ERROR', 'analyzeMolecularGraph', `Chỉ số vòng "${ch}" không hợp lệ.`);
      }
      const existing = ringOpen.get(ch);
      if (existing) {
        const a1 = atoms[existing.atomIdx]!;
        const a2 = atoms[prevAtom]!;
        const order: 1 | 2 | 3 | 1.5 =
          pendingBond ?? existing.pendingOrder ?? (a1.aromatic && a2.aromatic ? 1.5 : 1);
        bonds.push({ from: existing.atomIdx, to: prevAtom, order });
        ringOpen.delete(ch);
      } else {
        ringOpen.set(ch, { atomIdx: prevAtom, pendingOrder: pendingBond });
      }
      pendingBond = null;
      i += 1;
    } else if (/[A-Za-z]/.test(ch)) {
      let el = ch;
      let aromatic = false;
      if (ch === 'C' && s[i + 1] === 'l') {
        el = 'Cl';
        i += 2;
      } else if (ch === 'B' && s[i + 1] === 'r') {
        el = 'Br';
        i += 2;
      } else if (/[cnos]/.test(ch)) {
        el = ch.toUpperCase();
        aromatic = true;
        i += 1;
      } else if (/[BCNOPSFIH]/.test(ch)) {
        el = ch;
        i += 1;
      } else {
        throw new FastAppliedChemistryError(
          'PARSE_ERROR',
          'analyzeMolecularGraph',
          `Ký hiệu nguyên tử SMILES không hỗ trợ: "${ch}".`,
          { field: 'smiles', received: smiles }
        );
      }
      const newIdx = atoms.length;
      atoms.push({ index: newIdx, element: el, aromatic });
      if (prevAtom !== null) {
        const prev = atoms[prevAtom]!;
        const order: 1 | 2 | 3 | 1.5 = pendingBond ?? (prev.aromatic && aromatic ? 1.5 : 1);
        bonds.push({ from: prevAtom, to: newIdx, order });
      }
      prevAtom = newIdx;
      pendingBond = null;
    } else {
      throw new FastAppliedChemistryError(
        'PARSE_ERROR',
        'analyzeMolecularGraph',
        `Ký tự không hợp lệ "${ch}" trong chuỗi SMILES "${smiles}".`,
        { field: 'smiles', received: smiles }
      );
    }
  }

  if (ringOpen.size > 0 || branchStack.length > 0) {
    throw new FastAppliedChemistryError(
      'PARSE_ERROR',
      'analyzeMolecularGraph',
      `Chuỗi SMILES "${smiles}" có vòng hoặc nhánh chưa đóng.`,
      { field: 'smiles', received: smiles }
    );
  }

  return { atoms, bonds };
}

/**
 * Pure TypeScript cheminformatics graph analyzer: accepts a simplified SMILES string
 * or MoleculeGraph entity and computes vertex degrees, cyclomatic ring count,
 * IHD (unsaturation), molecular formula, and topological Wiener index.
 */
export function analyzeMolecularGraph(
  smilesOrGraph: string | MoleculeGraph
): MolecularGraphAnalysisResult {
  let name = 'Phân tử SMILES';
  let smiles = '';
  let atoms: readonly { readonly index: number; readonly element: string; readonly aromatic?: boolean; readonly implicitH?: number | undefined }[] = [];
  let bonds: readonly { readonly from: number; readonly to: number; readonly order: 1 | 2 | 3 | 1.5 }[] = [];

  if (typeof smilesOrGraph === 'string') {
    smiles = smilesOrGraph.trim();
    name = `SMILES(${smiles})`;
    const parsed = parseSimplifiedSmiles(smiles);
    atoms = parsed.atoms;
    bonds = parsed.bonds;
  } else {
    assertEntityKind(smilesOrGraph, 'molecule-graph', 'analyzeMolecularGraph', 'smilesOrGraph');
    name = smilesOrGraph.name;
    smiles = smilesOrGraph.smiles ?? smilesOrGraph.name;
    atoms = smilesOrGraph.atoms;
    bonds = smilesOrGraph.bonds;
  }

  const v = atoms.length;
  const e = bonds.length;
  const adj: number[][] = Array.from({ length: v }, () => []);
  const bondOrderSum: number[] = Array.from({ length: v }, () => 0);
  let isAromatic = false;

  for (const b of bonds) {
    adj[b.from]?.push(b.to);
    adj[b.to]?.push(b.from);
    bondOrderSum[b.from] = (bondOrderSum[b.from] ?? 0) + b.order;
    bondOrderSum[b.to] = (bondOrderSum[b.to] ?? 0) + b.order;
    if (b.order === 1.5) isAromatic = true;
  }

  // Count connected components & compute Wiener index via BFS from each vertex
  const visitedGlobal = new Array<boolean>(v).fill(false);
  let components = 0;
  let wienerSum = 0;

  for (let start = 0; start < v; start += 1) {
    const dist = new Array<number>(v).fill(-1);
    dist[start] = 0;
    const queue: number[] = [start];
    if (!visitedGlobal[start]) {
      components += 1;
      visitedGlobal[start] = true;
    }
    let head = 0;
    while (head < queue.length) {
      const u = queue[head++]!;
      for (const nxt of adj[u]!) {
        if (dist[nxt] === -1) {
          dist[nxt] = dist[u]! + 1;
          visitedGlobal[nxt] = true;
          queue.push(nxt);
          if (nxt > start) {
            wienerSum += dist[nxt]!;
          }
        }
      }
    }
  }

  const ringCount = Math.max(0, e - v + components);
  const vertexDegrees = adj.map((neighbors) => neighbors.length);
  const maxDegree = vertexDegrees.reduce((m, d) => Math.max(m, d), 0);

  // Compute molecular formula including implicit hydrogens
  const formulaCounts: Record<string, number> = {};
  for (let idx = 0; idx < atoms.length; idx += 1) {
    const atom = atoms[idx]!;
    formulaCounts[atom.element] = (formulaCounts[atom.element] ?? 0) + 1;
    const val = DEFAULT_VALENCE[atom.element] ?? 0;
    const impH =
      atom.implicitH !== undefined
        ? atom.implicitH
        : Math.max(0, Math.round(val - (bondOrderSum[idx] ?? 0)));
    if (impH > 0) {
      formulaCounts['H'] = (formulaCounts['H'] ?? 0) + impH;
    }
  }

  // Hill system ordering (C, H, then alphabetical)
  const orderedElements = Object.keys(formulaCounts).sort((a, b) => {
    if (a === 'C') return -1;
    if (b === 'C') return 1;
    if (a === 'H') return -1;
    if (b === 'H') return 1;
    return a.localeCompare(b);
  });
  const molecularFormula = orderedElements
    .map((el) => `${el}${formulaCounts[el] === 1 ? '' : formulaCounts[el]}`)
    .join('');

  const cCnt = formulaCounts['C'] ?? 0;
  const hCnt = formulaCounts['H'] ?? 0;
  const nCnt = formulaCounts['N'] ?? 0;
  const halCnt =
    (formulaCounts['F'] ?? 0) +
    (formulaCounts['Cl'] ?? 0) +
    (formulaCounts['Br'] ?? 0) +
    (formulaCounts['I'] ?? 0);
  const ihd = cCnt > 0 ? Math.max(0, (2 * cCnt + 2 + nCnt - hCnt - halCnt) / 2) : 0;

  return deepFreeze({
    kind: 'molecular-graph-analysis',
    name,
    smiles,
    molecularFormula,
    heavyAtomCount: v,
    bondCount: e,
    ringCount,
    degreeOfUnsaturation: Number(ihd.toFixed(1)),
    vertexDegrees,
    maxDegree,
    wienerIndex: wienerSum,
    isAromatic,
  });
}
