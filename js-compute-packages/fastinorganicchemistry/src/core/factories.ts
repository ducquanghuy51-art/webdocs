import { FastInorganicChemistryError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import {
  assertPlainObject,
  rejectUnknownKeys,
  roundTo,
  validateIdentifier,
  validateNonEmptyString,
  validateNonNegative,
  validatePositive,
  validateRange,
} from '../internal/validation/index.js';
import type {
  AlloyComponent,
  AlloySpec,
  ComplexGeometry,
  CoordinationComplex,
  CrystalLatticeType,
  HardWaterSample,
  Identifier,
  InorganicSubstance,
  LigandSpec,
  MetalSample,
  PhysicalState,
  SolubilityClass,
  SubstanceCategory,
} from '../types/index.js';
import { INORGANIC_SUBSTANCES, METALS_DATABASE, STANDARD_ELECTRODE_POTENTIALS } from './data.js';

export interface CreateInorganicSubstanceInput {
  readonly formula: string;
  readonly name?: string | undefined;
  readonly category?: SubstanceCategory | undefined;
  readonly state?: PhysicalState | undefined;
  readonly color?: string | undefined;
  readonly colorHex?: string | undefined;
  readonly molarMass?: number | undefined;
  readonly solubility?: SolubilityClass | undefined;
  readonly odor?: string | undefined;
  readonly note?: string | undefined;
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

export function createInorganicSubstance(
  id: Identifier,
  input: CreateInorganicSubstanceInput,
): InorganicSubstance {
  const op = 'createInorganicSubstance';
  const validId = validateIdentifier(id, op, 'id');
  const obj = assertPlainObject(input, op, 'input');
  rejectUnknownKeys(
    obj,
    ['formula', 'name', 'category', 'state', 'color', 'colorHex', 'molarMass', 'solubility', 'odor', 'note', 'meta'],
    op,
  );

  const formula = validateNonEmptyString(input.formula, op, 'formula');
  const ref = INORGANIC_SUBSTANCES.find((s) => s.formula.toLowerCase() === formula.toLowerCase());

  const name = input.name ?? ref?.name;
  if (!name) {
    throw new FastInorganicChemistryError(
      'MISSING_FIELD',
      op,
      `Substance "${formula}" is not in built-in catalog; please provide "name".`,
      { field: 'name', received: input.name },
    );
  }
  const molarMass = input.molarMass !== undefined
    ? validatePositive(input.molarMass, op, 'molarMass')
    : ref?.molarMass;

  if (molarMass === undefined) {
    throw new FastInorganicChemistryError(
      'MISSING_FIELD',
      op,
      `Substance "${formula}" requires a positive "molarMass".`,
      { field: 'molarMass' },
    );
  }

  return deepFreeze({
    kind: 'InorganicSubstance',
    id: validId,
    formula: ref?.formula ?? formula,
    name,
    category: input.category ?? ref?.category ?? 'salt',
    state: input.state ?? ref?.state ?? 'solid',
    color: input.color ?? ref?.color ?? 'Không màu',
    colorHex: input.colorHex ?? ref?.colorHex ?? '#CBD5E1',
    molarMass,
    solubility: input.solubility ?? ref?.solubility,
    odor: input.odor ?? ref?.odor,
    note: input.note ?? ref?.note,
    meta: input.meta,
  });
}

export interface CreateMetalSampleInput {
  readonly symbol: string;
  readonly massGrams: number;
  readonly lattice?: CrystalLatticeType | undefined;
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

export function createMetalSample(
  id: Identifier,
  input: CreateMetalSampleInput,
): MetalSample {
  const op = 'createMetalSample';
  const validId = validateIdentifier(id, op, 'id');
  const obj = assertPlainObject(input, op, 'input');
  rejectUnknownKeys(obj, ['symbol', 'massGrams', 'lattice', 'meta'], op);

  const symbol = validateNonEmptyString(input.symbol, op, 'symbol');
  const entry = METALS_DATABASE[symbol];
  if (!entry) {
    throw new FastInorganicChemistryError(
      'NOT_FOUND',
      op,
      `Metal symbol "${symbol}" not found in metallurgy database.`,
      { field: 'symbol', received: symbol, expected: Object.keys(METALS_DATABASE).join(', ') },
    );
  }

  const massGrams = validatePositive(input.massGrams, op, 'massGrams');
  const lattice = input.lattice ?? entry.lattice;
  if (lattice !== 'BCC' && lattice !== 'FCC' && lattice !== 'HCP') {
    throw new FastInorganicChemistryError(
      'INVALID_OPTION',
      op,
      `Invalid crystal lattice "${String(lattice)}". Expected BCC, FCC, or HCP.`,
      { field: 'lattice', received: lattice },
    );
  }

  const rankIndex = STANDARD_ELECTRODE_POTENTIALS.findIndex((r) => r.metal === entry.symbol);
  const reducingRank = rankIndex >= 0 ? rankIndex + 1 : 99;

  return deepFreeze({
    kind: 'MetalSample',
    id: validId,
    symbol: entry.symbol,
    name: entry.name,
    atomicMass: entry.atomicMass,
    valence: entry.valence,
    standardPotentialV: entry.standardPotentialV,
    lattice,
    massGrams: roundTo(massGrams, 4),
    moles: roundTo(massGrams / entry.atomicMass, 6),
    densityGcm3: entry.densityGcm3,
    reducingRank,
    meta: input.meta,
  });
}

export interface CreateAlloySpecInput {
  readonly name: string;
  readonly alloyType: 'ferrous' | 'light' | 'copper-based' | 'specialty';
  readonly components: readonly AlloyComponent[];
  readonly properties?: readonly string[] | undefined;
  readonly applications?: readonly string[] | undefined;
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

export function createAlloySpec(
  id: Identifier,
  input: CreateAlloySpecInput,
): AlloySpec {
  const op = 'createAlloySpec';
  const validId = validateIdentifier(id, op, 'id');
  const obj = assertPlainObject(input, op, 'input');
  rejectUnknownKeys(
    obj,
    ['name', 'alloyType', 'components', 'properties', 'applications', 'meta'],
    op,
  );

  const name = validateNonEmptyString(input.name, op, 'name');
  if (!Array.isArray(input.components) || input.components.length < 2) {
    throw new FastInorganicChemistryError(
      'INVALID_INPUT',
      op,
      'An alloy must contain at least 2 components.',
      { field: 'components', expected: 'array of >= 2 components' },
    );
  }

  let totalPct = 0;
  const normalized: AlloyComponent[] = [];
  for (let i = 0; i < input.components.length; i += 1) {
    const c = input.components[i];
    if (!c) continue;
    const sym = validateNonEmptyString(c.symbol, op, `components[${i}].symbol`);
    const pct = validateRange(c.massPercent, 0.001, 99.999, op, `components[${i}].massPercent`);
    totalPct += pct;
    normalized.push({ symbol: sym, massPercent: roundTo(pct, 3) });
  }

  if (Math.abs(totalPct - 100) > 1.0) {
    throw new FastInorganicChemistryError(
      'INVALID_INPUT',
      op,
      `Total alloy mass percentage (${roundTo(totalPct, 2)}%) must equal ~100% (±1%).`,
      { field: 'components', expected: 'sum == 100', received: totalPct },
    );
  }

  const carbonEntry = normalized.find((c) => c.symbol === 'C');

  return deepFreeze({
    kind: 'AlloySpec',
    id: validId,
    name,
    alloyType: input.alloyType,
    components: normalized,
    carbonPercent: carbonEntry ? carbonEntry.massPercent : undefined,
    properties: input.properties ? [...input.properties] : ['Cứng hơn kim loại nền', 'Nhiệt độ nóng chảy thường thấp hơn'],
    applications: input.applications ? [...input.applications] : ['Kết cấu cơ khí và vật liệu kỹ thuật'],
    meta: input.meta,
  });
}

export interface CreateHardWaterSampleInput {
  readonly volumeLiters: number;
  readonly caMolar: number;
  readonly mgMolar: number;
  readonly hco3Molar: number;
  readonly clMolar?: number | undefined;
  readonly so4Molar?: number | undefined;
  readonly naMolar?: number | undefined;
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

export function createHardWaterSample(
  id: Identifier,
  input: CreateHardWaterSampleInput,
): HardWaterSample {
  const op = 'createHardWaterSample';
  const validId = validateIdentifier(id, op, 'id');
  const obj = assertPlainObject(input, op, 'input');
  rejectUnknownKeys(
    obj,
    ['volumeLiters', 'caMolar', 'mgMolar', 'hco3Molar', 'clMolar', 'so4Molar', 'naMolar', 'meta'],
    op,
  );

  const volumeLiters = validatePositive(input.volumeLiters, op, 'volumeLiters');
  const caMolar = validateNonNegative(input.caMolar, op, 'caMolar');
  const mgMolar = validateNonNegative(input.mgMolar, op, 'mgMolar');
  const hco3Molar = validateNonNegative(input.hco3Molar, op, 'hco3Molar');
  const clMolar = input.clMolar !== undefined ? validateNonNegative(input.clMolar, op, 'clMolar') : 0;
  const so4Molar = input.so4Molar !== undefined ? validateNonNegative(input.so4Molar, op, 'so4Molar') : 0;
  const naMolar = input.naMolar !== undefined ? validateNonNegative(input.naMolar, op, 'naMolar') : 0;

  const positiveCharge = 2 * caMolar + 2 * mgMolar + naMolar;
  const negativeCharge = hco3Molar + clMolar + 2 * so4Molar;
  const chargeBalanceDelta = roundTo(positiveCharge - negativeCharge, 6);
  const totalHardnessMmolL = roundTo((caMolar + mgMolar) * 1000, 4);

  return deepFreeze({
    kind: 'HardWaterSample',
    id: validId,
    volumeLiters: roundTo(volumeLiters, 4),
    caMolar: roundTo(caMolar, 6),
    mgMolar: roundTo(mgMolar, 6),
    hco3Molar: roundTo(hco3Molar, 6),
    clMolar: roundTo(clMolar, 6),
    so4Molar: roundTo(so4Molar, 6),
    naMolar: roundTo(naMolar, 6),
    totalHardnessMmolL,
    chargeBalanceDelta,
    meta: input.meta,
  });
}

export interface CreateCoordinationComplexInput {
  readonly formula?: string | undefined;
  readonly centralMetal: string;
  readonly oxidationState: number;
  readonly ligands: readonly {
    readonly formula: string;
    readonly name?: string | undefined;
    readonly charge?: number | undefined;
    readonly denticity?: number | undefined;
    readonly count: number;
  }[];
  readonly geometry?: ComplexGeometry | undefined;
  readonly color?: string | undefined;
  readonly colorHex?: string | undefined;
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

const KNOWN_LIGANDS: Readonly<Record<string, { readonly name: string; readonly charge: number; readonly denticity: number }>> = {
  H2O: { name: 'aqua', charge: 0, denticity: 1 },
  NH3: { name: 'ammine', charge: 0, denticity: 1 },
  'Cl-': { name: 'chlorido', charge: -1, denticity: 1 },
  'OH-': { name: 'hydroxido', charge: -1, denticity: 1 },
  'CN-': { name: 'cyanido', charge: -1, denticity: 1 },
  CO: { name: 'carbonyl', charge: 0, denticity: 1 },
  en: { name: 'ethylenediamine', charge: 0, denticity: 2 },
  'C2O4^2-': { name: 'oxalato', charge: -2, denticity: 2 },
};

export function createCoordinationComplex(
  id: Identifier,
  input: CreateCoordinationComplexInput,
): CoordinationComplex {
  const op = 'createCoordinationComplex';
  const validId = validateIdentifier(id, op, 'id');
  const obj = assertPlainObject(input, op, 'input');
  rejectUnknownKeys(
    obj,
    ['formula', 'centralMetal', 'oxidationState', 'ligands', 'geometry', 'color', 'colorHex', 'meta'],
    op,
  );

  const centralMetal = validateNonEmptyString(input.centralMetal, op, 'centralMetal');
  const oxidationState = Math.round(validateRange(input.oxidationState, 0, 8, op, 'oxidationState'));

  if (!Array.isArray(input.ligands) || input.ligands.length === 0) {
    throw new FastInorganicChemistryError(
      'INVALID_INPUT',
      op,
      'Coordination complex must include at least one ligand.',
      { field: 'ligands' },
    );
  }

  let totalCN = 0;
  let ligandChargeSum = 0;
  const ligands: LigandSpec[] = [];

  for (let i = 0; i < input.ligands.length; i += 1) {
    const raw = input.ligands[i];
    if (!raw) continue;
    const f = validateNonEmptyString(raw.formula, op, `ligands[${i}].formula`);
    const known = KNOWN_LIGANDS[f];
    const count = Math.round(validateRange(raw.count, 1, 6, op, `ligands[${i}].count`));
    const denticity = raw.denticity !== undefined
      ? Math.round(validateRange(raw.denticity, 1, 6, op, `ligands[${i}].denticity`))
      : (known?.denticity ?? 1);
    const charge = raw.charge !== undefined ? raw.charge : (known?.charge ?? 0);
    const name = raw.name ?? known?.name ?? f;
    totalCN += count * denticity;
    ligandChargeSum += count * charge;
    ligands.push({ formula: f, name, charge, denticity, count });
  }

  if (totalCN !== 2 && totalCN !== 4 && totalCN !== 6) {
    throw new FastInorganicChemistryError(
      'INVALID_INPUT',
      op,
      `Supported coordination numbers are 2, 4, or 6; computed CN = ${totalCN}.`,
      { field: 'ligands', expected: 'CN in {2, 4, 6}', received: totalCN },
    );
  }

  let geometry: ComplexGeometry;
  if (input.geometry !== undefined) {
    geometry = input.geometry;
  } else if (totalCN === 2) {
    geometry = 'linear';
  } else if (totalCN === 6) {
    geometry = 'octahedral';
  } else {
    geometry = (centralMetal === 'Pt' || centralMetal === 'Ni' || centralMetal === 'Cu')
      ? 'square-planar'
      : 'tetrahedral';
  }

  const netCharge = oxidationState + ligandChargeSum;
  const chargeStr =
    netCharge === 0
      ? ''
      : netCharge > 0
        ? `${netCharge === 1 ? '' : netCharge}+`
        : `${Math.abs(netCharge) === 1 ? '' : Math.abs(netCharge)}-`;

  const ligandStr = ligands
    .map((l) => {
      const clean = l.formula.replace(/[+-]\d*$|^\d*|\^2-$/g, '');
      return l.count > 1 ? `(${clean})${l.count}` : clean;
    })
    .join('');
  const formula = input.formula ?? `[${centralMetal}${ligandStr}]${chargeStr}`;

  const defaultColor =
    centralMetal === 'Cu' && ligands.some((l) => l.formula === 'NH3')
      ? { color: 'Xanh thẫm', colorHex: '#1E3A8A' }
      : centralMetal === 'Cu'
        ? { color: 'Xanh lam', colorHex: '#0284C7' }
        : centralMetal === 'Co' && ligands.some((l) => l.formula === 'Cl-')
          ? { color: 'Xanh lam đậm', colorHex: '#1D4ED8' }
          : centralMetal === 'Co'
            ? { color: 'Hồng phấn', colorHex: '#F472B6' }
            : centralMetal === 'Fe'
              ? { color: 'Vàng rơm', colorHex: '#CA8A04' }
              : { color: 'Không màu / Ánh bạc', colorHex: '#64748B' };

  return deepFreeze({
    kind: 'CoordinationComplex',
    id: validId,
    formula,
    centralMetal,
    oxidationState,
    ligands,
    coordinationNumber: totalCN,
    geometry,
    netCharge,
    color: input.color ?? defaultColor.color,
    colorHex: input.colorHex ?? defaultColor.colorHex,
    meta: input.meta,
  });
}
