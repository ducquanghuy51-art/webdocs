import { FastElectromagneticsError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import {
  assertPlainObject,
  rejectUnknownKeys,
  validateFinite,
  validateIdentifier,
  validateNonNegative,
  validatePositive,
  validateRange,
  validateVector2,
  validateVector3,
} from '../internal/validation/index.js';
import type {
  AcGenerator,
  Capacitor,
  ChargedParticle,
  CoilLoop,
  CurrentWire,
  ElectricDipole,
  EmWave,
  Identifier,
  LcOscillator,
  MagneticField,
  PointCharge,
  Resistor,
  RlcCircuit,
  Transformer,
  Vector2D,
  Vector3D,
  VoltageSource,
  WireGeometry,
} from '../types/index.js';
import { PHYSICAL_CONSTANTS } from './constants.js';

export function createPointCharge(
  id: Identifier,
  q: number,
  position: Vector2D,
  options?: { readonly label?: string | undefined; readonly meta?: Readonly<Record<string, unknown>> | undefined },
): PointCharge {
  const validId = validateIdentifier(id, 'createPointCharge', 'id');
  const charge = validateFinite(q, 'createPointCharge', 'q');
  const pos = validateVector2(position, 'createPointCharge', 'position');

  if (options !== undefined) {
    assertPlainObject(options, 'createPointCharge', 'options');
    rejectUnknownKeys(options as Record<string, unknown>, ['label', 'meta'], 'createPointCharge');
  }

  return deepFreeze({
    kind: 'point-charge',
    id: validId,
    q: charge,
    position: pos,
    label: options?.label,
    meta: options?.meta,
  });
}

export function createElectricDipole(
  id: Identifier,
  options: {
    readonly q: number;
    readonly separation: number;
    readonly center?: Vector2D | undefined;
    readonly angleRad?: number | undefined;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
  },
): ElectricDipole {
  const validId = validateIdentifier(id, 'createElectricDipole', 'id');
  assertPlainObject(options, 'createElectricDipole', 'options');
  rejectUnknownKeys(
    options as Record<string, unknown>,
    ['q', 'separation', 'center', 'angleRad', 'meta'],
    'createElectricDipole',
  );

  const q = validatePositive(options.q, 'createElectricDipole', 'q');
  const separation = validatePositive(options.separation, 'createElectricDipole', 'separation');
  const center = options.center !== undefined
    ? validateVector2(options.center, 'createElectricDipole', 'center')
    : ([0, 0] as const);
  const angleRad = options.angleRad !== undefined
    ? validateFinite(options.angleRad, 'createElectricDipole', 'angleRad')
    : 0;

  const half = separation / 2;
  const dx = half * Math.cos(angleRad);
  const dy = half * Math.sin(angleRad);

  const positiveCharge = createPointCharge(`${validId}_pos`, q, [center[0] + dx, center[1] + dy], { label: '+q' });
  const negativeCharge = createPointCharge(`${validId}_neg`, -q, [center[0] - dx, center[1] - dy], { label: '-q' });

  return deepFreeze({
    kind: 'electric-dipole',
    id: validId,
    q,
    separation,
    center,
    angleRad,
    moment: q * separation,
    positiveCharge,
    negativeCharge,
    meta: options.meta,
  });
}

export function createCapacitor(
  id: Identifier,
  options: {
    readonly capacitance?: number | undefined;
    readonly voltage?: number | undefined;
    readonly charge?: number | undefined;
    readonly permittivity?: number | undefined;
    readonly area?: number | undefined;
    readonly distance?: number | undefined;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
  },
): Capacitor {
  const validId = validateIdentifier(id, 'createCapacitor', 'id');
  assertPlainObject(options, 'createCapacitor', 'options');
  rejectUnknownKeys(
    options as Record<string, unknown>,
    ['capacitance', 'voltage', 'charge', 'permittivity', 'area', 'distance', 'meta'],
    'createCapacitor',
  );

  const permittivity = options.permittivity !== undefined
    ? validatePositive(options.permittivity, 'createCapacitor', 'permittivity')
    : 1;

  let capacitance: number;
  if (options.capacitance !== undefined) {
    capacitance = validatePositive(options.capacitance, 'createCapacitor', 'capacitance');
  } else if (options.area !== undefined && options.distance !== undefined) {
    const area = validatePositive(options.area, 'createCapacitor', 'area');
    const distance = validatePositive(options.distance, 'createCapacitor', 'distance');
    capacitance = (permittivity * PHYSICAL_CONSTANTS.epsilon0 * area) / distance;
  } else {
    throw new FastElectromagneticsError(
      'MISSING_FIELD',
      'createCapacitor',
      'Provide either "capacitance" or both "area" and "distance".',
    );
  }

  let voltage = 0;
  let charge = 0;
  if (options.voltage !== undefined && options.charge !== undefined) {
    voltage = validateFinite(options.voltage, 'createCapacitor', 'voltage');
    charge = validateFinite(options.charge, 'createCapacitor', 'charge');
  } else if (options.voltage !== undefined) {
    voltage = validateFinite(options.voltage, 'createCapacitor', 'voltage');
    charge = capacitance * voltage;
  } else if (options.charge !== undefined) {
    charge = validateFinite(options.charge, 'createCapacitor', 'charge');
    voltage = charge / capacitance;
  }

  return deepFreeze({
    kind: 'capacitor',
    id: validId,
    capacitance,
    voltage,
    charge,
    permittivity,
    area: options.area,
    distance: options.distance,
    meta: options.meta,
  });
}

export function createResistor(
  id: Identifier,
  resistance: number,
  options?: { readonly maxPower?: number | undefined; readonly meta?: Readonly<Record<string, unknown>> | undefined },
): Resistor {
  const validId = validateIdentifier(id, 'createResistor', 'id');
  const r = validatePositive(resistance, 'createResistor', 'resistance');
  if (options !== undefined) {
    assertPlainObject(options, 'createResistor', 'options');
    rejectUnknownKeys(options as Record<string, unknown>, ['maxPower', 'meta'], 'createResistor');
    if (options.maxPower !== undefined) {
      validatePositive(options.maxPower, 'createResistor', 'maxPower');
    }
  }
  return deepFreeze({
    kind: 'resistor',
    id: validId,
    resistance: r,
    maxPower: options?.maxPower,
    meta: options?.meta,
  });
}

export function createVoltageSource(
  id: Identifier,
  emf: number,
  internalResistance: number,
  options?: { readonly isReceiver?: boolean | undefined; readonly meta?: Readonly<Record<string, unknown>> | undefined },
): VoltageSource {
  const validId = validateIdentifier(id, 'createVoltageSource', 'id');
  const e = validateFinite(emf, 'createVoltageSource', 'emf');
  const r = validateNonNegative(internalResistance, 'createVoltageSource', 'internalResistance');
  if (options !== undefined) {
    assertPlainObject(options, 'createVoltageSource', 'options');
    rejectUnknownKeys(options as Record<string, unknown>, ['isReceiver', 'meta'], 'createVoltageSource');
  }
  return deepFreeze({
    kind: 'voltage-source',
    id: validId,
    emf: e,
    internalResistance: r,
    isReceiver: options?.isReceiver ?? false,
    meta: options?.meta,
  });
}

export function createCurrentWire(
  id: Identifier,
  options: {
    readonly geometry: WireGeometry;
    readonly current: number;
    readonly position?: Vector2D | undefined;
    readonly radius?: number | undefined;
    readonly turns?: number | undefined;
    readonly length?: number | undefined;
    readonly direction?: Vector3D | undefined;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
  },
): CurrentWire {
  const validId = validateIdentifier(id, 'createCurrentWire', 'id');
  assertPlainObject(options, 'createCurrentWire', 'options');
  rejectUnknownKeys(
    options as Record<string, unknown>,
    ['geometry', 'current', 'position', 'radius', 'turns', 'length', 'direction', 'meta'],
    'createCurrentWire',
  );

  if (
    options.geometry !== 'straight' &&
    options.geometry !== 'circular-loop' &&
    options.geometry !== 'solenoid'
  ) {
    throw new FastElectromagneticsError(
      'INVALID_OPTION',
      'createCurrentWire',
      `Invalid wire geometry "${String(options.geometry)}".`,
    );
  }

  const current = validateFinite(options.current, 'createCurrentWire', 'current');
  const position = options.position !== undefined
    ? validateVector2(options.position, 'createCurrentWire', 'position')
    : ([0, 0] as const);

  let radius: number | undefined;
  if (options.radius !== undefined) {
    radius = validatePositive(options.radius, 'createCurrentWire', 'radius');
  } else if (options.geometry === 'circular-loop') {
    throw new FastElectromagneticsError('MISSING_FIELD', 'createCurrentWire', '"radius" is required for circular-loop.');
  }

  let turns: number | undefined;
  if (options.turns !== undefined) {
    turns = validatePositive(options.turns, 'createCurrentWire', 'turns');
  } else if (options.geometry === 'solenoid') {
    throw new FastElectromagneticsError('MISSING_FIELD', 'createCurrentWire', '"turns" is required for solenoid.');
  }

  let length: number | undefined;
  if (options.length !== undefined) {
    length = validatePositive(options.length, 'createCurrentWire', 'length');
  } else if (options.geometry === 'solenoid') {
    throw new FastElectromagneticsError('MISSING_FIELD', 'createCurrentWire', '"length" is required for solenoid.');
  }

  let direction: Vector3D | undefined;
  if (options.direction !== undefined) {
    const rawDir = validateVector3(options.direction, 'createCurrentWire', 'direction');
    const norm = Math.hypot(rawDir[0], rawDir[1], rawDir[2]);
    if (norm === 0) {
      throw new FastElectromagneticsError('INVALID_INPUT', 'createCurrentWire', 'Direction vector cannot be zero.');
    }
    direction = [rawDir[0] / norm, rawDir[1] / norm, rawDir[2] / norm] as const;
  }

  return deepFreeze({
    kind: 'current-wire',
    id: validId,
    geometry: options.geometry,
    current,
    position,
    radius,
    turns: turns ?? (options.geometry === 'circular-loop' ? 1 : undefined),
    length,
    direction,
    meta: options.meta,
  });
}

export function createMagneticField(
  id: Identifier,
  vector: Vector3D,
  options?: { readonly uniform?: boolean | undefined; readonly meta?: Readonly<Record<string, unknown>> | undefined },
): MagneticField {
  const validId = validateIdentifier(id, 'createMagneticField', 'id');
  const vec = validateVector3(vector, 'createMagneticField', 'vector');
  if (options !== undefined) {
    assertPlainObject(options, 'createMagneticField', 'options');
    rejectUnknownKeys(options as Record<string, unknown>, ['uniform', 'meta'], 'createMagneticField');
  }
  const magnitude = Math.hypot(vec[0], vec[1], vec[2]);
  return deepFreeze({
    kind: 'magnetic-field',
    id: validId,
    vector: vec,
    magnitude,
    uniform: options?.uniform ?? true,
    meta: options?.meta,
  });
}

export function createCoilLoop(
  id: Identifier,
  options: {
    readonly turns: number;
    readonly area: number;
    readonly angleRad?: number | undefined;
    readonly resistance?: number | undefined;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
  },
): CoilLoop {
  const validId = validateIdentifier(id, 'createCoilLoop', 'id');
  assertPlainObject(options, 'createCoilLoop', 'options');
  rejectUnknownKeys(
    options as Record<string, unknown>,
    ['turns', 'area', 'angleRad', 'resistance', 'meta'],
    'createCoilLoop',
  );
  const turns = validatePositive(options.turns, 'createCoilLoop', 'turns');
  const area = validatePositive(options.area, 'createCoilLoop', 'area');
  const angleRad = options.angleRad !== undefined
    ? validateFinite(options.angleRad, 'createCoilLoop', 'angleRad')
    : 0;
  const resistance = options.resistance !== undefined
    ? validatePositive(options.resistance, 'createCoilLoop', 'resistance')
    : undefined;

  return deepFreeze({
    kind: 'coil-loop',
    id: validId,
    turns,
    area,
    angleRad,
    resistance,
    meta: options.meta,
  });
}

export function createChargedParticle(
  id: Identifier,
  options: {
    readonly mass: number;
    readonly charge: number;
    readonly position?: Vector3D | undefined;
    readonly velocity: Vector3D;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
  },
): ChargedParticle {
  const validId = validateIdentifier(id, 'createChargedParticle', 'id');
  assertPlainObject(options, 'createChargedParticle', 'options');
  rejectUnknownKeys(
    options as Record<string, unknown>,
    ['mass', 'charge', 'position', 'velocity', 'meta'],
    'createChargedParticle',
  );
  const mass = validatePositive(options.mass, 'createChargedParticle', 'mass');
  const charge = validateFinite(options.charge, 'createChargedParticle', 'charge');
  const position = options.position !== undefined
    ? validateVector3(options.position, 'createChargedParticle', 'position')
    : ([0, 0, 0] as const);
  const velocity = validateVector3(options.velocity, 'createChargedParticle', 'velocity');

  return deepFreeze({
    kind: 'charged-particle',
    id: validId,
    mass,
    charge,
    position,
    velocity,
    meta: options.meta,
  });
}

export function createRlcCircuit(
  id: Identifier,
  options: {
    readonly resistance: number;
    readonly inductance: number;
    readonly capacitance: number;
    readonly voltageRms: number;
    readonly frequency: number;
    readonly initialPhaseRad?: number | undefined;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
  },
): RlcCircuit {
  const validId = validateIdentifier(id, 'createRlcCircuit', 'id');
  assertPlainObject(options, 'createRlcCircuit', 'options');
  rejectUnknownKeys(
    options as Record<string, unknown>,
    ['resistance', 'inductance', 'capacitance', 'voltageRms', 'frequency', 'initialPhaseRad', 'meta'],
    'createRlcCircuit',
  );
  const resistance = validateNonNegative(options.resistance, 'createRlcCircuit', 'resistance');
  const inductance = validateNonNegative(options.inductance, 'createRlcCircuit', 'inductance');
  const capacitance = validatePositive(options.capacitance, 'createRlcCircuit', 'capacitance');
  const voltageRms = validatePositive(options.voltageRms, 'createRlcCircuit', 'voltageRms');
  const frequency = validatePositive(options.frequency, 'createRlcCircuit', 'frequency');
  const initialPhaseRad = options.initialPhaseRad !== undefined
    ? validateFinite(options.initialPhaseRad, 'createRlcCircuit', 'initialPhaseRad')
    : 0;

  return deepFreeze({
    kind: 'rlc-circuit',
    id: validId,
    resistance,
    inductance,
    capacitance,
    voltageRms,
    frequency,
    initialPhaseRad,
    meta: options.meta,
  });
}

export function createTransformer(
  id: Identifier,
  options: {
    readonly primaryTurns: number;
    readonly secondaryTurns: number;
    readonly primaryVoltage: number;
    readonly efficiency?: number | undefined;
    readonly loadResistance?: number | undefined;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
  },
): Transformer {
  const validId = validateIdentifier(id, 'createTransformer', 'id');
  assertPlainObject(options, 'createTransformer', 'options');
  rejectUnknownKeys(
    options as Record<string, unknown>,
    ['primaryTurns', 'secondaryTurns', 'primaryVoltage', 'efficiency', 'loadResistance', 'meta'],
    'createTransformer',
  );
  const primaryTurns = validatePositive(options.primaryTurns, 'createTransformer', 'primaryTurns');
  const secondaryTurns = validatePositive(options.secondaryTurns, 'createTransformer', 'secondaryTurns');
  const primaryVoltage = validatePositive(options.primaryVoltage, 'createTransformer', 'primaryVoltage');
  const efficiency = options.efficiency !== undefined
    ? validateRange(options.efficiency, 0.01, 1, 'createTransformer', 'efficiency')
    : 1;
  const loadResistance = options.loadResistance !== undefined
    ? validatePositive(options.loadResistance, 'createTransformer', 'loadResistance')
    : undefined;

  return deepFreeze({
    kind: 'transformer',
    id: validId,
    primaryTurns,
    secondaryTurns,
    primaryVoltage,
    efficiency,
    loadResistance,
    meta: options.meta,
  });
}

export function createAcGenerator(
  id: Identifier,
  options: {
    readonly phases?: 1 | 3 | undefined;
    readonly polePairs: number;
    readonly speedRps: number;
    readonly coilTurns: number;
    readonly magneticField: number;
    readonly coilArea: number;
    readonly connection?: 'star' | 'delta' | undefined;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
  },
): AcGenerator {
  const validId = validateIdentifier(id, 'createAcGenerator', 'id');
  assertPlainObject(options, 'createAcGenerator', 'options');
  rejectUnknownKeys(
    options as Record<string, unknown>,
    ['phases', 'polePairs', 'speedRps', 'coilTurns', 'magneticField', 'coilArea', 'connection', 'meta'],
    'createAcGenerator',
  );
  const phases = options.phases ?? 1;
  if (phases !== 1 && phases !== 3) {
    throw new FastElectromagneticsError('INVALID_OPTION', 'createAcGenerator', 'phases must be 1 or 3.');
  }
  const polePairs = validatePositive(options.polePairs, 'createAcGenerator', 'polePairs');
  const speedRps = validatePositive(options.speedRps, 'createAcGenerator', 'speedRps');
  const coilTurns = validatePositive(options.coilTurns, 'createAcGenerator', 'coilTurns');
  const magneticField = validatePositive(options.magneticField, 'createAcGenerator', 'magneticField');
  const coilArea = validatePositive(options.coilArea, 'createAcGenerator', 'coilArea');

  return deepFreeze({
    kind: 'ac-generator',
    id: validId,
    phases,
    polePairs,
    speedRps,
    coilTurns,
    magneticField,
    coilArea,
    connection: options.connection ?? (phases === 3 ? 'star' : undefined),
    meta: options.meta,
  });
}

export function createLcOscillator(
  id: Identifier,
  options: {
    readonly inductance: number;
    readonly capacitance: number;
    readonly maxCharge: number;
    readonly resistance?: number | undefined;
    readonly initialPhaseRad?: number | undefined;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
  },
): LcOscillator {
  const validId = validateIdentifier(id, 'createLcOscillator', 'id');
  assertPlainObject(options, 'createLcOscillator', 'options');
  rejectUnknownKeys(
    options as Record<string, unknown>,
    ['inductance', 'capacitance', 'maxCharge', 'resistance', 'initialPhaseRad', 'meta'],
    'createLcOscillator',
  );
  const inductance = validatePositive(options.inductance, 'createLcOscillator', 'inductance');
  const capacitance = validatePositive(options.capacitance, 'createLcOscillator', 'capacitance');
  const maxCharge = validatePositive(options.maxCharge, 'createLcOscillator', 'maxCharge');
  const resistance = options.resistance !== undefined
    ? validateNonNegative(options.resistance, 'createLcOscillator', 'resistance')
    : 0;
  const initialPhaseRad = options.initialPhaseRad !== undefined
    ? validateFinite(options.initialPhaseRad, 'createLcOscillator', 'initialPhaseRad')
    : 0;

  return deepFreeze({
    kind: 'lc-oscillator',
    id: validId,
    inductance,
    capacitance,
    maxCharge,
    resistance,
    initialPhaseRad,
    meta: options.meta,
  });
}

export function createEmWave(
  id: Identifier,
  options: {
    readonly frequency: number;
    readonly electricAmplitude: number;
    readonly refractiveIndex?: number | undefined;
    readonly propagationAxis?: 'x' | 'y' | 'z' | undefined;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
  },
): EmWave {
  const validId = validateIdentifier(id, 'createEmWave', 'id');
  assertPlainObject(options, 'createEmWave', 'options');
  rejectUnknownKeys(
    options as Record<string, unknown>,
    ['frequency', 'electricAmplitude', 'refractiveIndex', 'propagationAxis', 'meta'],
    'createEmWave',
  );
  const frequency = validatePositive(options.frequency, 'createEmWave', 'frequency');
  const electricAmplitude = validatePositive(options.electricAmplitude, 'createEmWave', 'electricAmplitude');
  const refractiveIndex = options.refractiveIndex !== undefined
    ? validateRange(options.refractiveIndex, 1, 100, 'createEmWave', 'refractiveIndex')
    : 1;
  const propagationAxis = options.propagationAxis ?? 'x';
  if (propagationAxis !== 'x' && propagationAxis !== 'y' && propagationAxis !== 'z') {
    throw new FastElectromagneticsError('INVALID_OPTION', 'createEmWave', 'propagationAxis must be "x", "y", or "z".');
  }

  return deepFreeze({
    kind: 'em-wave',
    id: validId,
    frequency,
    electricAmplitude,
    refractiveIndex,
    propagationAxis,
    meta: options.meta,
  });
}
