import { FastOrganicChemistryError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import {
  assertPlainObject,
  validateFinite,
  validateIdentifier,
  validateNonEmptyString,
  validateNonNegative,
  validatePositive,
} from '../internal/validation/index.js';
import type {
  ElementCounts,
  FullElementCounts,
  FunctionalGroupEntity,
  FunctionalGroupType,
  IrPeak,
  IrSpectrumEntity,
  MoleculeAtom,
  MoleculeBond,
  MsFragment,
  MsSpectrumEntity,
  OrganicFormulaEntity,
  OrganicMoleculeEntity,
  PolymerEntity,
  PolymerMaterialClass,
  PolymerMechanism,
  ReactionSchemeEntity,
  ReactionSchemeStep,
} from '../types/index.js';

export const ORGANIC_CONSTANTS = deepFreeze({
  atomicMasses: {
    C: 12,
    H: 1,
    O: 16,
    N: 14,
    Cl: 35.5,
    Br: 80,
    I: 127,
    F: 19,
    S: 32,
    Na: 23,
    K: 39,
    Ag: 108,
    Cu: 64,
  },
  molarVolumeDkcL: 24.79, // Standard condition in Vietnam GDPT 2018 (25°C, 1 bar)
  molarVolumeStpL: 22.4,
  standardBondAnglesDeg: {
    sp3: 109.5,
    sp2: 120,
    sp: 180,
  },
  irBands: [
    { group: 'alcohol' as const, bond: 'O-H (alcohol/phenol)', minCm: 3200, maxCm: 3600, shape: 'broad' as const },
    { group: 'carboxylic_acid' as const, bond: 'O-H (carboxylic acid)', minCm: 2500, maxCm: 3300, shape: 'broad' as const },
    { group: 'amine' as const, bond: 'N-H (amine/amide)', minCm: 3300, maxCm: 3500, shape: 'medium' as const },
    { group: 'alkyne' as const, bond: 'C≡C (alkyne)', minCm: 2100, maxCm: 2260, shape: 'sharp' as const },
    { group: 'carboxylic_acid' as const, bond: 'C=O (carboxylic acid)', minCm: 1700, maxCm: 1725, shape: 'sharp' as const },
    { group: 'ester' as const, bond: 'C=O (ester)', minCm: 1735, maxCm: 1750, shape: 'sharp' as const },
    { group: 'aldehyde' as const, bond: 'C=O (aldehyde)', minCm: 1720, maxCm: 1740, shape: 'sharp' as const },
    { group: 'ketone' as const, bond: 'C=O (ketone)', minCm: 1705, maxCm: 1725, shape: 'sharp' as const },
    { group: 'alkene' as const, bond: 'C=C (alkene)', minCm: 1620, maxCm: 1680, shape: 'medium' as const },
    { group: 'arene' as const, bond: 'C=C (aromatic ring)', minCm: 1450, maxCm: 1600, shape: 'sharp' as const },
    { group: 'ester' as const, bond: 'C-O (ester/alcohol/ether)', minCm: 1050, maxCm: 1300, shape: 'sharp' as const },
  ],
});

const FUNCTIONAL_GROUP_META: Readonly<
  Record<
    FunctionalGroupType,
    {
      readonly symbol: string;
      readonly iupacSuffix: string;
      readonly iupacPrefix: string;
      readonly polarity: 'nonpolar' | 'polar' | 'ionic';
    }
  >
> = deepFreeze({
  alkane: { symbol: 'C-C', iupacSuffix: '-ane', iupacPrefix: 'alkyl-', polarity: 'nonpolar' },
  alkene: { symbol: 'C=C', iupacSuffix: '-ene', iupacPrefix: 'alkenyl-', polarity: 'nonpolar' },
  alkyne: { symbol: 'C≡C', iupacSuffix: '-yne', iupacPrefix: 'alkynyl-', polarity: 'nonpolar' },
  arene: { symbol: 'C6H5-', iupacSuffix: '-benzene', iupacPrefix: 'phenyl-', polarity: 'nonpolar' },
  haloalkane: { symbol: 'R-X', iupacSuffix: '-ane', iupacPrefix: 'halo-', polarity: 'polar' },
  alcohol: { symbol: '-OH', iupacSuffix: '-ol', iupacPrefix: 'hydroxy-', polarity: 'polar' },
  phenol: { symbol: 'Ar-OH', iupacSuffix: '-phenol', iupacPrefix: 'hydroxy-', polarity: 'polar' },
  ether: { symbol: '-O-', iupacSuffix: 'ether', iupacPrefix: 'alkoxy-', polarity: 'polar' },
  aldehyde: { symbol: '-CHO', iupacSuffix: '-al', iupacPrefix: 'formyl-', polarity: 'polar' },
  ketone: { symbol: '>C=O', iupacSuffix: '-one', iupacPrefix: 'oxo-', polarity: 'polar' },
  carboxylic_acid: { symbol: '-COOH', iupacSuffix: '-oic acid', iupacPrefix: 'carboxy-', polarity: 'polar' },
  ester: { symbol: '-COO-', iupacSuffix: '-oate', iupacPrefix: 'alkoxycarbonyl-', polarity: 'polar' },
  amine: { symbol: '-NH2', iupacSuffix: '-amine', iupacPrefix: 'amino-', polarity: 'polar' },
  amino_acid: { symbol: 'H2N-R-COOH', iupacSuffix: '-oic acid', iupacPrefix: 'amino-', polarity: 'ionic' },
  amide: { symbol: '-CONH-', iupacSuffix: '-amide', iupacPrefix: 'carbamoyl-', polarity: 'polar' },
  nitro: { symbol: '-NO2', iupacSuffix: '-ane', iupacPrefix: 'nitro-', polarity: 'polar' },
});

function formatFormula(counts: FullElementCounts): string {
  const order: readonly (keyof FullElementCounts)[] = ['C', 'H', 'O', 'N', 'Cl', 'Br', 'I', 'F', 'S'];
  let out = '';
  for (const el of order) {
    const n = counts[el];
    if (n > 0) {
      out += n === 1 ? el : `${el}${n}`;
    }
  }
  return out;
}

export function computeDegreeOfUnsaturation(counts: ElementCounts): number {
  const c = counts.C;
  const h = counts.H;
  const n = counts.N ?? 0;
  const x = (counts.Cl ?? 0) + (counts.Br ?? 0) + (counts.I ?? 0) + (counts.F ?? 0);
  return (2 * c + 2 + n - h - x) / 2;
}

export function createOrganicFormula(
  id: string,
  counts: ElementCounts,
  meta?: Readonly<Record<string, unknown>>,
): OrganicFormulaEntity {
  const validId = validateIdentifier(id, 'createOrganicFormula');
  assertPlainObject(counts, 'createOrganicFormula', 'counts');

  const C = Math.trunc(validatePositive(counts.C, 'createOrganicFormula', 'counts.C'));
  const H = Math.trunc(validateNonNegative(counts.H, 'createOrganicFormula', 'counts.H'));
  const O = Math.trunc(validateNonNegative(counts.O ?? 0, 'createOrganicFormula', 'counts.O'));
  const N = Math.trunc(validateNonNegative(counts.N ?? 0, 'createOrganicFormula', 'counts.N'));
  const Cl = Math.trunc(validateNonNegative(counts.Cl ?? 0, 'createOrganicFormula', 'counts.Cl'));
  const Br = Math.trunc(validateNonNegative(counts.Br ?? 0, 'createOrganicFormula', 'counts.Br'));
  const I = Math.trunc(validateNonNegative(counts.I ?? 0, 'createOrganicFormula', 'counts.I'));
  const F = Math.trunc(validateNonNegative(counts.F ?? 0, 'createOrganicFormula', 'counts.F'));
  const S = Math.trunc(validateNonNegative(counts.S ?? 0, 'createOrganicFormula', 'counts.S'));

  const fullCounts: FullElementCounts = { C, H, O, N, Cl, Br, I, F, S };
  const k = computeDegreeOfUnsaturation(fullCounts);
  if (!Number.isInteger(k) || k < 0) {
    throw new FastOrganicChemistryError(
      'INVALID_INPUT',
      'createOrganicFormula',
      `Invalid valence balance for ${formatFormula(fullCounts)} (computed k = ${k}).`,
      { field: 'counts', expected: 'integer k >= 0', received: k },
    );
  }

  const m = ORGANIC_CONSTANTS.atomicMasses;
  const molarMass = Number(
    (
      C * m.C +
      H * m.H +
      O * m.O +
      N * m.N +
      Cl * m.Cl +
      Br * m.Br +
      I * m.I +
      F * m.F +
      S * m.S
    ).toFixed(2),
  );

  return deepFreeze({
    kind: 'organic-formula',
    id: validId,
    counts: fullCounts,
    formulaString: formatFormula(fullCounts),
    molarMass,
    degreeOfUnsaturation: k,
    meta: meta ? { ...meta } : undefined,
  });
}

export function createFunctionalGroup(
  id: string,
  groupType: FunctionalGroupType,
  position?: number,
): FunctionalGroupEntity {
  const validId = validateIdentifier(id, 'createFunctionalGroup');
  const spec = FUNCTIONAL_GROUP_META[groupType];
  if (!spec) {
    throw new FastOrganicChemistryError(
      'INVALID_INPUT',
      'createFunctionalGroup',
      `Unknown functional group type "${String(groupType)}".`,
    );
  }
  const pos =
    position !== undefined
      ? Math.trunc(validatePositive(position, 'createFunctionalGroup', 'position'))
      : undefined;

  return deepFreeze({
    kind: 'functional-group',
    id: validId,
    groupType,
    symbol: spec.symbol,
    iupacSuffix: spec.iupacSuffix,
    iupacPrefix: spec.iupacPrefix,
    position: pos,
    polarity: spec.polarity,
  });
}

export interface CreateOrganicMoleculeSpec {
  readonly name: string;
  readonly iupacName?: string | undefined;
  readonly formula: string;
  readonly condensedFormula: string;
  readonly atoms: readonly MoleculeAtom[];
  readonly bonds: readonly MoleculeBond[];
  readonly functionalGroups: readonly FunctionalGroupType[];
  readonly molarMass: number;
  readonly degreeOfUnsaturation: number;
  readonly aromaticRings?: readonly (readonly string[])[] | undefined;
}

export function createOrganicMolecule(
  id: string,
  spec: CreateOrganicMoleculeSpec,
): OrganicMoleculeEntity {
  const validId = validateIdentifier(id, 'createOrganicMolecule');
  assertPlainObject(spec, 'createOrganicMolecule', 'spec');

  const name = validateNonEmptyString(spec.name, 'createOrganicMolecule', 'name');
  const formula = validateNonEmptyString(spec.formula, 'createOrganicMolecule', 'formula');
  const condensedFormula = validateNonEmptyString(
    spec.condensedFormula,
    'createOrganicMolecule',
    'condensedFormula',
  );
  const molarMass = validatePositive(spec.molarMass, 'createOrganicMolecule', 'molarMass');
  const k = validateNonNegative(
    spec.degreeOfUnsaturation,
    'createOrganicMolecule',
    'degreeOfUnsaturation',
  );

  if (!Array.isArray(spec.atoms) || spec.atoms.length === 0) {
    throw new FastOrganicChemistryError(
      'MISSING_FIELD',
      'createOrganicMolecule',
      'Molecule must contain at least one atom.',
    );
  }
  const atomIds = new Set<string>();
  for (const atom of spec.atoms) {
    if (atomIds.has(atom.id)) {
      throw new FastOrganicChemistryError(
        'DUPLICATE_ID',
        'createOrganicMolecule',
        `Duplicate atom id "${atom.id}".`,
      );
    }
    validateFinite(atom.x, 'createOrganicMolecule', `atom[${atom.id}].x`);
    validateFinite(atom.y, 'createOrganicMolecule', `atom[${atom.id}].y`);
    atomIds.add(atom.id);
  }
  for (const bond of spec.bonds) {
    if (!atomIds.has(bond.from) || !atomIds.has(bond.to)) {
      throw new FastOrganicChemistryError(
        'NOT_FOUND',
        'createOrganicMolecule',
        `Bond "${bond.id}" references missing atom (${bond.from} -> ${bond.to}).`,
      );
    }
  }

  return deepFreeze({
    kind: 'organic-molecule',
    id: validId,
    name,
    iupacName: spec.iupacName ?? name,
    formula,
    condensedFormula,
    atoms: spec.atoms.map((a) => ({ ...a })),
    bonds: spec.bonds.map((b) => ({ ...b })),
    functionalGroups: [...spec.functionalGroups],
    molarMass,
    degreeOfUnsaturation: k,
    aromaticRings: spec.aromaticRings ? spec.aromaticRings.map((r) => [...r]) : undefined,
  });
}

export function createIrSpectrum(
  id: string,
  compoundName: string,
  peaks: readonly IrPeak[],
): IrSpectrumEntity {
  const validId = validateIdentifier(id, 'createIrSpectrum');
  const name = validateNonEmptyString(compoundName, 'createIrSpectrum', 'compoundName');
  if (!Array.isArray(peaks) || peaks.length === 0) {
    throw new FastOrganicChemistryError(
      'MISSING_FIELD',
      'createIrSpectrum',
      'IR spectrum must contain at least one peak.',
    );
  }
  const normalized = peaks.map((p, idx) => ({
    wavenumber: validatePositive(p.wavenumber, 'createIrSpectrum', `peaks[${idx}].wavenumber`),
    transmittance: validateNonNegative(
      p.transmittance,
      'createIrSpectrum',
      `peaks[${idx}].transmittance`,
    ),
    width: p.width !== undefined ? validatePositive(p.width, 'createIrSpectrum', `peaks[${idx}].width`) : 55,
    shape: p.shape ?? 'sharp',
    label: p.label,
  }));
  return deepFreeze({
    kind: 'ir-spectrum',
    id: validId,
    compoundName: name,
    peaks: normalized,
  });
}

export function createMsSpectrum(
  id: string,
  compoundName: string,
  fragments: readonly MsFragment[],
): MsSpectrumEntity {
  const validId = validateIdentifier(id, 'createMsSpectrum');
  const name = validateNonEmptyString(compoundName, 'createMsSpectrum', 'compoundName');
  if (!Array.isArray(fragments) || fragments.length === 0) {
    throw new FastOrganicChemistryError(
      'MISSING_FIELD',
      'createMsSpectrum',
      'MS spectrum must contain at least one fragment.',
    );
  }
  let molecularIonMz = 0;
  const normalized = fragments.map((f, idx) => {
    const mz = validatePositive(f.mz, 'createMsSpectrum', `fragments[${idx}].mz`);
    const intensity = validateNonNegative(f.intensity, 'createMsSpectrum', `fragments[${idx}].intensity`);
    if (f.isMolecularIon || mz > molecularIonMz) {
      if (f.isMolecularIon) {
        molecularIonMz = mz;
      } else if (!fragments.some((x) => x.isMolecularIon) && mz > molecularIonMz) {
        molecularIonMz = mz;
      }
    }
    return {
      mz,
      intensity,
      formula: f.formula,
      isMolecularIon: f.isMolecularIon,
    };
  });
  return deepFreeze({
    kind: 'ms-spectrum',
    id: validId,
    compoundName: name,
    fragments: normalized,
    molecularIonMz,
  });
}

export interface CreatePolymerSpec {
  readonly name: string;
  readonly code: string;
  readonly monomers: readonly string[];
  readonly repeatUnitFormula: string;
  readonly repeatUnitMass: number;
  readonly mechanism: PolymerMechanism;
  readonly materialClass: PolymerMaterialClass;
  readonly degreeOfPolymerization: number;
}

export function createPolymer(id: string, spec: CreatePolymerSpec): PolymerEntity {
  const validId = validateIdentifier(id, 'createPolymer');
  assertPlainObject(spec, 'createPolymer', 'spec');
  const name = validateNonEmptyString(spec.name, 'createPolymer', 'name');
  const code = validateNonEmptyString(spec.code, 'createPolymer', 'code');
  const repeatUnitFormula = validateNonEmptyString(
    spec.repeatUnitFormula,
    'createPolymer',
    'repeatUnitFormula',
  );
  const repeatUnitMass = validatePositive(spec.repeatUnitMass, 'createPolymer', 'repeatUnitMass');
  const n = Math.round(
    validatePositive(spec.degreeOfPolymerization, 'createPolymer', 'degreeOfPolymerization'),
  );

  return deepFreeze({
    kind: 'polymer',
    id: validId,
    name,
    code,
    monomers: [...spec.monomers],
    repeatUnitFormula,
    repeatUnitMass,
    mechanism: spec.mechanism,
    materialClass: spec.materialClass,
    degreeOfPolymerization: n,
    averageMolarMass: Number((repeatUnitMass * n).toFixed(2)),
  });
}

export function createReactionScheme(
  id: string,
  title: string,
  steps: readonly ReactionSchemeStep[],
): ReactionSchemeEntity {
  const validId = validateIdentifier(id, 'createReactionScheme');
  const cleanTitle = validateNonEmptyString(title, 'createReactionScheme', 'title');
  if (!Array.isArray(steps) || steps.length === 0) {
    throw new FastOrganicChemistryError(
      'MISSING_FIELD',
      'createReactionScheme',
      'Reaction scheme must have at least one step.',
    );
  }
  return deepFreeze({
    kind: 'reaction-scheme',
    id: validId,
    title: cleanTitle,
    steps: steps.map((s) => ({ ...s })),
  });
}

/**
 * Curated preset builder for common canonical 2D organic molecules (standard 120°/180° geometry).
 */
export type PresetMoleculeName =
  | 'benzene'
  | 'toluene'
  | 'phenol'
  | 'aniline'
  | 'ethanol'
  | 'acetic-acid'
  | 'ethyl-acetate'
  | 'propene'
  | 'propyne'
  | 'acetaldehyde'
  | 'acetone'
  | 'glycine'
  | 'glucose-open'
  | 'styrene';

function benzeneRingAtoms(cx: number, cy: number, r: number): MoleculeAtom[] {
  const atoms: MoleculeAtom[] = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 180) * (60 * i - 30);
    atoms.push({
      id: `C${i + 1}`,
      element: 'C',
      x: Number((cx + r * Math.cos(angle)).toFixed(3)),
      y: Number((cy + r * Math.sin(angle)).toFixed(3)),
      implicitH: 1,
      carbonDegree: 2,
    });
  }
  return atoms;
}

function benzeneRingBonds(): MoleculeBond[] {
  return [
    { id: 'b1', from: 'C1', to: 'C2', order: 'aromatic' },
    { id: 'b2', from: 'C2', to: 'C3', order: 'aromatic' },
    { id: 'b3', from: 'C3', to: 'C4', order: 'aromatic' },
    { id: 'b4', from: 'C4', to: 'C5', order: 'aromatic' },
    { id: 'b5', from: 'C5', to: 'C6', order: 'aromatic' },
    { id: 'b6', from: 'C6', to: 'C1', order: 'aromatic' },
  ];
}

export function createPresetMolecule(
  id: string,
  preset: PresetMoleculeName,
): OrganicMoleculeEntity {
  const d = 1.4;
  const dx = Number((d * Math.cos(Math.PI / 6)).toFixed(3)); // 120° zigzag x step
  const dy = Number((d * Math.sin(Math.PI / 6)).toFixed(3)); // 120° zigzag y step

  switch (preset) {
    case 'benzene': {
      return createOrganicMolecule(id, {
        name: 'Benzene',
        iupacName: 'benzene',
        formula: 'C6H6',
        condensedFormula: 'C6H6',
        atoms: benzeneRingAtoms(0, 0, d),
        bonds: benzeneRingBonds(),
        functionalGroups: ['arene'],
        molarMass: 78,
        degreeOfUnsaturation: 4,
        aromaticRings: [['C1', 'C2', 'C3', 'C4', 'C5', 'C6']],
      });
    }
    case 'toluene': {
      const ring = benzeneRingAtoms(0, 0, d);
      const c2 = ring[1]!;
      const updatedRing = ring.map((a) => (a.id === 'C2' ? { ...a, implicitH: 0, carbonDegree: 3 as const } : a));
      return createOrganicMolecule(id, {
        name: 'Toluene',
        iupacName: 'methylbenzene',
        formula: 'C7H8',
        condensedFormula: 'C6H5-CH3',
        atoms: [
          ...updatedRing,
          { id: 'C7', element: 'C', label: 'CH3', x: c2.x, y: Number((c2.y + d).toFixed(3)), implicitH: 3, carbonDegree: 1, highlightGroup: 'alkane' },
        ],
        bonds: [...benzeneRingBonds(), { id: 'b7', from: 'C2', to: 'C7', order: 1 }],
        functionalGroups: ['arene'],
        molarMass: 92,
        degreeOfUnsaturation: 4,
        aromaticRings: [['C1', 'C2', 'C3', 'C4', 'C5', 'C6']],
      });
    }
    case 'phenol': {
      const ring = benzeneRingAtoms(0, 0, d);
      const c2 = ring[1]!;
      const updatedRing = ring.map((a) => (a.id === 'C2' ? { ...a, implicitH: 0, carbonDegree: 3 as const } : a));
      return createOrganicMolecule(id, {
        name: 'Phenol',
        iupacName: 'phenol',
        formula: 'C6H6O',
        condensedFormula: 'C6H5-OH',
        atoms: [
          ...updatedRing,
          { id: 'O1', element: 'O', label: 'OH', x: c2.x, y: Number((c2.y + d).toFixed(3)), highlightGroup: 'phenol' },
        ],
        bonds: [...benzeneRingBonds(), { id: 'b7', from: 'C2', to: 'O1', order: 1, highlight: true }],
        functionalGroups: ['arene', 'phenol'],
        molarMass: 94,
        degreeOfUnsaturation: 4,
        aromaticRings: [['C1', 'C2', 'C3', 'C4', 'C5', 'C6']],
      });
    }
    case 'aniline': {
      const ring = benzeneRingAtoms(0, 0, d);
      const c2 = ring[1]!;
      const updatedRing = ring.map((a) => (a.id === 'C2' ? { ...a, implicitH: 0, carbonDegree: 3 as const } : a));
      return createOrganicMolecule(id, {
        name: 'Aniline',
        iupacName: 'benzenamine',
        formula: 'C6H7N',
        condensedFormula: 'C6H5-NH2',
        atoms: [
          ...updatedRing,
          { id: 'N1', element: 'N', label: 'NH2', x: c2.x, y: Number((c2.y + d).toFixed(3)), highlightGroup: 'amine' },
        ],
        bonds: [...benzeneRingBonds(), { id: 'b7', from: 'C2', to: 'N1', order: 1, highlight: true }],
        functionalGroups: ['arene', 'amine'],
        molarMass: 93,
        degreeOfUnsaturation: 4,
        aromaticRings: [['C1', 'C2', 'C3', 'C4', 'C5', 'C6']],
      });
    }
    case 'styrene': {
      const ring = benzeneRingAtoms(0, 0, d);
      const c1 = ring[0]!;
      const updatedRing = ring.map((a) => (a.id === 'C1' ? { ...a, implicitH: 0, carbonDegree: 3 as const } : a));
      return createOrganicMolecule(id, {
        name: 'Styrene',
        iupacName: 'phenylethene',
        formula: 'C8H8',
        condensedFormula: 'C6H5-CH=CH2',
        atoms: [
          ...updatedRing,
          { id: 'C7', element: 'C', label: 'CH', x: Number((c1.x + dx).toFixed(3)), y: Number((c1.y - dy).toFixed(3)), implicitH: 1, carbonDegree: 2, highlightGroup: 'alkene' },
          { id: 'C8', element: 'C', label: 'CH2', x: Number((c1.x + 2 * dx).toFixed(3)), y: c1.y, implicitH: 2, carbonDegree: 1, highlightGroup: 'alkene' },
        ],
        bonds: [
          ...benzeneRingBonds(),
          { id: 'b7', from: 'C1', to: 'C7', order: 1 },
          { id: 'b8', from: 'C7', to: 'C8', order: 2, highlight: true },
        ],
        functionalGroups: ['arene', 'alkene'],
        molarMass: 104,
        degreeOfUnsaturation: 5,
        aromaticRings: [['C1', 'C2', 'C3', 'C4', 'C5', 'C6']],
      });
    }
    case 'ethanol': {
      return createOrganicMolecule(id, {
        name: 'Ethanol',
        iupacName: 'ethanol',
        formula: 'C2H6O',
        condensedFormula: 'CH3-CH2-OH',
        atoms: [
          { id: 'C1', element: 'C', label: 'CH3', x: -dx, y: 0, implicitH: 3, carbonDegree: 1 },
          { id: 'C2', element: 'C', label: 'CH2', x: 0, y: dy, implicitH: 2, carbonDegree: 1 },
          { id: 'O1', element: 'O', label: 'OH', x: dx, y: 0, highlightGroup: 'alcohol' },
        ],
        bonds: [
          { id: 'b1', from: 'C1', to: 'C2', order: 1 },
          { id: 'b2', from: 'C2', to: 'O1', order: 1, highlight: true },
        ],
        functionalGroups: ['alcohol'],
        molarMass: 46,
        degreeOfUnsaturation: 0,
      });
    }
    case 'acetic-acid': {
      return createOrganicMolecule(id, {
        name: 'Acetic acid',
        iupacName: 'ethanoic acid',
        formula: 'C2H4O2',
        condensedFormula: 'CH3-COOH',
        atoms: [
          { id: 'C1', element: 'C', label: 'CH3', x: -dx, y: 0, implicitH: 3, carbonDegree: 1 },
          { id: 'C2', element: 'C', label: 'C', x: 0, y: dy, implicitH: 0, carbonDegree: 1, highlightGroup: 'carboxylic_acid' },
          { id: 'O1', element: 'O', label: 'O', x: 0, y: Number((dy + d).toFixed(3)), highlightGroup: 'carboxylic_acid' },
          { id: 'O2', element: 'O', label: 'OH', x: dx, y: 0, highlightGroup: 'carboxylic_acid' },
        ],
        bonds: [
          { id: 'b1', from: 'C1', to: 'C2', order: 1 },
          { id: 'b2', from: 'C2', to: 'O1', order: 2, highlight: true },
          { id: 'b3', from: 'C2', to: 'O2', order: 1, highlight: true },
        ],
        functionalGroups: ['carboxylic_acid'],
        molarMass: 60,
        degreeOfUnsaturation: 1,
      });
    }
    case 'ethyl-acetate': {
      return createOrganicMolecule(id, {
        name: 'Ethyl acetate',
        iupacName: 'ethyl ethanoate',
        formula: 'C4H8O2',
        condensedFormula: 'CH3-COO-CH2-CH3',
        atoms: [
          { id: 'C1', element: 'C', label: 'CH3', x: -2 * dx, y: 0, implicitH: 3, carbonDegree: 1 },
          { id: 'C2', element: 'C', label: 'C', x: -dx, y: dy, implicitH: 0, carbonDegree: 1, highlightGroup: 'ester' },
          { id: 'O1', element: 'O', label: 'O', x: -dx, y: Number((dy + d).toFixed(3)), highlightGroup: 'ester' },
          { id: 'O2', element: 'O', label: 'O', x: 0, y: 0, highlightGroup: 'ester' },
          { id: 'C3', element: 'C', label: 'CH2', x: dx, y: dy, implicitH: 2, carbonDegree: 1 },
          { id: 'C4', element: 'C', label: 'CH3', x: 2 * dx, y: 0, implicitH: 3, carbonDegree: 1 },
        ],
        bonds: [
          { id: 'b1', from: 'C1', to: 'C2', order: 1 },
          { id: 'b2', from: 'C2', to: 'O1', order: 2, highlight: true },
          { id: 'b3', from: 'C2', to: 'O2', order: 1, highlight: true },
          { id: 'b4', from: 'O2', to: 'C3', order: 1, highlight: true },
          { id: 'b5', from: 'C3', to: 'C4', order: 1 },
        ],
        functionalGroups: ['ester'],
        molarMass: 88,
        degreeOfUnsaturation: 1,
      });
    }
    case 'propene': {
      return createOrganicMolecule(id, {
        name: 'Propene',
        iupacName: 'propene',
        formula: 'C3H6',
        condensedFormula: 'CH2=CH-CH3',
        atoms: [
          { id: 'C1', element: 'C', label: 'CH2', x: -dx, y: 0, implicitH: 2, carbonDegree: 1, highlightGroup: 'alkene' },
          { id: 'C2', element: 'C', label: 'CH', x: 0, y: dy, implicitH: 1, carbonDegree: 2, highlightGroup: 'alkene' },
          { id: 'C3', element: 'C', label: 'CH3', x: dx, y: 0, implicitH: 3, carbonDegree: 1 },
        ],
        bonds: [
          { id: 'b1', from: 'C1', to: 'C2', order: 2, highlight: true },
          { id: 'b2', from: 'C2', to: 'C3', order: 1 },
        ],
        functionalGroups: ['alkene'],
        molarMass: 42,
        degreeOfUnsaturation: 1,
      });
    }
    case 'propyne': {
      return createOrganicMolecule(id, {
        name: 'Propyne',
        iupacName: 'propyne',
        formula: 'C3H4',
        condensedFormula: 'HC≡C-CH3',
        atoms: [
          { id: 'C1', element: 'C', label: 'HC', x: -d, y: 0, implicitH: 1, carbonDegree: 1, highlightGroup: 'alkyne' },
          { id: 'C2', element: 'C', label: 'C', x: 0, y: 0, implicitH: 0, carbonDegree: 2, highlightGroup: 'alkyne' },
          { id: 'C3', element: 'C', label: 'CH3', x: d, y: 0, implicitH: 3, carbonDegree: 1 },
        ],
        bonds: [
          { id: 'b1', from: 'C1', to: 'C2', order: 3, highlight: true },
          { id: 'b2', from: 'C2', to: 'C3', order: 1 },
        ],
        functionalGroups: ['alkyne'],
        molarMass: 40,
        degreeOfUnsaturation: 2,
      });
    }
    case 'acetaldehyde': {
      return createOrganicMolecule(id, {
        name: 'Acetaldehyde',
        iupacName: 'ethanal',
        formula: 'C2H4O',
        condensedFormula: 'CH3-CHO',
        atoms: [
          { id: 'C1', element: 'C', label: 'CH3', x: -dx, y: 0, implicitH: 3, carbonDegree: 1 },
          { id: 'C2', element: 'C', label: 'CH', x: 0, y: dy, implicitH: 1, carbonDegree: 1, highlightGroup: 'aldehyde' },
          { id: 'O1', element: 'O', label: 'O', x: dx, y: 0, highlightGroup: 'aldehyde' },
        ],
        bonds: [
          { id: 'b1', from: 'C1', to: 'C2', order: 1 },
          { id: 'b2', from: 'C2', to: 'O1', order: 2, highlight: true },
        ],
        functionalGroups: ['aldehyde'],
        molarMass: 44,
        degreeOfUnsaturation: 1,
      });
    }
    case 'acetone': {
      return createOrganicMolecule(id, {
        name: 'Acetone',
        iupacName: 'propan-2-one',
        formula: 'C3H6O',
        condensedFormula: 'CH3-CO-CH3',
        atoms: [
          { id: 'C1', element: 'C', label: 'CH3', x: -dx, y: 0, implicitH: 3, carbonDegree: 1 },
          { id: 'C2', element: 'C', label: 'C', x: 0, y: dy, implicitH: 0, carbonDegree: 2, highlightGroup: 'ketone' },
          { id: 'O1', element: 'O', label: 'O', x: 0, y: Number((dy + d).toFixed(3)), highlightGroup: 'ketone' },
          { id: 'C3', element: 'C', label: 'CH3', x: dx, y: 0, implicitH: 3, carbonDegree: 1 },
        ],
        bonds: [
          { id: 'b1', from: 'C1', to: 'C2', order: 1 },
          { id: 'b2', from: 'C2', to: 'O1', order: 2, highlight: true },
          { id: 'b3', from: 'C2', to: 'C3', order: 1 },
        ],
        functionalGroups: ['ketone'],
        molarMass: 58,
        degreeOfUnsaturation: 1,
      });
    }
    case 'glycine': {
      return createOrganicMolecule(id, {
        name: 'Glycine',
        iupacName: '2-aminoethanoic acid',
        formula: 'C2H5NO2',
        condensedFormula: 'H2N-CH2-COOH',
        atoms: [
          { id: 'N1', element: 'N', label: 'H2N', x: -2 * dx, y: dy, highlightGroup: 'amine' },
          { id: 'C1', element: 'C', label: 'CH2', x: -dx, y: 0, implicitH: 2, carbonDegree: 1 },
          { id: 'C2', element: 'C', label: 'C', x: 0, y: dy, implicitH: 0, carbonDegree: 1, highlightGroup: 'carboxylic_acid' },
          { id: 'O1', element: 'O', label: 'O', x: 0, y: Number((dy + d).toFixed(3)), highlightGroup: 'carboxylic_acid' },
          { id: 'O2', element: 'O', label: 'OH', x: dx, y: 0, highlightGroup: 'carboxylic_acid' },
        ],
        bonds: [
          { id: 'b1', from: 'N1', to: 'C1', order: 1, highlight: true },
          { id: 'b2', from: 'C1', to: 'C2', order: 1 },
          { id: 'b3', from: 'C2', to: 'O1', order: 2, highlight: true },
          { id: 'b4', from: 'C2', to: 'O2', order: 1, highlight: true },
        ],
        functionalGroups: ['amino_acid', 'amine', 'carboxylic_acid'],
        molarMass: 75,
        degreeOfUnsaturation: 1,
      });
    }
    case 'glucose-open': {
      return createOrganicMolecule(id, {
        name: 'D-Glucose (mạch hở)',
        iupacName: '2,3,4,5,6-pentahydroxyhexanal',
        formula: 'C6H12O6',
        condensedFormula: 'CH2OH-(CHOH)4-CHO',
        atoms: [
          { id: 'C1', element: 'C', label: 'CHO', x: -2.5 * dx, y: dy, implicitH: 1, carbonDegree: 1, highlightGroup: 'aldehyde' },
          { id: 'C2', element: 'C', label: 'CHOH', x: -1.5 * dx, y: 0, implicitH: 1, carbonDegree: 2, highlightGroup: 'alcohol' },
          { id: 'C3', element: 'C', label: 'CHOH', x: -0.5 * dx, y: dy, implicitH: 1, carbonDegree: 2, highlightGroup: 'alcohol' },
          { id: 'C4', element: 'C', label: 'CHOH', x: 0.5 * dx, y: 0, implicitH: 1, carbonDegree: 2, highlightGroup: 'alcohol' },
          { id: 'C5', element: 'C', label: 'CHOH', x: 1.5 * dx, y: dy, implicitH: 1, carbonDegree: 2, highlightGroup: 'alcohol' },
          { id: 'C6', element: 'C', label: 'CH2OH', x: 2.5 * dx, y: 0, implicitH: 2, carbonDegree: 1, highlightGroup: 'alcohol' },
        ],
        bonds: [
          { id: 'b1', from: 'C1', to: 'C2', order: 1, highlight: true },
          { id: 'b2', from: 'C2', to: 'C3', order: 1 },
          { id: 'b3', from: 'C3', to: 'C4', order: 1 },
          { id: 'b4', from: 'C4', to: 'C5', order: 1 },
          { id: 'b5', from: 'C5', to: 'C6', order: 1 },
        ],
        functionalGroups: ['aldehyde', 'alcohol'],
        molarMass: 180,
        degreeOfUnsaturation: 1,
      });
    }
    default:
      throw new FastOrganicChemistryError(
        'NOT_FOUND',
        'createPresetMolecule',
        `Unknown preset molecule "${String(preset)}".`,
      );
  }
}
