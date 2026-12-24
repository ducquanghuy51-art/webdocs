import { PHYSICS_CONSTANTS } from '../core/constants.js';
import { FastNuclearQuantumError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertKind } from '../internal/validation/index.js';
import type {
  BindingEnergyResult,
  NuclearStructureResult,
  NucleusEntity,
  StabilityComparisonResult,
  StabilityEntry,
} from '../types/index.js';

export function analyzeNuclearStructure(nucleus: NucleusEntity): NuclearStructureResult {
  assertKind(nucleus, 'nucleus', 'analyzeNuclearStructure', 'nucleus');
  if (nucleus.massNumberA <= 0) {
    throw new FastNuclearQuantumError(
      'INVALID_INPUT',
      'analyzeNuclearStructure',
      'Nucleus must have massNumberA >= 1 to compute nuclear radius and density.',
      { field: 'massNumberA', received: nucleus.massNumberA },
    );
  }

  const volumeM3 = (4 / 3) * Math.PI * nucleus.radiusM ** 3;
  const nuclearDensityKgPerM3 = nucleus.restMassKg / volumeM3;
  const nToZRatio = nucleus.atomicNumberZ > 0 ? nucleus.neutronNumberN / nucleus.atomicNumberZ : 0;

  return deepFreeze({
    kind: 'nuclear-structure' as const,
    symbol: nucleus.symbol,
    atomicNumberZ: nucleus.atomicNumberZ,
    neutronNumberN: nucleus.neutronNumberN,
    massNumberA: nucleus.massNumberA,
    nToZRatio,
    radiusM: nucleus.radiusM,
    radiusFm: nucleus.radiusFm,
    volumeM3,
    nuclearDensityKgPerM3,
  });
}

export function computeBindingEnergy(nucleus: NucleusEntity): BindingEnergyResult {
  assertKind(nucleus, 'nucleus', 'computeBindingEnergy', 'nucleus');
  if (nucleus.massNumberA <= 0) {
    throw new FastNuclearQuantumError(
      'INVALID_INPUT',
      'computeBindingEnergy',
      'Nucleus must have massNumberA >= 1.',
      { field: 'massNumberA', received: nucleus.massNumberA },
    );
  }

  const { m_p_u, m_n_u, u, u_MeV, e } = PHYSICS_CONSTANTS;
  const constituentMassU = nucleus.atomicNumberZ * m_p_u + nucleus.neutronNumberN * m_n_u;
  const massDefectU = Math.max(0, constituentMassU - nucleus.restMassU);
  const massDefectKg = massDefectU * u;
  const bindingEnergyMeV = massDefectU * u_MeV;
  const bindingEnergyJ = bindingEnergyMeV * 1e6 * e;
  const bindingEnergyPerNucleonMeV = bindingEnergyMeV / nucleus.massNumberA;

  return deepFreeze({
    kind: 'binding-energy' as const,
    symbol: nucleus.symbol,
    atomicNumberZ: nucleus.atomicNumberZ,
    massNumberA: nucleus.massNumberA,
    neutronNumberN: nucleus.neutronNumberN,
    constituentMassU,
    restMassU: nucleus.restMassU,
    massDefectU,
    massDefectKg,
    bindingEnergyMeV,
    bindingEnergyJ,
    bindingEnergyPerNucleonMeV,
  });
}

export function compareNuclearStability(
  nuclei: readonly NucleusEntity[],
): StabilityComparisonResult {
  if (!Array.isArray(nuclei) || nuclei.length === 0) {
    throw new FastNuclearQuantumError(
      'MISSING_FIELD',
      'compareNuclearStability',
      'Provide a non-empty array of NucleusEntity.',
      { field: 'nuclei' },
    );
  }

  const computed = nuclei.map((n, index) => {
    assertKind(n, 'nucleus', 'compareNuclearStability', `nuclei[${index}]`);
    const be = computeBindingEnergy(n);
    return {
      symbol: n.symbol,
      atomicNumberZ: n.atomicNumberZ,
      massNumberA: n.massNumberA,
      bindingEnergyMeV: be.bindingEnergyMeV,
      bindingEnergyPerNucleonMeV: be.bindingEnergyPerNucleonMeV,
    };
  });

  computed.sort((a, b) => b.bindingEnergyPerNucleonMeV - a.bindingEnergyPerNucleonMeV);

  const ranked: StabilityEntry[] = computed.map((item, idx) => ({
    ...item,
    rank: idx + 1,
  }));

  const mostStable = ranked[0];
  const leastStable = ranked[ranked.length - 1];
  if (!mostStable || !leastStable) {
    throw new FastNuclearQuantumError(
      'COMPUTATION_FAILED',
      'compareNuclearStability',
      'Unable to rank nuclei.',
    );
  }

  return deepFreeze({
    kind: 'stability-comparison' as const,
    ranked,
    mostStable,
    leastStable,
  });
}
