import { PHYSICAL_CONSTANTS } from '../core/constants.js';
import { FastElectromagneticsError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import {
  assertEntityKind,
  assertPlainObject,
  rejectUnknownKeys,
  validateFinite,
  validateNonEmptyArray,
  validateNonNegative,
  validatePositive,
  validateVector2,
  validateVector3,
} from '../internal/validation/index.js';
import type {
  AmpereForceResult,
  ChargedParticle,
  CoilLoop,
  CurrentWire,
  InducedEmfResult,
  LorentzMotionResult,
  MagneticField,
  MagneticFluxResult,
  MagneticSuperpositionResult,
  MagneticTorqueResult,
  ParallelWiresForceResult,
  SelfInductanceResult,
  SlidingRodResult,
  Vector2D,
  Vector3D,
  VelocitySelectorResult,
  WireMagneticFieldResult,
} from '../types/index.js';

function cross3(a: Vector3D, b: Vector3D): Vector3D {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ] as const;
}

function dot3(a: Vector3D, b: Vector3D): number {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}

export function computeWireMagneticField(
  wire: CurrentWire,
  point?: Vector2D,
  options?: { readonly relativePermeability?: number | undefined },
): WireMagneticFieldResult {
  assertEntityKind(wire, 'current-wire', 'computeWireMagneticField', 'wire');
  const pt = point !== undefined
    ? validateVector2(point, 'computeWireMagneticField', 'point')
    : wire.position;
  let muR = 1;
  if (options !== undefined) {
    assertPlainObject(options, 'computeWireMagneticField', 'options');
    rejectUnknownKeys(options as Record<string, unknown>, ['relativePermeability'], 'computeWireMagneticField');
    if (options.relativePermeability !== undefined) {
      muR = validatePositive(options.relativePermeability, 'computeWireMagneticField', 'relativePermeability');
    }
  }

  let vec: Vector3D = [0, 0, 0];
  let directionLabel: 'out-of-page' | 'into-page' | 'in-plane' | 'zero' = 'zero';

  if (wire.geometry === 'straight') {
    // Wire perpendicular to XY plane at wire.position (+I is +z out of page, -I is -z into page)
    const dx = pt[0] - wire.position[0];
    const dy = pt[1] - wire.position[1];
    const r = Math.hypot(dx, dy);
    if (r <= 1e-12) {
      throw new FastElectromagneticsError(
        'COMPUTATION_FAILED',
        'computeWireMagneticField',
        `Evaluation point coincides with straight wire "${wire.id}".`,
      );
    }
    const bMag = (muR * 2e-7 * Math.abs(wire.current)) / r;
    const sign = wire.current >= 0 ? 1 : -1;
    // Right-hand rule for +z current: tangent is (-dy/r, dx/r, 0)
    vec = [sign * bMag * (-dy / r), sign * bMag * (dx / r), 0] as const;
    directionLabel = bMag === 0 ? 'zero' : 'in-plane';
  } else if (wire.geometry === 'circular-loop') {
    const R = wire.radius ?? 0;
    const N = wire.turns ?? 1;
    if (R <= 0) {
      throw new FastElectromagneticsError('INVALID_INPUT', 'computeWireMagneticField', 'Circular loop radius must be positive.');
    }
    const bZ = (muR * 2 * Math.PI * 1e-7 * N * wire.current) / R;
    vec = [0, 0, bZ] as const;
    directionLabel = bZ > 0 ? 'out-of-page' : bZ < 0 ? 'into-page' : 'zero';
  } else {
    // Solenoid interior field B = 4 * pi * 10^-7 * mu_r * (N / l) * I
    const N = wire.turns ?? 0;
    const l = wire.length ?? 0;
    if (N <= 0 || l <= 0) {
      throw new FastElectromagneticsError('INVALID_INPUT', 'computeWireMagneticField', 'Solenoid requires positive turns and length.');
    }
    const nDensity = N / l;
    const bVal = muR * PHYSICAL_CONSTANTS.mu0 * nDensity * wire.current;
    const dir = wire.direction ?? ([1, 0, 0] as const);
    vec = [bVal * dir[0], bVal * dir[1], bVal * dir[2]] as const;
    directionLabel = Math.abs(vec[2]) > Math.hypot(vec[0], vec[1])
      ? (vec[2] > 0 ? 'out-of-page' : 'into-page')
      : (Math.abs(bVal) > 0 ? 'in-plane' : 'zero');
  }

  return deepFreeze({
    kind: 'wire-magnetic-field',
    wireId: wire.id,
    geometry: wire.geometry,
    point: pt,
    vector: vec,
    magnitude: Math.hypot(vec[0], vec[1], vec[2]),
    directionLabel,
  });
}

export function superposeMagneticFields(
  wires: readonly CurrentWire[],
  point: Vector2D,
  options?: { readonly relativePermeability?: number | undefined },
): MagneticSuperpositionResult {
  const list = validateNonEmptyArray<CurrentWire>(wires, 'superposeMagneticFields', 'wires');
  const pt = validateVector2(point, 'superposeMagneticFields', 'point');

  let bx = 0;
  let by = 0;
  let bz = 0;
  const contributions = list.map((w) => {
    const res = computeWireMagneticField(w, pt, options);
    bx += res.vector[0];
    by += res.vector[1];
    bz += res.vector[2];
    return res;
  });

  return deepFreeze({
    kind: 'magnetic-superposition',
    point: pt,
    vector: [bx, by, bz] as const,
    magnitude: Math.hypot(bx, by, bz),
    contributions,
  });
}

export function computeAmpereForce(options: {
  readonly current: number;
  readonly lengthVector: Vector3D;
  readonly magneticField: MagneticField | Vector3D;
}): AmpereForceResult {
  assertPlainObject(options, 'computeAmpereForce', 'options');
  rejectUnknownKeys(options as Record<string, unknown>, ['current', 'lengthVector', 'magneticField'], 'computeAmpereForce');
  const I = validateFinite(options.current, 'computeAmpereForce', 'current');
  const L = validateVector3(options.lengthVector, 'computeAmpereForce', 'lengthVector');
  const B: Vector3D = Array.isArray(options.magneticField)
    ? validateVector3(options.magneticField, 'computeAmpereForce', 'magneticField')
    : (() => {
        assertEntityKind(options.magneticField, 'magnetic-field', 'computeAmpereForce', 'magneticField');
        return (options.magneticField as MagneticField).vector;
      })();

  const lCrossB = cross3(L, B);
  const force: Vector3D = [I * lCrossB[0], I * lCrossB[1], I * lCrossB[2]];
  const magnitude = Math.hypot(force[0], force[1], force[2]);
  const lMag = Math.hypot(L[0], L[1], L[2]);
  const bMag = Math.hypot(B[0], B[1], B[2]);
  let angleRad = 0;
  if (lMag > 0 && bMag > 0) {
    const cosA = Math.max(-1, Math.min(1, dot3(L, B) / (lMag * bMag)));
    angleRad = Math.acos(cosA);
  }

  return deepFreeze({
    kind: 'ampere-force',
    force,
    magnitude,
    angleRad,
  });
}

export function computeParallelWiresForce(options: {
  readonly current1: number;
  readonly current2: number;
  readonly distance: number;
  readonly length?: number | undefined;
}): ParallelWiresForceResult {
  assertPlainObject(options, 'computeParallelWiresForce', 'options');
  rejectUnknownKeys(
    options as Record<string, unknown>,
    ['current1', 'current2', 'distance', 'length'],
    'computeParallelWiresForce',
  );
  const i1 = validateFinite(options.current1, 'computeParallelWiresForce', 'current1');
  const i2 = validateFinite(options.current2, 'computeParallelWiresForce', 'current2');
  const d = validatePositive(options.distance, 'computeParallelWiresForce', 'distance');
  const l = options.length !== undefined
    ? validatePositive(options.length, 'computeParallelWiresForce', 'length')
    : 1;

  const forcePerMeter = (2e-7 * Math.abs(i1 * i2)) / d;
  const prod = i1 * i2;
  const interaction = prod > 0 ? 'attractive' : prod < 0 ? 'repulsive' : 'zero';

  return deepFreeze({
    kind: 'parallel-wires-force',
    forcePerMeter,
    totalForce: forcePerMeter * l,
    interaction,
  });
}

export function computeMagneticTorque(
  coil: CoilLoop,
  current: number,
  magneticFieldMagnitude: number,
): MagneticTorqueResult {
  assertEntityKind(coil, 'coil-loop', 'computeMagneticTorque', 'coil');
  const I = validateFinite(current, 'computeMagneticTorque', 'current');
  const B = validateNonNegative(magneticFieldMagnitude, 'computeMagneticTorque', 'magneticFieldMagnitude');

  const magneticMoment = coil.turns * Math.abs(I) * coil.area;
  const torque = magneticMoment * B * Math.sin(coil.angleRad);
  const potentialEnergy = -magneticMoment * B * Math.cos(coil.angleRad);

  return deepFreeze({
    kind: 'magnetic-torque',
    torque: Math.abs(torque),
    magneticMoment,
    potentialEnergy,
  });
}

export function computeLorentzForce(
  particle: ChargedParticle,
  magneticField: MagneticField,
  options?: { readonly sampleCount?: number | undefined },
): LorentzMotionResult {
  assertEntityKind(particle, 'charged-particle', 'computeLorentzForce', 'particle');
  assertEntityKind(magneticField, 'magnetic-field', 'computeLorentzForce', 'magneticField');
  const sampleCount = options?.sampleCount !== undefined
    ? Math.max(12, Math.min(240, Math.round(validatePositive(options.sampleCount, 'computeLorentzForce', 'sampleCount'))))
    : 64;

  const v = particle.velocity;
  const B = magneticField.vector;
  const vCrossB = cross3(v, B);
  const force: Vector3D = [
    particle.charge * vCrossB[0],
    particle.charge * vCrossB[1],
    particle.charge * vCrossB[2],
  ];
  const forceMagnitude = Math.hypot(force[0], force[1], force[2]);
  const bMag = magneticField.magnitude;

  if (bMag <= 1e-18 || Math.abs(particle.charge) <= 1e-30) {
    const vMag = Math.hypot(v[0], v[1], v[2]);
    return deepFreeze({
      kind: 'lorentz-motion',
      force,
      forceMagnitude,
      vParallel: vMag,
      vPerpendicular: 0,
      orbitRadius: null,
      cyclotronPeriod: null,
      cyclotronFrequency: null,
      helicalPitch: null,
      trajectoryType: 'straight',
      samplePoints: [
        [particle.position[0], particle.position[1]] as const,
        [particle.position[0] + v[0], particle.position[1] + v[1]] as const,
      ],
    });
  }

  const bHat: Vector3D = [B[0] / bMag, B[1] / bMag, B[2] / bMag];
  const vParallel = dot3(v, bHat);
  const vPerpVec: Vector3D = [
    v[0] - vParallel * bHat[0],
    v[1] - vParallel * bHat[1],
    v[2] - vParallel * bHat[2],
  ];
  const vPerp = Math.hypot(vPerpVec[0], vPerpVec[1], vPerpVec[2]);

  if (vPerp <= 1e-12) {
    return deepFreeze({
      kind: 'lorentz-motion',
      force,
      forceMagnitude,
      vParallel,
      vPerpendicular: 0,
      orbitRadius: null,
      cyclotronPeriod: null,
      cyclotronFrequency: null,
      helicalPitch: null,
      trajectoryType: 'straight',
      samplePoints: [
        [particle.position[0], particle.position[1]] as const,
        [particle.position[0] + v[0], particle.position[1] + v[1]] as const,
      ],
    });
  }

  const absQ = Math.abs(particle.charge);
  const orbitRadius = (particle.mass * vPerp) / (absQ * bMag);
  const cyclotronPeriod = (2 * Math.PI * particle.mass) / (absQ * bMag);
  const cyclotronFrequency = 1 / cyclotronPeriod;
  const helicalPitch = Math.abs(vParallel) > 1e-12 ? Math.abs(vParallel) * cyclotronPeriod : 0;
  const trajectoryType: 'circular' | 'helical' = Math.abs(vParallel) > 1e-12 ? 'helical' : 'circular';

  // Generate 2D projection orbit points in the XY plane around center
  const fMag = forceMagnitude;
  const cx = particle.position[0] + (fMag > 0 ? (force[0] / fMag) * orbitRadius : 0);
  const cy = particle.position[1] + (fMag > 0 ? (force[1] / fMag) * orbitRadius : 0);
  const startAngle = Math.atan2(particle.position[1] - cy, particle.position[0] - cx);
  // Angular direction determined by sign of (r x v)_z
  const rx = particle.position[0] - cx;
  const ry = particle.position[1] - cy;
  const crossZ = rx * v[1] - ry * v[0];
  const dir = crossZ >= 0 ? 1 : -1;

  const samplePoints: Vector2D[] = [];
  for (let i = 0; i <= sampleCount; i += 1) {
    const theta = startAngle + dir * (2 * Math.PI * i) / sampleCount;
    samplePoints.push([cx + orbitRadius * Math.cos(theta), cy + orbitRadius * Math.sin(theta)] as const);
  }

  return deepFreeze({
    kind: 'lorentz-motion',
    force,
    forceMagnitude,
    vParallel,
    vPerpendicular: vPerp,
    orbitRadius,
    cyclotronPeriod,
    cyclotronFrequency,
    helicalPitch,
    trajectoryType,
    samplePoints,
  });
}

export function solveVelocitySelector(options: {
  readonly electricField: number; // E (V/m)
  readonly magneticField: number; // B (T)
  readonly particle?: ChargedParticle | undefined;
  readonly spectrometerMagneticField?: number | undefined; // B' in mass spectrometer chamber
}): VelocitySelectorResult {
  assertPlainObject(options, 'solveVelocitySelector', 'options');
  rejectUnknownKeys(
    options as Record<string, unknown>,
    ['electricField', 'magneticField', 'particle', 'spectrometerMagneticField'],
    'solveVelocitySelector',
  );
  const E = validatePositive(options.electricField, 'solveVelocitySelector', 'electricField');
  const B = validatePositive(options.magneticField, 'solveVelocitySelector', 'magneticField');
  const selectedVelocity = E / B;

  let massSpectrometerRadius: number | null = null;
  let chargeToMassRatio: number | null = null;
  let netForce = 0;
  let isUndeflected = true;

  if (options.particle !== undefined) {
    assertEntityKind(options.particle, 'charged-particle', 'solveVelocitySelector', 'particle');
    const vMag = Math.hypot(
      options.particle.velocity[0],
      options.particle.velocity[1],
      options.particle.velocity[2],
    );
    netForce = options.particle.charge * (E - vMag * B);
    isUndeflected = Math.abs(vMag - selectedVelocity) <= 1e-6 * selectedVelocity;
    const bSpec = options.spectrometerMagneticField ?? B;
    if (Math.abs(options.particle.charge) > 0) {
      chargeToMassRatio = Math.abs(options.particle.charge) / options.particle.mass;
      massSpectrometerRadius = (options.particle.mass * selectedVelocity) / (Math.abs(options.particle.charge) * bSpec);
    }
  }

  return deepFreeze({
    kind: 'velocity-selector',
    selectedVelocity,
    massSpectrometerRadius,
    chargeToMassRatio,
    netForce,
    isUndeflected,
  });
}

export function computeMagneticFlux(
  coil: CoilLoop,
  magneticFieldMagnitude: number,
  angleOverrideRad?: number,
): MagneticFluxResult {
  assertEntityKind(coil, 'coil-loop', 'computeMagneticFlux', 'coil');
  const B = validateFinite(magneticFieldMagnitude, 'computeMagneticFlux', 'magneticFieldMagnitude');
  const alpha = angleOverrideRad !== undefined
    ? validateFinite(angleOverrideRad, 'computeMagneticFlux', 'angleOverrideRad')
    : coil.angleRad;
  const fluxPerTurn = B * coil.area * Math.cos(alpha);
  const flux = coil.turns * fluxPerTurn;

  return deepFreeze({
    kind: 'magnetic-flux',
    flux,
    fluxPerTurn,
    angleRad: alpha,
  });
}

export function computeInducedEmf(
  coil: CoilLoop,
  options: {
    readonly initialB: number;
    readonly finalB: number;
    readonly deltaTime: number;
    readonly initialAngleRad?: number | undefined;
    readonly finalAngleRad?: number | undefined;
  },
): InducedEmfResult {
  assertEntityKind(coil, 'coil-loop', 'computeInducedEmf', 'coil');
  assertPlainObject(options, 'computeInducedEmf', 'options');
  rejectUnknownKeys(
    options as Record<string, unknown>,
    ['initialB', 'finalB', 'deltaTime', 'initialAngleRad', 'finalAngleRad'],
    'computeInducedEmf',
  );
  const b1 = validateFinite(options.initialB, 'computeInducedEmf', 'initialB');
  const b2 = validateFinite(options.finalB, 'computeInducedEmf', 'finalB');
  const dt = validatePositive(options.deltaTime, 'computeInducedEmf', 'deltaTime');
  const a1 = options.initialAngleRad ?? coil.angleRad;
  const a2 = options.finalAngleRad ?? coil.angleRad;

  const phi1 = computeMagneticFlux(coil, b1, a1).flux;
  const phi2 = computeMagneticFlux(coil, b2, a2).flux;
  const deltaFlux = phi2 - phi1;
  const emf = -deltaFlux / dt;
  const magnitude = Math.abs(emf);
  const inducedCurrent = coil.resistance !== undefined ? magnitude / coil.resistance : null;
  const transferredCharge = coil.resistance !== undefined ? Math.abs(deltaFlux) / coil.resistance : null;
  const lenzDirection: 'opposes-increase' | 'opposes-decrease' | 'none' =
    deltaFlux > 1e-18 ? 'opposes-increase' : deltaFlux < -1e-18 ? 'opposes-decrease' : 'none';

  return deepFreeze({
    kind: 'induced-emf',
    initialFlux: phi1,
    finalFlux: phi2,
    deltaFlux,
    emf,
    magnitude,
    inducedCurrent,
    transferredCharge,
    lenzDirection,
  });
}

export function solveSlidingRodOnRails(options: {
  readonly magneticField: number; // B (T)
  readonly rodLength: number; // l (m)
  readonly velocity: number; // v (m/s)
  readonly resistance: number; // R (Ohms)
  readonly angleRad?: number | undefined; // angle between v and B (default pi/2)
  readonly mass?: number | undefined; // kg
  readonly externalForce?: number | undefined; // pulling force F (N)
  readonly frictionCoeff?: number | undefined; // mu
  readonly slopeAngleRad?: number | undefined; // incline angle
  readonly sourceEmf?: number | undefined; // optional battery on rails opposing/aiding
}): SlidingRodResult {
  assertPlainObject(options, 'solveSlidingRodOnRails', 'options');
  rejectUnknownKeys(
    options as Record<string, unknown>,
    [
      'magneticField',
      'rodLength',
      'velocity',
      'resistance',
      'angleRad',
      'mass',
      'externalForce',
      'frictionCoeff',
      'slopeAngleRad',
      'sourceEmf',
    ],
    'solveSlidingRodOnRails',
  );
  const B = validateNonNegative(options.magneticField, 'solveSlidingRodOnRails', 'magneticField');
  const l = validatePositive(options.rodLength, 'solveSlidingRodOnRails', 'rodLength');
  const v = validateFinite(options.velocity, 'solveSlidingRodOnRails', 'velocity');
  const R = validatePositive(options.resistance, 'solveSlidingRodOnRails', 'resistance');
  const alpha = options.angleRad !== undefined
    ? validateFinite(options.angleRad, 'solveSlidingRodOnRails', 'angleRad')
    : Math.PI / 2;
  const m = options.mass !== undefined
    ? validatePositive(options.mass, 'solveSlidingRodOnRails', 'mass')
    : 1;
  const fExt = options.externalForce ?? 0;
  const mu = options.frictionCoeff !== undefined
    ? validateNonNegative(options.frictionCoeff, 'solveSlidingRodOnRails', 'frictionCoeff')
    : 0;
  const slope = options.slopeAngleRad ?? 0;
  const sourceEmf = options.sourceEmf ?? 0;

  const sinAlpha = Math.sin(alpha);
  const inducedEmf = B * l * v * sinAlpha;
  const inducedCurrent = (inducedEmf - sourceEmf) / R;
  const ampereBrakingForce = B * inducedCurrent * l * sinAlpha;
  const gravityAlongSlope = m * PHYSICAL_CONSTANTS.g * Math.sin(slope);
  const frictionForce = mu * m * PHYSICAL_CONSTANTS.g * Math.cos(slope);
  const drivingForce = fExt + gravityAlongSlope - frictionForce;
  const netForce = drivingForce - ampereBrakingForce;
  const netAcceleration = netForce / m;

  let terminalVelocity: number | null = null;
  const coeff = (B * B * l * l * sinAlpha * sinAlpha) / R;
  if (coeff > 1e-18) {
    // At terminal velocity: drivingForce = (B*l*sinA / R) * (B*l*v_t*sinA - sourceEmf)
    terminalVelocity = (drivingForce + (B * l * sinAlpha * sourceEmf) / R) / coeff;
  }

  return deepFreeze({
    kind: 'sliding-rod-rails',
    inducedEmf,
    inducedCurrent,
    ampereBrakingForce,
    netAcceleration,
    terminalVelocity,
    thermalPower: inducedCurrent * inducedCurrent * R,
  });
}

export function computeSelfInductance(options: {
  readonly inductance?: number | undefined;
  readonly turns?: number | undefined;
  readonly area?: number | undefined;
  readonly length?: number | undefined;
  readonly relativePermeability?: number | undefined;
  readonly current: number;
  readonly deltaCurrent?: number | undefined;
  readonly deltaTime?: number | undefined;
}): SelfInductanceResult {
  assertPlainObject(options, 'computeSelfInductance', 'options');
  rejectUnknownKeys(
    options as Record<string, unknown>,
    [
      'inductance',
      'turns',
      'area',
      'length',
      'relativePermeability',
      'current',
      'deltaCurrent',
      'deltaTime',
    ],
    'computeSelfInductance',
  );
  const I = validateFinite(options.current, 'computeSelfInductance', 'current');
  const muR = options.relativePermeability !== undefined
    ? validatePositive(options.relativePermeability, 'computeSelfInductance', 'relativePermeability')
    : 1;

  let L: number;
  let volume: number | null = null;
  if (options.inductance !== undefined) {
    L = validatePositive(options.inductance, 'computeSelfInductance', 'inductance');
  } else if (options.turns !== undefined && options.area !== undefined && options.length !== undefined) {
    const N = validatePositive(options.turns, 'computeSelfInductance', 'turns');
    const S = validatePositive(options.area, 'computeSelfInductance', 'area');
    const l = validatePositive(options.length, 'computeSelfInductance', 'length');
    L = (muR * PHYSICAL_CONSTANTS.mu0 * N * N * S) / l;
    volume = S * l;
  } else {
    throw new FastElectromagneticsError(
      'MISSING_FIELD',
      'computeSelfInductance',
      'Provide either "inductance" or solenoid geometry ("turns", "area", "length").',
    );
  }

  let selfInducedEmf = 0;
  if (options.deltaCurrent !== undefined && options.deltaTime !== undefined) {
    const dI = validateFinite(options.deltaCurrent, 'computeSelfInductance', 'deltaCurrent');
    const dt = validatePositive(options.deltaTime, 'computeSelfInductance', 'deltaTime');
    selfInducedEmf = -L * (dI / dt);
  }

  const magneticEnergy = 0.5 * L * I * I;
  const energyDensity = volume !== null && volume > 0 ? magneticEnergy / volume : null;

  return deepFreeze({
    kind: 'self-inductance',
    inductance: L,
    selfInducedEmf,
    magneticEnergy,
    energyDensity,
  });
}
