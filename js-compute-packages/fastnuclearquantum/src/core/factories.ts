import { FastNuclearQuantumError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import {
  assertKind,
  assertPlainObject,
  rejectUnknownKeys,
  validateFinite,
  validateIdentifier,
  validateInteger,
  validatePositive,
  validateRange,
} from '../internal/validation/index.js';
import type {
  AtomBohrEntity,
  AtomBohrInput,
  Identifier,
  NuclearReactionEntity,
  NuclearReactionInput,
  NucleusEntity,
  NucleusInput,
  PhotocellEntity,
  PhotocellInput,
  PhotonEntity,
  PhotonInput,
  RadioactiveSampleEntity,
  RadioactiveSampleInput,
  SpectralRegion,
} from '../types/index.js';
import { BOHR_ORBIT_NAMES, PHYSICS_CONSTANTS } from './constants.js';

export function classifySpectralRegion(wavelengthM: number): SpectralRegion {
  if (wavelengthM < 1e-11) return 'gamma';
  if (wavelengthM < 1e-8) return 'x-ray';
  if (wavelengthM < 3.8e-7) return 'ultraviolet';
  if (wavelengthM <= 7.6e-7) return 'visible';
  if (wavelengthM < 1e-3) return 'infrared';
  if (wavelengthM < 1) return 'microwave';
  return 'radio';
}

export function wavelengthToVisibleColor(wavelengthNm: number): string {
  if (wavelengthNm < 380) return '#7C3AED'; // UV indicator
  if (wavelengthNm < 440) return '#6D28D9'; // Violet
  if (wavelengthNm < 490) return '#2563EB'; // Blue
  if (wavelengthNm < 510) return '#0891B2'; // Cyan
  if (wavelengthNm < 570) return '#16A34A'; // Green
  if (wavelengthNm < 595) return '#CA8A04'; // Yellow
  if (wavelengthNm < 625) return '#EA580C'; // Orange
  if (wavelengthNm <= 760) return '#DC2626'; // Red
  return '#991B1B'; // IR indicator
}

const PHOTON_KEYS = ['wavelengthM', 'wavelengthNm', 'frequencyHz', 'energyEv', 'energyJ', 'meta'] as const;

export function createPhoton(id: Identifier, input: PhotonInput): PhotonEntity {
  const validId = validateIdentifier(id, 'createPhoton');
  const obj = assertPlainObject(input, 'createPhoton');
  rejectUnknownKeys(obj, PHOTON_KEYS, 'createPhoton');

  const { h, c, e } = PHYSICS_CONSTANTS;
  let wavelengthM: number | null = null;

  if (input.wavelengthM !== undefined) {
    wavelengthM = validatePositive(input.wavelengthM, 'createPhoton', 'wavelengthM');
  } else if (input.wavelengthNm !== undefined) {
    wavelengthM = validatePositive(input.wavelengthNm, 'createPhoton', 'wavelengthNm') * 1e-9;
  } else if (input.frequencyHz !== undefined) {
    const f = validatePositive(input.frequencyHz, 'createPhoton', 'frequencyHz');
    wavelengthM = c / f;
  } else if (input.energyEv !== undefined) {
    const eEv = validatePositive(input.energyEv, 'createPhoton', 'energyEv');
    wavelengthM = (h * c) / (eEv * e);
  } else if (input.energyJ !== undefined) {
    const eJ = validatePositive(input.energyJ, 'createPhoton', 'energyJ');
    wavelengthM = (h * c) / eJ;
  } else {
    throw new FastNuclearQuantumError(
      'MISSING_FIELD',
      'createPhoton',
      'Provide at least one of wavelengthM, wavelengthNm, frequencyHz, energyEv, or energyJ.',
      { field: 'wavelengthNm' },
    );
  }

  const frequencyHz = c / wavelengthM;
  const energyJ = h * frequencyHz;
  const energyEv = energyJ / e;
  const momentumKgMs = h / wavelengthM;

  return deepFreeze({
    kind: 'photon' as const,
    id: validId,
    wavelengthM,
    wavelengthNm: wavelengthM * 1e9,
    frequencyHz,
    energyJ,
    energyEv,
    momentumKgMs,
    region: classifySpectralRegion(wavelengthM),
    meta: input.meta,
  });
}

const ATOM_BOHR_KEYS = ['atomicNumberZ', 'levelN', 'meta'] as const;

export function createAtomBohr(id: Identifier, input: AtomBohrInput): AtomBohrEntity {
  const validId = validateIdentifier(id, 'createAtomBohr');
  const obj = assertPlainObject(input, 'createAtomBohr');
  rejectUnknownKeys(obj, ATOM_BOHR_KEYS, 'createAtomBohr');

  const atomicNumberZ =
    input.atomicNumberZ !== undefined
      ? validateInteger(input.atomicNumberZ, 'createAtomBohr', 'atomicNumberZ', 1, 118)
      : 1;
  const levelN = validateInteger(input.levelN, 'createAtomBohr', 'levelN', 1, 50);

  const { r_0, E_0_H_eV, e, c } = PHYSICS_CONSTANTS;
  const radiusM = ((levelN * levelN) / atomicNumberZ) * r_0;
  const energyEv = (-E_0_H_eV * atomicNumberZ * atomicNumberZ) / (levelN * levelN);
  const energyJ = energyEv * e;
  // v_n = (Z * alpha * c) / n where alpha ≈ 1/137.035999
  const fineStructureAlpha = 1 / 137.035999084;
  const orbitalSpeedMs = (atomicNumberZ * fineStructureAlpha * c) / levelN;
  const orbitName = BOHR_ORBIT_NAMES[levelN] ?? `n=${levelN}`;

  return deepFreeze({
    kind: 'atom-bohr' as const,
    id: validId,
    atomicNumberZ,
    levelN,
    orbitName,
    radiusM,
    radiusPm: radiusM * 1e12,
    energyEv,
    energyJ,
    orbitalSpeedMs,
    isGroundState: levelN === 1,
    meta: input.meta,
  });
}

const PHOTOCELL_KEYS = [
  'material',
  'workFunctionEv',
  'thresholdWavelengthNm',
  'anodeVoltageV',
  'quantumEfficiency',
  'meta',
] as const;

export function createPhotocell(id: Identifier, input: PhotocellInput): PhotocellEntity {
  const validId = validateIdentifier(id, 'createPhotocell');
  const obj = assertPlainObject(input, 'createPhotocell');
  rejectUnknownKeys(obj, PHOTOCELL_KEYS, 'createPhotocell');

  if (typeof input.material !== 'string' || input.material.trim().length === 0) {
    throw new FastNuclearQuantumError(
      'MISSING_FIELD',
      'createPhotocell',
      'Field "material" must be a non-empty string.',
      { field: 'material' },
    );
  }

  const { h, c, e } = PHYSICS_CONSTANTS;
  let workFunctionEv: number;

  if (input.workFunctionEv !== undefined) {
    workFunctionEv = validatePositive(input.workFunctionEv, 'createPhotocell', 'workFunctionEv');
  } else if (input.thresholdWavelengthNm !== undefined) {
    const lambda0M =
      validatePositive(input.thresholdWavelengthNm, 'createPhotocell', 'thresholdWavelengthNm') * 1e-9;
    workFunctionEv = (h * c) / (lambda0M * e);
  } else {
    throw new FastNuclearQuantumError(
      'MISSING_FIELD',
      'createPhotocell',
      'Provide either workFunctionEv or thresholdWavelengthNm.',
      { field: 'workFunctionEv' },
    );
  }

  const workFunctionJ = workFunctionEv * e;
  const thresholdWavelengthM = (h * c) / workFunctionJ;
  const thresholdFrequencyHz = workFunctionJ / h;
  const anodeVoltageV =
    input.anodeVoltageV !== undefined
      ? validateFinite(input.anodeVoltageV, 'createPhotocell', 'anodeVoltageV')
      : 0;
  const quantumEfficiency =
    input.quantumEfficiency !== undefined
      ? validateRange(input.quantumEfficiency, 0, 1, 'createPhotocell', 'quantumEfficiency')
      : 0.01;

  return deepFreeze({
    kind: 'photocell' as const,
    id: validId,
    material: input.material.trim(),
    workFunctionEv,
    workFunctionJ,
    thresholdWavelengthM,
    thresholdWavelengthNm: thresholdWavelengthM * 1e9,
    thresholdFrequencyHz,
    anodeVoltageV,
    quantumEfficiency,
    meta: input.meta,
  });
}

const NUCLEUS_KEYS = ['symbol', 'atomicNumberZ', 'massNumberA', 'restMassU', 'meta'] as const;

export function createNucleus(id: Identifier, input: NucleusInput): NucleusEntity {
  const validId = validateIdentifier(id, 'createNucleus');
  const obj = assertPlainObject(input, 'createNucleus');
  rejectUnknownKeys(obj, NUCLEUS_KEYS, 'createNucleus');

  if (typeof input.symbol !== 'string' || input.symbol.trim().length === 0) {
    throw new FastNuclearQuantumError('MISSING_FIELD', 'createNucleus', 'Field "symbol" is required.', {
      field: 'symbol',
    });
  }

  const atomicNumberZ = validateInteger(input.atomicNumberZ, 'createNucleus', 'atomicNumberZ', -1, 118);
  const massNumberA = validateInteger(input.massNumberA, 'createNucleus', 'massNumberA', 0, 300);

  if (massNumberA > 0 && atomicNumberZ > massNumberA) {
    throw new FastNuclearQuantumError(
      'INVALID_INPUT',
      'createNucleus',
      `atomicNumberZ (${atomicNumberZ}) cannot exceed massNumberA (${massNumberA}).`,
      { field: 'atomicNumberZ', expected: `<= ${massNumberA}`, received: atomicNumberZ },
    );
  }

  const neutronNumberN = Math.max(0, massNumberA - Math.max(0, atomicNumberZ));
  const restMassU =
    input.restMassU !== undefined
      ? validatePositive(input.restMassU, 'createNucleus', 'restMassU')
      : massNumberA === 0
        ? PHYSICS_CONSTANTS.m_e_u
        : massNumberA;
  const restMassKg = restMassU * PHYSICS_CONSTANTS.u;
  const radiusM = massNumberA > 0 ? PHYSICS_CONSTANTS.R_0_nuclear * Math.cbrt(massNumberA) : 0;

  return deepFreeze({
    kind: 'nucleus' as const,
    id: validId,
    symbol: input.symbol.trim(),
    atomicNumberZ,
    massNumberA,
    neutronNumberN,
    restMassU,
    restMassKg,
    radiusM,
    radiusFm: radiusM * 1e15,
    meta: input.meta,
  });
}

const SAMPLE_KEYS = [
  'isotope',
  'atomicNumberZ',
  'massNumberA',
  'halfLifeS',
  'initialCountN0',
  'initialMassG',
  'molarMassGPerMol',
  'meta',
] as const;

export function createRadioactiveSample(
  id: Identifier,
  input: RadioactiveSampleInput,
): RadioactiveSampleEntity {
  const validId = validateIdentifier(id, 'createRadioactiveSample');
  const obj = assertPlainObject(input, 'createRadioactiveSample');
  rejectUnknownKeys(obj, SAMPLE_KEYS, 'createRadioactiveSample');

  if (typeof input.isotope !== 'string' || input.isotope.trim().length === 0) {
    throw new FastNuclearQuantumError(
      'MISSING_FIELD',
      'createRadioactiveSample',
      'Field "isotope" is required.',
      { field: 'isotope' },
    );
  }

  const atomicNumberZ = validateInteger(input.atomicNumberZ, 'createRadioactiveSample', 'atomicNumberZ', 1, 118);
  const massNumberA = validateInteger(input.massNumberA, 'createRadioactiveSample', 'massNumberA', atomicNumberZ, 300);
  const halfLifeS = validatePositive(input.halfLifeS, 'createRadioactiveSample', 'halfLifeS');
  const molarMassGPerMol =
    input.molarMassGPerMol !== undefined
      ? validatePositive(input.molarMassGPerMol, 'createRadioactiveSample', 'molarMassGPerMol')
      : massNumberA;

  const { N_A, Ci_Bq } = PHYSICS_CONSTANTS;
  let initialCountN0: number;
  let initialMassG: number;

  if (input.initialCountN0 !== undefined) {
    initialCountN0 = validatePositive(input.initialCountN0, 'createRadioactiveSample', 'initialCountN0');
    initialMassG = (initialCountN0 / N_A) * molarMassGPerMol;
  } else if (input.initialMassG !== undefined) {
    initialMassG = validatePositive(input.initialMassG, 'createRadioactiveSample', 'initialMassG');
    initialCountN0 = (initialMassG / molarMassGPerMol) * N_A;
  } else {
    throw new FastNuclearQuantumError(
      'MISSING_FIELD',
      'createRadioactiveSample',
      'Provide either initialCountN0 or initialMassG.',
      { field: 'initialMassG' },
    );
  }

  const decayConstantPerS = Math.LN2 / halfLifeS;
  const meanLifetimeS = 1 / decayConstantPerS;
  const initialActivityBq = decayConstantPerS * initialCountN0;

  return deepFreeze({
    kind: 'radioactive-sample' as const,
    id: validId,
    isotope: input.isotope.trim(),
    atomicNumberZ,
    massNumberA,
    halfLifeS,
    decayConstantPerS,
    meanLifetimeS,
    initialCountN0,
    initialMassG,
    molarMassGPerMol,
    initialActivityBq,
    initialActivityCi: initialActivityBq / Ci_Bq,
    meta: input.meta,
  });
}

const REACTION_KEYS = ['reactants', 'products', 'reactionType', 'meta'] as const;

export function createNuclearReaction(
  id: Identifier,
  input: NuclearReactionInput,
): NuclearReactionEntity {
  const validId = validateIdentifier(id, 'createNuclearReaction');
  const obj = assertPlainObject(input, 'createNuclearReaction');
  rejectUnknownKeys(obj, REACTION_KEYS, 'createNuclearReaction');

  if (!Array.isArray(input.reactants) || input.reactants.length === 0) {
    throw new FastNuclearQuantumError(
      'MISSING_FIELD',
      'createNuclearReaction',
      'Field "reactants" must be a non-empty array of NucleusEntity.',
      { field: 'reactants' },
    );
  }
  if (!Array.isArray(input.products) || input.products.length === 0) {
    throw new FastNuclearQuantumError(
      'MISSING_FIELD',
      'createNuclearReaction',
      'Field "products" must be a non-empty array of NucleusEntity.',
      { field: 'products' },
    );
  }

  for (let i = 0; i < input.reactants.length; i++) {
    assertKind(input.reactants[i], 'nucleus', 'createNuclearReaction', `reactants[${i}]`);
  }
  for (let i = 0; i < input.products.length; i++) {
    assertKind(input.products[i], 'nucleus', 'createNuclearReaction', `products[${i}]`);
  }

  const totalReactantA = input.reactants.reduce((acc, n) => acc + n.massNumberA, 0);
  const totalReactantZ = input.reactants.reduce((acc, n) => acc + n.atomicNumberZ, 0);
  const totalProductA = input.products.reduce((acc, n) => acc + n.massNumberA, 0);
  const totalProductZ = input.products.reduce((acc, n) => acc + n.atomicNumberZ, 0);

  const massBeforeU = input.reactants.reduce((acc, n) => acc + n.restMassU, 0);
  const massAfterU = input.products.reduce((acc, n) => acc + n.restMassU, 0);
  const massDeltaU = massBeforeU - massAfterU;
  const qValueMeV = massDeltaU * PHYSICS_CONSTANTS.u_MeV;

  const classification =
    Math.abs(qValueMeV) < 1e-6 ? 'neutral' : qValueMeV > 0 ? 'exothermic' : 'endothermic';

  return deepFreeze({
    kind: 'nuclear-reaction' as const,
    id: validId,
    reactants: [...input.reactants],
    products: [...input.products],
    reactionType: input.reactionType ?? 'general',
    totalReactantA,
    totalReactantZ,
    totalProductA,
    totalProductZ,
    conservedA: totalReactantA === totalProductA,
    conservedZ: totalReactantZ === totalProductZ,
    massDeltaU,
    qValueMeV,
    classification,
    meta: input.meta,
  });
}
