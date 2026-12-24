// ─── Core Primitive Contracts ───────────────────────────────────────────────

export type Identifier = string;

export type AngleUnit = 'rad' | 'deg';

export type Locale = 'vi' | 'en';

export type Vector2D = readonly [number, number];

export type Vector3D = readonly [number, number, number];

export interface BaseEntity<K extends string> {
  readonly kind: K;
  readonly id: Identifier;
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

export type Payload<K extends string, T extends Record<string, unknown>> = Readonly<
  { readonly kind: K } & T
>;

export interface MathValue {
  readonly value: number | null;
  readonly exact?: string | undefined;
  readonly display: string;
}

export interface BigRat {
  readonly num: bigint;
  readonly den: bigint;
}

export interface GlobalSetupOptions {
  readonly locale?: Locale | undefined;
  readonly theme?: ThemeId | undefined;
  readonly tolerance?: number | undefined;
  readonly seed?: number | null | undefined;
  readonly angleUnit?: AngleUnit | undefined;
  readonly precision?: number | undefined;
}

export interface ResolvedGlobalSetup {
  readonly locale: Locale;
  readonly theme: ThemeId;
  readonly tolerance: number;
  readonly seed: number | null;
  readonly angleUnit: AngleUnit;
  readonly precision: number;
}

export interface FastElectromagneticsContext {
  readonly kind: 'em-context';
  readonly locale: Locale;
  readonly theme: ThemeId;
  readonly tolerance: number;
  readonly seed: number | null;
  readonly angleUnit: AngleUnit;
  readonly precision: number;
  readonly mediumPermittivity: number;
  readonly mediumPermeability: number;
}

export interface ContextOptions extends GlobalSetupOptions {
  readonly mediumPermittivity?: number | undefined;
  readonly mediumPermeability?: number | undefined;
}

// ─── Errors ─────────────────────────────────────────────────────────────────

export type ErrorCode =
  | 'INVALID_OPTION'
  | 'INVALID_ID'
  | 'MISSING_FIELD'
  | 'NOT_FOUND'
  | 'DUPLICATE_ID'
  | 'WRONG_KIND'
  | 'INVALID_INPUT'
  | 'PARSE_ERROR'
  | 'COMPUTATION_FAILED'
  | 'LIMIT_EXCEEDED'
  | 'ABORTED'
  | 'IO_ERROR'
  | 'INVALID_SCENE'
  | 'SCHEMA_VERSION_UNSUPPORTED'
  | 'PACKAGE_ID_MISMATCH'
  | 'INVALID_CANVAS_TARGET'
  | 'UNSUPPORTED_LAYER'
  | 'RENDER_FAILED';

export type ErrorDetails = Readonly<Record<string, unknown>>;

// ─── Units & Constants ──────────────────────────────────────────────────────

export type PhysicalUnit =
  | 'C' | 'mC' | 'uC' | 'nC' | 'pC'
  | 'V/m' | 'kV/m' | 'N/C'
  | 'V' | 'mV' | 'kV'
  | 'F' | 'mF' | 'uF' | 'nF' | 'pF'
  | 'Ohm' | 'kOhm' | 'MOhm'
  | 'A' | 'mA' | 'uA'
  | 'T' | 'mT' | 'uT' | 'G'
  | 'Wb' | 'mWb' | 'uWb'
  | 'H' | 'mH' | 'uH'
  | 'Hz' | 'kHz' | 'MHz' | 'GHz'
  | 'm' | 'cm' | 'mm' | 'um' | 'nm';

export interface UnitConversionResult {
  readonly kind: 'unit-conversion';
  readonly input: number;
  readonly from: PhysicalUnit;
  readonly to: PhysicalUnit;
  readonly value: number;
  readonly quantity: string;
  readonly display: string;
}

// ─── Electromagnetics Entities ──────────────────────────────────────────────

export interface PointCharge extends BaseEntity<'point-charge'> {
  readonly q: number; // Coulombs
  readonly position: Vector2D; // meters
  readonly label?: string | undefined;
}

export interface ElectricDipole extends BaseEntity<'electric-dipole'> {
  readonly q: number; // magnitude in Coulombs
  readonly separation: number; // meters (distance between -q and +q)
  readonly center: Vector2D;
  readonly angleRad: number; // orientation from -q to +q
  readonly moment: number; // p = q * l (C·m)
  readonly positiveCharge: PointCharge;
  readonly negativeCharge: PointCharge;
}

export interface Capacitor extends BaseEntity<'capacitor'> {
  readonly capacitance: number; // Farads
  readonly voltage: number; // Volts
  readonly charge: number; // Coulombs
  readonly permittivity: number; // relative permittivity epsilon
  readonly area?: number | undefined; // m^2
  readonly distance?: number | undefined; // m
}

export interface Resistor extends BaseEntity<'resistor'> {
  readonly resistance: number; // Ohms
  readonly maxPower?: number | undefined; // Watts
}

export interface VoltageSource extends BaseEntity<'voltage-source'> {
  readonly emf: number; // Volts (E)
  readonly internalResistance: number; // Ohms (r)
  readonly isReceiver?: boolean | undefined; // true if back-EMF motor/electrolyzer
}

export type WireGeometry = 'straight' | 'circular-loop' | 'solenoid';

export interface CurrentWire extends BaseEntity<'current-wire'> {
  readonly geometry: WireGeometry;
  readonly current: number; // Amperes (+ out of page / CCW, - into page / CW)
  readonly position: Vector2D; // center/anchor in meters
  readonly radius?: number | undefined; // for circular-loop or solenoid
  readonly turns?: number | undefined; // N for circular-loop or solenoid
  readonly length?: number | undefined; // l for solenoid or wire segment
  readonly direction?: Vector3D | undefined; // unit direction for straight wire
}

export interface MagneticField extends BaseEntity<'magnetic-field'> {
  readonly vector: Vector3D; // [Bx, By, Bz] in Tesla
  readonly magnitude: number;
  readonly uniform: boolean;
}

export interface CoilLoop extends BaseEntity<'coil-loop'> {
  readonly turns: number; // N
  readonly area: number; // S in m^2
  readonly angleRad: number; // angle alpha between normal n and B
  readonly resistance?: number | undefined; // Ohms
}

export interface ChargedParticle extends BaseEntity<'charged-particle'> {
  readonly mass: number; // kg
  readonly charge: number; // C
  readonly position: Vector3D; // m
  readonly velocity: Vector3D; // m/s
}

export interface RlcCircuit extends BaseEntity<'rlc-circuit'> {
  readonly resistance: number; // R (Ohms)
  readonly inductance: number; // L (Henrys)
  readonly capacitance: number; // C (Farads)
  readonly voltageRms: number; // U (Volts)
  readonly frequency: number; // f (Hz)
  readonly initialPhaseRad: number; // phi_u (rad)
}

export interface Transformer extends BaseEntity<'transformer'> {
  readonly primaryTurns: number; // N1
  readonly secondaryTurns: number; // N2
  readonly primaryVoltage: number; // U1 (V)
  readonly efficiency: number; // 0 < eta <= 1
  readonly loadResistance?: number | undefined; // Ohms
}

export interface AcGenerator extends BaseEntity<'ac-generator'> {
  readonly phases: 1 | 3;
  readonly polePairs: number; // p
  readonly speedRps: number; // n (rev/s)
  readonly coilTurns: number; // N
  readonly magneticField: number; // B (T)
  readonly coilArea: number; // S (m^2)
  readonly connection?: 'star' | 'delta' | undefined;
}

export interface LcOscillator extends BaseEntity<'lc-oscillator'> {
  readonly inductance: number; // L (H)
  readonly capacitance: number; // C (F)
  readonly maxCharge: number; // Q0 (C)
  readonly resistance: number; // R (Ohms), 0 for ideal
  readonly initialPhaseRad: number;
}

export interface EmWave extends BaseEntity<'em-wave'> {
  readonly frequency: number; // Hz
  readonly electricAmplitude: number; // E0 (V/m)
  readonly refractiveIndex: number; // n >= 1
  readonly propagationAxis: 'x' | 'y' | 'z';
}

// ─── Compute Result Payloads ────────────────────────────────────────────────

export interface CoulombForceResult {
  readonly kind: 'coulomb-force';
  readonly targetId: Identifier;
  readonly force: Vector2D;
  readonly magnitude: number;
  readonly angleRad: number;
  readonly permittivity: number;
  readonly components: readonly {
    readonly sourceId: Identifier;
    readonly force: Vector2D;
    readonly magnitude: number;
    readonly distance: number;
    readonly interaction: 'attractive' | 'repulsive';
  }[];
  readonly display: MathValue;
}

export interface ChargeEquilibriumResult {
  readonly kind: 'charge-equilibrium';
  readonly position: Vector2D;
  readonly equilibriumCharge: number;
  readonly distanceFromFirst: number;
  readonly distanceFromSecond: number;
  readonly stability: 'unstable-electrostatic';
  readonly locationType: 'between' | 'outside-near-first' | 'outside-near-second';
}

export interface ChargedPendulumResult {
  readonly kind: 'charged-pendulum';
  readonly equilibriumAngleRad: number;
  readonly equilibriumAngleDeg: number;
  readonly tension: number;
  readonly effectiveGravity: number;
  readonly smallOscillationPeriod: number;
}

export interface ElectricFieldResult {
  readonly kind: 'electric-field';
  readonly point: Vector2D;
  readonly vector: Vector2D;
  readonly magnitude: number;
  readonly angleRad: number;
  readonly potential: number;
  readonly contributions: readonly {
    readonly chargeId: Identifier;
    readonly vector: Vector2D;
    readonly magnitude: number;
  }[];
  readonly display: MathValue;
}

export interface ZeroElectricFieldResult {
  readonly kind: 'zero-electric-field';
  readonly exists: boolean;
  readonly point: Vector2D | null;
  readonly distanceFromFirst: number | null;
  readonly residualFieldMagnitude: number | null;
  readonly reason: string;
}

export interface ElectricPotentialWorkResult {
  readonly kind: 'electric-potential-work';
  readonly potentialM: number;
  readonly potentialN: number;
  readonly voltageMN: number;
  readonly work: number;
  readonly potentialEnergyM: number;
  readonly potentialEnergyN: number;
  readonly deltaPotentialEnergy: number;
}

export interface ParticleElectricMotionResult {
  readonly kind: 'particle-electric-motion';
  readonly acceleration: Vector2D;
  readonly transitTime: number;
  readonly exitPosition: Vector2D;
  readonly exitVelocity: Vector2D;
  readonly exitSpeed: number;
  readonly deflectionAngleRad: number;
  readonly hitPlate: boolean;
  readonly trajectory: readonly Vector2D[];
}

export interface ParallelPlateCapacitorResult {
  readonly kind: 'parallel-plate-capacitor';
  readonly capacitance: number;
  readonly charge: number;
  readonly voltage: number;
  readonly electricField: number;
  readonly energy: number;
  readonly energyDensity: number;
}

export type CapacitorNetworkNode =
  | Capacitor
  | { readonly topology: 'series' | 'parallel'; readonly children: readonly CapacitorNetworkNode[] };

export interface CapacitorCombinationResult {
  readonly kind: 'capacitor-combination';
  readonly equivalentCapacitance: number;
  readonly appliedVoltage: number;
  readonly totalCharge: number;
  readonly totalEnergy: number;
  readonly branchStates: readonly {
    readonly id: Identifier;
    readonly capacitance: number;
    readonly voltage: number;
    readonly charge: number;
    readonly energy: number;
  }[];
}

export interface CapacitorRedistributionResult {
  readonly kind: 'capacitor-redistribution';
  readonly polarity: 'same' | 'opposite';
  readonly finalVoltage: number;
  readonly finalCharge1: number;
  readonly finalCharge2: number;
  readonly initialEnergy: number;
  readonly finalEnergy: number;
  readonly energyLoss: number;
}

export interface ClosedCircuitResult {
  readonly kind: 'closed-circuit-ohms-law';
  readonly current: number;
  readonly terminalVoltage: number;
  readonly internalVoltageDrop: number;
  readonly sourcePower: number;
  readonly externalPower: number;
  readonly internalLossPower: number;
  readonly efficiency: number;
  readonly maxExternalPower: number;
  readonly resistanceForMaxPower: number;
  readonly jouleHeat: number;
}

export interface CircuitBranchResult {
  readonly kind: 'circuit-branch-ohms-law';
  readonly current: number;
  readonly voltageAB: number;
  readonly totalResistance: number;
  readonly netEmf: number;
  readonly netBackEmf: number;
  readonly powerDissipated: number;
}

export interface SourceCombinationResult {
  readonly kind: 'source-combination';
  readonly topology: 'series' | 'parallel' | 'mixed';
  readonly equivalentEmf: number;
  readonly equivalentInternalResistance: number;
  readonly count: number;
}

export interface DcNetworkBranchInput {
  readonly id: Identifier;
  readonly fromNode: string;
  readonly toNode: string;
  readonly resistance: number;
  readonly emf?: number | undefined; // positive pushes current from fromNode to toNode
}

export interface DcNetworkResult {
  readonly kind: 'dc-network-solution';
  readonly referenceNode: string;
  readonly nodeVoltages: Readonly<Record<string, number>>;
  readonly branchResults: readonly {
    readonly id: Identifier;
    readonly fromNode: string;
    readonly toNode: string;
    readonly current: number; // positive from fromNode to toNode
    readonly voltageDrop: number;
    readonly power: number;
  }[];
  readonly totalPowerDelivered: number;
  readonly totalPowerDissipated: number;
}

export interface ElectrolysisResult {
  readonly kind: 'faraday-electrolysis';
  readonly massGrams: number;
  readonly massKg: number;
  readonly totalCharge: number;
  readonly molesDeposited: number;
  readonly electrochemicalEquivalent: number;
}

export interface WireMagneticFieldResult {
  readonly kind: 'wire-magnetic-field';
  readonly wireId: Identifier;
  readonly geometry: WireGeometry;
  readonly point: Vector2D;
  readonly vector: Vector3D;
  readonly magnitude: number;
  readonly directionLabel: 'out-of-page' | 'into-page' | 'in-plane' | 'zero';
}

export interface MagneticSuperpositionResult {
  readonly kind: 'magnetic-superposition';
  readonly point: Vector2D;
  readonly vector: Vector3D;
  readonly magnitude: number;
  readonly contributions: readonly WireMagneticFieldResult[];
}

export interface AmpereForceResult {
  readonly kind: 'ampere-force';
  readonly force: Vector3D;
  readonly magnitude: number;
  readonly angleRad: number;
}

export interface ParallelWiresForceResult {
  readonly kind: 'parallel-wires-force';
  readonly forcePerMeter: number;
  readonly totalForce: number;
  readonly interaction: 'attractive' | 'repulsive' | 'zero';
}

export interface MagneticTorqueResult {
  readonly kind: 'magnetic-torque';
  readonly torque: number;
  readonly magneticMoment: number;
  readonly potentialEnergy: number;
}

export interface LorentzMotionResult {
  readonly kind: 'lorentz-motion';
  readonly force: Vector3D;
  readonly forceMagnitude: number;
  readonly vParallel: number;
  readonly vPerpendicular: number;
  readonly orbitRadius: number | null;
  readonly cyclotronPeriod: number | null;
  readonly cyclotronFrequency: number | null;
  readonly helicalPitch: number | null;
  readonly trajectoryType: 'straight' | 'circular' | 'helical';
  readonly samplePoints: readonly Vector2D[];
}

export interface VelocitySelectorResult {
  readonly kind: 'velocity-selector';
  readonly selectedVelocity: number;
  readonly massSpectrometerRadius: number | null;
  readonly chargeToMassRatio: number | null;
  readonly netForce: number;
  readonly isUndeflected: boolean;
}

export interface MagneticFluxResult {
  readonly kind: 'magnetic-flux';
  readonly flux: number;
  readonly fluxPerTurn: number;
  readonly angleRad: number;
}

export interface InducedEmfResult {
  readonly kind: 'induced-emf';
  readonly initialFlux: number;
  readonly finalFlux: number;
  readonly deltaFlux: number;
  readonly emf: number;
  readonly magnitude: number;
  readonly inducedCurrent: number | null;
  readonly transferredCharge: number | null;
  readonly lenzDirection: 'opposes-increase' | 'opposes-decrease' | 'none';
}

export interface SlidingRodResult {
  readonly kind: 'sliding-rod-rails';
  readonly inducedEmf: number;
  readonly inducedCurrent: number;
  readonly ampereBrakingForce: number;
  readonly netAcceleration: number;
  readonly terminalVelocity: number | null;
  readonly thermalPower: number;
}

export interface SelfInductanceResult {
  readonly kind: 'self-inductance';
  readonly inductance: number;
  readonly selfInducedEmf: number;
  readonly magneticEnergy: number;
  readonly energyDensity: number | null;
}

export interface RlcSeriesResult {
  readonly kind: 'rlc-series-ac';
  readonly omega: number;
  readonly zL: number;
  readonly zC: number;
  readonly impedance: number;
  readonly phaseAngleRad: number;
  readonly phaseAngleDeg: number;
  readonly currentRms: number;
  readonly currentPeak: number;
  readonly voltagePeak: number;
  readonly uR: number;
  readonly uL: number;
  readonly uC: number;
  readonly activePower: number;
  readonly reactivePower: number;
  readonly apparentPower: number;
  readonly powerFactor: number;
  readonly resonanceFrequency: number;
  readonly qualityFactor: number;
  readonly isResonant: boolean;
  readonly regime: 'inductive' | 'capacitive' | 'resonant';
  readonly phasors: {
    readonly uR: Vector2D;
    readonly uL: Vector2D;
    readonly uC: Vector2D;
    readonly uLC: Vector2D;
    readonly uTotal: Vector2D;
  };
  readonly waveform: readonly {
    readonly t: number;
    readonly u: number;
    readonly i: number;
  }[];
}

export interface AcGeneratorResult {
  readonly kind: 'ac-generator-output';
  readonly phases: 1 | 3;
  readonly frequency: number;
  readonly angularFrequency: number;
  readonly period: number;
  readonly peakEmf: number;
  readonly rmsEmf: number;
  readonly lineVoltageRms: number;
  readonly phaseVoltageRms: number;
}

export interface TransformerResult {
  readonly kind: 'transformer-analysis';
  readonly turnsRatio: number;
  readonly mode: 'step-up' | 'step-down' | 'isolation';
  readonly secondaryVoltage: number;
  readonly secondaryCurrent: number | null;
  readonly primaryCurrent: number | null;
  readonly outputPower: number | null;
  readonly inputPower: number | null;
  readonly powerLoss: number | null;
  readonly efficiency: number;
}

export interface PowerTransmissionResult {
  readonly kind: 'power-transmission';
  readonly current: number;
  readonly powerLoss: number;
  readonly deliveredPower: number;
  readonly voltageDrop: number;
  readonly efficiency: number;
  readonly requiredVoltageBoostForTargetLoss: number | null;
}

export interface LcOscillatorResult {
  readonly kind: 'lc-oscillator-analysis';
  readonly angularFrequency: number;
  readonly period: number;
  readonly frequency: number;
  readonly maxCurrent: number;
  readonly maxVoltage: number;
  readonly totalEnergy: number;
  readonly dampingCoefficient: number;
  readonly dampedAngularFrequency: number | null;
  readonly regime: 'ideal' | 'underdamped' | 'critically-damped' | 'overdamped';
  readonly sampleSeries: readonly {
    readonly t: number;
    readonly q: number;
    readonly i: number;
    readonly electricEnergy: number;
    readonly magneticEnergy: number;
  }[];
}

export type EmSpectrumBand =
  | 'radio'
  | 'microwave'
  | 'infrared'
  | 'visible'
  | 'ultraviolet'
  | 'xray'
  | 'gamma';

export interface EmWaveResult {
  readonly kind: 'em-wave-analysis';
  readonly speed: number;
  readonly wavelength: number;
  readonly wavenumber: number;
  readonly angularFrequency: number;
  readonly period: number;
  readonly electricAmplitude: number;
  readonly magneticAmplitude: number;
  readonly averageIntensity: number;
  readonly radiationPressureAbsorbed: number;
  readonly band: EmSpectrumBand;
  readonly photonEnergyEv: number;
}

// ─── Themes ─────────────────────────────────────────────────────────────────

export type ThemeId =
  | 'sgk-vietnam'
  | 'nordic-textbook'
  | 'ams-classic'
  | 'swiss-editorial'
  | 'architect-sketch'
  | 'manuscript-parchment'
  | 'exam-universal'
  | 'blueprint-cad'
  | 'chalkboard-atelier'
  | 'cinema-dark'
  | 'obsidian-glass'
  | 'risograph-studio';

export interface ThemeMeta {
  readonly name: string;
  readonly mode: 'light' | 'dark';
  readonly printSafe: boolean;
  readonly colorblindSafe: boolean;
  readonly category: 'textbook' | 'editorial' | 'technical' | 'presentation';
}

export interface ThemeSlots {
  readonly canvas: string;
  readonly grid: string;
  readonly axis: string;
  readonly ink: string;
  readonly primary: string;
  readonly secondary: string;
  readonly accent: string;
  readonly highlight: string;
  readonly muted: string;
  readonly series: readonly string[];
}

export interface ThemeSpec {
  readonly id: ThemeId;
  readonly meta: ThemeMeta;
  readonly showBackground: boolean;
  readonly slots: ThemeSlots;
}

// ─── SceneIR & Drivers ──────────────────────────────────────────────────────

export interface Bounds {
  readonly x: readonly [number, number];
  readonly y: readonly [number, number];
}

export interface Padding {
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
  readonly left: number;
}

export interface Viewport {
  readonly width: number;
  readonly height: number;
  readonly bounds: Bounds;
  readonly padding: Padding;
}

export type PrimitiveRole =
  | 'ink'
  | 'primary'
  | 'secondary'
  | 'accent'
  | 'highlight'
  | 'muted'
  | 'axis'
  | 'grid';

export interface BasePrimitive {
  readonly id: Identifier;
  readonly stroke?: string | undefined;
  readonly fill?: string | undefined;
  readonly role?: PrimitiveRole | undefined;
  readonly width?: number | undefined;
  readonly opacity?: number | undefined;
  readonly dash?: readonly number[] | undefined;
}

export interface LinePrimitive extends BasePrimitive {
  readonly kind: 'line';
  readonly from: Vector2D;
  readonly to: Vector2D;
  readonly coordinateSpace?: 'world' | 'screen' | undefined;
}

export interface ArrowPrimitive extends BasePrimitive {
  readonly kind: 'arrow';
  readonly from: Vector2D;
  readonly to: Vector2D;
  readonly headSize?: number | undefined;
  readonly coordinateSpace?: 'world' | 'screen' | undefined;
}

export interface PolylinePrimitive extends BasePrimitive {
  readonly kind: 'polyline';
  readonly points: readonly Vector2D[];
  readonly closed?: boolean | undefined;
  readonly coordinateSpace?: 'world' | 'screen' | undefined;
}

export interface PolygonPrimitive extends BasePrimitive {
  readonly kind: 'polygon';
  readonly points: readonly Vector2D[];
  readonly coordinateSpace?: 'world' | 'screen' | undefined;
}

export interface CirclePrimitive extends BasePrimitive {
  readonly kind: 'circle';
  readonly center: Vector2D;
  readonly radius: number;
  readonly radiusSpace?: 'world' | 'screen' | undefined;
  readonly coordinateSpace?: 'world' | 'screen' | undefined;
}

export interface ArcPrimitive extends BasePrimitive {
  readonly kind: 'arc';
  readonly center: Vector2D;
  readonly radius: number;
  readonly startAngle: number;
  readonly endAngle: number;
  readonly radiusSpace?: 'world' | 'screen' | undefined;
  readonly coordinateSpace?: 'world' | 'screen' | undefined;
}

export interface RectPrimitive extends BasePrimitive {
  readonly kind: 'rect';
  readonly at: Vector2D;
  readonly rectWidth: number;
  readonly rectHeight: number;
  readonly rx?: number | undefined;
  readonly coordinateSpace?: 'world' | 'screen' | undefined;
}

export interface TextPrimitive extends BasePrimitive {
  readonly kind: 'text';
  readonly at: Vector2D;
  readonly text: string;
  readonly latex?: string | undefined;
  readonly fontSize?: number | undefined;
  readonly align?: 'start' | 'middle' | 'end' | undefined;
  readonly baseline?: 'alphabetic' | 'middle' | 'hanging' | undefined;
  readonly fontWeight?: 'normal' | 'medium' | 'semibold' | 'bold' | undefined;
  readonly coordinateSpace?: 'world' | 'screen' | undefined;
}

export type EmSymbolType =
  | 'b-into'      // ⊗ magnetic field into page
  | 'b-out'       // ⊙ magnetic field out of page
  | 'charge-plus' // ⊕ positive charge badge
  | 'charge-minus'// ⊖ negative charge badge
  | 'resistor'
  | 'capacitor'
  | 'inductor'
  | 'dc-source'
  | 'ac-source'
  | 'ground';

export interface SymbolPrimitive extends BasePrimitive {
  readonly kind: 'symbol';
  readonly symbol: EmSymbolType;
  readonly at: Vector2D;
  readonly size: number;
  readonly angleRad?: number | undefined;
  readonly coordinateSpace?: 'world' | 'screen' | undefined;
}

export type ScenePrimitive =
  | LinePrimitive
  | ArrowPrimitive
  | PolylinePrimitive
  | PolygonPrimitive
  | CirclePrimitive
  | ArcPrimitive
  | RectPrimitive
  | TextPrimitive
  | SymbolPrimitive;

export interface SceneLayer extends SceneLayerBase {
  readonly kind: 'primitives' | 'latex-labels';
  readonly id: Identifier;
  readonly label?: string | undefined;
  readonly primitives: readonly ScenePrimitive[];
  readonly labels?: readonly LatexLabel[] | undefined;
}

export type PackageId = 'fastelectromagnetics';
export interface SceneViewport { readonly x: readonly [number, number]; readonly y: readonly [number, number]; readonly padding: readonly [number, number, number, number] }
export type SceneMetadataValue = string | number | boolean | null | readonly SceneMetadataValue[] | { readonly [key: string]: SceneMetadataValue };
export interface SceneLayerBase { readonly id: string; readonly kind: string; readonly visible: boolean }

export interface LatexLabel {
  readonly id: Identifier;
  readonly layerId: Identifier;
  readonly text: string;
  readonly latex: string;
  readonly at: Vector2D;
  readonly screenPoint: Vector2D;
}

export interface SceneIR {
  readonly kind: 'scene-ir';
  readonly schemaVersion: 1;
  readonly packageId: PackageId;
  readonly width: number;
  readonly height: number;
  readonly themeId: string;
  readonly viewport: SceneViewport;
  readonly layers: readonly SceneLayer[];
  readonly title: string | null;
  readonly metadata: Readonly<Record<string, SceneMetadataValue>>;
}

export interface SceneBuilderOptions {
  readonly width?: number | undefined;
  readonly height?: number | undefined;
  readonly theme?: ThemeId | undefined;
  readonly bounds?: Bounds | undefined;
  readonly padding?: Partial<Padding> | undefined;
  readonly grid?: boolean | undefined;
  readonly showAxes?: boolean | undefined;
  readonly xLabel?: string | undefined;
  readonly yLabel?: string | undefined;
  readonly title?: string | undefined;
}

export interface HitTestResult {
  readonly hit: boolean;
  readonly layerId: Identifier | null;
  readonly primitiveId: Identifier | null;
  readonly primitiveKind: ScenePrimitive['kind'] | null;
  readonly distancePx: number | null;
}

export interface RenderOptions {
  readonly themeId?: string | undefined;
  readonly background?: string | null | undefined;
  readonly scale?: number | undefined;
}

export interface SvgRenderOptions extends RenderOptions {
  readonly title?: string | null | undefined;
  readonly description?: string | null | undefined;
}

export interface CanvasRenderOptions extends RenderOptions {
  readonly clear?: boolean | undefined;
}

export interface CanvasRenderSummary { readonly width: number; readonly height: number; readonly drawCalls: number; readonly layersRendered: number }

/**
 * Pure structural subset of HTML CanvasRenderingContext2D so ./canvas stays 100% DOM-independent.
 */
export interface Canvas2DContextLike {
  fillStyle: string;
  strokeStyle: string;
  lineWidth: number;
  globalAlpha: number;
  font: string;
  textAlign: 'left' | 'right' | 'center' | 'start' | 'end';
  textBaseline: 'top' | 'hanging' | 'middle' | 'alphabetic' | 'ideographic' | 'bottom';
  lineCap: 'butt' | 'round' | 'square';
  lineJoin: 'bevel' | 'round' | 'miter';
  save(): void;
  restore(): void;
  scale(x: number, y: number): void;
  translate(x: number, y: number): void;
  rotate(angle: number): void;
  clearRect(x: number, y: number, w: number, h: number): void;
  fillRect(x: number, y: number, w: number, h: number): void;
  strokeRect(x: number, y: number, w: number, h: number): void;
  beginPath(): void;
  closePath(): void;
  moveTo(x: number, y: number): void;
  lineTo(x: number, y: number): void;
  arc(x: number, y: number, r: number, startAngle: number, endAngle: number, counterclockwise?: boolean): void;
  stroke(): void;
  fill(): void;
  setLineDash(segments: number[]): void;
  fillText(text: string, x: number, y: number): void;
}

// ─── Serialization & Tables ─────────────────────────────────────────────────

export interface TableColumn {
  readonly key: string;
  readonly label: string;
  readonly unit?: string | undefined;
  readonly align?: 'left' | 'right' | 'center' | undefined;
}

export interface TableData {
  readonly kind: 'table';
  readonly title?: string | undefined;
  readonly columns: readonly TableColumn[];
  readonly rows: readonly Readonly<Record<string, string | number | boolean | null>>[];
}

export interface SerializedEnvelope<T = unknown> {
  readonly schemaVersion: '2.0';
  readonly package: 'fastelectromagnetics';
  readonly data: T;
}

/** Canvas element or equivalent host providing a 2D context. */
export interface CanvasLike {
  readonly width: number;
  readonly height: number;
  getContext(contextId: '2d'): Canvas2DContextLike | null;
}
