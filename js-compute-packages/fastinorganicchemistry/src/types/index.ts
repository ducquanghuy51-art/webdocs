// Pure TypeScript types for fastinorganicchemistry (zero external dependencies)

export type Identifier = string;

export type Locale = 'vi' | 'en';
export type AngleUnit = 'deg' | 'rad';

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

export interface GlobalSetupOptions {
  readonly locale?: Locale | undefined;
  readonly theme?: ThemeId | undefined;
  readonly tolerance?: number | undefined;
  readonly seed?: number | null | undefined;
  readonly angleUnit?: AngleUnit | undefined;
  readonly precision?: number | undefined;
}

export interface FastInorganicChemistryContext {
  readonly kind: 'FastInorganicChemistryContext';
  readonly locale: Locale;
  readonly theme: ThemeId;
  readonly tolerance: number;
  readonly seed: number | null;
  readonly angleUnit: AngleUnit;
  readonly precision: number;
}

// ============================================================================
// Errors (12 Standard ErrorCodes)
// ============================================================================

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
  readonly hint?: string | undefined;
  readonly [key: string]: unknown;
  readonly cause?: unknown;
}

// ============================================================================
// Themes (12 Standard ThemeIds)
// ============================================================================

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

export interface ThemeMeta {
  readonly name: string;
  readonly mode: ThemeMode;
  readonly printSafe: boolean;
  readonly colorblindSafe: boolean;
  readonly category: 'textbook' | 'editorial' | 'technical' | 'cinema';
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

// ============================================================================
// Inorganic Entities & Domain Data Types
// ============================================================================

export type PhysicalState = 'solid' | 'liquid' | 'gas' | 'aqueous';
export type SubstanceCategory =
  | 'element'
  | 'oxide'
  | 'acid'
  | 'base'
  | 'salt'
  | 'ion'
  | 'precipitate'
  | 'complex';

export type SolubilityClass = 'soluble' | 'slightly-soluble' | 'insoluble' | 'decomposes';

export interface InorganicSubstance extends BaseEntity<'InorganicSubstance'> {
  readonly formula: string;
  readonly name: string;
  readonly category: SubstanceCategory;
  readonly state: PhysicalState;
  readonly color: string;
  readonly colorHex: string;
  readonly molarMass: number;
  readonly solubility?: SolubilityClass | undefined;
  readonly odor?: string | undefined;
  readonly note?: string | undefined;
}

export type CrystalLatticeType = 'BCC' | 'FCC' | 'HCP';

export interface MetalSample extends BaseEntity<'MetalSample'> {
  readonly symbol: string;
  readonly name: string;
  readonly atomicMass: number;
  readonly valence: number;
  readonly standardPotentialV: number;
  readonly lattice: CrystalLatticeType;
  readonly massGrams: number;
  readonly moles: number;
  readonly densityGcm3: number;
  readonly reducingRank: number;
}

export interface AlloyComponent {
  readonly symbol: string;
  readonly massPercent: number;
}

export interface AlloySpec extends BaseEntity<'AlloySpec'> {
  readonly name: string;
  readonly alloyType: 'ferrous' | 'light' | 'copper-based' | 'specialty';
  readonly components: readonly AlloyComponent[];
  readonly carbonPercent?: number | undefined;
  readonly properties: readonly string[];
  readonly applications: readonly string[];
}

export interface HardWaterSample extends BaseEntity<'HardWaterSample'> {
  readonly volumeLiters: number;
  readonly caMolar: number;
  readonly mgMolar: number;
  readonly hco3Molar: number;
  readonly clMolar: number;
  readonly so4Molar: number;
  readonly naMolar: number;
  readonly totalHardnessMmolL: number;
  readonly chargeBalanceDelta: number;
}

export type ComplexGeometry = 'linear' | 'tetrahedral' | 'square-planar' | 'octahedral';

export interface LigandSpec {
  readonly formula: string;
  readonly name: string;
  readonly charge: number;
  readonly denticity: number;
  readonly count: number;
}

export interface CoordinationComplex extends BaseEntity<'CoordinationComplex'> {
  readonly formula: string;
  readonly centralMetal: string;
  readonly oxidationState: number;
  readonly ligands: readonly LigandSpec[];
  readonly coordinationNumber: 2 | 4 | 6;
  readonly geometry: ComplexGeometry;
  readonly netCharge: number;
  readonly color: string;
  readonly colorHex: string;
}

// ============================================================================
// Reference Data Records
// ============================================================================

export interface FlameColorRecord {
  readonly symbol: string;
  readonly ion: string;
  readonly name: string;
  readonly colorVi: string;
  readonly colorEn: string;
  readonly colorHex: string;
  readonly wavelengthNm: number;
}

export interface ElectrodePotentialRecord {
  readonly couple: string;
  readonly oxidized: string;
  readonly reduced: string;
  readonly metal: string;
  readonly electrons: number;
  readonly potentialV: number;
  readonly group: 'active' | 'medium' | 'noble' | 'reference';
}

export interface HalogenElementRecord {
  readonly symbol: 'F' | 'Cl' | 'Br' | 'I';
  readonly formula: 'F2' | 'Cl2' | 'Br2' | 'I2';
  readonly atomicNumber: number;
  readonly atomicMass: number;
  readonly electronegativity: number;
  readonly standardPotentialV: number;
  readonly stateAt25C: PhysicalState;
  readonly colorVi: string;
  readonly colorHex: string;
  readonly boilingPointC: number;
  readonly meltingPointC: number;
  readonly oxidizingRank: number;
}

export interface TransitionMetalRecord {
  readonly symbol: string;
  readonly name: string;
  readonly atomicNumber: number;
  readonly atomicMass: number;
  readonly electronConfig: string;
  readonly shortConfig: string;
  readonly dElectrons: number;
  readonly isException: boolean;
  readonly oxidationStates: readonly number[];
  readonly commonIons: readonly {
    readonly formula: string;
    readonly oxidationState: number;
    readonly colorVi: string;
    readonly colorHex: string;
  }[];
  readonly densityGcm3: number;
  readonly meltingPointC: number;
}

// ============================================================================
// SceneIR, Viewport, Drivers & Serialization Types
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

export type StrokeDash = readonly number[];

export interface BasePrimitive {
  readonly id: string;
  readonly stroke?: string | undefined;
  readonly fill?: string | undefined;
  readonly strokeWidth?: number | undefined;
  readonly opacity?: number | undefined;
  readonly dash?: StrokeDash | undefined;
}

export interface LinePrimitive extends BasePrimitive {
  readonly kind: 'line';
  readonly from: Point2D;
  readonly to: Point2D;
}

export interface PolylinePrimitive extends BasePrimitive {
  readonly kind: 'polyline';
  readonly points: readonly Point2D[];
  readonly closed?: boolean | undefined;
}

export interface PolygonPrimitive extends BasePrimitive {
  readonly kind: 'polygon';
  readonly points: readonly Point2D[];
}

export interface CirclePrimitive extends BasePrimitive {
  readonly kind: 'circle';
  readonly center: Point2D;
  readonly radiusPx: number;
}

export interface EllipsePrimitive extends BasePrimitive {
  readonly kind: 'ellipse';
  readonly center: Point2D;
  readonly rxPx: number;
  readonly ryPx: number;
}

export interface RectPrimitive extends BasePrimitive {
  readonly kind: 'rect';
  readonly at: Point2D;
  readonly widthPx: number;
  readonly heightPx: number;
  readonly rx?: number | undefined;
}

export interface ArrowPrimitive extends BasePrimitive {
  readonly kind: 'arrow';
  readonly from: Point2D;
  readonly to: Point2D;
  readonly headSizePx?: number | undefined;
}

export interface TextPrimitive extends BasePrimitive {
  readonly kind: 'text';
  readonly at: Point2D;
  readonly text: string;
  readonly latex?: string | undefined;
  readonly fontSize?: number | undefined;
  readonly fontWeight?: 'normal' | 'medium' | 'semibold' | 'bold' | undefined;
  readonly align?: 'start' | 'middle' | 'end' | undefined;
  readonly baseline?: 'alphabetic' | 'middle' | 'hanging' | undefined;
  readonly dxPx?: number | undefined;
  readonly dyPx?: number | undefined;
}

export interface PathPrimitive extends BasePrimitive {
  readonly kind: 'path';
  readonly d: string;
}

export type ScenePrimitive =
  | LinePrimitive
  | PolylinePrimitive
  | PolygonPrimitive
  | CirclePrimitive
  | EllipsePrimitive
  | RectPrimitive
  | ArrowPrimitive
  | TextPrimitive
  | PathPrimitive;

export interface SceneLayer extends SceneLayerBase {
  readonly kind: 'primitives' | 'latex-labels';
  readonly id: string;
  readonly label?: string | undefined;
  readonly labels?: readonly SceneMetadataValue[] | undefined;
  readonly primitives: readonly ScenePrimitive[];
}

export interface LatexLabel {
  readonly id: string;
  readonly layerId: string;
  readonly at: Point2D;
  readonly text: string;
  readonly latex: string;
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
  readonly theme?: ThemeId | undefined;
  readonly grid?: boolean | undefined;
  readonly showAxes?: boolean | undefined;
  readonly title?: string | undefined;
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
  arc(x: number, y: number, radius: number, startAngle: number, endAngle: number): void;
  ellipse(
    x: number,
    y: number,
    radiusX: number,
    radiusY: number,
    rotation: number,
    startAngle: number,
    endAngle: number,
  ): void;
  fill(): void;
  stroke(): void;
  setLineDash(segments: number[]): void;
  fillText(text: string, x: number, y: number): void;
  fillStyle: string;
  strokeStyle: string;
  lineWidth: number;
  globalAlpha: number;
  font: string;
  textAlign: 'left' | 'right' | 'center' | 'start' | 'end';
  textBaseline: 'top' | 'hanging' | 'middle' | 'alphabetic' | 'ideographic' | 'bottom';
}

export interface HitTestResult {
  readonly layerId: string;
  readonly primitiveId: string;
  readonly kind: ScenePrimitive['kind'];
  readonly distancePx: number;
}

export interface DataTableColumn {
  readonly key: string;
  readonly label: string;
  readonly align?: 'left' | 'right' | 'center' | undefined;
  readonly unit?: string | undefined;
}

export interface DataTable {
  readonly kind: 'DataTable';
  readonly title?: string | undefined;
  readonly columns: readonly DataTableColumn[];
  readonly rows: readonly Readonly<Record<string, string | number | boolean | null>>[];
}

export interface SerializedEnvelope<T = unknown> {
  readonly schemaVersion: '2.0';
  readonly package: 'fastinorganicchemistry';
  readonly data: T;
}

/** Canvas element or equivalent host providing a 2D context. */
export interface CanvasLike {
  readonly width: number;
  readonly height: number;
  getContext(contextId: '2d'): Canvas2DContextLike | null;
}
