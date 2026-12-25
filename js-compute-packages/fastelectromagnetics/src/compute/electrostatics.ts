import { formatMathValue, PHYSICAL_CONSTANTS } from '../core/constants.js';
import { FastElectromagneticsError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import {
  assertEntityKind,
  assertPlainObject,
  rejectUnknownKeys,
  validateFinite,
  validateNonEmptyArray,
  validatePositive,
  validateVector2,
} from '../internal/validation/index.js';
import type {
  Capacitor,
  CapacitorCombinationResult,
  CapacitorNetworkNode,
  CapacitorRedistributionResult,
  ChargedParticle,
  ChargedPendulumResult,
  ChargeEquilibriumResult,
  CoulombForceResult,
  ElectricFieldResult,
  ElectricPotentialWorkResult,
  Identifier,
  ParallelPlateCapacitorResult,
  ParticleElectricMotionResult,
  PointCharge,
  Vector2D,
  ZeroElectricFieldResult,
} from '../types/index.js';

export function computeCoulombForce(
  target: PointCharge,
  sources: readonly PointCharge[],
  options?: { readonly permittivity?: number | undefined },
): CoulombForceResult {
  assertEntityKind(target, 'point-charge', 'computeCoulombForce', 'target');
  const sourceList = validateNonEmptyArray<PointCharge>(sources, 'computeCoulombForce', 'sources');
  let permittivity = 1;
  if (options !== undefined) {
    assertPlainObject(options, 'computeCoulombForce', 'options');
    rejectUnknownKeys(options as Record<string, unknown>, ['permittivity'], 'computeCoulombForce');
    if (options.permittivity !== undefined) {
      permittivity = validatePositive(options.permittivity, 'computeCoulombForce', 'permittivity');
    }
  }

  let fxTotal = 0;
  let fyTotal = 0;
  const components: {
    readonly sourceId: Identifier;
    readonly force: Vector2D;
    readonly magnitude: number;
    readonly distance: number;
    readonly interaction: 'attractive' | 'repulsive';
  }[] = [];

  for (const src of sourceList) {
    assertEntityKind(src, 'point-charge', 'computeCoulombForce', 'sources[]');
    if (src.id === target.id) {
      continue;
    }
    const dx = target.position[0] - src.position[0];
    const dy = target.position[1] - src.position[1];
    const r2 = dx * dx + dy * dy;
    if (r2 <= 1e-24) {
      throw new FastElectromagneticsError(
        'COMPUTATION_FAILED',
        'computeCoulombForce',
        `Coincident charge positions between "${target.id}" and "${src.id}".`,
      );
    }
    const r = Math.sqrt(r2);
    const signedMag = (PHYSICAL_CONSTANTS.k * target.q * src.q) / (permittivity * r2);
    const fx = signedMag * (dx / r);
    const fy = signedMag * (dy / r);
    fxTotal += fx;
    fyTotal += fy;

    components.push({
      sourceId: src.id,
      force: [fx, fy] as const,
      magnitude: Math.abs(signedMag),
      distance: r,
      interaction: target.q * src.q < 0 ? 'attractive' : 'repulsive',
    });
  }

  const magnitude = Math.hypot(fxTotal, fyTotal);
  const angleRad = Math.atan2(fyTotal, fxTotal);

  return deepFreeze({
    kind: 'coulomb-force',
    targetId: target.id,
    force: [fxTotal, fyTotal] as const,
    magnitude,
    angleRad,
    permittivity,
    components,
    display: formatMathValue(magnitude, 'N', 4),
  });
}

export function solveChargeEquilibrium(
  q1: PointCharge,
  q2: PointCharge,
): ChargeEquilibriumResult {
  assertEntityKind(q1, 'point-charge', 'solveChargeEquilibrium', 'q1');
  assertEntityKind(q2, 'point-charge', 'solveChargeEquilibrium', 'q2');
  if (q1.q === 0 || q2.q === 0) {
    throw new FastElectromagneticsError(
      'INVALID_INPUT',
      'solveChargeEquilibrium',
      'Both point charges must be non-zero.',
    );
  }
  const dx = q2.position[0] - q1.position[0];
  const dy = q2.position[1] - q1.position[1];
  const dist = Math.hypot(dx, dy);
  if (dist <= 1e-12) {
    throw new FastElectromagneticsError(
      'COMPUTATION_FAILED',
      'solveChargeEquilibrium',
      'Charges q1 and q2 cannot occupy the same position.',
    );
  }
  const ux = dx / dist;
  const uy = dy / dist;
  const sqrt1 = Math.sqrt(Math.abs(q1.q));
  const sqrt2 = Math.sqrt(Math.abs(q2.q));

  if (q1.q * q2.q > 0) {
    // Same sign: equilibrium lies strictly between q1 and q2
    const r1 = (dist * sqrt1) / (sqrt1 + sqrt2);
    const r2 = dist - r1;
    // q3 balances force on q1: q3 * q1 / r1^2 + q2 * q1 / dist^2 = 0 => q3 = -q2 * (r1/dist)^2
    const q3 = -q2.q * Math.pow(r1 / dist, 2);
    return deepFreeze({
      kind: 'charge-equilibrium',
      position: [q1.position[0] + ux * r1, q1.position[1] + uy * r1] as const,
      equilibriumCharge: q3,
      distanceFromFirst: r1,
      distanceFromSecond: r2,
      stability: 'unstable-electrostatic',
      locationType: 'between',
    });
  }

  // Opposite signs: equilibrium lies outside on the side of smaller |q|
  if (Math.abs(sqrt1 - sqrt2) <= 1e-12) {
    throw new FastElectromagneticsError(
      'COMPUTATION_FAILED',
      'solveChargeEquilibrium',
      'No finite equilibrium point exists for equal and opposite charges (|q1| = |q2|).',
    );
  }
  if (Math.abs(q1.q) < Math.abs(q2.q)) {
    const r1 = (dist * sqrt1) / (sqrt2 - sqrt1);
    const r2 = r1 + dist;
    const q3 = -q2.q * Math.pow(r1 / dist, 2);
    return deepFreeze({
      kind: 'charge-equilibrium',
      position: [q1.position[0] - ux * r1, q1.position[1] - uy * r1] as const,
      equilibriumCharge: q3,
      distanceFromFirst: r1,
      distanceFromSecond: r2,
      stability: 'unstable-electrostatic',
      locationType: 'outside-near-first',
    });
  }

  const r2 = (dist * sqrt2) / (sqrt1 - sqrt2);
  const r1 = r2 + dist;
  const q3 = -q1.q * Math.pow(r2 / dist, 2);
  return deepFreeze({
    kind: 'charge-equilibrium',
    position: [q2.position[0] + ux * r2, q2.position[1] + uy * r2] as const,
    equilibriumCharge: q3,
    distanceFromFirst: r1,
    distanceFromSecond: r2,
    stability: 'unstable-electrostatic',
    locationType: 'outside-near-second',
  });
}

export function solveChargedPendulum(options: {
  readonly mass: number;
  readonly charge: number;
  readonly electricField: Vector2D; // [Ex, Ey] with +y upward
  readonly length: number;
  readonly gravity?: number | undefined;
}): ChargedPendulumResult {
  assertPlainObject(options, 'solveChargedPendulum', 'options');
  rejectUnknownKeys(
    options as Record<string, unknown>,
    ['mass', 'charge', 'electricField', 'length', 'gravity'],
    'solveChargedPendulum',
  );
  const m = validatePositive(options.mass, 'solveChargedPendulum', 'mass');
  const q = validateFinite(options.charge, 'solveChargedPendulum', 'charge');
  const E = validateVector2(options.electricField, 'solveChargedPendulum', 'electricField');
  const l = validatePositive(options.length, 'solveChargedPendulum', 'length');
  const g = options.gravity !== undefined
    ? validatePositive(options.gravity, 'solveChargedPendulum', 'gravity')
    : PHYSICAL_CONSTANTS.g;

  // Net effective force vector: Fx = q*Ex, Fy = q*Ey - m*g (downward is -y)
  const fx = q * E[0];
  const fy = q * E[1] - m * g;
  const tension = Math.hypot(fx, fy);
  if (tension <= 1e-15) {
    throw new FastElectromagneticsError(
      'COMPUTATION_FAILED',
      'solveChargedPendulum',
      'Effective gravity is zero; pendulum has no defined equilibrium angle.',
    );
  }
  const gEff = tension / m;
  // Angle measured from downward vertical (-y) towards +x
  const angleRad = Math.atan2(fx, -fy);
  const period = 2 * Math.PI * Math.sqrt(l / gEff);

  return deepFreeze({
    kind: 'charged-pendulum',
    equilibriumAngleRad: angleRad,
    equilibriumAngleDeg: (angleRad * 180) / Math.PI,
    tension,
    effectiveGravity: gEff,
    smallOscillationPeriod: period,
  });
}

export function computeElectricField(
  charges: readonly PointCharge[],
  point: Vector2D,
  options?: { readonly permittivity?: number | undefined },
): ElectricFieldResult {
  const list = validateNonEmptyArray<PointCharge>(charges, 'computeElectricField', 'charges');
  const pt = validateVector2(point, 'computeElectricField', 'point');
  let permittivity = 1;
  if (options !== undefined) {
    assertPlainObject(options, 'computeElectricField', 'options');
    rejectUnknownKeys(options as Record<string, unknown>, ['permittivity'], 'computeElectricField');
    if (options.permittivity !== undefined) {
      permittivity = validatePositive(options.permittivity, 'computeElectricField', 'permittivity');
    }
  }

  let ex = 0;
  let ey = 0;
  let potential = 0;
  const contributions: {
    readonly chargeId: Identifier;
    readonly vector: Vector2D;
    readonly magnitude: number;
  }[] = [];

  for (const ch of list) {
    assertEntityKind(ch, 'point-charge', 'computeElectricField', 'charges[]');
    const dx = pt[0] - ch.position[0];
    const dy = pt[1] - ch.position[1];
    const r2 = dx * dx + dy * dy;
    if (r2 <= 1e-24) {
      throw new FastElectromagneticsError(
        'COMPUTATION_FAILED',
        'computeElectricField',
        `Evaluation point coincides with charge "${ch.id}".`,
      );
    }
    const r = Math.sqrt(r2);
    const eSigned = (PHYSICAL_CONSTANTS.k * ch.q) / (permittivity * r2);
    const vx = eSigned * (dx / r);
    const vy = eSigned * (dy / r);
    ex += vx;
    ey += vy;
    potential += (PHYSICAL_CONSTANTS.k * ch.q) / (permittivity * r);
    contributions.push({
      chargeId: ch.id,
      vector: [vx, vy] as const,
      magnitude: Math.abs(eSigned),
    });
  }

  const magnitude = Math.hypot(ex, ey);
  return deepFreeze({
    kind: 'electric-field',
    point: pt,
    vector: [ex, ey] as const,
    magnitude,
    angleRad: Math.atan2(ey, ex),
    potential,
    contributions,
    display: formatMathValue(magnitude, 'V/m', 4),
  });
}

export function findZeroElectricField(
  q1: PointCharge,
  q2: PointCharge,
): ZeroElectricFieldResult {
  assertEntityKind(q1, 'point-charge', 'findZeroElectricField', 'q1');
  assertEntityKind(q2, 'point-charge', 'findZeroElectricField', 'q2');
  const dx = q2.position[0] - q1.position[0];
  const dy = q2.position[1] - q1.position[1];
  const dist = Math.hypot(dx, dy);
  if (dist <= 1e-12) {
    return deepFreeze({
      kind: 'zero-electric-field',
      exists: false,
      point: null,
      distanceFromFirst: null,
      residualFieldMagnitude: null,
      reason: 'Charges coincide; no isolated zero-field point.',
    });
  }
  if (q1.q === 0 || q2.q === 0) {
    return deepFreeze({
      kind: 'zero-electric-field',
      exists: false,
      point: null,
      distanceFromFirst: null,
      residualFieldMagnitude: null,
      reason: 'One of the charges is zero; electric field never vanishes at finite distance.',
    });
  }
  if (q1.q * q2.q < 0 && Math.abs(Math.abs(q1.q) - Math.abs(q2.q)) <= 1e-15 * Math.max(Math.abs(q1.q), 1)) {
    return deepFreeze({
      kind: 'zero-electric-field',
      exists: false,
      point: null,
      distanceFromFirst: null,
      residualFieldMagnitude: null,
      reason: 'Equal and opposite dipole charges have no finite E = 0 point.',
    });
  }

  const eq = solveChargeEquilibrium(q1, q2);
  const check = computeElectricField([q1, q2], eq.position);
  return deepFreeze({
    kind: 'zero-electric-field',
    exists: true,
    point: eq.position,
    distanceFromFirst: eq.distanceFromFirst,
    residualFieldMagnitude: check.magnitude,
    reason: eq.locationType === 'between'
      ? 'Same-sign charges: E = 0 lies on segment between q1 and q2.'
      : 'Opposite-sign charges: E = 0 lies outside segment on the smaller |q| side.',
  });
}

export function computeElectricPotential(options: {
  readonly charge: number;
  readonly electricField?: Vector2D | undefined;
  readonly pointM: Vector2D;
  readonly pointN: Vector2D;
  readonly sourceCharges?: readonly PointCharge[] | undefined;
  readonly permittivity?: number | undefined;
}): ElectricPotentialWorkResult {
  assertPlainObject(options, 'computeElectricPotential', 'options');
  rejectUnknownKeys(
    options as Record<string, unknown>,
    ['charge', 'electricField', 'pointM', 'pointN', 'sourceCharges', 'permittivity'],
    'computeElectricPotential',
  );
  const q = validateFinite(options.charge, 'computeElectricPotential', 'charge');
  const m = validateVector2(options.pointM, 'computeElectricPotential', 'pointM');
  const n = validateVector2(options.pointN, 'computeElectricPotential', 'pointN');
  const permittivity = options.permittivity !== undefined
    ? validatePositive(options.permittivity, 'computeElectricPotential', 'permittivity')
    : 1;

  let vM: number;
  let vN: number;

  if (options.sourceCharges !== undefined && options.sourceCharges.length > 0) {
    vM = computeElectricField(options.sourceCharges, m, { permittivity }).potential;
    vN = computeElectricField(options.sourceCharges, n, { permittivity }).potential;
  } else if (options.electricField !== undefined) {
    const E = validateVector2(options.electricField, 'computeElectricPotential', 'electricField');
    // V(r) = -E · r (with origin as V = 0)
    vM = -(E[0] * m[0] + E[1] * m[1]);
    vN = -(E[0] * n[0] + E[1] * n[1]);
  } else {
    throw new FastElectromagneticsError(
      'MISSING_FIELD',
      'computeElectricPotential',
      'Provide either "electricField" or non-empty "sourceCharges".',
    );
  }

  const voltageMN = vM - vN;
  const work = q * voltageMN;
  const wM = q * vM;
  const wN = q * vN;

  return deepFreeze({
    kind: 'electric-potential-work',
    potentialM: vM,
    potentialN: vN,
    voltageMN,
    work,
    potentialEnergyM: wM,
    potentialEnergyN: wN,
    deltaPotentialEnergy: wN - wM,
  });
}

export function simulateParticleInElectricField(
  particle: ChargedParticle,
  options: {
    readonly electricField: Vector2D; // [Ex, Ey]
    readonly plateLength: number; // L along +x (m)
    readonly plateSeparation?: number | undefined; // d along y (m), centered around y = 0
    readonly steps?: number | undefined;
  },
): ParticleElectricMotionResult {
  assertEntityKind(particle, 'charged-particle', 'simulateParticleInElectricField', 'particle');
  assertPlainObject(options, 'simulateParticleInElectricField', 'options');
  rejectUnknownKeys(
    options as Record<string, unknown>,
    ['electricField', 'plateLength', 'plateSeparation', 'steps'],
    'simulateParticleInElectricField',
  );
  const E = validateVector2(options.electricField, 'simulateParticleInElectricField', 'electricField');
  const plateLength = validatePositive(options.plateLength, 'simulateParticleInElectricField', 'plateLength');
  const plateSeparation = options.plateSeparation !== undefined
    ? validatePositive(options.plateSeparation, 'simulateParticleInElectricField', 'plateSeparation')
    : undefined;
  const steps = options.steps !== undefined
    ? Math.max(8, Math.min(200, Math.round(validatePositive(options.steps, 'simulateParticleInElectricField', 'steps'))))
    : 40;

  const x0 = particle.position[0];
  const y0 = particle.position[1];
  const vx0 = particle.velocity[0];
  const vy0 = particle.velocity[1];
  const ax = (particle.charge * E[0]) / particle.mass;
  const ay = (particle.charge * E[1]) / particle.mass;

  // Compute time to cross x = x0 + plateLength
  let tExit: number;
  if (Math.abs(ax) <= 1e-15) {
    if (vx0 <= 0) {
      throw new FastElectromagneticsError(
        'COMPUTATION_FAILED',
        'simulateParticleInElectricField',
        'Initial x-velocity must be positive when Ex = 0 to traverse capacitor plates.',
      );
    }
    tExit = plateLength / vx0;
  } else {
    const disc = vx0 * vx0 + 2 * ax * plateLength;
    if (disc < 0) {
      throw new FastElectromagneticsError(
        'COMPUTATION_FAILED',
        'simulateParticleInElectricField',
        'Particle reverses before exiting the plates.',
      );
    }
    const r1 = (-vx0 + Math.sqrt(disc)) / ax;
    const r2 = (-vx0 - Math.sqrt(disc)) / ax;
    const positiveRoots = [r1, r2].filter((t) => t > 0);
    const minRoot = positiveRoots.sort((a, b) => a - b)[0];
    if (minRoot === undefined) {
      throw new FastElectromagneticsError(
        'COMPUTATION_FAILED',
        'simulateParticleInElectricField',
        'No positive transit time across capacitor plates.',
      );
    }
    tExit = minRoot;
  }

  let hitPlate = false;
  let effectiveTime = tExit;

  if (plateSeparation !== undefined) {
    const halfD = plateSeparation / 2;
    // Check if trajectory hits y = +halfD or y = -halfD before tExit
    for (const bound of [halfD, -halfD]) {
      const c = y0 - bound;
      let hitT: number | null = null;
      if (Math.abs(ay) <= 1e-18) {
        if (Math.abs(vy0) > 1e-18) {
          const t = -c / vy0;
          if (t > 1e-15 && t < effectiveTime) hitT = t;
        }
      } else {
        const disc = vy0 * vy0 - 2 * ay * c;
        if (disc >= 0) {
          const tA = (-vy0 + Math.sqrt(disc)) / ay;
          const tB = (-vy0 - Math.sqrt(disc)) / ay;
          const valid = [tA, tB].filter((t) => t > 1e-15 && t < effectiveTime).sort((a, b) => a - b);
          if (valid[0] !== undefined) hitT = valid[0];
        }
      }
      if (hitT !== null) {
        effectiveTime = hitT;
        hitPlate = true;
      }
    }
  }

  const trajectory: Vector2D[] = [];
  for (let i = 0; i <= steps; i += 1) {
    const t = (effectiveTime * i) / steps;
    const x = x0 + vx0 * t + 0.5 * ax * t * t;
    const y = y0 + vy0 * t + 0.5 * ay * t * t;
    trajectory.push([x, y] as const);
  }

  const exitX = x0 + vx0 * effectiveTime + 0.5 * ax * effectiveTime * effectiveTime;
  const exitY = y0 + vy0 * effectiveTime + 0.5 * ay * effectiveTime * effectiveTime;
  const exitVx = vx0 + ax * effectiveTime;
  const exitVy = vy0 + ay * effectiveTime;

  return deepFreeze({
    kind: 'particle-electric-motion',
    acceleration: [ax, ay] as const,
    transitTime: effectiveTime,
    exitPosition: [exitX, exitY] as const,
    exitVelocity: [exitVx, exitVy] as const,
    exitSpeed: Math.hypot(exitVx, exitVy),
    deflectionAngleRad: Math.atan2(exitVy, exitVx),
    hitPlate,
    trajectory,
  });
}

export function computeParallelPlateCapacitor(options: {
  readonly area: number;
  readonly distance: number;
  readonly permittivity?: number | undefined;
  readonly voltage?: number | undefined;
  readonly charge?: number | undefined;
}): ParallelPlateCapacitorResult {
  assertPlainObject(options, 'computeParallelPlateCapacitor', 'options');
  rejectUnknownKeys(
    options as Record<string, unknown>,
    ['area', 'distance', 'permittivity', 'voltage', 'charge'],
    'computeParallelPlateCapacitor',
  );
  const area = validatePositive(options.area, 'computeParallelPlateCapacitor', 'area');
  const distance = validatePositive(options.distance, 'computeParallelPlateCapacitor', 'distance');
  const permittivity = options.permittivity !== undefined
    ? validatePositive(options.permittivity, 'computeParallelPlateCapacitor', 'permittivity')
    : 1;

  const capacitance = (permittivity * PHYSICAL_CONSTANTS.epsilon0 * area) / distance;
  let voltage = 0;
  let charge = 0;
  if (options.voltage !== undefined) {
    voltage = validateFinite(options.voltage, 'computeParallelPlateCapacitor', 'voltage');
    charge = capacitance * voltage;
  } else if (options.charge !== undefined) {
    charge = validateFinite(options.charge, 'computeParallelPlateCapacitor', 'charge');
    voltage = charge / capacitance;
  }
  const electricField = Math.abs(voltage) / distance;
  const energy = 0.5 * capacitance * voltage * voltage;
  const energyDensity = 0.5 * permittivity * PHYSICAL_CONSTANTS.epsilon0 * electricField * electricField;

  return deepFreeze({
    kind: 'parallel-plate-capacitor',
    capacitance,
    charge,
    voltage,
    electricField,
    energy,
    energyDensity,
  });
}

function evalCapNodeCapacitance(node: CapacitorNetworkNode): number {
  if ('kind' in node && node.kind === 'capacitor') {
    return node.capacitance;
  }
  if (!('topology' in node) || !Array.isArray(node.children) || node.children.length === 0) {
    throw new FastElectromagneticsError(
      'INVALID_INPUT',
      'combineCapacitors',
      'Each composite node must have a topology ("series" | "parallel") and non-empty children.',
    );
  }
  if (node.topology === 'parallel') {
    return node.children.reduce((acc, child) => acc + evalCapNodeCapacitance(child), 0);
  }
  const invSum = node.children.reduce((acc, child) => acc + 1 / evalCapNodeCapacitance(child), 0);
  return 1 / invSum;
}

function collectCapStates(
  node: CapacitorNetworkNode,
  voltageAcross: number,
  out: {
    readonly id: Identifier;
    readonly capacitance: number;
    readonly voltage: number;
    readonly charge: number;
    readonly energy: number;
  }[],
): void {
  if ('kind' in node && node.kind === 'capacitor') {
    const q = node.capacitance * voltageAcross;
    out.push({
      id: node.id,
      capacitance: node.capacitance,
      voltage: voltageAcross,
      charge: q,
      energy: 0.5 * node.capacitance * voltageAcross * voltageAcross,
    });
    return;
  }
  if (!('topology' in node)) {
    return;
  }
  const cEq = evalCapNodeCapacitance(node);
  if (node.topology === 'parallel') {
    for (const child of node.children) {
      collectCapStates(child, voltageAcross, out);
    }
  } else {
    const qSeries = cEq * voltageAcross;
    for (const child of node.children) {
      const childC = evalCapNodeCapacitance(child);
      collectCapStates(child, qSeries / childC, out);
    }
  }
}

export function combineCapacitors(
  network: CapacitorNetworkNode,
  appliedVoltage = 0,
): CapacitorCombinationResult {
  const u = validateFinite(appliedVoltage, 'combineCapacitors', 'appliedVoltage');
  const eqCap = evalCapNodeCapacitance(network);
  const branchStates: {
    readonly id: Identifier;
    readonly capacitance: number;
    readonly voltage: number;
    readonly charge: number;
    readonly energy: number;
  }[] = [];
  collectCapStates(network, u, branchStates);
  const totalCharge = eqCap * u;
  const totalEnergy = 0.5 * eqCap * u * u;

  return deepFreeze({
    kind: 'capacitor-combination',
    equivalentCapacitance: eqCap,
    appliedVoltage: u,
    totalCharge,
    totalEnergy,
    branchStates,
  });
}

export function solveCapacitorRedistribution(
  c1: Capacitor,
  c2: Capacitor,
  polarity: 'same' | 'opposite' = 'same',
): CapacitorRedistributionResult {
  assertEntityKind(c1, 'capacitor', 'solveCapacitorRedistribution', 'c1');
  assertEntityKind(c2, 'capacitor', 'solveCapacitorRedistribution', 'c2');
  if (polarity !== 'same' && polarity !== 'opposite') {
    throw new FastElectromagneticsError(
      'INVALID_OPTION',
      'solveCapacitorRedistribution',
      'polarity must be "same" or "opposite".',
    );
  }
  const q1 = c1.charge;
  const q2 = c2.charge;
  const qTotal = polarity === 'same' ? q1 + q2 : Math.abs(q1 - q2);
  const cTotal = c1.capacitance + c2.capacitance;
  const finalVoltage = qTotal / cTotal;
  const finalCharge1 = c1.capacitance * finalVoltage;
  const finalCharge2 = c2.capacitance * finalVoltage;
  const initialEnergy =
    0.5 * c1.capacitance * c1.voltage * c1.voltage +
    0.5 * c2.capacitance * c2.voltage * c2.voltage;
  const finalEnergy = 0.5 * cTotal * finalVoltage * finalVoltage;

  return deepFreeze({
    kind: 'capacitor-redistribution',
    polarity,
    finalVoltage,
    finalCharge1,
    finalCharge2,
    initialEnergy,
    finalEnergy,
    energyLoss: Math.max(0, initialEnergy - finalEnergy),
  });
}
