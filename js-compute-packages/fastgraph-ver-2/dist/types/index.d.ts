/** Valid identifier matching /^[A-Za-z][A-Za-z0-9_-]*$/. */
export type Identifier = string;
/** Supported core entity kinds for fastgraph. */
export type CoreEntityKind = 'graph' | 'point-set' | 'lattice-polygon' | 'grid';
/** Base immutable entity contract shared across all packages. */
export interface BaseEntity<K extends string = CoreEntityKind> {
    readonly kind: K;
    readonly id: Identifier;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
}
/** Generic discriminated immutable payload. */
export type Payload<K extends string, T extends Record<string, unknown>> = Readonly<{
    readonly kind: K;
} & T>;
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
export type ErrorCode = 'INVALID_OPTION' | 'INVALID_ID' | 'MISSING_FIELD' | 'NOT_FOUND' | 'DUPLICATE_ID' | 'WRONG_KIND' | 'INVALID_INPUT' | 'PARSE_ERROR' | 'COMPUTATION_FAILED' | 'LIMIT_EXCEEDED' | 'ABORTED' | 'IO_ERROR';
export type ErrorDetails = Readonly<Record<string, unknown>>;
export interface GlobalSetupOptions {
    readonly locale?: 'vi' | 'en' | undefined;
    readonly theme?: string | undefined;
    readonly tolerance?: number | undefined;
}
export interface ContextOptions {
    readonly locale?: 'vi' | 'en' | undefined;
    readonly theme?: string | undefined;
    readonly tolerance?: number | undefined;
}
export interface ContextSettings {
    readonly locale: 'vi' | 'en';
    readonly theme: string;
    readonly tolerance: number;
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
export type ThemeSlot = 'canvas' | 'grid' | 'axis' | 'ink' | 'primary' | 'secondary' | 'accent' | 'highlight' | 'muted' | 'series';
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
export type ThemeId = 'sgk-vietnam' | 'nordic-textbook' | 'ams-classic' | 'swiss-editorial' | 'architect-sketch' | 'blueprint-cad' | 'chalkboard-atelier' | 'cinema-dark' | 'obsidian-glass' | 'risograph-studio' | 'manuscript-parchment' | 'exam-universal';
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
export type ScenePrimitive = LinePrimitive | PolylinePrimitive | CirclePrimitive | RectPrimitive | TextPrimitive;
export interface Layer {
    readonly kind: 'layer';
    readonly id: string;
    readonly primitives: readonly ScenePrimitive[];
}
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
/** Unified immutable Scene Intermediate Representation across all 4 packages. */
export interface SceneIR {
    readonly kind: 'scene';
    readonly theme: string;
    readonly title?: string | undefined;
    readonly width: number;
    readonly height: number;
    readonly viewport: Viewport;
    readonly layers: readonly Layer[];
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
export interface SvgRenderOptions {
    readonly theme?: string | ThemeSpec | undefined;
    readonly includeBackground?: boolean | undefined;
    readonly ariaLabel?: string | undefined;
    readonly className?: string | undefined;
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
export interface CanvasRenderOptions {
    readonly theme?: string | ThemeSpec | undefined;
    readonly dpr?: number | undefined;
    readonly clear?: boolean | undefined;
    readonly includeBackground?: boolean | undefined;
    readonly ariaLabel?: string | undefined;
}
export interface CanvasRenderSummary {
    readonly width: number;
    readonly height: number;
    readonly drawCalls: number;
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
export interface GraphEdgeInput {
    readonly id?: Identifier | undefined;
    readonly from: string;
    readonly to: string;
    readonly weight?: number | undefined;
    readonly directed?: boolean | undefined;
    readonly label?: string | undefined;
}
export interface GraphEdge {
    readonly id: Identifier;
    readonly from: string;
    readonly to: string;
    readonly weight: number;
    readonly directed: boolean;
    readonly label?: string | undefined;
}
export interface GraphSpecObject {
    readonly directed?: boolean | undefined;
    readonly weighted?: boolean | undefined;
    readonly vertices?: readonly string[] | undefined;
    readonly edges?: readonly (string | GraphEdgeInput)[] | undefined;
    readonly preset?: string | undefined;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
}
export type GraphSpec = string | readonly (string | GraphEdgeInput)[] | GraphSpecObject;
export interface GraphEntity extends BaseEntity<'graph'> {
    readonly directed: boolean;
    readonly weighted: boolean;
    readonly vertices: readonly string[];
    readonly edges: readonly GraphEdge[];
    readonly adjacency: Readonly<Record<string, readonly GraphEdge[]>>;
    readonly positions?: Readonly<Record<string, Point2D>> | undefined;
}
export interface PointInput {
    readonly x: number;
    readonly y: number;
    readonly label?: string | undefined;
}
export interface PointsGraphOptions {
    readonly connect?: 'none' | 'complete' | 'chain' | 'cycle' | 'knn' | 'radius' | undefined;
    readonly k?: number | undefined;
    readonly radius?: number | undefined;
    readonly directed?: boolean | undefined;
    readonly metric?: 'euclidean' | 'manhattan' | 'chebyshev' | undefined;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
}
export interface PruferOptions {
    readonly zeroIndexed?: boolean | undefined;
    readonly labels?: readonly string[] | undefined;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
}
export interface PruferCodeResult {
    readonly kind: 'prufer-code';
    readonly graphId: Identifier;
    readonly code: readonly number[];
    readonly labels: readonly string[];
}
export type GraphTransformOp = 'complement' | 'transpose' | 'reverse' | 'undirected' | 'directed' | 'line' | 'subgraph' | 'contract' | 'unweighted' | 'simplify' | 'add-vertex' | 'remove-vertex' | 'add-edge' | 'remove-edge' | 'dual' | 'subdivide';
export interface GraphTransformOptions {
    readonly vertices?: readonly string[] | undefined;
    readonly u?: string | undefined;
    readonly v?: string | undefined;
    readonly mergedId?: string | undefined;
    readonly vertex?: string | undefined;
    readonly edge?: GraphEdgeInput | undefined;
    readonly edgeId?: Identifier | undefined;
    readonly weight?: number | undefined;
    readonly directed?: boolean | undefined;
    readonly label?: string | undefined;
    readonly times?: number | undefined;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
}
export interface DeterminantResult {
    readonly kind: 'determinant';
    readonly size: number;
    readonly exact: BigRat;
    readonly value: number;
    readonly display: string;
}
export interface CyclotomicResult {
    readonly kind: 'cyclotomic';
    readonly n: number;
    readonly degree: number;
    readonly coefficients: readonly number[];
    readonly bigCoefficients: readonly bigint[];
    readonly expression: string;
}
export interface FormatPropOptions {
    readonly precision?: number | undefined;
    readonly fallback?: string | undefined;
}
export interface GraphAnalysisResult {
    readonly kind: 'graph-analysis';
    readonly graphId: Identifier;
    readonly vertexCount: number;
    readonly edgeCount: number;
    readonly directed: boolean;
    readonly weighted: boolean;
    readonly degrees: Readonly<Record<string, number>>;
    readonly inDegrees: Readonly<Record<string, number>>;
    readonly outDegrees: Readonly<Record<string, number>>;
    readonly degreeSequence: readonly number[];
    readonly minDegree: number;
    readonly maxDegree: number;
    readonly averageDegree: number;
    readonly density: number;
    readonly components: readonly (readonly string[])[];
    readonly componentCount: number;
    readonly isConnected: boolean;
    readonly isTree: boolean;
    readonly isForest: boolean;
    readonly isBipartite: boolean;
    readonly bipartition: readonly [readonly string[], readonly string[]] | null;
    readonly hasCycle: boolean;
    readonly girth: number | null;
    readonly diameter: number | null;
    readonly radius: number | null;
    readonly isSimple: boolean;
    readonly selfLoopCount: number;
    readonly selfLoopVertices: readonly string[];
    readonly parallelEdgeCount: number;
    readonly evenDegreeVertices: readonly string[];
    readonly oddDegreeVertices: readonly string[];
    readonly isolatedVertices: readonly string[];
    readonly leafVertices: readonly string[];
    readonly bridges: readonly GraphEdge[];
    readonly isPlanar: boolean;
    readonly faceCount: number | null;
    readonly isDag: boolean;
    readonly isRegular: boolean;
    readonly regularityDegree: number | null;
}
export interface DagAnalysisResult {
    readonly kind: 'dag-analysis';
    readonly graphId: Identifier;
    readonly isDag: boolean;
    readonly topologicalOrder: readonly string[];
    readonly longestPathLength: number | null;
    readonly longestPath: readonly string[];
    readonly sources: readonly string[];
    readonly sinks: readonly string[];
}
export interface ConnectivityAnalysisOptions {
    readonly start?: string | undefined;
}
export interface ConnectivityAnalysisResult {
    readonly kind: 'connectivity-analysis';
    readonly graphId: Identifier;
    readonly articulationPoints: readonly string[];
    readonly bridges: readonly GraphEdge[];
    readonly biconnectedComponents: readonly {
        readonly vertices: readonly string[];
        readonly edges: readonly GraphEdge[];
    }[];
    readonly twoEdgeConnectedComponents: readonly (readonly string[])[];
    readonly bridgeTree: {
        readonly vertices: readonly string[];
        readonly edges: readonly {
            readonly from: string;
            readonly to: string;
            readonly bridgeEdgeId: string;
        }[];
    };
    readonly stronglyConnectedComponents: readonly (readonly string[])[];
    readonly isStronglyConnected: boolean;
    readonly condensationDag: {
        readonly vertices: readonly string[];
        readonly edges: readonly {
            readonly from: string;
            readonly to: string;
        }[];
    };
    readonly dfsRoot: string | null;
    readonly dfsOrder: readonly string[];
    readonly dfsParent: Readonly<Record<string, string | null>>;
    readonly tin: Readonly<Record<string, number>>;
    readonly tout: Readonly<Record<string, number>>;
    readonly edgeClassification: readonly {
        readonly edgeId: string;
        readonly from: string;
        readonly to: string;
        readonly type: 'tree' | 'back' | 'forward' | 'cross';
    }[];
}
export type TwoSatLiteral = string | {
    readonly variable: string;
    readonly negated?: boolean | undefined;
};
export type TwoSatClause = readonly [TwoSatLiteral, TwoSatLiteral];
export interface TwoSatOptions {
    readonly id?: Identifier | undefined;
    readonly variables?: readonly string[] | undefined;
}
export interface TwoSatResult {
    readonly kind: 'two-sat-solution';
    readonly satisfiable: boolean;
    readonly variables: readonly string[];
    readonly assignment: Readonly<Record<string, boolean>>;
    readonly implicationGraph: GraphEntity;
    readonly stronglyConnectedComponents: readonly (readonly string[])[];
}
export interface TreeAnalysisOptions {
    readonly root?: string | undefined;
    readonly arity?: number | undefined;
    readonly lcaQueries?: readonly (readonly [string, string])[] | undefined;
}
export interface TreeAnalysisResult {
    readonly kind: 'tree-analysis';
    readonly graphId: Identifier;
    readonly isTree: boolean;
    readonly root: string | null;
    readonly height: number | null;
    readonly diameter: number | null;
    readonly diameterPath: readonly string[];
    readonly centers: readonly string[];
    readonly centroids: readonly string[];
    readonly maxBranchingFactor: number;
    readonly isBinaryTree: boolean;
    readonly isFullBinaryTree: boolean;
    readonly arityChecked: number;
    readonly fitsArity: boolean;
    readonly parent: Readonly<Record<string, string | null>>;
    readonly children: Readonly<Record<string, readonly string[]>>;
    readonly depth: Readonly<Record<string, number>>;
    readonly subtreeSize: Readonly<Record<string, number>>;
    readonly tin: Readonly<Record<string, number>>;
    readonly tout: Readonly<Record<string, number>>;
    readonly eulerTour: readonly string[];
    readonly leaves: readonly string[];
    readonly preorder: readonly string[];
    readonly postorder: readonly string[];
    readonly levelOrder: readonly string[];
    readonly lcaResults: readonly {
        readonly u: string;
        readonly v: string;
        readonly lca: string | null;
        readonly distance: number | null;
    }[];
}
export interface ExtremalOptions {
    readonly forbiddenClique?: number | undefined;
    readonly ramsey?: readonly [number, number] | undefined;
}
export interface ExtremalAnalysisResult {
    readonly kind: 'extremal-analysis';
    readonly vertices: number;
    readonly forbiddenClique: number;
    readonly turanEdges: number;
    readonly partitionSizes: readonly number[];
    readonly actualEdges: number | null;
    readonly exceedsTuran: boolean | null;
    readonly densityBound: number;
    readonly ramseyResult: {
        readonly s: number;
        readonly t: number;
        readonly exact: number | null;
        readonly lowerBound: number;
        readonly upperBound: number;
        readonly isRamseyWitness: boolean | null;
    } | null;
}
export interface GraphClassAnalysisResult {
    readonly kind: 'graph-class-analysis';
    readonly graphId: Identifier;
    readonly isChordal: boolean;
    readonly perfectEliminationOrder: readonly string[] | null;
    readonly isIntervalGraph: boolean;
    readonly intervals: Readonly<Record<string, readonly [number, number]>> | null;
    readonly isPerfect: boolean | null;
}
export interface TournamentAnalysisResult {
    readonly kind: 'tournament-analysis';
    readonly graphId: Identifier;
    readonly vertexCount: number;
    readonly isTournament: boolean;
    readonly scores: Readonly<Record<string, number>>;
    readonly sortedScores: readonly number[];
    readonly landauValid: boolean;
    readonly kings: readonly string[];
    readonly condorcetWinner: string | null;
    readonly isTransitive: boolean;
    readonly threeCycleCount: number;
    readonly hamiltonianPath: readonly string[];
}
export interface LatticePolygonOptions {
    readonly id?: Identifier | undefined;
}
export interface LatticePolygonAnalysisResult {
    readonly kind: 'lattice-polygon-analysis';
    readonly vertices: readonly Point2D[];
    readonly vertexCount: number;
    readonly doubleArea: number;
    readonly area: number;
    readonly boundaryPoints: number;
    readonly interiorPoints: number;
    readonly perimeter: number;
    readonly orientation: 'ccw' | 'cw';
}
export interface GraphAlgebraOptions {
    readonly walkLength?: number | undefined;
    readonly chromaticPolynomial?: boolean | undefined;
    readonly spectrum?: boolean | undefined;
}
export interface GraphAlgebraResult {
    readonly kind: 'graph-algebra';
    readonly graphId: Identifier;
    readonly vertices: readonly string[];
    readonly edgeIds: readonly string[];
    readonly adjacencyMatrix: readonly (readonly number[])[];
    readonly degreeMatrix: readonly (readonly number[])[];
    readonly laplacianMatrix: readonly (readonly number[])[];
    readonly incidenceMatrix: readonly (readonly number[])[];
    readonly walkLength: number | null;
    readonly walkMatrix: readonly (readonly number[])[] | null;
    readonly chromaticPolynomialCoefficients: readonly number[] | null;
    readonly chromaticPolynomialExpression: string | null;
    readonly adjacencySpectrum: readonly number[] | null;
    readonly laplacianSpectrum: readonly number[] | null;
    readonly algebraicConnectivity: number | null;
    readonly spectralGap: number | null;
    readonly cheegerConstant: number | null;
    readonly triangleCount: number | null;
    readonly spanningTreeCount: number | null;
}
export interface GraphIsomorphismOptions {
    readonly countAutomorphisms?: boolean | undefined;
}
export interface GraphIsomorphismResult {
    readonly kind: 'graph-isomorphism';
    readonly graphAId: Identifier;
    readonly graphBId: Identifier;
    readonly isomorphic: boolean;
    readonly mapping: Readonly<Record<string, string>> | null;
    readonly automorphismCount: number | null;
    readonly isVertexTransitive: boolean | null;
}
export interface ArborescenceResult {
    readonly kind: 'arborescence-solution';
    readonly graphId: Identifier;
    readonly root: string;
    readonly exists: boolean;
    readonly totalWeight: number;
    readonly edges: readonly GraphEdge[];
}
export interface TreeDecompositionOptions {
    readonly root?: string | undefined;
    readonly virtualVertices?: readonly string[] | undefined;
}
export interface TreeDecompositionResult {
    readonly kind: 'tree-decomposition-analysis';
    readonly graphId: Identifier;
    readonly isTree: boolean;
    readonly root: string | null;
    readonly hld: {
        readonly heavyChild: Readonly<Record<string, string | null>>;
        readonly head: Readonly<Record<string, string>>;
        readonly pos: Readonly<Record<string, number>>;
        readonly order: readonly string[];
        readonly pathIntervals: (u: string, v: string) => readonly (readonly [number, number])[];
    } | null;
    readonly centroidTree: {
        readonly root: string | null;
        readonly parent: Readonly<Record<string, string | null>>;
        readonly children: Readonly<Record<string, readonly string[]>>;
        readonly depth: Readonly<Record<string, number>>;
    } | null;
    readonly virtualTree: {
        readonly root: string | null;
        readonly vertices: readonly string[];
        readonly edges: readonly {
            readonly from: string;
            readonly to: string;
        }[];
    } | null;
}
export interface GraphDecompositionOptions {
    readonly root?: string | undefined;
    readonly includeGomoryHu?: boolean | undefined;
    readonly includeTreewidth?: boolean | undefined;
}
export interface GraphDecompositionResult {
    readonly kind: 'graph-decomposition-analysis';
    readonly graphId: Identifier;
    readonly blockCutTree: {
        readonly vertices: readonly string[];
        readonly edges: readonly {
            readonly from: string;
            readonly to: string;
        }[];
    };
    readonly dominatorTree: {
        readonly root: string | null;
        readonly idom: Readonly<Record<string, string | null>>;
        readonly treeEdges: readonly {
            readonly from: string;
            readonly to: string;
        }[];
    };
    readonly gomoryHuTree: {
        readonly vertices: readonly string[];
        readonly edges: readonly {
            readonly from: string;
            readonly to: string;
            readonly minCut: number;
        }[];
    } | null;
    readonly treewidthDecomposition: {
        readonly treewidth: number;
        readonly bags: readonly {
            readonly id: string;
            readonly vertices: readonly string[];
        }[];
        readonly treeEdges: readonly (readonly [string, string])[];
    } | null;
}
export interface ConvexHullOptions {
    readonly includeCollinear?: boolean | undefined;
}
export interface ConvexHullResult {
    readonly kind: 'convex-hull';
    readonly hull: readonly Point2D[];
    readonly vertexCount: number;
    readonly area: number;
    readonly perimeter: number;
    readonly interiorCount: number;
}
export interface FareySequenceResult {
    readonly kind: 'farey-sequence';
    readonly n: number;
    readonly length: number;
    readonly terms: readonly BigRat[];
    readonly strings: readonly string[];
}
export interface MaxFlowEdgeResult {
    readonly from: string;
    readonly to: string;
    readonly flow: number;
    readonly capacity: number;
}
export interface MaxFlowOptions {
    readonly mode?: 'max-flow' | 'min-cost-max-flow' | 'lower-bound' | 'circulation' | undefined;
    readonly capacities?: Readonly<Record<string, number>> | undefined;
    readonly costs?: Readonly<Record<string, number>> | undefined;
    readonly lowerBounds?: Readonly<Record<string, number>> | undefined;
}
export interface MaxFlowResult {
    readonly kind: 'max-flow';
    readonly graphId: Identifier;
    readonly source: string;
    readonly sink: string;
    readonly maxFlow: number;
    readonly feasible: boolean;
    readonly totalCost: number;
    readonly flows: readonly MaxFlowEdgeResult[];
    readonly residualGraph: GraphEntity;
    readonly minCut: {
        readonly sourceSide: readonly string[];
        readonly sinkSide: readonly string[];
        readonly cutEdges: readonly {
            readonly from: string;
            readonly to: string;
            readonly capacity: number;
        }[];
    };
}
export interface GeneralMatchingResult {
    readonly kind: 'general-matching';
    readonly graphId: Identifier;
    readonly size: number;
    readonly pairs: readonly (readonly [string, string])[];
    readonly isPerfect: boolean;
}
export interface GraphicMatroidOptions {
    readonly edgeSubset?: readonly string[] | undefined;
}
export interface GraphicMatroidResult {
    readonly kind: 'graphic-matroid';
    readonly graphId: Identifier;
    readonly rank: number;
    readonly nullity: number;
    readonly isIndependent: boolean;
    readonly basisEdgeIds: readonly string[];
    readonly fundamentalCycles: readonly {
        readonly chordEdgeId: string;
        readonly cycleEdgeIds: readonly string[];
    }[];
}
export interface GraphColoringOptions {
    readonly algorithm?: 'dsatur' | 'welsh-powell' | 'greedy' | 'exact' | undefined;
    readonly maxColors?: number | undefined;
    readonly target?: 'vertices' | 'edges' | undefined;
}
export interface GraphColoringResult {
    readonly kind: 'graph-coloring';
    readonly graphId: Identifier;
    readonly algorithm: 'dsatur' | 'welsh-powell' | 'greedy' | 'exact';
    readonly target: 'vertices' | 'edges';
    readonly chromaticNumber: number;
    readonly chromaticIndex: number | null;
    readonly colors: Readonly<Record<string, number>>;
    readonly colorClasses: readonly (readonly string[])[];
    readonly valid: boolean;
}
export interface DijkstraOptions {
    readonly target?: string | undefined;
}
export interface DijkstraResult {
    readonly kind: 'shortest-path';
    readonly algorithm: 'dijkstra';
    readonly graphId: Identifier;
    readonly source: string;
    readonly target: string | null;
    readonly distances: Readonly<Record<string, number>>;
    readonly predecessors: Readonly<Record<string, string | null>>;
    readonly path: readonly string[] | null;
    readonly distance: number | null;
}
export interface FloydWarshallResult {
    readonly kind: 'all-pairs-shortest-path';
    readonly graphId: Identifier;
    readonly vertices: readonly string[];
    readonly matrix: readonly (readonly number[])[];
    readonly next: readonly (readonly (string | null)[])[];
    readonly hasNegativeCycle: boolean;
}
export interface BellmanFordOptions {
    readonly target?: string | undefined;
}
export interface BellmanFordResult {
    readonly kind: 'shortest-path';
    readonly algorithm: 'bellman-ford';
    readonly graphId: Identifier;
    readonly source: string;
    readonly target: string | null;
    readonly distances: Readonly<Record<string, number>>;
    readonly predecessors: Readonly<Record<string, string | null>>;
    readonly path: readonly string[] | null;
    readonly distance: number | null;
    readonly hasNegativeCycle: boolean;
    readonly negativeCycle: readonly string[];
}
export interface BipartiteMatchingOptions {
    readonly left?: readonly string[] | undefined;
    readonly right?: readonly string[] | undefined;
    readonly weighted?: boolean | undefined;
    readonly objective?: 'max' | 'min' | undefined;
}
export interface BipartiteMatchingResult {
    readonly kind: 'bipartite-matching';
    readonly graphId: Identifier;
    readonly size: number;
    readonly pairs: readonly (readonly [string, string])[];
    readonly left: readonly string[];
    readonly right: readonly string[];
    readonly isPerfect: boolean;
    readonly totalWeight: number;
}
export interface GraphCoverResult {
    readonly kind: 'graph-cover';
    readonly graphId: Identifier;
    readonly isBipartite: boolean;
    readonly isDag: boolean;
    readonly minimumVertexCover: readonly string[];
    readonly maximumIndependentSet: readonly string[];
    readonly maximumClique: readonly string[];
    readonly cliqueNumber: number;
    readonly hasEdgeCover: boolean;
    readonly minimumEdgeCover: readonly GraphEdge[];
    readonly dagPathCover: readonly (readonly string[])[] | null;
}
export interface EulerOptions {
    readonly start?: string | undefined;
}
export interface EulerResult {
    readonly kind: 'euler-solution';
    readonly graphId: Identifier;
    readonly exists: boolean;
    readonly type: 'circuit' | 'trail' | 'none';
    readonly trail: readonly string[];
    readonly edgeIds: readonly string[];
    readonly reason: string;
}
export interface GridTilingOptions {
    readonly blocked?: readonly Point2D[] | undefined;
    readonly maxSolutions?: number | undefined;
    readonly signal?: AbortSignalLike | undefined;
}
export type DominoPlacement = readonly [Point2D, Point2D];
export interface GridTilingResult {
    readonly kind: 'grid-tiling';
    readonly rows: number;
    readonly cols: number;
    readonly solvable: boolean;
    readonly tilings: readonly (readonly DominoPlacement[])[];
    readonly count: number;
}
export interface HamiltonOptions {
    readonly cycle?: boolean | undefined;
    readonly start?: string | undefined;
    readonly signal?: AbortSignalLike | undefined;
    readonly maxSteps?: number | undefined;
}
export interface HamiltonResult {
    readonly kind: 'hamilton-solution';
    readonly graphId: Identifier;
    readonly exists: boolean;
    readonly type: 'cycle' | 'path' | 'none';
    readonly path: readonly string[];
    readonly closed: boolean;
}
export interface MstOptions {
    readonly algorithm?: 'kruskal' | 'prim' | undefined;
}
export interface MstResult {
    readonly kind: 'mst-solution';
    readonly graphId: Identifier;
    readonly algorithm: 'kruskal' | 'prim';
    readonly totalWeight: number;
    readonly edges: readonly GraphEdge[];
    readonly isSpanningTree: boolean;
    readonly componentCount: number;
}
export interface TraversalOptions {
    readonly order?: 'bfs' | 'dfs' | undefined;
}
export interface TraversalResult {
    readonly kind: 'traversal';
    readonly graphId: Identifier;
    readonly order: 'bfs' | 'dfs';
    readonly start: string;
    readonly visited: readonly string[];
    readonly parent: Readonly<Record<string, string | null>>;
    readonly depth: Readonly<Record<string, number>>;
}
export interface DegreeSequenceCheckResult {
    readonly kind: 'degree-sequence-check';
    readonly graphical: boolean;
    readonly sequence: readonly number[];
    readonly steps: readonly (readonly number[])[];
    readonly reason: string;
}
export interface LandauSequenceCheckResult {
    readonly kind: 'landau-sequence-check';
    readonly valid: boolean;
    readonly sortedScores: readonly number[];
    readonly prefixSums: readonly number[];
    readonly requiredBounds: readonly number[];
    readonly failingIndex: number | null;
    readonly reason: string;
}
export interface GraphVerificationExpected {
    readonly directed?: boolean | undefined;
    readonly connected?: boolean | undefined;
    readonly tree?: boolean | undefined;
    readonly bipartite?: boolean | undefined;
    readonly eulerian?: boolean | undefined;
    readonly vertexCount?: number | undefined;
    readonly edgeCount?: number | undefined;
}
export interface GraphVerificationResult {
    readonly kind: 'graph-verification';
    readonly graphId: Identifier;
    readonly valid: boolean;
    readonly errors: readonly string[];
    readonly summary: {
        readonly vertices: number;
        readonly edges: number;
        readonly directed: boolean;
    };
}
export interface RenderTableOptions {
    readonly format?: 'markdown' | 'ascii' | undefined;
}
export interface RenderMatrixOptions {
    readonly rowLabels?: readonly string[] | undefined;
    readonly colLabels?: readonly string[] | undefined;
    readonly precision?: number | undefined;
    readonly brackets?: boolean | undefined;
}
export interface RenderTraceOptions {
    readonly columns?: readonly string[] | undefined;
    readonly format?: 'markdown' | 'ascii' | undefined;
}
export interface RenderProofBoxOptions {
    readonly width?: number | undefined;
    readonly style?: 'unicode' | 'ascii' | undefined;
}
export interface TrueFalseItemInput {
    readonly id?: string | undefined;
    readonly statement: string;
    readonly answer: boolean;
    readonly explanation?: string | undefined;
}
export interface TrueFalseItem {
    readonly id: string;
    readonly statement: string;
    readonly answer: boolean;
    readonly explanation?: string | undefined;
}
