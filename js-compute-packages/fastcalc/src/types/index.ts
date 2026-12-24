/** Valid identifier matching /^[A-Za-z][A-Za-z0-9_-]*$/. */
export type Identifier = string;

/** Supported core entity kinds for fastcalc. */
export type CoreEntityKind =
  | 'function'
  | 'piecewise'
  | 'parametric'
  | 'polar'
  | 'implicit'
  | 'conic'
  | 'polyline'
  | 'spline'
  | 'polynomial'
  | 'interval-set'
  | 'sequence';

/** Base immutable entity contract shared across all packages. */
export interface BaseEntity<K extends string = CoreEntityKind> {
  readonly kind: K;
  readonly id: Identifier;
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

/** Generic discriminated immutable payload. */
export type Payload<K extends string, T extends Record<string, unknown>> = Readonly<
  { readonly kind: K } & T
>;

/** Standardized numeric/exact output wrapper. */
export interface MathValue {
  readonly value: number | null;
  readonly exact?: string | undefined;
  readonly display: string;
}

/** Exact rational representation using arbitrary-precision integers. */
export interface BigRat {
  readonly num: bigint;
  readonly den: bigint;
}

/** Standard abort signal interface for long-running algorithms. */
export interface AbortSignalLike {
  readonly aborted: boolean;
}

/** Unified 12 error codes shared across all v2 packages. */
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

export type AngleUnit = 'rad' | 'deg';

export interface GlobalSetupOptions {
  readonly locale?: 'vi' | 'en' | undefined;
  readonly theme?: string | undefined;
  readonly tolerance?: number | undefined;
  readonly angleUnit?: AngleUnit | undefined;
}

export interface ContextOptions {
  readonly locale?: 'vi' | 'en' | undefined;
  readonly theme?: string | undefined;
  readonly tolerance?: number | undefined;
  readonly angleUnit?: AngleUnit | undefined;
}

export interface ContextSettings {
  readonly locale: 'vi' | 'en';
  readonly theme: string;
  readonly tolerance: number;
  readonly angleUnit: AngleUnit;
}

/** Standard 10-method Thin Context Store contract. */
export interface ContextStore<T extends BaseEntity<string>> {
  register(entity: T): T;
  set(id: Identifier, entity: T): T;
  get(id: Identifier): T | undefined;
  has(id: Identifier): boolean;
  delete(id: Identifier): boolean;
  list(): readonly Identifier[];
  clear(): void;
  clone(): ContextStore<T>;
  configure(options: ContextOptions): ContextSettings;
  getSettings(): ContextSettings;
}

export interface Stroke {
  readonly stroke?: string | undefined;
  readonly fill?: string | undefined;
  readonly width?: number | undefined;
  readonly dash?: readonly number[] | undefined;
  readonly opacity?: number | undefined;
}

export type ThemeSlot =
  | 'canvas'
  | 'grid'
  | 'axis'
  | 'ink'
  | 'primary'
  | 'secondary'
  | 'accent'
  | 'highlight'
  | 'muted'
  | 'series';

export interface ThemeMeta {
  readonly name: string;
  readonly mode: 'light' | 'dark';
  readonly printSafe: boolean;
  readonly colorblindSafe: boolean;
  readonly category: 'editorial' | 'textbook' | 'technical' | 'presentation';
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
  readonly id: string;
  readonly meta: ThemeMeta;
  readonly showBackground: boolean;
  readonly slots: ThemeSlots;
}

export type ThemeId =
  | 'sgk-vietnam'
  | 'nordic-textbook'
  | 'ams-classic'
  | 'swiss-editorial'
  | 'architect-sketch'
  | 'blueprint-cad'
  | 'chalkboard-atelier'
  | 'cinema-dark'
  | 'obsidian-glass'
  | 'risograph-studio'
  | 'manuscript-parchment'
  | 'exam-universal';

/** 2D mathematical or pixel coordinate tuple. */
export type Point2D = readonly [x: number, y: number];

/** Axis-aligned mathematical bounding box. */
export interface Bounds {
  readonly x: readonly [number, number];
  readonly y: readonly [number, number];
}

/** Generated nice axis tick values and step size. */
export interface TickSet {
  readonly step: number;
  readonly values: readonly number[];
}

export interface ViewportOptions {
  readonly width?: number | undefined;
  readonly height?: number | undefined;
  readonly padding?: number | undefined;
  readonly xMin?: number | undefined;
  readonly xMax?: number | undefined;
  readonly yMin?: number | undefined;
  readonly yMax?: number | undefined;
  readonly grid?: boolean | undefined;
}

export interface Viewport {
  readonly width: number;
  readonly height: number;
  readonly padding: number;
  readonly bounds: Bounds;
  readonly grid: boolean;
  readonly xTicks: TickSet;
  readonly yTicks: TickSet;
}

export interface LinePrimitive {
  readonly kind: 'line';
  readonly id?: Identifier | undefined;
  readonly from: Point2D;
  readonly to: Point2D;
  readonly stroke?: string | undefined;
  readonly width?: number | undefined;
  readonly dash?: readonly number[] | undefined;
  readonly opacity?: number | undefined;
}

export interface PolylinePrimitive {
  readonly kind: 'polyline';
  readonly id?: Identifier | undefined;
  readonly points: readonly Point2D[];
  readonly closed?: boolean | undefined;
  readonly stroke?: string | undefined;
  readonly fill?: string | undefined;
  readonly width?: number | undefined;
  readonly dash?: readonly number[] | undefined;
  readonly opacity?: number | undefined;
}

export interface CirclePrimitive {
  readonly kind: 'circle';
  readonly id?: Identifier | undefined;
  readonly center: Point2D;
  readonly radiusPx: number;
  readonly stroke?: string | undefined;
  readonly fill?: string | undefined;
  readonly width?: number | undefined;
  readonly opacity?: number | undefined;
}

export interface RectPrimitive {
  readonly kind: 'rect';
  readonly id?: Identifier | undefined;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly isPixelSpace?: boolean | undefined;
  readonly stroke?: string | undefined;
  readonly fill?: string | undefined;
  readonly strokeWidth?: number | undefined;
  readonly opacity?: number | undefined;
}

export interface TextPrimitive {
  readonly kind: 'text';
  readonly id?: Identifier | undefined;
  readonly at: Point2D;
  readonly text: string;
  readonly latex?: string | undefined;
  readonly fill?: string | undefined;
  readonly fontSize?: number | undefined;
  readonly align?: 'start' | 'middle' | 'end' | undefined;
  readonly dx?: number | undefined;
  readonly dy?: number | undefined;
}

export type ScenePrimitive =
  | LinePrimitive
  | PolylinePrimitive
  | CirclePrimitive
  | RectPrimitive
  | TextPrimitive;

export interface Layer {
  readonly kind: 'layer';
  readonly id: string;
  readonly primitives: readonly ScenePrimitive[];
}

export type PackageId = 'fastcalc';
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
export type SceneLayer = SceneLayerBase & Layer;

export interface LegendItem {
  readonly label: string;
  readonly color: string;
  readonly dash?: readonly number[] | undefined;
}

export interface SceneOptions {
  readonly theme?: string | ThemeSpec | undefined;
  readonly title?: string | undefined;
  readonly width?: number | undefined;
  readonly height?: number | undefined;
  readonly bounds?: Bounds | undefined;
  readonly grid?: boolean | undefined;
  readonly showAxes?: boolean | undefined;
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

export interface HitTestResult {
  readonly hit: boolean;
  readonly layerId?: string | undefined;
  readonly targetId?: Identifier | undefined;
  readonly primitiveKind?: ScenePrimitive['kind'] | undefined;
  readonly distance: number;
}

export interface LatexLabel {
  readonly id?: Identifier | undefined;
  readonly layerId: string;
  readonly latex: string;
  readonly text: string;
  readonly pixel: Point2D;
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

export interface Canvas2DContextLike {
  fillStyle: string;
  strokeStyle: string;
  lineWidth: number;
  lineCap?: string | undefined;
  lineJoin?: string | undefined;
  globalAlpha?: number | undefined;
  font: string;
  textAlign: string;
  textBaseline: string;
  save(): void;
  restore(): void;
  setTransform(a: number, b: number, c: number, d: number, e: number, f: number): void;
  clearRect(x: number, y: number, w: number, h: number): void;
  beginPath(): void;
  closePath(): void;
  moveTo(x: number, y: number): void;
  lineTo(x: number, y: number): void;
  arc(x: number, y: number, r: number, startAngle: number, endAngle: number): void;
  rect(x: number, y: number, w: number, h: number): void;
  clip(): void;
  fill(): void;
  stroke(): void;
  fillRect(x: number, y: number, w: number, h: number): void;
  strokeRect(x: number, y: number, w: number, h: number): void;
  fillText(text: string, x: number, y: number): void;
  setLineDash(segments: number[]): void;
}

export interface CanvasLike {
  getContext(contextId: '2d'): Canvas2DContextLike | null;
  setAttribute?(name: string, value: string): void;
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

export interface Table {
  readonly kind: 'table';
  readonly headers: readonly string[];
  readonly rows: readonly (readonly (string | number | boolean | null)[])[];
}

export interface TableOptions {
  readonly columns?: readonly string[] | undefined;
  readonly headers?: readonly string[] | undefined;
}

export interface DelimitedOptions {
  readonly delimiter?: string | undefined;
  readonly includeHeader?: boolean | undefined;
}

export type NumberSetId = 'N' | 'N*' | 'Z' | 'Q' | 'R' | 'I';

export type NumberInput = number | bigint | string | BigRat;

export interface NumberClassificationResult {
  readonly kind: 'number-classification';
  readonly value: number;
  readonly exact?: string | undefined;
  readonly inN: boolean;
  readonly inNStar: boolean;
  readonly inZ: boolean;
  readonly inQ: boolean;
  readonly inR: boolean;
  readonly isIrrational: boolean;
  readonly isEven: boolean | null;
  readonly isOdd: boolean | null;
  readonly isPrime: boolean | null;
  readonly isPerfectSquare: boolean | null;
  readonly sets: readonly NumberSetId[];
}

export interface SimplifyRadicalOptions {
  readonly index?: 2 | 3 | undefined;
  readonly coeff?: NumberInput | undefined;
}

export interface RadicalResult {
  readonly kind: 'radical';
  readonly index: 2 | 3;
  readonly coeff: BigRat;
  readonly radicand: bigint;
  readonly isRational: boolean;
  readonly exact: string;
  readonly latex: string;
  readonly value: number;
}

export interface RealInterval {
  readonly start: number;
  readonly end: number;
  readonly startOpen: boolean;
  readonly endOpen: boolean;
}

export interface RealIntervalInput {
  readonly start: number;
  readonly end: number;
  readonly startOpen?: boolean | undefined;
  readonly endOpen?: boolean | undefined;
}

export interface CreateIntervalSetOptions {
  readonly id?: Identifier | undefined;
  readonly context?: ContextStore<BaseEntity<CoreEntityKind>> | undefined;
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

export interface IntervalSetEntity extends BaseEntity<'interval-set'> {
  readonly intervals: readonly RealInterval[];
  readonly isEmpty: boolean;
  readonly isAllReal: boolean;
  readonly notation: string;
  readonly latex: string;
  readonly contains: (x: number) => boolean;
}

export type IntervalSetInput = IntervalSetEntity | string | readonly RealIntervalInput[];

export type IntervalOpKind = 'union' | 'intersection' | 'difference' | 'symmetricDifference' | 'complement';

export interface ExactEvalResult {
  readonly kind: 'exact-eval';
  readonly value: number | null;
  readonly exact?: string | undefined;
  readonly display: string;
  readonly rat: BigRat | null;
  readonly isExact: boolean;
}

export interface SimplifiedExpressionResult {
  readonly kind: 'simplified-expression';
  readonly expr: string;
  readonly latex: string;
  readonly variables: readonly string[];
}

export interface CreatePolynomialOptions {
  readonly id?: Identifier | undefined;
  readonly variable?: string | undefined;
  readonly descending?: boolean | undefined;
  readonly context?: ContextStore<BaseEntity<CoreEntityKind>> | undefined;
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

export interface PolynomialEntity extends BaseEntity<'polynomial'> {
  readonly variable: string;
  readonly degree: number;
  readonly isZero: boolean;
  readonly coefficients: readonly BigRat[];
  readonly expr: string;
  readonly latex: string;
  readonly evaluate: (x: number) => number;
  readonly evaluateExact: (x: NumberInput) => BigRat;
}

export type PolynomialInput = PolynomialEntity | readonly NumberInput[] | string;

export interface ComputePolynomialOptions {
  readonly at?: NumberInput | undefined;
}

export interface RationalFactor {
  readonly factor: string;
  readonly latex: string;
  readonly root: string;
  readonly multiplicity: number;
}

export interface VietaSummary {
  readonly sumOfRoots: string;
  readonly productOfRoots: string;
  readonly elementarySymmetric: readonly string[];
}

export interface PolynomialAnalysisResult {
  readonly kind: 'polynomial-analysis';
  readonly variable: string;
  readonly degree: number;
  readonly isZero: boolean;
  readonly leadingCoeff: string;
  readonly coefficients: readonly string[];
  readonly expr: string;
  readonly latex: string;
  readonly derivative: PolynomialEntity;
  readonly antiderivative: PolynomialEntity;
  readonly rationalRoots: readonly string[];
  readonly rationalFactors: readonly RationalFactor[];
  readonly remainderFactor: string | null;
  readonly vieta: VietaSummary | null;
  readonly valueAt?: MathValue | undefined;
}

export type PolynomialOpKind = 'add' | 'sub' | 'mul' | 'div' | 'gcd' | 'compose';

export interface PolynomialOpResult {
  readonly kind: 'polynomial-op';
  readonly op: PolynomialOpKind;
  readonly result?: PolynomialEntity | undefined;
  readonly quotient?: PolynomialEntity | undefined;
  readonly remainder?: PolynomialEntity | undefined;
}

export interface ExactScalar {
  readonly exact: string;
  readonly latex: string;
  readonly value: number;
  readonly rat: BigRat | null;
  readonly isExact: boolean;
}

export type EquationType =
  | 'constant'
  | 'linear'
  | 'quadratic'
  | 'biquadratic'
  | 'polynomial'
  | 'product'
  | 'rational'
  | 'absolute'
  | 'radical'
  | 'general';

export type EquationSolutionStatus = 'finite' | 'none' | 'infinite';

export interface QuadraticSpec {
  readonly a: NumberInput;
  readonly b: NumberInput;
  readonly c?: NumberInput | undefined;
  readonly degree?: 1 | 2 | 4 | undefined;
}

export interface SolveEquationOptions {
  readonly variable?: string | undefined;
  readonly range?: readonly [number, number] | undefined;
  readonly tolerance?: number | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface EquationVietaResult {
  readonly sumOfRoots: ExactScalar;
  readonly productOfRoots: ExactScalar;
  readonly signAnalysis:
    | 'both-positive'
    | 'both-negative'
    | 'opposite-signs'
    | 'one-zero-one-positive'
    | 'one-zero-one-negative'
    | 'both-zero'
    | 'complex-roots';
}

export interface EquationSolveResult {
  readonly kind: 'equation-solution';
  readonly variable: string;
  readonly equationType: EquationType;
  readonly status: EquationSolutionStatus;
  readonly normalizedExpr: string;
  readonly latex: string;
  readonly domain: IntervalSetEntity;
  readonly excludedValues: readonly ExactScalar[];
  readonly solutions: readonly ExactScalar[];
  readonly extraneousRoots: readonly ExactScalar[];
  readonly solutionSet: IntervalSetEntity;
  readonly discriminant?: ExactScalar | undefined;
  readonly vieta?: EquationVietaResult | undefined;
}

export interface SolveInequalityOptions {
  readonly variable?: string | undefined;
  readonly range?: readonly [number, number] | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface InequalitySignSegment {
  readonly interval: RealInterval;
  readonly sign: '+' | '-' | '0' | 'undefined';
  readonly included: boolean;
}

export interface InequalitySolveResult {
  readonly kind: 'inequality-solution';
  readonly variable: string;
  readonly isSystem: boolean;
  readonly domain: IntervalSetEntity;
  readonly solutionSet: IntervalSetEntity;
  readonly criticalPoints: readonly ExactScalar[];
  readonly signSegments: readonly InequalitySignSegment[];
  readonly notation: string;
  readonly latex: string;
  readonly contains: (x: number) => boolean;
}

export interface LinearSystemMatrixSpec {
  readonly A: readonly (readonly NumberInput[])[];
  readonly b: readonly NumberInput[];
  readonly variables?: readonly string[] | undefined;
}

export interface SolveSystemOptions {
  readonly variables?: readonly string[] | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export type SystemType =
  | 'linear-2x2'
  | 'linear-nxn'
  | 'substitution'
  | 'linear-quadratic'
  | 'symmetric-type-1'
  | 'symmetric-type-2'
  | 'homogeneous-deg2';

export interface SystemSolveResult {
  readonly kind: 'system-solution';
  readonly systemType: SystemType;
  readonly variables: readonly string[];
  readonly status: EquationSolutionStatus;
  readonly solutions: readonly Readonly<Record<string, ExactScalar>>[];
  readonly tupleValues: readonly (readonly number[])[];
  readonly determinants?: Readonly<{
    D: ExactScalar;
    Dx: ExactScalar;
    Dy: ExactScalar;
  }> | undefined;
  readonly parametricForm?: readonly string[] | undefined;
}

export type Coord2DPointInput = readonly [NumberInput, NumberInput];

export interface Coord2DInput {
  readonly points?: readonly Coord2DPointInput[] | undefined;
  readonly A?: Coord2DPointInput | undefined;
  readonly B?: Coord2DPointInput | undefined;
  readonly C?: Coord2DPointInput | undefined;
  readonly u?: Coord2DPointInput | undefined;
  readonly v?: Coord2DPointInput | undefined;
  readonly ratio?: NumberInput | undefined;
}

export interface ComputeCoord2DOptions {
  readonly tolerance?: number | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface Coord2DExactPoint {
  readonly coords: Point2D;
  readonly x: ExactScalar;
  readonly y: ExactScalar;
}

export interface Coord2DLineSummary {
  readonly a: ExactScalar;
  readonly b: ExactScalar;
  readonly c: ExactScalar;
  readonly slope: ExactScalar | null;
  readonly intercept: ExactScalar | null;
  readonly isVertical: boolean;
  readonly isHorizontal: boolean;
  readonly equation: string;
  readonly latex: string;
}

export interface Coord2DResult {
  readonly kind: 'coord-2d';
  readonly vectorAB?: Readonly<{ x: ExactScalar; y: ExactScalar; coords: Point2D }> | undefined;
  readonly distance?: ExactScalar | undefined;
  readonly distanceSquared?: ExactScalar | undefined;
  readonly midpoint?: Coord2DExactPoint | undefined;
  readonly divisionPoint?: Coord2DExactPoint | undefined;
  readonly lineThroughAB?: Coord2DLineSummary | undefined;
  readonly perpendicularBisector?: Coord2DLineSummary | undefined;
  readonly centroid?: Coord2DExactPoint | undefined;
  readonly collinear?: boolean | undefined;
  readonly triangleArea?: ExactScalar | undefined;
  readonly trianglePerimeter?: number | undefined;
  readonly distanceCToLineAB?: ExactScalar | undefined;
  readonly triangleKind?: 'degenerate' | 'equilateral' | 'right-isosceles' | 'right' | 'isosceles' | 'scalene' | undefined;
  readonly dotProduct?: ExactScalar | undefined;
  readonly crossProduct2D?: ExactScalar | undefined;
  readonly normU?: ExactScalar | undefined;
  readonly normV?: ExactScalar | undefined;
  readonly isPerpendicular?: boolean | undefined;
  readonly isParallel?: boolean | undefined;
  readonly angleDeg?: number | null | undefined;
  readonly angleRad?: number | null | undefined;
}

export interface LineParabolaInput {
  readonly parabola: string;
  readonly line: string;
}

export interface LineParabolaOptions {
  readonly variable?: string | undefined;
  readonly param?: string | undefined;
  readonly vietaCondition?: string | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export type LineParabolaRelation =
  | 'two-intersections'
  | 'tangent'
  | 'disjoint'
  | 'linear-one'
  | 'coincident'
  | 'parametric';

export interface LineParabolaParamTangentCase {
  readonly paramValue: ExactScalar;
  readonly point: Coord2DExactPoint;
}

export interface LineParabolaParamAnalysis {
  readonly param: string;
  readonly aCoeffExpr: string;
  readonly bCoeffExpr: string;
  readonly cCoeffExpr: string;
  readonly discriminantExpr: string;
  readonly discriminantLatex: string;
  readonly nonDegenerate: IntervalSetEntity;
  readonly twoIntersections: IntervalSetEntity;
  readonly tangentValues: readonly ExactScalar[];
  readonly tangentPoints: readonly LineParabolaParamTangentCase[];
  readonly disjoint: IntervalSetEntity;
  readonly vietaSumExpr: string | null;
  readonly vietaProductExpr: string | null;
  readonly conditionSatisfied?: IntervalSetEntity | readonly ExactScalar[] | undefined;
}

export interface LineParabolaResult {
  readonly kind: 'line-parabola-relation';
  readonly variable: string;
  readonly param: string | null;
  readonly isParametric: boolean;
  readonly intersectionEquation: string;
  readonly intersectionLatex: string;
  readonly relation: LineParabolaRelation;
  readonly discriminant?: ExactScalar | undefined;
  readonly intersections: readonly Coord2DExactPoint[];
  readonly tangentPoint?: Coord2DExactPoint | undefined;
  readonly vieta?: EquationVietaResult | undefined;
  readonly parametricAnalysis?: LineParabolaParamAnalysis | undefined;
}

export interface AlgebraicExtremumOptions {
  readonly variables?: readonly string[] | undefined;
  readonly constraints?: readonly string[] | undefined;
  readonly kind?: 'auto' | 'min' | 'max' | 'both' | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface ExtremumBoundResult {
  readonly kind: 'min' | 'max';
  readonly value: ExactScalar;
  readonly attainedAt: readonly Readonly<Record<string, ExactScalar>>[];
  readonly equalityCondition: string;
}

export interface AlgebraicExtremumResult {
  readonly kind: 'algebraic-extremum';
  readonly expr: string;
  readonly latex: string;
  readonly variables: readonly string[];
  readonly method: 'completing-square' | 'sos-quadratic' | 'rational-delta' | 'am-gm' | 'abs-piecewise' | 'derivative';
  readonly domain: IntervalSetEntity | null;
  readonly canonicalForm: string;
  readonly canonicalLatex: string;
  readonly min: ExtremumBoundResult | null;
  readonly max: ExtremumBoundResult | null;
  readonly unboundedBelow: boolean;
  readonly unboundedAbove: boolean;
}

export interface InequalityTemplateSpec {
  readonly theorem: 'am-gm' | 'cauchy-schwarz' | 'engel';
  readonly terms?: readonly (string | NumberInput)[] | undefined;
  readonly weights?: readonly NumberInput[] | undefined;
  readonly a?: readonly (string | NumberInput)[] | undefined;
  readonly b?: readonly (string | NumberInput)[] | undefined;
  readonly numerators?: readonly (string | NumberInput)[] | undefined;
  readonly denominators?: readonly (string | NumberInput)[] | undefined;
}

export interface VerifyInequalityOptions {
  readonly variables?: readonly string[] | undefined;
  readonly constraints?: readonly string[] | undefined;
  readonly samples?: number | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export type InequalityProofMethod =
  | 'sos'
  | 'am-gm'
  | 'cauchy-schwarz'
  | 'engel'
  | 'polynomial-interval'
  | 'counterexample'
  | 'verified-numeric';

export interface VerifyInequalityResult {
  readonly kind: 'inequality-verification';
  readonly holds: boolean;
  readonly strict: boolean;
  readonly method: InequalityProofMethod;
  readonly lhsExpr: string;
  readonly rhsExpr: string;
  readonly differenceExpr: string;
  readonly latex: string;
  readonly sosDecomposition?: string | undefined;
  readonly sosLatex?: string | undefined;
  readonly equalityConditions: readonly string[];
  readonly counterexample?: Readonly<Record<string, number>> | undefined;
  readonly counterexampleDiff?: number | undefined;
  readonly evaluatedBounds?: Readonly<{ lhs: ExactScalar; rhs: ExactScalar }> | undefined;
}

export type GraphTransformSpec =
  | Readonly<{ kind: 'absY' }>
  | Readonly<{ kind: 'absX' }>
  | Readonly<{ kind: 'reflectX' }>
  | Readonly<{ kind: 'reflectY' }>
  | Readonly<{ kind: 'reflectOrigin' }>
  | Readonly<{ kind: 'translate'; dx?: number | undefined; dy?: number | undefined }>
  | Readonly<{ kind: 'scale'; kx?: number | undefined; ky?: number | undefined }>
  | Readonly<{
      kind: 'affine';
      xScale?: number | undefined;
      xShift?: number | undefined;
      yScale?: number | undefined;
      yShift?: number | undefined;
      wrapAbs?: 'none' | 'absY' | 'absX' | undefined;
    }>;

export type TransformInput =
  | 'absY'
  | 'absX'
  | 'reflectX'
  | 'reflectY'
  | 'reflectOrigin'
  | 'translate'
  | 'scale'
  | 'affine'
  | GraphTransformSpec
  | readonly (
      | 'absY'
      | 'absX'
      | 'reflectX'
      | 'reflectY'
      | 'reflectOrigin'
      | GraphTransformSpec
    )[];

export type DomainConditionKind =
  | 'denominator'
  | 'even-root'
  | 'negative-power'
  | 'logarithm'
  | 'inverse-trig'
  | 'trig-asymptote'
  | 'piecewise';

export interface DomainCondition {
  readonly kind: DomainConditionKind;
  readonly targetExpr: string;
  readonly conditionExpr: string;
  readonly latex: string;
}

export interface ComputeRangeOptions {
  readonly domain?: IntervalSetInput | readonly [number, number] | undefined;
  readonly variable?: string | undefined;
  readonly samples?: number | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export type RangeAnalysisMethod =
  | 'constant'
  | 'linear'
  | 'quadratic'
  | 'homographic'
  | 'rational-quadratic'
  | 'algebraic-composition'
  | 'trigonometric'
  | 'piecewise'
  | 'numeric-limits';

export interface RangeResult {
  readonly kind: 'range-analysis';
  readonly isExact: boolean;
  readonly method: RangeAnalysisMethod;
  readonly domain: IntervalSetEntity;
  readonly rangeSet: IntervalSetEntity;
  readonly notation: string;
  readonly latex: string;
  readonly min: ExactScalar | null;
  readonly max: ExactScalar | null;
  readonly contains: (y: number) => boolean;
}

export type QuadraticSignRelation = '> 0' | '>= 0' | '< 0' | '<= 0';

export type QuadraticSignConditionInput =
  | QuadraticSignRelation
  | '>'
  | '>='
  | '<'
  | '<='
  | 'positive'
  | 'non-negative'
  | 'negative'
  | 'non-positive';

export type QuadraticSignTarget =
  | string
  | Readonly<{
      a: string | NumberInput;
      b: string | NumberInput;
      c: string | NumberInput;
    }>;

export interface QuadraticSignConditionOptions {
  readonly variable?: string | undefined;
  readonly param?: string | undefined;
  readonly condition?: QuadraticSignConditionInput | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface QuadraticDegenerateCase {
  readonly paramValue: ExactScalar;
  readonly bValue: ExactScalar;
  readonly cValue: ExactScalar;
  readonly holdsForAllReal: boolean;
}

export interface QuadraticSignConditionResult {
  readonly kind: 'quadratic-sign-condition';
  readonly variable: string;
  readonly param: string | null;
  readonly isParametric: boolean;
  readonly condition: QuadraticSignRelation;
  readonly aCoeffExpr: string;
  readonly bCoeffExpr: string;
  readonly cCoeffExpr: string;
  readonly discriminantExpr: string;
  readonly discriminantLatex: string;
  readonly reducedDiscriminantExpr: string | null;
  readonly satisfied: boolean;
  readonly quadraticCase: IntervalSetEntity;
  readonly degenerateCases: readonly QuadraticDegenerateCase[];
  readonly solutionSet: IntervalSetEntity;
  readonly notation: string;
  readonly latex: string;
  readonly contains: (paramVal: number) => boolean;
}

export type LinearConstraintOp = '<=' | '<' | '>=' | '>' | '=';

export interface LinearHalfPlaneSpec {
  readonly a: NumberInput;
  readonly b: NumberInput;
  readonly op: LinearConstraintOp;
  readonly c: NumberInput;
}

export type LinearConstraintInput = string | LinearHalfPlaneSpec;

export interface LinearFeasibleRegionOptions {
  readonly variables?: readonly [string, string] | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface LinearRecessionRay {
  readonly dx: ExactScalar;
  readonly dy: ExactScalar;
  readonly coords: Point2D;
}

export interface LinearFeasibleEdge {
  readonly from: Coord2DExactPoint;
  readonly to: Coord2DExactPoint;
  readonly strict: boolean;
}

export type FeasibleRegionStatus = 'bounded-polygon' | 'unbounded' | 'infeasible';

export interface LinearFeasibleRegionResult {
  readonly kind: 'linear-feasible-region';
  readonly variables: readonly [string, string];
  readonly status: FeasibleRegionStatus;
  readonly isFeasible: boolean;
  readonly isBounded: boolean;
  readonly hasStrictBoundaries: boolean;
  readonly vertices: readonly Coord2DExactPoint[];
  readonly edges: readonly LinearFeasibleEdge[];
  readonly recessionRays: readonly LinearRecessionRay[];
  readonly area: ExactScalar | null;
  readonly xBounds: readonly [ExactScalar | null, ExactScalar | null];
  readonly yBounds: readonly [ExactScalar | null, ExactScalar | null];
  readonly contains: (x: number, y: number) => boolean;
}

export type LinearProgramGoal = 'max' | 'min' | 'both';

export type LinearObjectiveInput =
  | string
  | Readonly<{
      a: NumberInput;
      b: NumberInput;
      c?: NumberInput | undefined;
    }>;

export interface LinearProgram2DSpec {
  readonly objective: LinearObjectiveInput;
  readonly constraints: readonly LinearConstraintInput[];
  readonly goal?: LinearProgramGoal | undefined;
}

export interface LinearProgram2DOptions {
  readonly variables?: readonly [string, string] | undefined;
  readonly goal?: LinearProgramGoal | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface LinearVertexEvaluation {
  readonly point: Coord2DExactPoint;
  readonly value: ExactScalar;
}

export interface LinearProgramOptimum {
  readonly kind: 'max' | 'min';
  readonly value: ExactScalar;
  readonly attained: boolean;
  readonly optimalVertices: readonly Coord2DExactPoint[];
  readonly hasMultipleOptimalSolutions: boolean;
}

export type LinearProgramStatus = 'optimal' | 'unbounded' | 'infeasible';

export interface LinearProgram2DResult {
  readonly kind: 'linear-program-2d';
  readonly variables: readonly [string, string];
  readonly objectiveExpr: string;
  readonly objectiveLatex: string;
  readonly status: LinearProgramStatus;
  readonly feasibleRegion: LinearFeasibleRegionResult;
  readonly vertexEvaluations: readonly LinearVertexEvaluation[];
  readonly max: LinearProgramOptimum | null;
  readonly min: LinearProgramOptimum | null;
  readonly unboundedAbove: boolean;
  readonly unboundedBelow: boolean;
}

export type AngleConversionUnit = 'rad' | 'deg' | 'grad';

export interface ConvertAngleDms {
  readonly sign: 1 | -1;
  readonly degrees: number;
  readonly minutes: number;
  readonly seconds: number;
  readonly formatted: string;
}

export interface ConvertAngleTrigValues {
  readonly sin: ExactScalar;
  readonly cos: ExactScalar;
  readonly tan: ExactScalar | null;
  readonly cot: ExactScalar | null;
}

export interface ConvertAngleOptions {
  readonly from?: AngleConversionUnit | undefined;
  readonly to?: AngleConversionUnit | undefined;
  readonly normalize?: boolean | undefined;
}

export interface ConvertAngleResult {
  readonly kind: 'angle-conversion';
  readonly from: AngleConversionUnit;
  readonly to: AngleConversionUnit;
  readonly value: number;
  readonly radians: number;
  readonly degrees: number;
  readonly gradians: number;
  readonly normalizedRadians: number;
  readonly normalizedDegrees: number;
  readonly piMultiple: ExactScalar | null;
  readonly exact: string;
  readonly latex: string;
  readonly dms: ConvertAngleDms;
  readonly quadrant:
    | 1
    | 2
    | 3
    | 4
    | 'axis-positive-x'
    | 'axis-positive-y'
    | 'axis-negative-x'
    | 'axis-negative-y';
  readonly trigValues: ConvertAngleTrigValues;
}

export interface ComputePeriodOptions {
  readonly variable?: string | undefined;
  readonly range?: readonly [number, number] | undefined;
  readonly samples?: number | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface PeriodComponentSummary {
  readonly termExpr: string;
  readonly period: number;
  readonly exact: string;
}

export interface PeriodResult {
  readonly kind: 'period-analysis';
  readonly isPeriodic: boolean;
  readonly isConstant: boolean;
  readonly isExact: boolean;
  readonly period: number | null;
  readonly piMultiple: BigRat | null;
  readonly exact: string | null;
  readonly latex: string | null;
  readonly componentPeriods: readonly PeriodComponentSummary[];
}

export type TrigTransformMode =
  | 'simplify'
  | 'expand'
  | 'reduce-power'
  | 'product-to-sum'
  | 'sum-to-product'
  | 'to-sin-cos'
  | 'evaluate-exact';

export interface TrigTransformOptions {
  readonly mode?: TrigTransformMode | undefined;
  readonly variable?: string | undefined;
  readonly verifyNumeric?: boolean | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface TrigTransformResult {
  readonly kind: 'trig-transform';
  readonly mode: TrigTransformMode;
  readonly expr: string;
  readonly latex: string;
  readonly isConstant: boolean;
  readonly exactValue: ExactScalar | null;
  readonly appliedRules: readonly string[];
  readonly verifiedEquivalence: boolean | null;
}

export type TrigEquationType =
  | 'basic-sin'
  | 'basic-cos'
  | 'basic-tan'
  | 'basic-cot'
  | 'matching-trig'
  | 'linear-sin-cos'
  | 'polynomial-in-trig'
  | 'homogeneous-deg2'
  | 'symmetric-sin-cos'
  | 'product'
  | 'rational'
  | 'constant';

export type TrigEquationStatus = 'solved' | 'no-solution' | 'infinite';

export interface TrigSolutionFamily {
  readonly baseExpr: string;
  readonly periodExpr: string;
  readonly latex: string;
  readonly expr: string;
  readonly baseValue: number;
  readonly periodValue: number;
  readonly paramSymbol: string;
  readonly sampleAt: (k: number) => number;
}

export interface TrigEquationOptions {
  readonly variable?: string | undefined;
  readonly param?: string | undefined;
  readonly range?: readonly [number, number] | undefined;
  readonly angleUnit?: AngleUnit | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface TrigEquationResult {
  readonly kind: 'trig-equation-solution';
  readonly variable: string;
  readonly equationType: TrigEquationType;
  readonly status: TrigEquationStatus;
  readonly normalizedExpr: string;
  readonly latex: string;
  readonly angleUnit: AngleUnit;
  readonly domainConditions: readonly string[];
  readonly families: readonly TrigSolutionFamily[];
  readonly extraneousFamilies: readonly TrigSolutionFamily[];
  readonly rangeSolutions: readonly ExactScalar[];
  readonly evaluateInRange: (range: readonly [number, number]) => readonly ExactScalar[];
}

export type SequenceMode = 'explicit' | 'recurrence' | 'arithmetic' | 'geometric';

export type SequenceMonotonicity =
  | 'strictly-increasing'
  | 'increasing'
  | 'strictly-decreasing'
  | 'decreasing'
  | 'constant'
  | 'alternating'
  | 'non-monotonic';

export type SequenceRecurrenceIndexConvention = 'prev' | 'target';

export interface SequenceRecurrenceSpec {
  readonly recurrence: string | ((prev: readonly number[], n: number) => number);
  readonly initial: readonly NumberInput[];
  readonly prevVars?: readonly string[] | undefined;
  readonly variable?: string | undefined;
  readonly indexConvention?: SequenceRecurrenceIndexConvention | undefined;
}

export type SequenceProgressionSpec =
  | Readonly<{
      kind: 'arithmetic';
      firstTerm: NumberInput;
      diff: NumberInput;
    }>
  | Readonly<{
      kind: 'geometric';
      firstTerm: NumberInput;
      ratio: NumberInput;
    }>;

export type SequenceSpec =
  | string
  | ((n: number) => number)
  | SequenceRecurrenceSpec
  | SequenceProgressionSpec;

export interface CreateSequenceOptions {
  readonly id?: Identifier | undefined;
  readonly variable?: string | undefined;
  readonly startIndex?: number | undefined;
  readonly context?: ContextStore<BaseEntity<CoreEntityKind>> | undefined;
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

export interface SequenceEntity extends BaseEntity<'sequence'> {
  readonly mode: SequenceMode;
  readonly variable: string;
  readonly startIndex: number;
  readonly order: number;
  readonly expr: string | null;
  readonly latex: string | null;
  readonly recurrenceExpr: string | null;
  readonly generalTermExpr: string | null;
  readonly generalTermLatex: string | null;
  readonly initialTerms: readonly ExactScalar[];
  readonly evaluate: (n: number) => number;
  readonly term: (n: number) => number;
  readonly termExact: (n: number) => ExactScalar;
  readonly terms: (count: number, fromIndex?: number) => readonly number[];
  readonly termsExact: (count: number, fromIndex?: number) => readonly ExactScalar[];
  readonly partialSum: (count: number, fromIndex?: number) => number;
  readonly partialSumExact: (count: number, fromIndex?: number) => ExactScalar;
}

export type SequenceTarget = SequenceEntity | SequenceSpec;

export interface SequenceAnalysisOptions {
  readonly variable?: string | undefined;
  readonly startIndex?: number | undefined;
  readonly sampleCount?: number | undefined;
  readonly checkCount?: number | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface SequenceAnalysisResult {
  readonly kind: 'sequence-analysis';
  readonly mode: SequenceMode;
  readonly startIndex: number;
  readonly order: number;
  readonly expr: string | null;
  readonly latex: string | null;
  readonly closedFormExpr: string | null;
  readonly closedFormLatex: string | null;
  readonly firstTerms: readonly ExactScalar[];
  readonly partialSums: readonly ExactScalar[];
  readonly firstDifferences: readonly ExactScalar[];
  readonly consecutiveRatios: readonly (ExactScalar | null)[];
  readonly monotonicity: SequenceMonotonicity;
  readonly isIncreasing: boolean;
  readonly isStrictlyIncreasing: boolean;
  readonly isDecreasing: boolean;
  readonly isStrictlyDecreasing: boolean;
  readonly isMonotonic: boolean;
  readonly monotonicityProof: 'symbolic' | 'numeric';
  readonly boundedBelow: boolean;
  readonly boundedAbove: boolean;
  readonly isBounded: boolean;
  readonly lowerBound: ExactScalar | null;
  readonly upperBound: ExactScalar | null;
  readonly boundednessProof: 'symbolic' | 'numeric';
  readonly isArithmetic: boolean;
  readonly arithmeticDiff: ExactScalar | null;
  readonly isGeometric: boolean;
  readonly geometricRatio: ExactScalar | null;
  readonly convergenceHint:
    | 'convergent'
    | 'divergent-pos-inf'
    | 'divergent-neg-inf'
    | 'oscillating'
    | 'unknown';
}

export type ProgressionType = 'arithmetic' | 'geometric';

export interface ProgressionSpec {
  readonly type: ProgressionType;
  readonly firstTerm?: NumberInput | undefined;
  readonly u1?: NumberInput | undefined;
  readonly diff?: NumberInput | undefined;
  readonly d?: NumberInput | undefined;
  readonly ratio?: NumberInput | undefined;
  readonly q?: NumberInput | undefined;
  readonly terms?: readonly (readonly [number, NumberInput])[] | undefined;
  readonly sumAt?: readonly [number, NumberInput] | undefined;
  readonly n?: number | undefined;
  readonly un?: NumberInput | undefined;
  readonly Sn?: NumberInput | undefined;
  readonly positiveRatioOnly?: boolean | undefined;
}

export interface ProgressionOptions {
  readonly count?: number | undefined;
  readonly targetN?: number | undefined;
  readonly startIndex?: number | undefined;
  readonly positiveRatioOnly?: boolean | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface ProgressionBranch {
  readonly u1: ExactScalar;
  readonly step: ExactScalar;
  readonly generalTermExpr: string;
  readonly generalTermLatex: string;
  readonly sumFormulaExpr: string;
  readonly sumFormulaLatex: string;
  readonly termAtN: ExactScalar | null;
  readonly sumAtN: ExactScalar | null;
  readonly firstTerms: readonly ExactScalar[];
  readonly partialSums: readonly ExactScalar[];
  readonly isInfiniteConvergent: boolean;
  readonly infiniteSum: ExactScalar | null;
  readonly term: (n: number) => number;
  readonly termExact: (n: number) => ExactScalar;
  readonly sum: (n: number) => number;
  readonly sumExact: (n: number) => ExactScalar;
}

export interface ProgressionResult extends ProgressionBranch {
  readonly kind: 'progression-solution';
  readonly type: ProgressionType;
  readonly startIndex: number;
  readonly branchCount: number;
  readonly branches: readonly ProgressionBranch[];
}

// ============================================================================
// Wave 12: Symbolic Differentiation, Differential, Tangents, Symmetry & Parametric Calculus
// ============================================================================

export interface ComputeDerivativeOptions {
  readonly at?: number | undefined;
  readonly order?: number | undefined;
  readonly variable?: string | undefined;
  readonly step?: number | undefined;
  readonly id?: Identifier | undefined;
  readonly context?: ContextStore<BaseEntity<CoreEntityKind>> | undefined;
}

export interface DeriveDerivativeOptions {
  readonly order?: number | undefined;
  readonly variable?: string | undefined;
  readonly step?: number | undefined;
  readonly id?: Identifier | undefined;
  readonly context?: ContextStore<BaseEntity<CoreEntityKind>> | undefined;
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

export interface DerivativeResult {
  readonly kind: 'derivative-analysis';
  readonly order: number;
  readonly variable: string;
  readonly isSymbolic: boolean;
  readonly expr: string | null;
  readonly latex: string | null;
  readonly at: number | null;
  readonly value: number | null;
  readonly exactValue: ExactScalar | null;
  readonly derivativeFunction: BaseEntity<'function'> & {
    readonly expr?: string | undefined;
    readonly variable: string;
    readonly params: Readonly<Record<string, number>>;
    readonly domain?: readonly [number, number] | undefined;
    readonly evaluate: (x: number, params?: Readonly<Record<string, number>>) => number;
  };
  readonly evaluate: (x: number, params?: Readonly<Record<string, number>>) => number;
}

export interface ComputeDifferentialOptions {
  readonly at?: number | undefined;
  readonly dx?: number | undefined;
  readonly x?: number | undefined;
  readonly variable?: string | undefined;
}

export interface DifferentialResult {
  readonly kind: 'differential-analysis';
  readonly variable: string;
  readonly isSymbolic: boolean;
  readonly derivativeExpr: string | null;
  readonly derivativeLatex: string | null;
  readonly differentialExpr: string | null;
  readonly differentialLatex: string | null;
  readonly at: number | null;
  readonly dx: number | null;
  readonly valueAt: number | null;
  readonly slopeAt: number | null;
  readonly differential: number | null;
  readonly linearExpr: string | null;
  readonly linearLatex: string | null;
  readonly linearApproximation: number | null;
  readonly actualValue: number | null;
  readonly actualChange: number | null;
  readonly approximationError: number | null;
  readonly exactSlope: ExactScalar | null;
  readonly exactDifferential: ExactScalar | null;
  readonly linearize: ((x: number) => number) | null;
}

export type TangentLineMode =
  | 'at'
  | 'atY'
  | 'slope'
  | 'parallel'
  | 'perpendicular'
  | 'through';

export interface TangentLineItem {
  readonly contactPoint: Point2D;
  readonly exactX0: ExactScalar | null;
  readonly exactY0: ExactScalar | null;
  readonly slope: number;
  readonly exactSlope: ExactScalar | null;
  readonly intercept: number;
  readonly exactIntercept: ExactScalar | null;
  readonly equation: string;
  readonly latex: string;
  readonly evaluate: (x: number) => number;
}

export interface SolveTangentLinesOptions {
  readonly at?: number | undefined;
  readonly atY?: number | undefined;
  readonly slope?: number | undefined;
  readonly parallelTo?: string | Readonly<{ slope: number; intercept: number }> | undefined;
  readonly perpendicularTo?: string | Readonly<{ slope: number; intercept: number }> | undefined;
  readonly through?: Point2D | undefined;
  readonly range?: readonly [number, number] | undefined;
  readonly variable?: string | undefined;
  readonly samples?: number | undefined;
  readonly tolerance?: number | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface TangentLinesResult {
  readonly kind: 'tangent-lines';
  readonly mode: TangentLineMode;
  readonly variable: string;
  readonly isExact: boolean;
  readonly targetSlope: number | null;
  readonly throughPoint: Point2D | null;
  readonly tangents: readonly TangentLineItem[];
  readonly count: number;
  readonly excludedCoincidentCount: number;
}

export interface SymmetryAxisInfo {
  readonly x0: number;
  readonly exactX0: ExactScalar | null;
  readonly equation: string;
  readonly latex: string;
}

export interface SymmetryCenterInfo {
  readonly point: Point2D;
  readonly exactX: ExactScalar | null;
  readonly exactY: ExactScalar | null;
  readonly notation: string;
  readonly latex: string;
}

export interface VariationModelColumn {
  readonly x: string;
  readonly kind: 'boundary' | 'extremum' | 'stationary' | 'discontinuity';
  readonly derivativeSign: string;
  readonly y: string;
  readonly leftLimit?: string | undefined;
  readonly rightLimit?: string | undefined;
  readonly doubleBar: boolean;
}

export type ParametricCalculusMode = 'monotonicity' | 'extremum' | 'root-count';

export interface ParametricCalculusSpec {
  readonly expr?: string | undefined;
  readonly equation?: string | undefined;
  readonly mode: ParametricCalculusMode;
  readonly direction?: 'increasing' | 'decreasing' | undefined;
  readonly interval?: IntervalSetInput | readonly [number, number] | undefined;
  readonly strict?: boolean | undefined;
  readonly extremumCount?: number | undefined;
  readonly extremumKind?: 'max' | 'min' | '1-max-2-min' | '2-max-1-min' | 'any' | undefined;
  readonly extremumAt?: number | undefined;
  readonly extremumCondition?: string | undefined;
  readonly rootCount?: number | undefined;
  readonly rootCountOp?: '=' | '>=' | '<=' | '>' | '<' | undefined;
}

export interface SolveParametricCalculusOptions {
  readonly variable?: string | undefined;
  readonly param?: string | undefined;
  readonly mode?: ParametricCalculusMode | undefined;
  readonly direction?: 'increasing' | 'decreasing' | undefined;
  readonly interval?: IntervalSetInput | readonly [number, number] | undefined;
  readonly strict?: boolean | undefined;
  readonly extremumCount?: number | undefined;
  readonly extremumKind?: 'max' | 'min' | '1-max-2-min' | '2-max-1-min' | 'any' | undefined;
  readonly extremumAt?: number | undefined;
  readonly extremumCondition?: string | undefined;
  readonly rootCount?: number | undefined;
  readonly rootCountOp?: '=' | '>=' | '<=' | '>' | '<' | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface ParametricCalculusCase {
  readonly label: string;
  readonly count: number | null;
  readonly conditionSet: IntervalSetEntity;
  readonly notation: string;
  readonly latex: string;
}

export interface ParametricCalculusResult {
  readonly kind: 'parametric-calculus';
  readonly mode: ParametricCalculusMode;
  readonly variable: string;
  readonly param: string;
  readonly expr: string;
  readonly derivativeExpr: string | null;
  readonly isExact: boolean;
  readonly solutionSet: IntervalSetEntity;
  readonly notation: string;
  readonly latex: string;
  readonly cases: readonly ParametricCalculusCase[];
  readonly contains: (paramVal: number) => boolean;
}

// ============================================================================
// Wave 13: Symbolic Antiderivative, Cross-Section Volume & Integral Equations
// ============================================================================

export interface ComputeAntiderivativeOptions {
  readonly variable?: string | undefined;
  readonly constant?: NumberInput | undefined;
  readonly at?: Point2D | Readonly<{ readonly x: number; readonly y: number }> | undefined;
  readonly lowerBound?: number | undefined;
  readonly steps?: number | undefined;
  readonly id?: Identifier | undefined;
  readonly context?: ContextStore<BaseEntity<CoreEntityKind>> | undefined;
}

export interface DeriveAntiderivativeOptions {
  readonly variable?: string | undefined;
  readonly constant?: NumberInput | undefined;
  readonly at?: Point2D | Readonly<{ readonly x: number; readonly y: number }> | undefined;
  readonly lowerBound?: number | undefined;
  readonly steps?: number | undefined;
  readonly id?: Identifier | undefined;
  readonly context?: ContextStore<BaseEntity<CoreEntityKind>> | undefined;
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

export interface AntiderivativeResult {
  readonly kind: 'antiderivative-analysis';
  readonly variable: string;
  readonly isSymbolic: boolean;
  readonly integrandExpr: string | null;
  readonly expr: string | null;
  readonly latex: string | null;
  readonly generalExpr: string | null;
  readonly generalLatex: string | null;
  readonly constantValue: number | null;
  readonly exactConstant: ExactScalar | null;
  readonly verifiedByDerivative: boolean;
  readonly antiderivativeFunction: BaseEntity<'function'> & {
    readonly expr?: string | undefined;
    readonly variable: string;
    readonly params: Readonly<Record<string, number>>;
    readonly domain?: readonly [number, number] | undefined;
    readonly evaluate: (x: number, params?: Readonly<Record<string, number>>) => number;
  };
  readonly evaluate: (x: number, params?: Readonly<Record<string, number>>) => number;
}

export type CrossSectionShape =
  | 'raw'
  | 'square'
  | 'equilateral-triangle'
  | 'semicircle'
  | 'circle';

export interface ComputeCrossSectionVolumeOptions {
  readonly range: readonly [number, number];
  readonly shape?: CrossSectionShape | undefined;
  readonly steps?: number | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface CrossSectionVolumeResult {
  readonly kind: 'cross-section-volume';
  readonly volume: number;
  readonly range: readonly [number, number];
  readonly shape: CrossSectionShape;
  readonly steps: number;
  readonly minSectionArea: number;
  readonly maxSectionArea: number;
}

export type IntegralEquationMode =
  | 'ivp'
  | 'linear-ode'
  | 'separable-ode'
  | 'definite-integral-param'
  | 'volterra-derivative'
  | 'functional-symmetry';

export interface SolveIntegralEquationSpec {
  readonly equation?: string | undefined;
  readonly mode?: IntegralEquationMode | undefined;
  readonly derivative?: string | ((x: number) => number) | undefined;
  readonly coeffDerivative?: string | undefined;
  readonly coeffFunction?: string | undefined;
  readonly rhs?: string | undefined;
  readonly at?: Point2D | Readonly<{ readonly x: number; readonly y: number }> | undefined;
  readonly evaluateAt?: number | undefined;
  readonly integralRange?: readonly [number, number] | undefined;
  readonly variable?: string | undefined;
  readonly steps?: number | undefined;
  readonly id?: Identifier | undefined;
  readonly context?: ContextStore<BaseEntity<CoreEntityKind>> | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export type SolveIntegralEquationOptions = Omit<SolveIntegralEquationSpec, 'equation'>;

export interface IntegralEquationResult {
  readonly kind: 'integral-equation-solution';
  readonly mode: IntegralEquationMode;
  readonly variable: string;
  readonly isSymbolic: boolean;
  readonly expr: string | null;
  readonly latex: string | null;
  readonly constantValue: number | null;
  readonly exactConstant: ExactScalar | null;
  readonly solutionFunction: BaseEntity<'function'> & {
    readonly expr?: string | undefined;
    readonly variable: string;
    readonly params: Readonly<Record<string, number>>;
    readonly domain?: readonly [number, number] | undefined;
    readonly evaluate: (x: number, params?: Readonly<Record<string, number>>) => number;
  };
  readonly evaluate: (x: number, params?: Readonly<Record<string, number>>) => number;
  readonly evaluatedAt: Point2D | null;
  readonly integralRange: readonly [number, number] | null;
  readonly integralValue: number | null;
}

// ============================================================================
// Wave 14: Sequence Limits, Interval Continuity & Intermediate Value Theorem
// ============================================================================

export type SequenceLimitStatus = 'finite' | 'infinite' | 'oscillating' | 'indeterminate';

export interface ComputeSequenceLimitOptions {
  readonly variable?: string | undefined;
  readonly startIndex?: number | undefined;
  readonly maxSteps?: number | undefined;
  readonly tolerance?: number | undefined;
  readonly epsilon?: number | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface SequenceLimitResult {
  readonly kind: 'sequence-limit';
  readonly status: SequenceLimitStatus;
  readonly exists: boolean;
  readonly value: number | null;
  readonly exactValue: ExactScalar | null;
  readonly latex: string | null;
  readonly method: 'symbolic' | 'asymptotic' | 'numeric';
  readonly indeterminateForm: string | null;
  readonly expr: string | null;
  readonly tailTerms: readonly number[];
  readonly convergenceIndex?: number | null | undefined;
}

export interface IntervalDiscontinuityPoint {
  readonly at: number;
  readonly exactAt: ExactScalar | null;
  readonly type: 'removable' | 'jump' | 'infinite' | 'missing' | 'domain-gap';
  readonly value: number | null;
  readonly leftLimit: number | null;
  readonly rightLimit: number | null;
}

export interface ComputeIntervalContinuityOptions {
  readonly range: readonly [number, number];
  readonly leftClosed?: boolean | undefined;
  readonly rightClosed?: boolean | undefined;
  readonly variable?: string | undefined;
  readonly samples?: number | undefined;
  readonly tolerance?: number | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface IntervalContinuityResult {
  readonly kind: 'interval-continuity';
  readonly continuous: boolean;
  readonly range: readonly [number, number];
  readonly leftClosed: boolean;
  readonly rightClosed: boolean;
  readonly variable: string;
  readonly isDefinedOnInterval: boolean;
  readonly discontinuities: readonly IntervalDiscontinuityPoint[];
  readonly continuousIntervals: IntervalSetEntity;
  readonly leftEndpointValue: number | null;
  readonly rightEndpointValue: number | null;
  readonly leftEndpointRightLimit: number | null;
  readonly rightEndpointLeftLimit: number | null;
  readonly method: 'symbolic-hybrid' | 'numeric';
}

export interface VerifyIntermediateValueOptions {
  readonly range: readonly [number, number];
  readonly targetValue?: number | undefined;
  readonly rhs?: string | ((x: number) => number) | undefined;
  readonly variable?: string | undefined;
  readonly samples?: number | undefined;
  readonly tolerance?: number | undefined;
  readonly maxWitnesses?: number | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface IntermediateValueResult {
  readonly kind: 'intermediate-value-theorem';
  readonly holds: boolean;
  readonly continuousOnClosedInterval: boolean;
  readonly range: readonly [number, number];
  readonly targetValue: number;
  readonly leftValue: number | null;
  readonly rightValue: number | null;
  readonly diffAtLeft: number | null;
  readonly diffAtRight: number | null;
  readonly signChangeGuaranteed: boolean;
  readonly hasSolution: boolean;
  readonly witnesses: readonly number[];
  readonly residualAtWitnesses: readonly number[];
  readonly continuity: IntervalContinuityResult;
  readonly reason: string;
}

// ============================================================================
// Wave 15: Exponential & Logarithmic Equations & Inequalities
// ============================================================================

export type ExpLogEquationType =
  | 'basic-exp'
  | 'same-base-exp'
  | 'logarithmic-method'
  | 'substitution-exp'
  | 'homogeneous-exp'
  | 'conjugate-exp'
  | 'basic-log'
  | 'same-base-log'
  | 'change-base-log'
  | 'substitution-log'
  | 'mixed-exp-log'
  | 'monotonicity'
  | 'product'
  | 'constant';

export interface ExpLogEquationOptions {
  readonly variable?: string | undefined;
  readonly range?: readonly [number, number] | undefined;
  readonly tolerance?: number | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface ExpLogEquationResult {
  readonly kind: 'exp-log-equation-solution';
  readonly variable: string;
  readonly equationType: ExpLogEquationType;
  readonly status: EquationSolutionStatus;
  readonly normalizedExpr: string;
  readonly latex: string;
  readonly domain: IntervalSetEntity;
  readonly domainConditions: readonly string[];
  readonly excludedValues: readonly ExactScalar[];
  readonly solutions: readonly ExactScalar[];
  readonly extraneousRoots: readonly ExactScalar[];
  readonly solutionSet: IntervalSetEntity;
}

export interface ExpLogInequalityOptions {
  readonly variable?: string | undefined;
  readonly range?: readonly [number, number] | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface ExpLogInequalityResult {
  readonly kind: 'exp-log-inequality-solution';
  readonly variable: string;
  readonly isSystem: boolean;
  readonly domain: IntervalSetEntity;
  readonly domainConditions: readonly string[];
  readonly solutionSet: IntervalSetEntity;
  readonly criticalPoints: readonly ExactScalar[];
  readonly signSegments: readonly InequalitySignSegment[];
  readonly notation: string;
  readonly latex: string;
  readonly contains: (x: number) => boolean;
}

// ============================================================================
// Wave 16: Complex Numbers, Plane Analytic Geometry & Continuous Probability
// ============================================================================

export type ComplexInput =
  | number
  | string
  | readonly [NumberInput, NumberInput]
  | Readonly<{
      readonly re?: NumberInput | undefined;
      readonly im?: NumberInput | undefined;
      readonly r?: number | undefined;
      readonly theta?: number | undefined;
    }>;

export interface ComplexNumberResult {
  readonly kind: 'complex-number';
  readonly re: number;
  readonly im: number;
  readonly exactRe: ExactScalar | null;
  readonly exactIm: ExactScalar | null;
  readonly modulus: number;
  readonly exactModulus: ExactScalar | null;
  readonly argument: number;
  readonly argumentDeg: number;
  readonly conjugate: Readonly<{
    readonly re: number;
    readonly im: number;
    readonly cartesian: string;
    readonly latex: string;
  }>;
  readonly polarForm: Readonly<{
    readonly r: number;
    readonly theta: number;
    readonly cartesian: string;
    readonly latex: string;
  }>;
  readonly cartesian: string;
  readonly latex: string;
  readonly isReal: boolean;
  readonly isPureImaginary: boolean;
  readonly isZero: boolean;
}

export type ComplexOperationKind =
  | 'evaluate'
  | 'add'
  | 'sub'
  | 'mul'
  | 'div'
  | 'pow'
  | 'roots'
  | 'solve';

export interface ComputeComplexOptions {
  readonly op?: ComplexOperationKind | undefined;
  readonly other?: ComplexInput | undefined;
  readonly power?: number | undefined;
  readonly rootOrder?: number | undefined;
  readonly at?: ComplexInput | undefined;
  readonly variable?: string | undefined;
  readonly equation?: string | undefined;
  readonly vars?: Readonly<Record<string, ComplexInput>> | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface ComplexAnalysisResult {
  readonly kind: 'complex-analysis';
  readonly operation: ComplexOperationKind;
  readonly value: ComplexNumberResult;
  readonly roots: readonly ComplexNumberResult[];
  readonly solutions: readonly ComplexNumberResult[];
  readonly polynomialCoeffs: readonly ComplexNumberResult[];
  readonly discriminant: ComplexNumberResult | null;
  readonly vieta: Readonly<{
    readonly sum: ComplexNumberResult;
    readonly product: ComplexNumberResult;
  }> | null;
}

export type ComplexLocusType = 'circle' | 'line' | 'ellipse' | 'point' | 'empty';

export type ComplexLocusExtremumSpec =
  | string
  | Readonly<{
      readonly target: string;
      readonly kind?: 'min' | 'max' | 'both' | undefined;
    }>;

export interface ComputeComplexLocusOptions {
  readonly extremum?: ComplexLocusExtremumSpec | undefined;
  readonly kind?: 'min' | 'max' | 'both' | undefined;
  readonly samples?: number | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface ComplexLocusExtremumItem {
  readonly value: number;
  readonly exact: ExactScalar | null;
  readonly z: ComplexNumberResult;
  readonly point: Point2D;
}

export interface ComplexLocusResult {
  readonly kind: 'complex-locus';
  readonly locusType: ComplexLocusType;
  readonly equation: string;
  readonly latex: string;
  readonly center: ComplexNumberResult | null;
  readonly radius: number | null;
  readonly exactRadius: ExactScalar | null;
  readonly line: Readonly<{
    readonly a: number;
    readonly b: number;
    readonly c: number;
    readonly equation: string;
    readonly latex: string;
  }> | null;
  readonly ellipse: Readonly<{
    readonly foci: readonly [ComplexNumberResult, ComplexNumberResult];
    readonly majorRadius: number;
    readonly minorRadius: number;
    readonly focalHalfDistance: number;
    readonly eccentricity: number;
  }> | null;
  readonly extremumTarget: string | null;
  readonly min: ComplexLocusExtremumItem | null;
  readonly max: ComplexLocusExtremumItem | null;
}

export interface ConicLineEquation {
  readonly a: number;
  readonly b: number;
  readonly c: number;
  readonly slope: number | null;
  readonly intercept: number | null;
  readonly isVertical: boolean;
  readonly isHorizontal: boolean;
  readonly equation: string;
  readonly latex: string;
}

export interface ComputeConicOptions {
  readonly tangentAt?: Point2D | undefined;
  readonly tangentSlope?: number | undefined;
  readonly tangentThrough?: Point2D | undefined;
  readonly bounds?: Bounds | undefined;
  readonly samples?: number | undefined;
}

export interface PolarTangentInfo {
  readonly theta: number;
  readonly r: number;
  readonly drDtheta: number;
  readonly point: Point2D;
  readonly dxDtheta: number;
  readonly dyDtheta: number;
  readonly slope: number | null;
  readonly isVertical: boolean;
  readonly isHorizontal: boolean;
  readonly line: ConicLineEquation;
}

export interface ComputePolarAnalysisOptions {
  readonly range?: readonly [number, number] | undefined;
  readonly at?: number | undefined;
  readonly steps?: number | undefined;
  readonly samples?: number | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface PolarAnalysisResult {
  readonly kind: 'polar-analysis';
  readonly thetaRange: readonly [number, number];
  readonly arcLength: number;
  readonly sectorArea: number;
  readonly rMin: number;
  readonly rMax: number;
  readonly poleAngles: readonly number[];
  readonly symmetry: Readonly<{
    readonly xAxis: boolean;
    readonly yAxis: boolean;
    readonly origin: boolean;
  }>;
  readonly bounds: Bounds;
  readonly tangent: PolarTangentInfo | null;
  readonly horizontalTangents: readonly PolarTangentInfo[];
  readonly verticalTangents: readonly PolarTangentInfo[];
}

export interface ComputeImplicitAnalysisOptions {
  readonly bounds?: Bounds | undefined;
  readonly resolution?: number | undefined;
  readonly at?: Point2D | undefined;
  readonly level?: number | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface ImplicitTangentInfo {
  readonly point: Point2D;
  readonly value: number;
  readonly fx: number;
  readonly fy: number;
  readonly gradient: Point2D;
  readonly isSingular: boolean;
  readonly isVerticalTangent: boolean;
  readonly isHorizontalTangent: boolean;
  readonly tangentLine: ConicLineEquation | null;
  readonly normalLine: ConicLineEquation | null;
}

export interface ImplicitAnalysisResult {
  readonly kind: 'implicit-analysis';
  readonly level: number;
  readonly bounds: Bounds;
  readonly resolution: number;
  readonly segments: readonly (readonly [Point2D, Point2D])[];
  readonly contours: readonly (readonly Point2D[])[];
  readonly totalArcLength: number;
  readonly pointsCount: number;
  readonly tangent: ImplicitTangentInfo | null;
}

export type ContinuousDistributionFamily = 'custom' | 'uniform' | 'exponential' | 'normal';

export interface ContinuousDistributionFamilySpec {
  readonly family?: ContinuousDistributionFamily | undefined;
  readonly pdf?: unknown;
  readonly range?: readonly [number, number] | undefined;
  readonly a?: number | undefined;
  readonly b?: number | undefined;
  readonly lambda?: number | undefined;
  readonly mean?: number | undefined;
  readonly stdDev?: number | undefined;
}

export interface ComputeContinuousDistributionOptions {
  readonly range?: readonly [number, number] | undefined;
  readonly normalize?: boolean | undefined;
  readonly interval?: readonly [number, number] | undefined;
  readonly at?: number | undefined;
  readonly quantile?: number | undefined;
  readonly steps?: number | undefined;
  readonly signal?: AbortSignalLike | undefined;
}

export interface ContinuousDistributionResult {
  readonly kind: 'continuous-distribution';
  readonly family: ContinuousDistributionFamily;
  readonly support: readonly [number, number];
  readonly rawIntegral: number;
  readonly normalizationFactor: number;
  readonly isNormalized: boolean;
  readonly mean: number;
  readonly secondMoment: number;
  readonly variance: number;
  readonly stdDev: number;
  readonly median: number;
  readonly mode: number;
  readonly skewness: number;
  readonly pdf: (x: number) => number;
  readonly cdf: (x: number) => number;
  readonly probability: (c: number, d: number) => number;
  readonly quantile: (p: number) => number;
  readonly intervalProbability: number | null;
  readonly cdfAt: number | null;
  readonly quantileValue: number | null;
}

export interface WelfordStatsResult {
  readonly n: number;
  readonly mean: number;
  readonly m2: number;
  readonly varPop: number;
  readonly varSample: number;
}

