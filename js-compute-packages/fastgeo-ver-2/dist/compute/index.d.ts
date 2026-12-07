import { type ApolloniusContactSpec, type PointInput } from '../core/entities.js';
import type { AbortSignalLike, AngleUnit, ArcEntity, AreaOptions, AssertRelationOptions, AssertResult, BigRat, BitangentBranch, CheckValueOptions, CircleEntity, ComputeAngleOptions, ConicEntity, CoreEntityKind, DistanceExtremaResult, ExprScopeValue, GeoEntity, GeoSolveSpec, GetValueOptions, Identifier, InsideOptions, IntersectionDomain, IntersectionSelector, LineEntity, LinePlaneExtremaOptions, LinePlaneExtremaResult, MathValue, OptimizeOptions, PlaneEntity, Point2D, PointEntity, QuadrilateralMetrics, RandomPointsSpec, RegularPolygonMetrics, RegularPolygonSpec, RelationKind, RightTriangleInput, RightTriangleMetrics, SectorEntity, SegmentRatioOptions, SolidKind, SolidMetrics, SolidSpec, SpecialQuadrilateralKind, SpecialQuadrilateralSpec, SphereEntity, TriangleEntity, TriangleLengthKind, TrigRatiosResult, VectorEntity, VectorInput } from '../types/index.js';
export declare function computeDistance(a: PointInput | LineEntity | PlaneEntity, b: PointInput | LineEntity | PlaneEntity): MathValue;
export declare function computeAngle(a: PointInput, b: PointInput, c: PointInput, options?: ComputeAngleOptions): MathValue;
export declare function computeAngle(a: VectorEntity | LineEntity | PlaneEntity, b: VectorEntity | LineEntity | PlaneEntity, options?: ComputeAngleOptions): MathValue;
export declare function computeArea(entity: TriangleEntity | CircleEntity | SectorEntity | ConicEntity, options?: AreaOptions): MathValue;
export declare function computePolygonArea(points: readonly PointInput[], options?: AreaOptions): MathValue;
export declare function computePower(point: PointInput, circleOrSphere: CircleEntity | SphereEntity): MathValue;
export declare function computeTangentLength(point: PointInput, circleOrSphere: CircleEntity | SphereEntity): MathValue;
export declare function evalExpr(expr: string, scope?: Readonly<Record<string, ExprScopeValue>>): MathValue;
export declare function getValue(entity: GeoEntity, property: string, options?: GetValueOptions): MathValue;
export declare function getTypeOf(entity: unknown): CoreEntityKind | 'unknown';
export declare function toBarycentric(triangle: TriangleEntity, point: PointInput): readonly [number, number, number];
/** Lengths `[a, b, c]` = `[|BC|, |CA|, |AB|]` of a triangle. */
export declare function computeTriangleSides(triangle: TriangleEntity): readonly [MathValue, MathValue, MathValue];
/** Euclidean distance from a point to the finite segment `ab` (unlike `computeDistance(point, line)`). */
export declare function computePointToSegmentDistance(point: PointInput, a: PointInput, b: PointInput): MathValue;
/** True if `point` lies on the finite segment `ab` (or `segmentLine`) within `tolerance` (default 1e-9). Supports `{ tolerance, strict }`. */
export declare function isPointOnSegment(point: PointInput, segmentLine: LineEntity, toleranceOrOptions?: number | InsideOptions): boolean;
export declare function isPointOnSegment(point: PointInput, a: PointInput, b: PointInput, toleranceOrOptions?: number | InsideOptions): boolean;
/** Perimeter of a closed polygon defined by its vertices (`length >= 3`). Supports 2D and 3D points. */
export declare function computePolygonPerimeter(points: readonly PointInput[]): MathValue;
/**
 * Computes `[v_a, v_b, v_c]` for triangle `ABC`:
 * - `'side'`: `[|BC|, |CA|, |AB|]`
 * - `'altitude'`: `[h_a, h_b, h_c]`
 * - `'median'`: `[m_a, m_b, m_c]`
 * - `'bisector'`: internal angle bisector lengths `[l_a, l_b, l_c]`
 * - `'external-bisector'`: external angle bisector lengths `[l'_a, l'_b, l'_c]`
 */
export declare function computeTriangleLengths(triangle: TriangleEntity, kind: TriangleLengthKind): readonly [MathValue, MathValue, MathValue];
export interface ChordLengthLineOptions {
    readonly tolerance?: number | undefined;
}
export interface ChordLengthNumericOptions {
    readonly mode?: 'distance' | 'angle' | undefined;
}
/**
 * Chord length of a circle/sphere/arc/sector:
 * - `(arcOrSector)` -> `2 R sin(angle / 2)`
 * - `(circle | sphere, line, options?)` -> `2 sqrt(R^2 - d^2)` (`0` when tangent; throws if disjoint)
 * - `(circle | sphere | radius, distanceOrAngle, { mode?: 'distance' | 'angle' })`
 */
export declare function computeChordLength(arcOrSector: ArcEntity | SectorEntity): MathValue;
export declare function computeChordLength(circleOrSphere: CircleEntity | SphereEntity, line: LineEntity, options?: ChordLengthLineOptions): MathValue;
export declare function computeChordLength(circleOrRadius: CircleEntity | SphereEntity | number, distanceOrAngle: number, options?: ChordLengthNumericOptions): MathValue;
export interface CircularSegmentOptions {
    readonly major?: boolean | undefined;
    readonly tolerance?: number | undefined;
}
/**
 * Area of a circular segment (hình viên phân):
 * - `(arcOrSector)` -> `0.5 * R^2 * (theta - sin(theta))`
 * - `(circle, line, { major?, tolerance? })`
 * - `(radius, centralAngle)` -> `0.5 * R^2 * (theta - sin(theta))`
 */
export declare function computeCircularSegmentArea(arcOrSector: ArcEntity | SectorEntity): MathValue;
export declare function computeCircularSegmentArea(circle: CircleEntity, line: LineEntity, options?: CircularSegmentOptions): MathValue;
export declare function computeCircularSegmentArea(radius: number, centralAngle: number): MathValue;
/**
 * Area of an annulus / ring (hình vành khăn): `pi * (R^2 - r^2)`.
 * Supports `(outerRadius, innerRadius)` or two concentric `CircleEntity` values.
 */
export declare function computeAnnulusArea(outerRadius: number, innerRadius: number): MathValue;
export declare function computeAnnulusArea(outerCircle: CircleEntity, innerCircle: CircleEntity, options?: ChordLengthLineOptions): MathValue;
/**
 * Ratio of two segments (`|AB| / |CD|` or `|seg1| / |seg2|`), directed simple ratio `(A, B; C)`,
 * or projective cross-ratio `(A, B; C, D) = (\overline{CA}/\overline{CB}) / (\overline{DA}/\overline{DB})`.
 */
export declare function computeSegmentRatio(seg1: LineEntity, seg2: LineEntity, options?: SegmentRatioOptions): MathValue;
export declare function computeSegmentRatio(a: PointInput, b: PointInput, c: PointInput, options?: SegmentRatioOptions): MathValue;
export declare function computeSegmentRatio(a: PointInput, b: PointInput, c: PointInput, d: PointInput, options?: SegmentRatioOptions): MathValue;
export declare function computeSegmentRatio(l1: LineEntity, l2: LineEntity, l3: LineEntity, l4: LineEntity, options?: SegmentRatioOptions): MathValue;
/**
 * Computes `[sin, cos, tan, cot]` of an angle (radians/degrees, `MathValue`, 3 points `A-B-C`, or entity pairs).
 */
export declare function computeTrigRatios(angle: number | MathValue, options?: {
    readonly unit?: AngleUnit | undefined;
}): TrigRatiosResult;
export declare function computeTrigRatios(a: PointInput, vertex: PointInput, c: PointInput, options?: ComputeAngleOptions): TrigRatiosResult;
export declare function computeTrigRatios(a: VectorEntity | LineEntity | PlaneEntity, b: VectorEntity | LineEntity | PlaneEntity, options?: ComputeAngleOptions): TrigRatiosResult;
/**
 * Solves all right-triangle metric relations ("Hệ thức lượng trong tam giác vuông"):
 * `a^2 = b^2 + c^2`, `b^2 = a*b'`, `c^2 = a*c'`, `h^2 = b'*c'`, `a*h = b*c`, `1/h^2 = 1/b^2 + 1/c^2`,
 * plus acute angles `angleB, angleC`, `area`, and `perimeter`.
 * Accepts either a right `TriangleEntity` or any sufficient set of parameters in `RightTriangleInput`.
 */
export declare function solveRightTriangle(input: TriangleEntity | RightTriangleInput): RightTriangleMetrics;
/**
 * Computes metrics of a regular `n`-gon (`n >= 3`) given one of `{ side, circumradius, inradius }`:
 * `sideLength`, `circumradius`, `inradius`, `perimeter`, `area`, `interiorAngle`, `exteriorAngle`.
 */
export declare function computeRegularPolygon(sides: number, spec: RegularPolygonSpec): RegularPolygonMetrics;
/**
 * Computes area, perimeter, and auxiliary dimensions of classic THCS special quadrilaterals:
 * `'square'`, `'rectangle'`, `'parallelogram'`, `'rhombus'`, `'trapezoid'`.
 */
export declare function computeQuadrilateralMetrics(kind: SpecialQuadrilateralKind, spec: SpecialQuadrilateralSpec): QuadrilateralMetrics;
/**
 * Dot product `u . v` of two 2D or 3D vectors (`VectorEntity` or `[x, y]` / `[x, y, z]`).
 */
export declare function computeDotProduct(u: VectorInput, v: VectorInput): MathValue;
export interface CrossProductOptions {
    readonly id?: Identifier | undefined;
    readonly origin?: PointInput | undefined;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
}
/**
 * Cross product `[u, v]` = `u x v` returning a 3D `VectorEntity`.
 */
export declare function computeCrossProduct(u: VectorInput, v: VectorInput, options?: CrossProductOptions): VectorEntity;
/**
 * Scalar triple product `[u, v] . w` in 3D space.
 */
export declare function computeTripleProduct(u: VectorInput, v: VectorInput, w: VectorInput): MathValue;
/**
 * Volume of tetrahedron `ABCD` in `Oxyz`: `V = (1 / 6) * |([AB, AC] . AD)|` (or signed when `options.signed = true`).
 */
export declare function computeTetrahedronVolume(a: PointInput, b: PointInput, c: PointInput, d: PointInput, options?: {
    readonly signed?: boolean | undefined;
}): MathValue;
/**
 * Volume of a parallelepiped determined either by 3 coterminous edge vectors `(u, v, w)`
 * or by 4 vertices `(A, B, C, D)` representing edges `AB, AC, AD`.
 */
export declare function computeParallelepipedVolume(u: VectorInput, v: VectorInput, w: VectorInput): MathValue;
export declare function computeParallelepipedVolume(a: PointInput, b: PointInput, c: PointInput, d: PointInput): MathValue;
/**
 * Radius `r = sqrt(R^2 - d(I, P)^2)` of the intersection circle between a sphere and a plane.
 * Returns `0` when tangent; throws `COMPUTATION_FAILED` if disjoint.
 */
export declare function computeSphereSectionRadius(sphere: SphereEntity, plane: PlaneEntity, options?: ChordLengthLineOptions): MathValue;
export interface FocalRadiiOptions {
    readonly requireOnConic?: boolean | undefined;
    readonly tolerance?: number | undefined;
}
/**
 * Focal radii (`MF_1`, `MF_2` for ellipse/hyperbola, or `MF` for parabola) from `point` to foci of `conic`.
 */
export declare function computeFocalRadii(conic: ConicEntity, point: PointInput, options?: FocalRadiiOptions): readonly MathValue[];
/**
 * Computes lateral area, total surface area, volume, and derived dimensions for THPT 3D solids:
 * `'cone'`, `'cylinder'`, `'frustum'`, `'sphere'`, `'cube'`, `'cuboid'`, `'prism'`, `'pyramid'`, `'tetrahedron'`.
 */
export declare function computeSolidMetrics(kind: SolidKind, spec: SolidSpec): SolidMetrics;
/**
 * Computes minimum (and maximum on bounded circles, spheres, and ellipses) Euclidean distance
 * from `point` to a `CircleEntity` (2D or 3D), `SphereEntity`, or `ConicEntity`.
 */
export declare function computeDistanceExtrema(point: PointInput, target: CircleEntity | SphereEntity | ConicEntity, options?: IntersectionPointsOptions): DistanceExtremaResult;
/**
 * Solves classic THPT extremum problems constrained to a `LineEntity` (2D or 3D) or `PlaneEntity` (`Oxyz`):
 * - `'sum-distances'`: minimize `sum(w_i * |M P_i|)` (e.g. `min(MA + MB)`)
 * - `'diff-distances'`: maximize `||MA| - |MB||` (for 2 points `A, B`)
 * - `'weighted-sq'`: minimize `sum(w_i * |M P_i|^2)`
 * - `'weighted-vector'`: minimize `|sum(w_i * vec(M P_i))|`
 */
export declare function solveLinePlaneExtrema(target: LineEntity | PlaneEntity, points: readonly PointInput[], options?: LinePlaneExtremaOptions): LinePlaneExtremaResult;
export interface BitangentsOptions {
    readonly idPrefix?: string | undefined;
    readonly branch?: BitangentBranch | undefined;
    readonly which?: 'all' | 'first' | 'second' | 1 | 2 | undefined;
    readonly tolerance?: number | undefined;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
}
export declare function computeBitangents(c1: CircleEntity, c2: CircleEntity, options?: BitangentsOptions): readonly LineEntity[];
export interface IntersectLinesOptions {
    readonly domain?: IntersectionDomain | readonly [IntersectionDomain, IntersectionDomain] | undefined;
    readonly domain1?: IntersectionDomain | undefined;
    readonly domain2?: IntersectionDomain | undefined;
    readonly tolerance?: number | undefined;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
}
export interface IntersectLinePlaneOptions {
    readonly domain?: IntersectionDomain | undefined;
    readonly tolerance?: number | undefined;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
}
export interface IntersectionPointsOptions {
    readonly idPrefix?: string | undefined;
    readonly tolerance?: number | undefined;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
}
export interface IntersectQueryOptions extends IntersectionPointsOptions {
    readonly id?: Identifier | undefined;
    readonly otherThan?: PointInput | readonly PointInput[] | undefined;
    readonly which?: IntersectionSelector | undefined;
    readonly filter?: ((point: PointEntity) => boolean) | undefined;
    readonly nearTo?: PointInput | undefined;
}
export interface IntersectLineQueryOptions extends IntersectQueryOptions {
    readonly domain?: IntersectionDomain | undefined;
}
/**
 * Intersection point of two non-parallel lines `l1` and `l2` (supports both 2D XY and coplanar 3D `Oxyz` lines).
 * Optionally constrains each line to `'line' | 'segment' | 'ray'` via `domain`, `domain1`, or `domain2`.
 */
export declare function intersectLines(id: Identifier, l1: LineEntity, l2: LineEntity, options?: IntersectLinesOptions): PointEntity;
/**
 * Line of intersection `(P) ∩ (Q)` of two non-parallel planes in `Oxyz`.
 */
export declare function intersectPlanes(id: Identifier, p1: PlaneEntity, p2: PlaneEntity, options?: IntersectLinesOptions): LineEntity;
/**
 * Point of intersection `d ∩ (P)` between a line (2D or 3D) and a plane in `Oxyz`.
 * Supports optional `domain` (`'line' | 'segment' | 'ray'`).
 */
export declare function intersectLinePlane(id: Identifier, line: LineEntity, plane: PlaneEntity, options?: IntersectLinePlaneOptions): PointEntity;
/**
 * Intersection points (0, 1, or 2) between a 2D line/segment/ray and a circle.
 * Supports `domain`, `otherThan`, `which`, `filter`, `nearTo`, `id`, and `idPrefix`.
 */
export declare function intersectLineCircle(line: LineEntity, circle: CircleEntity, options?: IntersectLineQueryOptions): readonly PointEntity[];
/**
 * Circle of intersection `(H, r)` of a sphere `(I, R)` and a plane `(P)` in `Oxyz`.
 * Throws `COMPUTATION_FAILED` if the plane is disjoint from or tangent to the sphere.
 */
export declare function intersectSpherePlane(id: Identifier, sphere: SphereEntity, plane: PlaneEntity, options?: IntersectLinesOptions): CircleEntity;
/**
 * Intersection points (0, 1, or 2) between a line/segment/ray (2D or 3D) and a sphere in `Oxyz`.
 * Supports `domain`, `otherThan`, `which`, `filter`, `nearTo`, `id`, and `idPrefix`.
 */
export declare function intersectLineSphere(line: LineEntity, sphere: SphereEntity, options?: IntersectLineQueryOptions): readonly PointEntity[];
/**
 * Intersection points (0, 1, or 2) between two 2D circles.
 * Supports `otherThan`, `which`, `filter`, `nearTo`, `id`, and `idPrefix`.
 */
export declare function intersectCircles(c1: CircleEntity, c2: CircleEntity, options?: IntersectQueryOptions): readonly PointEntity[];
/**
 * Intersection points (0, 1, or 2) between a 2D line/segment/ray and a conic section
 * (ellipse, hyperbola, parabola, or general 2D quadratic).
 * Supports `domain`, `otherThan`, `which`, `filter`, `nearTo`, `id`, and `idPrefix`.
 */
export declare function intersectLineConic(line: LineEntity, conic: ConicEntity, options?: IntersectLineQueryOptions): readonly PointEntity[];
/**
 * Tangent touchpoints (1 when point lies on curve, 2 when in exterior) from `point` to a `CircleEntity` or `ConicEntity`.
 */
export declare function computeTangentPoints(point: PointInput, target: CircleEntity | ConicEntity, options?: IntersectionPointsOptions): readonly PointEntity[];
/**
 * Tangent lines (1 when point lies on curve, 2 when in exterior) from `point` to a `CircleEntity` or `ConicEntity`.
 */
export declare function computeTangentLines(point: PointInput, target: CircleEntity | ConicEntity, options?: IntersectionPointsOptions): readonly LineEntity[];
export type DirectionTargetInput = LineEntity | VectorEntity | Point2D | {
    readonly angle: number;
} | {
    readonly line: LineEntity;
} | {
    readonly direction: VectorInput;
};
export interface ParallelTangentsOptions {
    readonly idPrefix?: string | undefined;
    readonly which?: IntersectionSelector | undefined;
    readonly nearTo?: PointInput | undefined;
    readonly tolerance?: number | undefined;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
}
/**
 * Tangent lines (1 for parabola, 2 for circle/ellipse/hyperbola) to `target` parallel to `directionOrLine`.
 * Each returned `LineEntity` has `p1` at the exact tangent touchpoint on the curve.
 */
export declare function computeParallelTangents(directionOrLine: DirectionTargetInput, target: CircleEntity | ConicEntity, options?: ParallelTangentsOptions): readonly LineEntity[];
export interface CreateSecantOptions {
    readonly angle?: number | undefined;
    readonly direction?: VectorInput | undefined;
    readonly line?: LineEntity | undefined;
    readonly param?: number | undefined;
    readonly chordLength?: number | undefined;
    readonly solution?: 1 | 2 | undefined;
    readonly segment?: boolean | undefined;
    readonly tolerance?: number | undefined;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
}
/**
 * Constructs a secant line through `point` intersecting `target` (circle or conic),
 * specified by `angle`, `direction`, `line`, `param`, or `chordLength`.
 * When two intersections exist, the returned `LineEntity` uses `[I1, I2]` as `[p1, p2]`.
 */
export declare function createSecant(id: Identifier, point: PointInput, target: CircleEntity | ConicEntity, options?: CreateSecantOptions): LineEntity;
export interface CreateChordOfLengthOptions {
    readonly point?: PointInput | undefined;
    readonly angle?: number | undefined;
    readonly direction?: VectorInput | undefined;
    readonly line?: LineEntity | undefined;
    readonly solution?: 1 | 2 | undefined;
    readonly segment?: boolean | undefined;
    readonly tolerance?: number | undefined;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
}
/**
 * Constructs a chord segment of `circle` with Euclidean length `length` (`0 < length <= 2R`),
 * either passing through `point` or parallel to `angle` / `direction` / `line`.
 */
export declare function createChordOfLength(id: Identifier, circle: CircleEntity, length: number, options?: CreateChordOfLengthOptions): LineEntity;
export type TangentCirclesSpec = {
    readonly kind?: 'ppl' | undefined;
    readonly p1: PointInput;
    readonly p2: PointInput;
    readonly line: LineEntity;
} | {
    readonly kind?: 'ppl' | undefined;
    readonly points: readonly [PointInput, PointInput];
    readonly line: LineEntity;
} | {
    readonly kind?: 'pll' | undefined;
    readonly point: PointInput;
    readonly line1: LineEntity;
    readonly line2: LineEntity;
} | {
    readonly kind?: 'pll' | undefined;
    readonly point: PointInput;
    readonly lines: readonly [LineEntity, LineEntity];
} | {
    readonly kind?: 'ppc' | undefined;
    readonly p1: PointInput;
    readonly p2: PointInput;
    readonly circle: CircleEntity;
} | {
    readonly kind?: 'ppc' | undefined;
    readonly points: readonly [PointInput, PointInput];
    readonly circle: CircleEntity;
} | {
    readonly kind?: 'llr' | undefined;
    readonly line1: LineEntity;
    readonly line2: LineEntity;
    readonly radius: number;
} | {
    readonly kind?: 'llr' | undefined;
    readonly lines: readonly [LineEntity, LineEntity];
    readonly radius: number;
} | {
    readonly kind?: 'ccc' | undefined;
    readonly c1: CircleEntity;
    readonly c2: CircleEntity;
    readonly c3: CircleEntity;
    readonly contact?: ApolloniusContactSpec | undefined;
} | {
    readonly kind?: 'ccc' | undefined;
    readonly circles: readonly [CircleEntity, CircleEntity, CircleEntity];
    readonly contact?: ApolloniusContactSpec | undefined;
};
export interface TangentCirclesOptions {
    readonly idPrefix?: string | undefined;
    readonly id?: Identifier | undefined;
    readonly solution?: number | undefined;
    readonly which?: IntersectionSelector | undefined;
    readonly nearTo?: PointInput | undefined;
    readonly filter?: ((circle: CircleEntity) => boolean) | undefined;
    readonly contact?: ApolloniusContactSpec | undefined;
    readonly tolerance?: number | undefined;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
}
/**
 * Solves classical tangent circle / Apollonius construction problems:
 * - `ppl`: circles through 2 points tangent to a line (0–2 solutions)
 * - `pll`: circles through 1 point tangent to 2 lines (0–2 solutions)
 * - `ppc`: circles through 2 points tangent to a circle (0–2 solutions)
 * - `llr`: circles of given radius tangent to 2 lines (0 or 4 solutions)
 * - `ccc`: Apollonius circles tangent to 3 circles (0–8 solutions, filterable via `contact`)
 */
export declare function computeTangentCircles(spec: TangentCirclesSpec, options?: TangentCirclesOptions): readonly CircleEntity[];
/**
 * Foci (`F1`, `F2` for ellipse/hyperbola; single focus `F` for parabola or circle) of a `ConicEntity`.
 * Supports canonical parameters (`semiMajor`, `semiMinor`, `focalLength`, `rotation`, `center`)
 * as well as quadratic `coefficients` `[A, B, C, D, E, F]` (`Ax^2 + Bxy + Cy^2 + Dx + Ey + F = 0`).
 */
export declare function computeConicFoci(conic: ConicEntity, options?: IntersectionPointsOptions): readonly PointEntity[];
/**
 * Asymptote lines (tiệm cận) of a hyperbola `ConicEntity`.
 */
export declare function computeConicAsymptotes(conic: ConicEntity, options?: IntersectionPointsOptions): readonly LineEntity[];
/**
 * Directrices (đường chuẩn) of an ellipse (2 lines), hyperbola (2 lines), or parabola (1 line).
 */
export declare function computeConicDirectrices(conic: ConicEntity, options?: IntersectionPointsOptions): readonly LineEntity[];
export interface LocusOptions {
    readonly signal?: AbortSignalLike | undefined;
    readonly idPrefix?: string | undefined;
}
export interface LocusRandomOptions {
    readonly signal?: AbortSignalLike | undefined;
    readonly idPrefix?: string | undefined;
    readonly seed?: number | undefined;
}
export declare function computeLocusSamples(fn: (t: number) => PointInput, range: readonly [number, number], steps?: number, options?: LocusOptions): readonly PointEntity[];
export declare function computeLocusSamples(spec: RandomPointsSpec, count?: number, options?: LocusRandomOptions): readonly PointEntity[];
export declare function computeRadicalAxis(c1: CircleEntity, c2: CircleEntity): LineEntity;
export declare function computeRadicalCenter(c1: CircleEntity, c2: CircleEntity, c3: CircleEntity): PointEntity;
export interface SweepOptions {
    readonly signal?: AbortSignalLike | undefined;
}
export declare function computeSweep<T>(fn: (t: number) => T, range: readonly [number, number], steps?: number, options?: SweepOptions): readonly Readonly<{
    t: number;
    value: T;
}>[];
export interface SolveOptions {
    readonly tolerance?: number | undefined;
    readonly maxIterations?: number | undefined;
    readonly signal?: AbortSignalLike | undefined;
}
export interface SolveResult {
    readonly params: readonly number[];
    readonly residual: number;
    readonly iterations: number;
    readonly converged: boolean;
}
export declare function solveGeo(spec: GeoSolveSpec): MathValue | TrigRatiosResult | readonly [number, number, number];
export declare function solveGeo(objective: (params: readonly number[]) => number, initialGuess: readonly number[], options?: SolveOptions): SolveResult;
export interface OptimizeResult {
    readonly params: readonly number[];
    readonly value: number;
    readonly iterations: number;
}
export declare function solveOptimization(objective: (params: readonly number[]) => number, bounds: readonly (readonly [number, number])[], options?: OptimizeOptions): OptimizeResult;
export type { RelationKind } from '../types/index.js';
export declare function isCollinear(points: readonly PointInput[], tolerance?: number): boolean;
export declare function isCollinear(p1: PointInput, p2: PointInput, p3: PointInput, ...rest: readonly (PointInput | number)[]): boolean;
export declare function isConcurrent(lines: readonly LineEntity[], tolerance?: number): boolean;
export declare function isConcurrent(l1: LineEntity, l2: LineEntity, l3: LineEntity, ...rest: readonly (LineEntity | number)[]): boolean;
export declare function isConcyclic(points: readonly PointInput[], tolerance?: number): boolean;
export declare function isConcyclic(p1: PointInput, p2: PointInput, p3: PointInput, p4: PointInput, ...rest: readonly (PointInput | number)[]): boolean;
export declare function isDefined(value: unknown, prop?: string): boolean;
export declare function isInside(point: PointInput, region: CircleEntity | TriangleEntity | SphereEntity | ConicEntity | readonly PointInput[], toleranceOrOptions?: number | InsideOptions): boolean;
export declare function isParallel(a: LineEntity | VectorEntity | PlaneEntity, b: LineEntity | VectorEntity | PlaneEntity, tolerance?: number): boolean;
export declare function isPerpendicular(a: LineEntity | VectorEntity | PlaneEntity, b: LineEntity | VectorEntity | PlaneEntity, tolerance?: number): boolean;
export declare function isTangent(a: LineEntity | CircleEntity | PlaneEntity | SphereEntity | ConicEntity, b: LineEntity | CircleEntity | SphereEntity | PlaneEntity | ConicEntity, tolerance?: number): boolean;
export declare function isType(entity: unknown, kind: CoreEntityKind | string | readonly (CoreEntityKind | string)[]): boolean;
export declare function checkValue(actual: number | MathValue | BigRat, expected: number | MathValue | BigRat, toleranceOrOptions?: number | CheckValueOptions): boolean;
export declare function assertRelation(relation: RelationKind, args: readonly unknown[], options?: AssertRelationOptions): AssertResult;
