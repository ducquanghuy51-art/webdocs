import { PHYSICAL_CONSTANTS } from '../core/constants.js';
import { FastElectromagneticsError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import {
  assertEntityKind,
  assertPlainObject,
  rejectUnknownKeys,
  validateFinite,
  validateIdentifier,
  validateNonEmptyArray,
  validateNonNegative,
  validatePositive,
} from '../internal/validation/index.js';
import type {
  CircuitBranchResult,
  ClosedCircuitResult,
  DcNetworkBranchInput,
  DcNetworkResult,
  ElectrolysisResult,
  SourceCombinationResult,
  VoltageSource,
} from '../types/index.js';

export function solveOhmsLawClosedCircuit(
  source: VoltageSource,
  externalResistance: number,
  options?: { readonly durationSeconds?: number | undefined },
): ClosedCircuitResult {
  assertEntityKind(source, 'voltage-source', 'solveOhmsLawClosedCircuit', 'source');
  const rExt = validateNonNegative(externalResistance, 'solveOhmsLawClosedCircuit', 'externalResistance');
  let duration = 1;
  if (options !== undefined) {
    assertPlainObject(options, 'solveOhmsLawClosedCircuit', 'options');
    rejectUnknownKeys(options as Record<string, unknown>, ['durationSeconds'], 'solveOhmsLawClosedCircuit');
    if (options.durationSeconds !== undefined) {
      duration = validateNonNegative(options.durationSeconds, 'solveOhmsLawClosedCircuit', 'durationSeconds');
    }
  }
  const totalR = rExt + source.internalResistance;
  if (totalR <= 0) {
    throw new FastElectromagneticsError(
      'COMPUTATION_FAILED',
      'solveOhmsLawClosedCircuit',
      'Total circuit resistance (R + r) must be strictly positive.',
    );
  }
  const current = source.emf / totalR;
  const terminalVoltage = current * rExt;
  const internalVoltageDrop = current * source.internalResistance;
  const sourcePower = source.emf * current;
  const externalPower = current * current * rExt;
  const internalLossPower = current * current * source.internalResistance;
  const efficiency = sourcePower > 0 ? externalPower / sourcePower : 0;
  const maxExternalPower =
    source.internalResistance > 0
      ? (source.emf * source.emf) / (4 * source.internalResistance)
      : Number.POSITIVE_INFINITY;
  const jouleHeat = externalPower * duration;

  return deepFreeze({
    kind: 'closed-circuit-ohms-law',
    current,
    terminalVoltage,
    internalVoltageDrop,
    sourcePower,
    externalPower,
    internalLossPower,
    efficiency,
    maxExternalPower,
    resistanceForMaxPower: source.internalResistance,
    jouleHeat,
  });
}

export function solveCircuitBranch(options: {
  readonly voltageAB: number;
  readonly resistances: readonly number[];
  readonly sources?: readonly { readonly source: VoltageSource; readonly orientation: 'aiding' | 'opposing' }[] | undefined;
}): CircuitBranchResult {
  assertPlainObject(options, 'solveCircuitBranch', 'options');
  rejectUnknownKeys(
    options as Record<string, unknown>,
    ['voltageAB', 'resistances', 'sources'],
    'solveCircuitBranch',
  );
  const uAB = validateFinite(options.voltageAB, 'solveCircuitBranch', 'voltageAB');
  let totalR = 0;
  for (const r of options.resistances) {
    totalR += validateNonNegative(r, 'solveCircuitBranch', 'resistances[]');
  }

  let netEmf = 0;
  let netBackEmf = 0;
  if (options.sources !== undefined) {
    for (const item of options.sources) {
      assertEntityKind(item.source, 'voltage-source', 'solveCircuitBranch', 'sources[].source');
      totalR += item.source.internalResistance;
      if (item.source.isReceiver) {
        netBackEmf += item.source.emf;
      } else if (item.orientation === 'aiding') {
        netEmf += item.source.emf;
      } else {
        netEmf -= item.source.emf;
      }
    }
  }

  if (totalR <= 0) {
    throw new FastElectromagneticsError(
      'COMPUTATION_FAILED',
      'solveCircuitBranch',
      'Total branch resistance must be strictly positive.',
    );
  }

  // Generalized Ohm's Law: I_AB = (U_AB + sum(E_aiding) - sum(E_opposing) - sum(E_receiver)) / R_total
  const current = (uAB + netEmf - netBackEmf) / totalR;
  const powerDissipated = current * current * totalR;

  return deepFreeze({
    kind: 'circuit-branch-ohms-law',
    current,
    voltageAB: uAB,
    totalResistance: totalR,
    netEmf,
    netBackEmf,
    powerDissipated,
  });
}

export function combineSources(
  sources: readonly VoltageSource[],
  topology: 'series' | 'parallel' | 'mixed',
  options?: { readonly parallelBranches?: number | undefined; readonly seriesPerBranch?: number | undefined },
): SourceCombinationResult {
  const list = validateNonEmptyArray<VoltageSource>(sources, 'combineSources', 'sources');
  for (const src of list) {
    assertEntityKind(src, 'voltage-source', 'combineSources', 'sources[]');
  }

  if (topology === 'series') {
    const eqE = list.reduce((acc, s) => acc + s.emf, 0);
    const eqR = list.reduce((acc, s) => acc + s.internalResistance, 0);
    return deepFreeze({
      kind: 'source-combination',
      topology: 'series',
      equivalentEmf: eqE,
      equivalentInternalResistance: eqR,
      count: list.length,
    });
  }

  if (topology === 'parallel') {
    // Millman's theorem for arbitrary parallel sources with r > 0; or identical ideal sources
    const hasZeroR = list.some((s) => s.internalResistance === 0);
    if (hasZeroR) {
      const firstE = list[0]?.emf ?? 0;
      const allEqual = list.every((s) => Math.abs(s.emf - firstE) <= 1e-12);
      if (!allEqual) {
        throw new FastElectromagneticsError(
          'COMPUTATION_FAILED',
          'combineSources',
          'Cannot connect ideal voltage sources (r = 0) with different EMFs in parallel.',
        );
      }
      return deepFreeze({
        kind: 'source-combination',
        topology: 'parallel',
        equivalentEmf: firstE,
        equivalentInternalResistance: 0,
        count: list.length,
      });
    }
    const gSum = list.reduce((acc, s) => acc + 1 / s.internalResistance, 0);
    const iScSum = list.reduce((acc, s) => acc + s.emf / s.internalResistance, 0);
    return deepFreeze({
      kind: 'source-combination',
      topology: 'parallel',
      equivalentEmf: iScSum / gSum,
      equivalentInternalResistance: 1 / gSum,
      count: list.length,
    });
  }

  if (topology === 'mixed') {
    if (options === undefined || options.parallelBranches === undefined || options.seriesPerBranch === undefined) {
      throw new FastElectromagneticsError(
        'MISSING_FIELD',
        'combineSources',
        'Mixed source combination requires "parallelBranches" (m) and "seriesPerBranch" (n).',
      );
    }
    const m = Math.round(validatePositive(options.parallelBranches, 'combineSources', 'parallelBranches'));
    const n = Math.round(validatePositive(options.seriesPerBranch, 'combineSources', 'seriesPerBranch'));
    const template = list[0];
    if (template === undefined) {
      throw new FastElectromagneticsError('INVALID_INPUT', 'combineSources', 'Sources list cannot be empty.');
    }
    return deepFreeze({
      kind: 'source-combination',
      topology: 'mixed',
      equivalentEmf: n * template.emf,
      equivalentInternalResistance: (n * template.internalResistance) / m,
      count: m * n,
    });
  }

  throw new FastElectromagneticsError('INVALID_OPTION', 'combineSources', `Invalid topology "${String(topology)}".`);
}

function solveLinearSystem(matrix: number[][], rhs: number[], operation: string): number[] {
  const n = rhs.length;
  const a = matrix.map((row) => [...row]);
  const b = [...rhs];

  for (let col = 0; col < n; col += 1) {
    let pivotRow = col;
    let maxAbs = Math.abs(a[col]?.[col] ?? 0);
    for (let row = col + 1; row < n; row += 1) {
      const val = Math.abs(a[row]?.[col] ?? 0);
      if (val > maxAbs) {
        maxAbs = val;
        pivotRow = row;
      }
    }
    if (maxAbs <= 1e-14) {
      throw new FastElectromagneticsError(
        'COMPUTATION_FAILED',
        operation,
        'Singular conductance matrix — verify that the DC circuit is connected and has no floating nodes or zero-resistance loops.',
      );
    }
    if (pivotRow !== col) {
      const tmpRow = a[col];
      a[col] = a[pivotRow]!;
      a[pivotRow] = tmpRow!;
      const tmpB = b[col]!;
      b[col] = b[pivotRow]!;
      b[pivotRow] = tmpB;
    }

    const pivot = a[col]![col]!;
    for (let row = col + 1; row < n; row += 1) {
      const factor = a[row]![col]! / pivot;
      if (factor === 0) continue;
      for (let k = col; k < n; k += 1) {
        a[row]![k] = a[row]![k]! - factor * a[col]![k]!;
      }
      b[row] = b[row]! - factor * b[col]!;
    }
  }

  const x = new Array<number>(n).fill(0);
  for (let row = n - 1; row >= 0; row -= 1) {
    let sum = b[row]!;
    for (let k = row + 1; k < n; k += 1) {
      sum -= a[row]![k]! * x[k]!;
    }
    x[row] = sum / a[row]![row]!;
  }
  return x;
}

/**
 * Solves any linear DC circuit (Wheatstone bridge, symmetric meshes, multi-loop networks)
 * via Nodal Voltage Analysis (Kirchhoff's Current Law).
 */
export function solveDcNetwork(
  branches: readonly DcNetworkBranchInput[],
  referenceNode?: string,
): DcNetworkResult {
  const list = validateNonEmptyArray<DcNetworkBranchInput>(branches, 'solveDcNetwork', 'branches');
  const seenIds = new Set<string>();
  const nodeSet = new Set<string>();

  for (const br of list) {
    assertPlainObject(br, 'solveDcNetwork', 'branches[]');
    const id = validateIdentifier(br.id, 'solveDcNetwork', 'branches[].id');
    if (seenIds.has(id)) {
      throw new FastElectromagneticsError('DUPLICATE_ID', 'solveDcNetwork', `Duplicate branch id "${id}".`);
    }
    seenIds.add(id);
    validatePositive(br.resistance, 'solveDcNetwork', `branches[${id}].resistance`);
    if (br.emf !== undefined) {
      validateFinite(br.emf, 'solveDcNetwork', `branches[${id}].emf`);
    }
    nodeSet.add(br.fromNode);
    nodeSet.add(br.toNode);
  }

  const allNodes = [...nodeSet];
  const refNode = referenceNode ?? allNodes[0];
  if (refNode === undefined || !nodeSet.has(refNode)) {
    throw new FastElectromagneticsError('NOT_FOUND', 'solveDcNetwork', `Reference node "${String(refNode)}" not found in circuit.`);
  }

  const unknownNodes = allNodes.filter((n) => n !== refNode);
  const nodeIndex = new Map<string, number>();
  unknownNodes.forEach((n, idx) => nodeIndex.set(n, idx));

  const n = unknownNodes.length;
  const G: number[][] = Array.from({ length: n }, () => new Array<number>(n).fill(0));
  const I: number[] = new Array<number>(n).fill(0);

  // Branch convention: current I_b from fromNode (u) to toNode (v) is I_b = (V_u - V_v + emf) / R
  // KCL at node u: sum(I_leaving_u) = 0
  // Contribution of branch (u -> v) leaving u: +(V_u - V_v)/R + emf/R = 0 => G_uu += 1/R, G_uv -= 1/R, I_u -= emf/R
  // Contribution leaving v: -(V_u - V_v)/R - emf/R => G_vv += 1/R, G_vu -= 1/R, I_v += emf/R
  for (const br of list) {
    const g = 1 / br.resistance;
    const emf = br.emf ?? 0;
    const uIdx = nodeIndex.get(br.fromNode);
    const vIdx = nodeIndex.get(br.toNode);

    if (uIdx !== undefined) {
      G[uIdx]![uIdx] = G[uIdx]![uIdx]! + g;
      I[uIdx] = I[uIdx]! - emf * g;
    }
    if (vIdx !== undefined) {
      G[vIdx]![vIdx] = G[vIdx]![vIdx]! + g;
      I[vIdx] = I[vIdx]! + emf * g;
    }
    if (uIdx !== undefined && vIdx !== undefined) {
      G[uIdx]![vIdx] = G[uIdx]![vIdx]! - g;
      G[vIdx]![uIdx] = G[vIdx]![uIdx]! - g;
    }
  }

  const solved = n > 0 ? solveLinearSystem(G, I, 'solveDcNetwork') : [];
  const nodeVoltages: Record<string, number> = { [refNode]: 0 };
  unknownNodes.forEach((node, idx) => {
    nodeVoltages[node] = solved[idx] ?? 0;
  });

  let totalPowerDelivered = 0;
  let totalPowerDissipated = 0;

  const branchResults = list.map((br) => {
    const vFrom = nodeVoltages[br.fromNode] ?? 0;
    const vTo = nodeVoltages[br.toNode] ?? 0;
    const emf = br.emf ?? 0;
    const current = (vFrom - vTo + emf) / br.resistance;
    const voltageDrop = vFrom - vTo;
    const power = current * current * br.resistance;
    totalPowerDissipated += power;
    if (emf * current > 0) {
      totalPowerDelivered += emf * current;
    }
    return {
      id: br.id,
      fromNode: br.fromNode,
      toNode: br.toNode,
      current,
      voltageDrop,
      power,
    };
  });

  return deepFreeze({
    kind: 'dc-network-solution',
    referenceNode: refNode,
    nodeVoltages,
    branchResults,
    totalPowerDelivered,
    totalPowerDissipated,
  });
}

export function isWheatstoneBalanced(
  r1: number,
  r2: number,
  r3: number,
  r4: number,
  tolerance = 1e-9,
): boolean {
  const a = validatePositive(r1, 'isWheatstoneBalanced', 'r1');
  const b = validatePositive(r2, 'isWheatstoneBalanced', 'r2');
  const c = validatePositive(r3, 'isWheatstoneBalanced', 'r3');
  const d = validatePositive(r4, 'isWheatstoneBalanced', 'r4');
  const tol = validateNonNegative(tolerance, 'isWheatstoneBalanced', 'tolerance');
  // Balanced when R1 / R2 = R3 / R4  <=>  R1 * R4 = R2 * R3
  const left = a * d;
  const right = b * c;
  return Math.abs(left - right) <= tol * Math.max(1, left, right);
}

export function computeFaradayElectrolysis(options: {
  readonly atomicMass: number; // A (g/mol)
  readonly valence: number; // n
  readonly current: number; // I (A)
  readonly durationSeconds: number; // t (s)
}): ElectrolysisResult {
  assertPlainObject(options, 'computeFaradayElectrolysis', 'options');
  rejectUnknownKeys(
    options as Record<string, unknown>,
    ['atomicMass', 'valence', 'current', 'durationSeconds'],
    'computeFaradayElectrolysis',
  );
  const A = validatePositive(options.atomicMass, 'computeFaradayElectrolysis', 'atomicMass');
  const n = validatePositive(options.valence, 'computeFaradayElectrolysis', 'valence');
  const I = validateNonNegative(options.current, 'computeFaradayElectrolysis', 'current');
  const t = validateNonNegative(options.durationSeconds, 'computeFaradayElectrolysis', 'durationSeconds');

  const totalCharge = I * t;
  const electrochemicalEquivalent = A / (PHYSICAL_CONSTANTS.faraday * n); // g/C
  const massGrams = electrochemicalEquivalent * totalCharge;
  const molesDeposited = massGrams / A;

  return deepFreeze({
    kind: 'faraday-electrolysis',
    massGrams,
    massKg: massGrams * 1e-3,
    totalCharge,
    molesDeposited,
    electrochemicalEquivalent,
  });
}
