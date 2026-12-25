/**
 * fastnuclearquantum/types
 * Hợp đồng kiểu dữ liệu thuần cho Vật lý Lượng tử & Vật lý Hạt nhân.
 */

export type Identifier = string;
export type AngleUnit = 'rad' | 'deg';

export interface BaseEntity<K extends string = string> {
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
  readonly unit?: string | undefined;
}

export interface BigRat {
  readonly num: bigint;
  readonly den: bigint;
}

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

export interface ErrorDetails {
  readonly field?: string | undefined;
  readonly expected?: string | undefined;
  readonly received?: unknown;
  readonly cause?: unknown;
  readonly [key: string]: unknown;
}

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

export type ThemeMode = 'light' | 'dark';
export type ThemeCategory = 'textbook' | 'editorial' | 'technical' | 'cinema';

export interface ThemeMeta {
  readonly name: string;
  readonly mode: ThemeMode;
  readonly printSafe: boolean;
  readonly colorblindSafe: boolean;
  readonly category: ThemeCategory;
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

export interface GlobalSetupOptions {
  readonly locale?: 'vi' | 'en' | undefined;
  readonly theme?: ThemeId | undefined;
  readonly tolerance?: number | undefined;
  readonly seed?: number | null | undefined;
  readonly angleUnit?: AngleUnit | undefined;
  readonly precision?: number | undefined;
}

export interface ResolvedGlobalSetup {
  readonly locale: 'vi' | 'en';
  readonly theme: ThemeId;
  readonly tolerance: number;
  readonly seed: number | null;
  readonly angleUnit: AngleUnit;
  readonly precision: number;
}

export type FastNuclearQuantumContextOptions = GlobalSetupOptions;

export interface FastNuclearQuantumContext {
  readonly kind: 'context';
  readonly locale: 'vi' | 'en';
  readonly theme: ThemeId;
  readonly tolerance: number;
  readonly seed: number | null;
  readonly angleUnit: AngleUnit;
  readonly precision: number;
}

// ============================================================================
// Units & Physical Constants
// ============================================================================

export type EnergyUnit = 'eV' | 'keV' | 'MeV' | 'GeV' | 'J';
export type LengthUnit = 'fm' | 'A' | 'nm' | 'um' | 'm';
export type ActivityUnit = 'Bq' | 'kBq' | 'MBq' | 'GBq' | 'Ci' | 'mCi' | 'uCi';
export type TimeUnit = 's' | 'min' | 'h' | 'day' | 'year';
export type MassUnit = 'kg' | 'u' | 'MeV_c2';

export type SpectralRegion =
  | 'gamma'
  | 'x-ray'
  | 'ultraviolet'
  | 'visible'
  | 'infrared'
  | 'microwave'
  | 'radio';

export type SpectralSeriesName = 'Lyman' | 'Balmer' | 'Paschen' | 'Brackett' | 'Pfund';

export interface PhysicsConstantsSpec {
  readonly h: number;
  readonly hbar: number;
  readonly c: number;
  readonly e: number;
  readonly m_e: number;
  readonly m_p: number;
  readonly m_n: number;
  readonly m_p_u: number;
  readonly m_n_u: number;
  readonly m_e_u: number;
  readonly u: number;
  readonly u_MeV: number;
  readonly N_A: number;
  readonly R_H: number;
  readonly r_0: number;
  readonly R_0_nuclear: number;
  readonly E_0_H_eV: number;
  readonly hc_eV_nm: number;
  readonly Ci_Bq: number;
  readonly year_s: number;
  readonly day_s: number;
}

// ============================================================================
// Domain Entities (Immutable BaseEntity)
// ============================================================================

export interface PhotonInput {
  readonly wavelengthM?: number | undefined;
  readonly wavelengthNm?: number | undefined;
  readonly frequencyHz?: number | undefined;
  readonly energyEv?: number | undefined;
  readonly energyJ?: number | undefined;
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

export interface PhotonEntity extends BaseEntity<'photon'> {
  readonly wavelengthM: number;
  readonly wavelengthNm: number;
  readonly frequencyHz: number;
  readonly energyJ: number;
  readonly energyEv: number;
  readonly momentumKgMs: number;
  readonly region: SpectralRegion;
}

export interface AtomBohrInput {
  readonly atomicNumberZ?: number | undefined;
  readonly levelN: number;
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

export interface AtomBohrEntity extends BaseEntity<'atom-bohr'> {
  readonly atomicNumberZ: number;
  readonly levelN: number;
  readonly orbitName: string;
  readonly radiusM: number;
  readonly radiusPm: number;
  readonly energyEv: number;
  readonly energyJ: number;
  readonly orbitalSpeedMs: number;
  readonly isGroundState: boolean;
}

export interface PhotocellInput {
  readonly material: string;
  readonly workFunctionEv?: number | undefined;
  readonly thresholdWavelengthNm?: number | undefined;
  readonly anodeVoltageV?: number | undefined;
  readonly quantumEfficiency?: number | undefined;
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

export interface PhotocellEntity extends BaseEntity<'photocell'> {
  readonly material: string;
  readonly workFunctionEv: number;
  readonly workFunctionJ: number;
  readonly thresholdWavelengthM: number;
  readonly thresholdWavelengthNm: number;
  readonly thresholdFrequencyHz: number;
  readonly anodeVoltageV: number;
  readonly quantumEfficiency: number;
}

export interface NucleusInput {
  readonly symbol: string;
  readonly atomicNumberZ: number;
  readonly massNumberA: number;
  readonly restMassU?: number | undefined;
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

export interface NucleusEntity extends BaseEntity<'nucleus'> {
  readonly symbol: string;
  readonly atomicNumberZ: number;
  readonly massNumberA: number;
  readonly neutronNumberN: number;
  readonly restMassU: number;
  readonly restMassKg: number;
  readonly radiusM: number;
  readonly radiusFm: number;
}

export interface RadioactiveSampleInput {
  readonly isotope: string;
  readonly atomicNumberZ: number;
  readonly massNumberA: number;
  readonly halfLifeS: number;
  readonly initialCountN0?: number | undefined;
  readonly initialMassG?: number | undefined;
  readonly molarMassGPerMol?: number | undefined;
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

export interface RadioactiveSampleEntity extends BaseEntity<'radioactive-sample'> {
  readonly isotope: string;
  readonly atomicNumberZ: number;
  readonly massNumberA: number;
  readonly halfLifeS: number;
  readonly decayConstantPerS: number;
  readonly meanLifetimeS: number;
  readonly initialCountN0: number;
  readonly initialMassG: number;
  readonly molarMassGPerMol: number;
  readonly initialActivityBq: number;
  readonly initialActivityCi: number;
}

export interface NuclearReactionInput {
  readonly reactants: readonly NucleusEntity[];
  readonly products: readonly NucleusEntity[];
  readonly reactionType?: 'fission' | 'fusion' | 'decay' | 'transmutation' | 'general' | undefined;
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

export interface NuclearReactionEntity extends BaseEntity<'nuclear-reaction'> {
  readonly reactants: readonly NucleusEntity[];
  readonly products: readonly NucleusEntity[];
  readonly reactionType: 'fission' | 'fusion' | 'decay' | 'transmutation' | 'general';
  readonly totalReactantA: number;
  readonly totalReactantZ: number;
  readonly totalProductA: number;
  readonly totalProductZ: number;
  readonly conservedA: boolean;
  readonly conservedZ: boolean;
  readonly massDeltaU: number;
  readonly qValueMeV: number;
  readonly classification: 'exothermic' | 'endothermic' | 'neutral';
}

// ============================================================================
// Compute Results (Payloads)
// ============================================================================

export type PhotoelectricResult = Payload<
  'photoelectric-result',
  {
    readonly occurs: boolean;
    readonly photonEnergyEv: number;
    readonly workFunctionEv: number;
    readonly thresholdWavelengthNm: number;
    readonly incidentWavelengthNm: number;
    readonly maxKineticEnergyEv: number;
    readonly maxKineticEnergyJ: number;
    readonly maxElectronSpeedMs: number;
    readonly stoppingVoltageV: number;
    readonly summary: MathValue;
  }
>;

export interface ElectronFieldOptions {
  readonly electricFieldVm?: number | undefined;
  readonly magneticFieldT?: number | undefined;
  readonly angleDeg?: number | undefined;
}

export type ElectronFieldMotionResult = Payload<
  'electron-field-motion',
  {
    readonly initialSpeedMs: number;
    readonly kineticEnergyEv: number;
    readonly electricBrakingDistanceM: number | null;
    readonly electricBrakingTimeS: number | null;
    readonly cyclotronRadiusM: number | null;
    readonly cyclotronPeriodS: number | null;
    readonly cyclotronFrequencyHz: number | null;
    readonly helicalPitchM: number | null;
  }
>;

export type PhotocurrentResult = Payload<
  'photocurrent-result',
  {
    readonly opticalPowerW: number;
    readonly photonFluxPerS: number;
    readonly electronFluxPerS: number;
    readonly saturationCurrentA: number;
    readonly saturationCurrentMa: number;
    readonly quantumEfficiency: number;
  }
>;

export type BohrOrbitResult = Payload<
  'bohr-orbit-result',
  {
    readonly atomicNumberZ: number;
    readonly levelN: number;
    readonly orbitName: string;
    readonly radiusM: number;
    readonly radiusPm: number;
    readonly energyEv: number;
    readonly energyJ: number;
    readonly ionizationEnergyEv: number;
    readonly orbitalSpeedMs: number;
    readonly angularMomentumJs: number;
  }
>;

export type SpectralTransitionResult = Payload<
  'spectral-transition',
  {
    readonly atomicNumberZ: number;
    readonly fromN: number;
    readonly toN: number;
    readonly process: 'emission' | 'absorption';
    readonly lowerN: number;
    readonly upperN: number;
    readonly energyEv: number;
    readonly energyJ: number;
    readonly frequencyHz: number;
    readonly wavelengthM: number;
    readonly wavelengthNm: number;
    readonly waveNumberPerM: number;
    readonly seriesName: SpectralSeriesName | 'Higher';
    readonly lineName: string;
    readonly region: SpectralRegion;
    readonly displayColor: string;
  }
>;

export type SpectralSeriesResult = Payload<
  'spectral-series',
  {
    readonly atomicNumberZ: number;
    readonly series: SpectralSeriesName;
    readonly lowerN: number;
    readonly lines: readonly SpectralTransitionResult[];
    readonly longestWavelengthNm: number;
    readonly shortestLimitWavelengthNm: number;
  }
>;

export type MaxSpectralLinesResult = Payload<
  'max-spectral-lines',
  {
    readonly excitedLevelN: number;
    readonly totalLines: number;
    readonly lymanCount: number;
    readonly balmerCount: number;
    readonly paschenCount: number;
    readonly higherCount: number;
    readonly transitions: readonly SpectralTransitionResult[];
  }
>;

export type XRaySpectrumResult = Payload<
  'xray-spectrum',
  {
    readonly anodeVoltageV: number;
    readonly maxPhotonEnergyKeV: number;
    readonly maxPhotonEnergyJ: number;
    readonly maxFrequencyHz: number;
    readonly minWavelengthM: number;
    readonly minWavelengthNm: number;
    readonly minWavelengthPm: number;
    readonly electronImpactSpeedMs: number;
    readonly thermalPowerFraction: number;
  }
>;

export interface DeBroglieInput {
  readonly massKg?: number | undefined;
  readonly speedMs?: number | undefined;
  readonly kineticEnergyEv?: number | undefined;
  readonly acceleratingVoltageV?: number | undefined;
}

export type DeBroglieResult = Payload<
  'de-broglie-result',
  {
    readonly massKg: number;
    readonly speedMs: number;
    readonly momentumKgMs: number;
    readonly kineticEnergyEv: number;
    readonly wavelengthM: number;
    readonly wavelengthNm: number;
    readonly wavelengthPm: number;
  }
>;

export interface HeisenbergInput {
  readonly deltaXM?: number | undefined;
  readonly deltaPKgMs?: number | undefined;
  readonly deltaTS?: number | undefined;
  readonly deltaEEv?: number | undefined;
  readonly massKg?: number | undefined;
}

export type HeisenbergResult = Payload<
  'heisenberg-result',
  {
    readonly mode: 'position-momentum' | 'energy-time';
    readonly hbarHalf: number;
    readonly deltaXM: number | null;
    readonly minDeltaPKgMs: number | null;
    readonly minDeltaVMs: number | null;
    readonly deltaTS: number | null;
    readonly minDeltaEJ: number | null;
    readonly minDeltaEEv: number | null;
  }
>;

export type NuclearStructureResult = Payload<
  'nuclear-structure',
  {
    readonly symbol: string;
    readonly atomicNumberZ: number;
    readonly neutronNumberN: number;
    readonly massNumberA: number;
    readonly nToZRatio: number;
    readonly radiusM: number;
    readonly radiusFm: number;
    readonly volumeM3: number;
    readonly nuclearDensityKgPerM3: number;
  }
>;

export type BindingEnergyResult = Payload<
  'binding-energy',
  {
    readonly symbol: string;
    readonly atomicNumberZ: number;
    readonly massNumberA: number;
    readonly neutronNumberN: number;
    readonly constituentMassU: number;
    readonly restMassU: number;
    readonly massDefectU: number;
    readonly massDefectKg: number;
    readonly bindingEnergyMeV: number;
    readonly bindingEnergyJ: number;
    readonly bindingEnergyPerNucleonMeV: number;
  }
>;

export interface StabilityEntry {
  readonly symbol: string;
  readonly atomicNumberZ: number;
  readonly massNumberA: number;
  readonly bindingEnergyMeV: number;
  readonly bindingEnergyPerNucleonMeV: number;
  readonly rank: number;
}

export type StabilityComparisonResult = Payload<
  'stability-comparison',
  {
    readonly ranked: readonly StabilityEntry[];
    readonly mostStable: StabilityEntry;
    readonly leastStable: StabilityEntry;
  }
>;

export interface MissingNucleusSpec {
  readonly atomicNumberZ: number;
  readonly massNumberA: number;
  readonly neutronNumberN: number;
  readonly suggestedSymbol: string;
}

export type ReactionBalanceResult = Payload<
  'reaction-balance',
  {
    readonly isBalanced: boolean;
    readonly totalReactantA: number;
    readonly totalReactantZ: number;
    readonly totalProductA: number;
    readonly totalProductZ: number;
    readonly deltaA: number;
    readonly deltaZ: number;
    readonly missingProduct: MissingNucleusSpec | null;
  }
>;

export interface ReactionEnergyInput {
  readonly reactantMassesU?: readonly number[] | undefined;
  readonly productMassesU?: readonly number[] | undefined;
  readonly reactantBindingEnergiesMeV?: readonly number[] | undefined;
  readonly productBindingEnergiesMeV?: readonly number[] | undefined;
  readonly reactantKineticEnergiesMeV?: readonly number[] | undefined;
  readonly productKineticEnergiesMeV?: readonly number[] | undefined;
}

export type ReactionEnergyResult = Payload<
  'reaction-energy',
  {
    readonly method: 'mass' | 'binding-energy' | 'kinetic-energy';
    readonly qValueMeV: number;
    readonly qValueJ: number;
    readonly classification: 'exothermic' | 'endothermic' | 'neutral';
    readonly energyPerMoleKJ: number;
  }
>;

export interface ReactionKinematicsInput {
  readonly massProjectileU: number;
  readonly massTargetU: number;
  readonly massProductCU: number;
  readonly massProductDU: number;
  readonly kineticProjectileMeV: number;
  readonly qValueMeV: number;
  readonly angleCDeg?: number | undefined;
  readonly openingAngleDeg?: number | undefined;
}

export type ReactionKinematicsResult = Payload<
  'reaction-kinematics',
  {
    readonly kineticProjectileMeV: number;
    readonly qValueMeV: number;
    readonly totalOutgoingKineticMeV: number;
    readonly kineticCMeV: number;
    readonly kineticDMeV: number;
    readonly momentumProjectileMeVPerC: number;
    readonly momentumCMeVPerC: number;
    readonly momentumDMeVPerC: number;
    readonly angleCDeg: number;
    readonly angleDDeg: number;
    readonly openingAngleDeg: number;
    readonly thresholdKineticMeV: number;
  }
>;

export interface FissionFusionYieldInput {
  readonly energyPerEventMeV: number;
  readonly fuelMassG: number;
  readonly molarMassGPerMol: number;
  readonly reactionsPerAtom?: number | undefined;
  readonly efficiency?: number | undefined;
}

export type FissionFusionYieldResult = Payload<
  'fission-fusion-yield',
  {
    readonly nucleiCount: number;
    readonly totalEnergyMeV: number;
    readonly totalEnergyJ: number;
    readonly totalEnergyMWh: number;
    readonly usefulEnergyJ: number;
    readonly equivalentCoalKg: number;
  }
>;

export type RadioactiveDecayResult = Payload<
  'radioactive-decay',
  {
    readonly isotope: string;
    readonly elapsedTimeS: number;
    readonly halfLivesElapsed: number;
    readonly fractionRemaining: number;
    readonly fractionDecayed: number;
    readonly remainingCountN: number;
    readonly decayedCountDeltaN: number;
    readonly remainingMassG: number;
    readonly decayedMassG: number;
    readonly activityBq: number;
    readonly activityCi: number;
    readonly daughterToParentCountRatio: number;
  }
>;

export interface RadiometricAgeInput {
  readonly halfLifeS: number;
  readonly remainingFraction?: number | undefined;
  readonly activityRatio?: number | undefined;
  readonly daughterToParentRatio?: number | undefined;
}

export type RadiometricAgeResult = Payload<
  'radiometric-age',
  {
    readonly ageS: number;
    readonly ageDays: number;
    readonly ageYears: number;
    readonly halfLivesElapsed: number;
    readonly remainingFraction: number;
    readonly method: 'remaining-fraction' | 'activity-ratio' | 'daughter-parent-ratio';
  }
>;

export type DecayChainResult = Payload<
  'decay-chain',
  {
    readonly parentSymbol: string;
    readonly daughterSymbol: string;
    readonly alphaCount: number;
    readonly betaMinusCount: number;
    readonly betaPlusCount: number;
    readonly netBetaType: 'beta-minus' | 'beta-plus' | 'none';
    readonly totalDecays: number;
    readonly equation: string;
  }
>;

// ============================================================================
// SceneIR, Drivers & Serialization Contracts
// ============================================================================

export type Point2D = readonly [number, number];

export interface Bounds2D {
  readonly x: readonly [number, number];
  readonly y: readonly [number, number];
}

export interface Viewport {
  readonly width: number;
  readonly height: number;
  readonly padding: {
    readonly top: number;
    readonly right: number;
    readonly bottom: number;
    readonly left: number;
  };
  readonly bounds: Bounds2D;
}

export interface LatexLabel {
  readonly id: Identifier;
  readonly at: Point2D;
  readonly text: string;
  readonly latex: string;
  readonly color?: string | undefined;
  readonly align?: 'start' | 'middle' | 'end' | undefined;
  readonly fontSize?: number | undefined;
}

export interface PrimitiveBase {
  readonly id: Identifier;
  readonly stroke?: string | undefined;
  readonly fill?: string | undefined;
  readonly strokeWidth?: number | undefined;
  readonly opacity?: number | undefined;
  readonly dash?: readonly number[] | undefined;
  readonly label?: string | undefined;
}

export interface LinePrimitive extends PrimitiveBase {
  readonly kind: 'line';
  readonly from: Point2D;
  readonly to: Point2D;
}

export interface PolylinePrimitive extends PrimitiveBase {
  readonly kind: 'polyline';
  readonly points: readonly Point2D[];
  readonly closed?: boolean | undefined;
}

export interface CirclePrimitive extends PrimitiveBase {
  readonly kind: 'circle';
  readonly center: Point2D;
  readonly radiusPx: number;
}

export interface RectPrimitive extends PrimitiveBase {
  readonly kind: 'rect';
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly rx?: number | undefined;
  readonly coordinateSpace?: 'world' | 'screen' | undefined;
}

export interface PolygonPrimitive extends PrimitiveBase {
  readonly kind: 'polygon';
  readonly points: readonly Point2D[];
}

export interface ArrowPrimitive extends PrimitiveBase {
  readonly kind: 'arrow';
  readonly from: Point2D;
  readonly to: Point2D;
  readonly headSize?: number | undefined;
  readonly bidirectional?: boolean | undefined;
}

export interface ArcPrimitive extends PrimitiveBase {
  readonly kind: 'arc';
  readonly center: Point2D;
  readonly radiusPx: number;
  readonly startAngleRad: number;
  readonly endAngleRad: number;
}

export interface TextPrimitive extends PrimitiveBase {
  readonly kind: 'text';
  readonly at: Point2D;
  readonly text: string;
  readonly latex?: string | undefined;
  readonly fontSize?: number | undefined;
  readonly fontWeight?: 'normal' | 'medium' | 'semibold' | 'bold' | undefined;
  readonly align?: 'start' | 'middle' | 'end' | undefined;
  readonly baseline?: 'top' | 'middle' | 'bottom' | undefined;
  readonly coordinateSpace?: 'world' | 'screen' | undefined;
  /** Degrees clockwise around `at`. */
  readonly rotationDeg?: number | undefined;
}

export type ScenePrimitive =
  | LinePrimitive
  | PolylinePrimitive
  | CirclePrimitive
  | RectPrimitive
  | PolygonPrimitive
  | ArrowPrimitive
  | ArcPrimitive
  | TextPrimitive;

export interface SceneLayer extends SceneLayerBase {
  readonly kind: 'primitives' | 'latex-labels';
  readonly id: Identifier;
  readonly label?: string | undefined;
  readonly step?: number | undefined;
  readonly labels?: readonly SceneMetadataValue[] | undefined;
  readonly primitives: readonly ScenePrimitive[];
}

export type PackageId = 'fastgeo' | 'fastcalc' | 'fastgraph' | 'faststats' | 'fastmechanicdynamics' | 'fastthermodynamics' | 'fastelectromagnetics' | 'fastnuclearquantum' | 'fastgeneralchemistry' | 'fastinorganicchemistry' | 'fastorganicchemistry' | 'fastappliedchemistry';

export interface SceneViewport {
  readonly x: readonly [min: number, max: number];
  readonly y: readonly [min: number, max: number];
  readonly padding: readonly [top: number, right: number, bottom: number, left: number];
}

export type SceneMetadataValue = string | number | boolean | null | readonly SceneMetadataValue[] | { readonly [key: string]: SceneMetadataValue };

export interface SceneLayerBase {
  readonly id: string;
  readonly kind: string;
  readonly visible: boolean;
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
  readonly theme?: ThemeId | ThemeSpec | undefined;
  readonly title?: string | undefined;
  readonly grid?: boolean | undefined;
  readonly showAxes?: boolean | undefined;
  readonly xLabel?: string | undefined;
  readonly yLabel?: string | undefined;
  readonly padding?: Partial<Viewport['padding']> | undefined;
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

export interface CanvasRenderSummary {
  readonly width: number;
  readonly height: number;
  readonly drawCalls: number;
  readonly layersRendered: number;
}

export interface Canvas2DContextLike {
  save(): void;
  restore(): void;
  scale(x: number, y: number): void;
  clearRect(x: number, y: number, w: number, h: number): void;
  fillRect(x: number, y: number, w: number, h: number): void;
  strokeRect(x: number, y: number, w: number, h: number): void;
  beginPath(): void;
  closePath(): void;
  moveTo(x: number, y: number): void;
  lineTo(x: number, y: number): void;
  arc(x: number, y: number, r: number, startAngle: number, endAngle: number, counterclockwise?: boolean): void;
  fill(): void;
  stroke(): void;
  setLineDash(segments: number[]): void;
  fillText(text: string, x: number, y: number): void;
  translate(x: number, y: number): void;
  rotate(angle: number): void;
  strokeStyle: string;
  fillStyle: string;
  lineWidth: number;
  globalAlpha: number;
  font: string;
  textAlign: 'left' | 'right' | 'center' | 'start' | 'end';
  textBaseline: 'top' | 'hanging' | 'middle' | 'alphabetic' | 'ideographic' | 'bottom';
}

export interface HitTestResult {
  readonly layerId: Identifier;
  readonly primitiveId: Identifier;
  readonly kind: ScenePrimitive['kind'];
  readonly distancePx: number;
  readonly label?: string | undefined;
}

export interface SerializedEnvelope<T = unknown> {
  readonly schemaVersion: '2.0';
  readonly package: 'fastnuclearquantum';
  readonly data: T;
}

export interface TableColumn {
  readonly key: string;
  readonly label: string;
  readonly unit?: string | undefined;
  readonly align?: 'left' | 'right' | 'center' | undefined;
}

export interface TableData {
  readonly kind: 'table';
  readonly caption?: string | undefined;
  readonly columns: readonly TableColumn[];
  readonly rows: readonly Readonly<Record<string, string | number | boolean | null>>[];
}

/** Canvas element or equivalent host providing a 2D context. */
export interface CanvasLike {
  readonly width: number;
  readonly height: number;
  getContext(contextId: '2d'): Canvas2DContextLike | null;
}
