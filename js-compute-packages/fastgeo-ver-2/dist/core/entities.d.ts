import type { AngleUnit, ApolloniusContactMode, ArcEntity, CircleEntity, ConicEntity, ConicType, ConjugateKind, CoordinateSystemKind, GeoEntity, Identifier, InversionSpec, LineEntity, MathValue, PlaneEntity, Point2D, Point3D, PointEntity, RandomPointsSpec, RealizeTriangleSpec, RotateAxisSpec, RotateOptions, SectorEntity, SectorKind, SimilarityCenterKind, SpecialCircleKind, SphereEntity, TangentCircleProblemKind, TheoremLineKind, TouchpointCircleKind, TriangleCenterKind, TriangleEntity, TriangleSideKind, TriangleVertexKind, ValueFormatKind, VectorEntity, VectorInput } from '../types/index.js';
export type PointInput = PointEntity | Point2D | Point3D;
interface BaseOpts {
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
}
export interface CreatePointOptions extends BaseOpts {
    readonly id: Identifier;
    readonly x?: number | undefined;
    readonly y?: number | undefined;
    readonly z?: number | undefined;
    readonly parallelogram?: readonly [PointInput, PointInput, PointInput] | {
        readonly a: PointInput;
        readonly b: PointInput;
        readonly c: PointInput;
    } | undefined;
    readonly perspectiveCenter?: {
        readonly t1: TriangleEntity;
        readonly t2: TriangleEntity;
    } | undefined;
    readonly poncelet?: readonly [PointInput, PointInput, PointInput, PointInput] | {
        readonly a: PointInput;
        readonly b: PointInput;
        readonly c: PointInput;
        readonly d: PointInput;
    } | {
        readonly points: readonly [PointInput, PointInput, PointInput, PointInput];
    } | undefined;
    readonly johnson?: readonly [CircleEntity, CircleEntity, CircleEntity] | {
        readonly c1: CircleEntity;
        readonly c2: CircleEntity;
        readonly c3: CircleEntity;
    } | undefined;
    readonly random?: RandomPointsSpec | undefined;
}
export declare function createPoint(options: CreatePointOptions): PointEntity;
export declare function createPoint(id: Identifier, x: number, y: number, zOrOpts?: number | BaseOpts, opts?: BaseOpts): PointEntity;
export interface CreateLineOptions extends BaseOpts {
    readonly id: Identifier;
    readonly p1?: PointInput | undefined;
    readonly p2?: PointInput | undefined;
    readonly point?: PointInput | undefined;
    readonly direction?: VectorEntity | Point3D | Point2D | undefined;
    readonly a?: number | undefined;
    readonly b?: number | undefined;
    readonly c?: number | undefined;
    readonly slope?: number | undefined;
    readonly intercept?: number | undefined;
    readonly intercepts?: readonly [number, number] | undefined;
    readonly horizontal?: number | undefined;
    readonly vertical?: number | undefined;
    readonly angle?: number | undefined;
    readonly normal?: VectorEntity | Point3D | Point2D | undefined;
    readonly parallelTo?: LineEntity | undefined;
    readonly perpTo?: LineEntity | undefined;
    readonly segment?: boolean | undefined;
}
export declare function createLine(options: CreateLineOptions): LineEntity;
export declare function createLine(id: Identifier, p1: PointInput, p2: PointInput, options?: BaseOpts & {
    readonly segment?: boolean | undefined;
}): LineEntity;
export interface CreateLine3DOptions extends BaseOpts {
    readonly id: Identifier;
    readonly point?: PointInput | undefined;
    readonly direction?: VectorEntity | Point3D | Point2D | undefined;
    readonly p1?: PointInput | undefined;
    readonly p2?: PointInput | undefined;
    readonly segment?: boolean | undefined;
}
/**
 * Creates a 3D line in `Oxyz` (parametric / symmetric form) from either `(point, direction)` or two points `(p1, p2)`.
 */
export declare function createLine3D(options: CreateLine3DOptions): LineEntity;
export declare function createLine3D(id: Identifier, point: PointInput, direction: VectorEntity | Point3D, options?: BaseOpts & {
    readonly segment?: boolean | undefined;
}): LineEntity;
export interface CreateCircleOptions extends BaseOpts {
    readonly id: Identifier;
    readonly center?: PointInput | undefined;
    readonly radius?: number | undefined;
    readonly through?: PointInput | readonly PointInput[] | undefined;
    readonly points?: readonly PointInput[] | undefined;
    readonly diameter?: LineEntity | readonly [PointInput, PointInput] | undefined;
    readonly coefficients?: readonly [number, number, number] | readonly [number, number, number, number] | undefined;
    readonly concentricTo?: CircleEntity | undefined;
    readonly tangentTo?: LineEntity | undefined;
    readonly centerOn?: LineEntity | undefined;
    readonly normal?: VectorEntity | Point3D | undefined;
}
export declare function createCircle(options: CreateCircleOptions): CircleEntity;
export declare function createCircle(id: Identifier, center: PointInput, radiusOrPoint: number | PointInput, options?: BaseOpts): CircleEntity;
export interface CreateArcOrSectorOptions extends BaseOpts {
    readonly id: Identifier;
    readonly center?: PointInput | undefined;
    readonly radius?: number | undefined;
    readonly startAngle?: number | undefined;
    readonly endAngle?: number | undefined;
    readonly anticlockwise?: boolean | undefined;
    readonly circle?: CircleEntity | undefined;
    readonly from?: PointInput | undefined;
    readonly to?: PointInput | undefined;
    readonly through?: readonly [PointInput, PointInput, PointInput] | undefined;
    readonly points?: readonly [PointInput, PointInput, PointInput] | undefined;
    readonly major?: boolean | undefined;
    readonly sectorType?: SectorKind | undefined;
    readonly innerRadius?: number | undefined;
}
export type CreateArcOptions = Omit<CreateArcOrSectorOptions, 'sectorType' | 'innerRadius'>;
export type CreateSectorOptions = Omit<CreateArcOrSectorOptions, 'through' | 'points'>;
export declare function createArc(options: CreateArcOptions): ArcEntity;
export declare function createArc(id: Identifier, center: PointInput, radius: number, startAngle: number, endAngle: number, options?: BaseOpts & {
    readonly anticlockwise?: boolean | undefined;
}): ArcEntity;
export declare function createSector(options: CreateSectorOptions): SectorEntity;
export declare function createSector(id: Identifier, center: PointInput, radius: number, startAngle: number, endAngle: number, options?: BaseOpts & {
    readonly anticlockwise?: boolean | undefined;
    readonly sectorType?: SectorKind | undefined;
    readonly innerRadius?: number | undefined;
}): SectorEntity;
export interface CreateTriangleOptions extends BaseOpts {
    readonly id: Identifier;
    readonly vertices?: readonly [PointInput, PointInput, PointInput] | undefined;
    readonly polarOf?: {
        readonly triangle: TriangleEntity;
        readonly wrt?: CircleEntity | ConicEntity | undefined;
        readonly circle?: CircleEntity | undefined;
        readonly conic?: ConicEntity | undefined;
    } | undefined;
}
export declare function createTriangle(options: CreateTriangleOptions): TriangleEntity;
export declare function createTriangle(id: Identifier, A: PointInput, B: PointInput, C: PointInput, options?: BaseOpts): TriangleEntity;
export interface CreateVectorOptions extends BaseOpts {
    readonly id: Identifier;
    readonly dx: number;
    readonly dy: number;
    readonly dz?: number | undefined;
    readonly origin?: PointInput | undefined;
}
export declare function createVector(options: CreateVectorOptions): VectorEntity;
export declare function createVector(id: Identifier, dx: number, dy: number, dzOrOpts?: number | (BaseOpts & {
    readonly origin?: PointInput | undefined;
}), opts?: BaseOpts & {
    readonly origin?: PointInput | undefined;
}): VectorEntity;
export interface CreateConicOptions extends BaseOpts {
    readonly id: Identifier;
    readonly conicType?: ConicType | undefined;
    readonly center?: PointInput | undefined;
    readonly semiMajor?: number | undefined;
    readonly semiMinor?: number | undefined;
    readonly focalLength?: number | undefined;
    readonly rotation?: number | undefined;
    readonly coefficients?: readonly [number, number, number, number, number, number] | undefined;
    readonly foci?: readonly [PointInput, PointInput] | undefined;
    readonly sumDistances?: number | undefined;
    readonly diffDistances?: number | undefined;
    readonly majorAxis?: number | undefined;
    readonly transverseAxis?: number | undefined;
    readonly focus?: PointInput | undefined;
    readonly directrix?: LineEntity | undefined;
    readonly eccentricity?: number | undefined;
    readonly points?: readonly [PointInput, PointInput, PointInput, PointInput, PointInput] | undefined;
}
export declare function createConic(options: CreateConicOptions): ConicEntity;
export type PlaneSpecialKind = 'xy' | 'yz' | 'zx' | 'Oxy' | 'Oyz' | 'Oxz';
export interface CreatePlaneOptions extends BaseOpts {
    readonly id: Identifier;
    readonly point?: PointInput | undefined;
    readonly normal?: VectorEntity | Point3D | undefined;
    readonly d?: number | undefined;
    readonly p1?: PointInput | undefined;
    readonly p2?: PointInput | undefined;
    readonly p3?: PointInput | undefined;
    readonly dir1?: VectorEntity | Point3D | Point2D | undefined;
    readonly dir2?: VectorEntity | Point3D | Point2D | undefined;
    readonly coeffs?: readonly [number, number, number, number] | undefined;
    readonly intercepts?: readonly [number, number, number] | undefined;
    readonly special?: PlaneSpecialKind | undefined;
    readonly perpBisector?: readonly [PointInput, PointInput] | undefined;
    readonly tangentTo?: SphereEntity | undefined;
    readonly at?: PointInput | undefined;
    readonly parallelTo?: PlaneEntity | undefined;
    readonly perpTo?: LineEntity | undefined;
    readonly line?: LineEntity | undefined;
    readonly lines?: readonly [LineEntity, LineEntity] | undefined;
    readonly parallelLines?: readonly [LineEntity, LineEntity] | undefined;
    readonly bisector?: readonly [PlaneEntity, PlaneEntity] | undefined;
    readonly bisectorSign?: 1 | -1 | undefined;
    readonly radicalPlane?: readonly [SphereEntity, SphereEntity] | undefined;
    readonly polarOf?: {
        readonly sphere: SphereEntity;
        readonly point: PointInput;
    } | undefined;
}
export declare function createPlane(options: CreatePlaneOptions): PlaneEntity;
export declare function createPlane(id: Identifier, point: PointInput, normal: Point3D, options?: BaseOpts): PlaneEntity;
export interface CreateSphereOptions extends BaseOpts {
    readonly id: Identifier;
    readonly center?: PointInput | undefined;
    readonly radius?: number | undefined;
    readonly through?: PointInput | undefined;
    readonly p1?: PointInput | undefined;
    readonly p2?: PointInput | undefined;
    readonly p3?: PointInput | undefined;
    readonly p4?: PointInput | undefined;
    readonly coefficients?: readonly [number, number, number, number] | readonly [number, number, number, number, number] | undefined;
    readonly diameter?: LineEntity | readonly [PointInput, PointInput] | undefined;
    readonly concentricTo?: SphereEntity | undefined;
    readonly tangentTo?: PlaneEntity | undefined;
}
export declare function createSphere(options: CreateSphereOptions): SphereEntity;
export declare function createSphere(id: Identifier, center: PointInput, radiusOrPoint: number | PointInput, options?: BaseOpts): SphereEntity;
export declare function createMidpoint(id: Identifier, p1: PointInput, p2: PointInput, options?: BaseOpts): PointEntity;
/**
 * Orthogonal projection (foot of the perpendicular) of a point onto a 2D or 3D line, as a `PointEntity`.
 * For 2D lines (`a, b, c`), projects in the XY plane while preserving `z` of the input point when present.
 * For 3D lines (where `p1.z` or `p2.z` is defined), projects orthogonally in 3D `Oxyz`.
 */
export declare function projectPointOnLine(id: Identifier, point: PointInput, line: LineEntity, options?: BaseOpts): PointEntity;
/**
 * Orthogonal projection (hình chiếu vuông góc) of a 3D point onto a `PlaneEntity` in `Oxyz`.
 */
export declare function projectPointOnPlane(id: Identifier, point: PointInput, plane: PlaneEntity, options?: BaseOpts): PointEntity;
/**
 * Creates a point from barycentric coordinates `(u : v : w)` relative to a triangle.
 * Inverse of `toBarycentric`; coordinates are normalized by their sum.
 */
export declare function fromBarycentric(id: Identifier, triangle: TriangleEntity, u: number, v: number, w: number, options?: BaseOpts): PointEntity;
export declare function createDivideSegment(id: Identifier, p1: PointInput, p2: PointInput, ratio: number, options?: BaseOpts): PointEntity;
export interface LineBisectorOptions extends BaseOpts {
    readonly which?: 1 | 2 | 'first' | 'second' | 'acute' | 'obtuse' | undefined;
    readonly external?: boolean | undefined;
    readonly tolerance?: number | undefined;
}
export declare function createAngleBisector(id: Identifier, aInput: PointInput, bVertexInput: PointInput, cInput: PointInput, options?: BaseOpts & {
    readonly external?: boolean | undefined;
}): LineEntity;
export declare function createAngleBisector(id: Identifier, line1: LineEntity, line2: LineEntity, options?: LineBisectorOptions): LineEntity;
export interface BisectorFootTriangleOptions extends BaseOpts {
    readonly vertex?: TriangleVertexKind | undefined;
    readonly external?: boolean | undefined;
}
export interface BisectorFootPointsOptions extends BaseOpts {
    readonly external?: boolean | undefined;
}
/**
 * Foot of the internal or external angle bisector on the opposite side line.
 * Supports either `(id, triangle, { vertex?, external? })` or `(id, A, B, C, { external? })`
 * where `B` is the angle vertex and the foot lies on line `AC`.
 */
export declare function createAngleBisectorFoot(id: Identifier, triangle: TriangleEntity, options?: BisectorFootTriangleOptions): PointEntity;
export declare function createAngleBisectorFoot(id: Identifier, aInput: PointInput, bVertexInput: PointInput, cInput: PointInput, options?: BisectorFootPointsOptions): PointEntity;
/**
 * Foot of the symmedian from a vertex of `triangle` onto its opposite side.
 * Barycentric coordinates from A: `(0 : b^2 : c^2)`.
 */
export declare function createSymmedianFoot(id: Identifier, triangle: TriangleEntity, options?: BaseOpts & {
    readonly vertex?: TriangleVertexKind | undefined;
}): PointEntity;
/**
 * Touchpoint (contact point) of the incircle or an excircle of `triangle` on a specified side line.
 */
export declare function createTriangleTouchpoint(id: Identifier, triangle: TriangleEntity, circleType: TouchpointCircleKind, options?: BaseOpts & {
    readonly vertex?: TriangleVertexKind | undefined;
    readonly side?: TriangleSideKind | undefined;
}): PointEntity;
export declare function createPerpendicularLine(id: Identifier, line: LineEntity, throughPoint: PointInput, options?: BaseOpts): LineEntity;
export declare function createPerpendicularLine(id: Identifier, line1: LineEntity, line2: LineEntity, options?: TheoremLineOptions): LineEntity;
/**
 * Line passing through `throughPoint` and parallel to `line`.
 */
export declare function createParallelLine(id: Identifier, line: LineEntity, throughPoint: PointInput, options?: BaseOpts): LineEntity;
/**
 * Perpendicular bisector (đường trung trực) of a segment `line` or segment `[p1, p2]`.
 */
export declare function createPerpendicularBisector(id: Identifier, line: LineEntity, options?: BaseOpts): LineEntity;
export declare function createPerpendicularBisector(id: Identifier, p1: PointInput, p2: PointInput, options?: BaseOpts): LineEntity;
export interface TriangleLineOptions extends BaseOpts {
    readonly vertex?: TriangleVertexKind | undefined;
    readonly segment?: boolean | undefined;
}
export interface MidsegmentQuadOptions extends BaseOpts {
    readonly segment?: boolean | undefined;
}
/**
 * Median (đường trung tuyến) from a vertex of `triangle` to the midpoint of its opposite side.
 */
export declare function createMedian(id: Identifier, triangle: TriangleEntity, options?: TriangleLineOptions): LineEntity;
/**
 * Altitude (đường cao) from a vertex of `triangle` perpendicular onto its opposite side line.
 */
export declare function createAltitude(id: Identifier, triangle: TriangleEntity, options?: TriangleLineOptions): LineEntity;
/**
 * Midsegment (đường trung bình) of a triangle (opposite `vertex`, connecting midpoints of the two adjacent sides)
 * or of a trapezoid / quadrilateral `(A, B, C, D)` (connecting midpoints of legs `AD` and `BC` for bases `AB`, `CD`).
 */
export declare function createMidsegment(id: Identifier, triangle: TriangleEntity, options?: TriangleLineOptions): LineEntity;
export declare function createMidsegment(id: Identifier, a: PointInput, b: PointInput, c: PointInput, d: PointInput, options?: MidsegmentQuadOptions): LineEntity;
/**
 * Circle having diameter `[p1, p2]` or segment `line` (center = midpoint, radius = |p1 p2| / 2).
 */
export declare function createCircleDiameter(id: Identifier, line: LineEntity, options?: BaseOpts): CircleEntity;
export declare function createCircleDiameter(id: Identifier, p1: PointInput, p2: PointInput, options?: BaseOpts): CircleEntity;
/**
 * Circumcircle passing directly through 3 non-collinear points `(p1, p2, p3)`.
 */
export declare function createCircleFromPoints(id: Identifier, p1: PointInput, p2: PointInput, p3: PointInput, options?: BaseOpts): CircleEntity;
export declare function createRealizedTriangle(options: Omit<RealizeTriangleSpec, 'kind' | 'register'>): TriangleEntity;
export declare function createRealizedTriangle(id: Identifier, a: number, b: number, c: number, options?: BaseOpts): TriangleEntity;
export declare function createPointCoordinates(id: Identifier, triangle: TriangleEntity, coords: readonly [number, number, number], system?: CoordinateSystemKind, options?: BaseOpts): PointEntity;
export declare function createTriangleCenter(id: Identifier, triangle: TriangleEntity, centerType: TriangleCenterKind, options?: BaseOpts & {
    readonly vertex?: TriangleVertexKind | undefined;
    readonly point?: PointInput | undefined;
}): PointEntity;
export type ApolloniusContactSpec = 'all' | 'external' | 'internal' | 'enclosing' | 'enclosed' | readonly [ApolloniusContactMode, ApolloniusContactMode, ApolloniusContactMode];
export type SpecialCircleTarget = TriangleEntity | {
    readonly triangle: TriangleEntity;
    readonly point: PointInput;
} | {
    readonly a: PointInput;
    readonly b: PointInput;
    readonly ratio: number;
} | {
    readonly c1: CircleEntity;
    readonly c2: CircleEntity;
    readonly t?: number | undefined;
    readonly lambda?: number | undefined;
    readonly point?: PointInput | undefined;
} | {
    readonly circles: readonly [CircleEntity, CircleEntity];
    readonly t?: number | undefined;
    readonly lambda?: number | undefined;
    readonly point?: PointInput | undefined;
} | {
    readonly c1: CircleEntity;
    readonly c2: CircleEntity;
    readonly c3: CircleEntity;
} | {
    readonly circles: readonly [CircleEntity, CircleEntity, CircleEntity];
} | {
    readonly c1: CircleEntity;
    readonly c2: CircleEntity;
    readonly point: PointInput;
} | {
    readonly c1: CircleEntity;
    readonly p1: PointInput;
    readonly p2: PointInput;
} | {
    readonly p1: PointInput;
    readonly p2: PointInput;
    readonly line: LineEntity;
} | {
    readonly points: readonly [PointInput, PointInput];
    readonly line: LineEntity;
} | {
    readonly point: PointInput;
    readonly line1: LineEntity;
    readonly line2: LineEntity;
} | {
    readonly point: PointInput;
    readonly lines: readonly [LineEntity, LineEntity];
} | {
    readonly p1: PointInput;
    readonly p2: PointInput;
    readonly circle: CircleEntity;
} | {
    readonly points: readonly [PointInput, PointInput];
    readonly circle: CircleEntity;
} | {
    readonly line1: LineEntity;
    readonly line2: LineEntity;
    readonly radius: number;
} | {
    readonly lines: readonly [LineEntity, LineEntity];
    readonly radius: number;
};
export interface SpecialCircleOptions extends BaseOpts {
    readonly vertex?: TriangleVertexKind | undefined;
    readonly ratio?: number | undefined;
    readonly t?: number | undefined;
    readonly lambda?: number | undefined;
    readonly solution?: number | undefined;
    readonly contact?: ApolloniusContactSpec | undefined;
    readonly tolerance?: number | undefined;
}
export interface RawCircleSolution {
    readonly cx: number;
    readonly cy: number;
    readonly r: number;
}
export type TangentCircleInternalSpec = {
    readonly kind: 'ppl';
    readonly p1: PointInput;
    readonly p2: PointInput;
    readonly line: LineEntity;
} | {
    readonly kind: 'pll';
    readonly point: PointInput;
    readonly line1: LineEntity;
    readonly line2: LineEntity;
} | {
    readonly kind: 'ppc';
    readonly p1: PointInput;
    readonly p2: PointInput;
    readonly circle: CircleEntity;
} | {
    readonly kind: 'llr';
    readonly line1: LineEntity;
    readonly line2: LineEntity;
    readonly radius: number;
} | {
    readonly kind: 'ccc';
    readonly c1: CircleEntity;
    readonly c2: CircleEntity;
    readonly c3: CircleEntity;
    readonly contact?: ApolloniusContactSpec | undefined;
};
export declare function solveTangentCircleSystemInternal(spec: TangentCircleInternalSpec, tol: number, op: string): readonly RawCircleSolution[];
export declare function resolveTangentProblemKindName(kind: TangentCircleProblemKind): SpecialCircleKind;
export declare function createSpecialCircle(id: Identifier, target: SpecialCircleTarget, circleType: SpecialCircleKind, options?: SpecialCircleOptions): CircleEntity;
export type TheoremLineTarget = TriangleEntity | {
    readonly triangle: TriangleEntity;
    readonly vertex?: TriangleVertexKind | undefined;
} | {
    readonly triangle: TriangleEntity;
    readonly point: PointInput;
} | {
    readonly triangle: TriangleEntity;
    readonly line?: LineEntity | undefined;
    readonly angle?: number | undefined;
    readonly vertex?: TriangleVertexKind | undefined;
} | {
    readonly line: LineEntity;
    readonly points: readonly [PointInput, PointInput, PointInput];
    readonly vertex?: TriangleVertexKind | undefined;
} | {
    readonly line: LineEntity;
    readonly a: PointInput;
    readonly b: PointInput;
    readonly c: PointInput;
    readonly vertex?: TriangleVertexKind | undefined;
} | {
    readonly circle: CircleEntity;
    readonly point: PointInput;
} | {
    readonly conic: ConicEntity;
    readonly point: PointInput;
} | {
    readonly target: CircleEntity | ConicEntity;
    readonly point: PointInput;
} | {
    readonly circle?: CircleEntity | undefined;
    readonly mid?: PointInput | undefined;
    readonly point?: PointInput | undefined;
    readonly chord?: LineEntity | undefined;
    readonly line?: LineEntity | undefined;
    readonly lines?: readonly [LineEntity, LineEntity] | undefined;
    readonly l1?: LineEntity | undefined;
    readonly l2?: LineEntity | undefined;
} | {
    readonly c1: CircleEntity;
    readonly c2: CircleEntity;
} | {
    readonly c1: CircleEntity;
    readonly c2: CircleEntity;
    readonly c3: CircleEntity;
} | {
    readonly p1: PointInput;
    readonly p2: PointInput;
    readonly p3: PointInput;
    readonly p4: PointInput;
} | {
    readonly quad: readonly [PointInput, PointInput, PointInput, PointInput];
} | {
    readonly lines: readonly [LineEntity, LineEntity, LineEntity, LineEntity];
} | {
    readonly lines: readonly [LineEntity, LineEntity];
} | {
    readonly line1: LineEntity;
    readonly line2: LineEntity;
} | {
    readonly l1: LineEntity;
    readonly l2: LineEntity;
} | {
    readonly points: readonly [PointInput, PointInput, PointInput, PointInput, PointInput, PointInput];
} | {
    readonly line1: readonly [PointInput, PointInput, PointInput];
    readonly line2: readonly [PointInput, PointInput, PointInput];
} | {
    readonly t1: TriangleEntity;
    readonly t2: TriangleEntity;
};
export interface TheoremLineOptions extends BaseOpts {
    readonly segment?: boolean | undefined;
    readonly vertex?: TriangleVertexKind | undefined;
    readonly tolerance?: number | undefined;
}
export declare function createTheoremLine(id: Identifier, target: TheoremLineTarget, lineType: TheoremLineKind, options?: TheoremLineOptions): LineEntity;
export type ConjugateTarget = {
    readonly triangle: TriangleEntity;
    readonly point: PointInput;
} | {
    readonly a: PointInput;
    readonly b: PointInput;
    readonly c: PointInput;
} | {
    readonly circle: CircleEntity;
    readonly line: LineEntity;
} | {
    readonly conic: ConicEntity;
    readonly line: LineEntity;
} | {
    readonly sphere: SphereEntity;
    readonly plane: PlaneEntity;
};
export declare function createConjugatePoint(id: Identifier, target: ConjugateTarget, conjugateType: ConjugateKind, options?: BaseOpts): PointEntity;
export declare function generateRandomPointsInternal(spec: RandomPointsSpec, count: number, options?: {
    readonly seed?: number | undefined;
    readonly rand?: (() => number) | undefined;
    readonly id?: Identifier | undefined;
    readonly idPrefix?: string | undefined;
    readonly signal?: {
        readonly aborted: boolean;
    } | undefined;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
}, op?: string): readonly PointEntity[];
export type SpiralSegmentSpec = LineEntity | readonly [PointInput, PointInput];
export interface SpiralCenterObjectTarget {
    readonly a?: PointInput | undefined;
    readonly b?: PointInput | undefined;
    readonly c?: PointInput | undefined;
    readonly d?: PointInput | undefined;
    readonly segment1?: SpiralSegmentSpec | undefined;
    readonly segment2?: SpiralSegmentSpec | undefined;
}
/**
 * Similarity center:
 * - External (`'external'`, default) or internal (`'internal'`) homothety center of two circles or two spheres.
 * - Direct spiral similarity center (`'spiral' | 'direct'`) sending segment `AB` (or `seg1`) to `CD` (or `seg2`).
 */
export declare function createSimilarityCenter(id: Identifier, c1: CircleEntity | SphereEntity, c2: CircleEntity | SphereEntity, options?: BaseOpts & {
    readonly kind?: SimilarityCenterKind | undefined;
}): PointEntity;
export declare function createSimilarityCenter(id: Identifier, seg1: SpiralSegmentSpec, seg2: SpiralSegmentSpec, options?: BaseOpts & {
    readonly kind?: SimilarityCenterKind | undefined;
}): PointEntity;
export declare function createSimilarityCenter(id: Identifier, target: SpiralCenterObjectTarget, options?: BaseOpts & {
    readonly kind?: SimilarityCenterKind | undefined;
}): PointEntity;
export declare function createSimilarityCenter(id: Identifier, a: PointInput, b: PointInput, c: PointInput, d: PointInput, options?: BaseOpts & {
    readonly kind?: SimilarityCenterKind | undefined;
}): PointEntity;
/**
 * Orthopole (điểm trực cực) of `line` with respect to `triangle`:
 * concurrency point of perpendiculars dropped from projections of vertices A, B, C onto `line`
 * onto opposite sides BC, CA, AB respectively.
 */
export declare function createOrthopole(id: Identifier, triangle: TriangleEntity, line: LineEntity, options?: BaseOpts): PointEntity;
export interface CreateMiquelOptions extends BaseOpts {
    readonly id: Identifier;
    readonly p1?: PointInput | undefined;
    readonly p2?: PointInput | undefined;
    readonly p3?: PointInput | undefined;
    readonly p4?: PointInput | undefined;
    readonly lines?: readonly [LineEntity, LineEntity, LineEntity, LineEntity] | undefined;
}
/**
 * Miquel point (điểm Miquel) of a quadrilateral `(A, B, C, D)` or complete quadrilateral of 4 `LineEntity` objects.
 */
export declare function createMiquelPoint(options: CreateMiquelOptions): PointEntity;
export declare function createMiquelPoint(id: Identifier, a: PointInput, b: PointInput, c: PointInput, d: PointInput, options?: BaseOpts): PointEntity;
export declare function createMiquelPoint(id: Identifier, l1: LineEntity, l2: LineEntity, l3: LineEntity, l4: LineEntity, options?: BaseOpts): PointEntity;
/**
 * Midpoint of the arc opposite a vertex on a triangle's circumcircle (or midpoint of minor/major arc P1P2 on a circle).
 * For a triangle, `external: false` (default) returns the arc midpoint NOT containing `vertex`
 * (intersection of the internal angle bisector with the circumcircle, i.e. the circumcenter of `ΔIBC`).
 */
export declare function createArcMidpoint(id: Identifier, triangle: TriangleEntity, options?: BaseOpts & {
    readonly vertex?: TriangleVertexKind | undefined;
    readonly external?: boolean | undefined;
}): PointEntity;
export declare function createArcMidpoint(id: Identifier, circle: CircleEntity, p1: PointInput, p2: PointInput, options?: BaseOpts & {
    readonly major?: boolean | undefined;
    readonly refPoint?: PointInput | undefined;
    readonly which?: 1 | 2 | undefined;
}): PointEntity;
export declare function translate<T extends GeoEntity>(entity: T, vector: VectorInput): T;
export declare function translate<T extends GeoEntity>(entity: T, dx: number, dy: number, dz?: number): T;
export type RotateTarget = PointInput | LineEntity | RotateAxisSpec | RotateOptions;
export declare function rotate<T extends GeoEntity>(entity: T, angle: number, centerOrTarget?: RotateTarget): T;
export interface ReflectAxis3D {
    readonly point: PointInput;
    readonly direction: VectorEntity | Point3D;
}
export type ReflectTarget = LineEntity | PlaneEntity | PointInput | ReflectAxis3D;
export declare function reflect<T extends GeoEntity>(entity: T, axis: ReflectTarget): T;
export declare function homothety<T extends GeoEntity>(entity: T, center: PointInput, k: number): T;
export type InvertTarget = CircleEntity | SphereEntity | InversionSpec;
export declare function invert(entity: PointEntity | LineEntity | CircleEntity | PlaneEntity | SphereEntity, circleOrSphere: InvertTarget): PointEntity | LineEntity | CircleEntity | PlaneEntity | SphereEntity;
export type TransformSpec = {
    readonly type: 'translate';
    readonly dx?: number | undefined;
    readonly dy?: number | undefined;
    readonly dz?: number | undefined;
    readonly vector?: VectorInput | undefined;
} | {
    readonly type: 'rotate';
    readonly angleRad?: number | undefined;
    readonly angle?: number | undefined;
    readonly unit?: AngleUnit | undefined;
    readonly center?: PointInput | undefined;
    readonly axis?: LineEntity | VectorEntity | Point3D | RotateAxisSpec | undefined;
} | {
    readonly type: 'reflect';
    readonly axis: ReflectTarget;
} | {
    readonly type: 'homothety';
    readonly center: PointInput;
    readonly k: number;
} | {
    readonly type: 'invert';
    readonly circle?: CircleEntity | undefined;
    readonly sphere?: SphereEntity | undefined;
    readonly wrt?: InvertTarget | undefined;
    readonly center?: PointInput | undefined;
    readonly radius?: number | undefined;
    readonly power?: number | undefined;
} | {
    readonly type: 'spiral';
    readonly center: PointInput;
    readonly ratio: number;
    readonly angleRad?: number | undefined;
    readonly angle?: number | undefined;
    readonly unit?: AngleUnit | undefined;
    readonly axis?: LineEntity | VectorEntity | Point3D | RotateAxisSpec | undefined;
} | {
    readonly type: 'glide-reflection';
    readonly axis: ReflectTarget;
    readonly vector?: VectorInput | undefined;
    readonly distance?: number | undefined;
} | {
    readonly type: 'angle-copy';
    readonly between: readonly [PointInput, PointInput, PointInput];
    readonly vertex?: PointInput | undefined;
    readonly sign?: 1 | -1 | undefined;
};
export declare function transformGeo(entity: GeoEntity, spec: TransformSpec): GeoEntity;
export interface FormatGeoOptions {
    readonly precision?: number | undefined;
    readonly locale?: 'vi' | 'en' | undefined;
    readonly format?: ValueFormatKind | undefined;
    readonly parenthesized?: boolean | undefined;
    readonly maxDenominator?: number | undefined;
}
export declare function formatGeo(entityOrValue: GeoEntity | MathValue | number, options?: FormatGeoOptions): string;
export {};
