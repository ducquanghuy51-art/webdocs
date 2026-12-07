import type { BaseEntity, Bounds, CirclePrimitive, CoreEntityKind, GeoEntity, HitTestResult, LatexLabel, Layer, LegendItem, LinePrimitive, Point2D, Point3D, PointEntity, PolylinePrimitive, Projector3D, Projector3DOptions, RectPrimitive, SceneIR, SceneOptions, TextPrimitive, ThemeSpec, TickSet, Viewport, ViewportOptions } from '../types/index.js';
/** Generate clean human-readable axis ticks for a numeric interval. */
export declare function niceTicks(span: readonly [number, number], count?: number): TickSet;
/** Compute an immutable Viewport with ticks and padding from bounds or 2D points. */
export declare function fitViewport(boundsOrPoints: Bounds | readonly Point2D[], options?: ViewportOptions): Viewport;
/** Map mathematical 2D coordinates to SVG/Canvas pixel coordinates. */
export declare function toViewportPoint(viewport: Viewport, pt: Point2D): Point2D;
/** Build standard grid + coordinate axes + tick labels layer. */
export declare function axesLayer(viewport: Viewport, themeOrId?: string | ThemeSpec): Layer;
/** Build a legend layer anchored at the top-right corner of the viewport. */
export declare function legendLayer(items: readonly LegendItem[], viewport: Viewport, themeOrId?: string | ThemeSpec): Layer;
export type BuildSceneInput = SceneIR | Layer | readonly Layer[] | BaseEntity<CoreEntityKind> | readonly BaseEntity<CoreEntityKind>[];
/** Build an immutable SceneIR from layers, entities, or an existing SceneIR. */
export declare function buildScene(input?: BuildSceneInput, options?: SceneOptions): SceneIR;
export interface SceneBuilder {
    setViewport(boundsOrPoints: Bounds | readonly Point2D[], options?: ViewportOptions): SceneBuilder;
    addLayer(layer: Layer): SceneBuilder;
    addLine(line: Omit<LinePrimitive, 'kind'>): SceneBuilder;
    addPolyline(polyline: Omit<PolylinePrimitive, 'kind'>): SceneBuilder;
    addCircle(circle: Omit<CirclePrimitive, 'kind'>): SceneBuilder;
    addRect(rect: Omit<RectPrimitive, 'kind'>): SceneBuilder;
    addText(text: Omit<TextPrimitive, 'kind'>): SceneBuilder;
    addLegend(items: readonly LegendItem[]): SceneBuilder;
    build(): SceneIR;
}
/** Unified fluent SceneIR builder shared across all 4 packages. */
export declare function createSceneBuilder(options?: SceneOptions): SceneBuilder;
/** Domain alias for fluent geometry scene construction. */
export declare const createFigure: typeof createSceneBuilder;
/** Hit-test interactive SceneIR primitives in pixel coordinates. */
export declare function hitTestScene(scene: SceneIR, pixelPoint: Point2D, tolerance?: number): HitTestResult;
/** Extract all LaTeX labels from a SceneIR with resolved pixel coordinates. */
export declare function getSceneLatexLabels(scene: SceneIR): readonly LatexLabel[];
/** Create an immutable 3D-to-2D orthographic/perspective projector. */
export declare function createProjector3D(options?: Projector3DOptions): Projector3D;
/** Project a 3D point or PointEntity into 2D coordinates using a Projector3D. */
export declare function project3D(point: Point3D | PointEntity, projector?: Projector3D): Point2D;
/** Build a scene layer rendering geometric entities (points, lines, circles, triangles, etc.). */
export declare function shapeLayer(entities: readonly GeoEntity[], themeOrId?: string | ThemeSpec): Layer;
export interface MarkSpec {
    readonly id?: string | undefined;
    readonly at: Point2D;
    readonly radiusPx?: number | undefined;
    readonly color?: string | undefined;
}
/** Build a scene layer for geometric markers (vertices, intersections, right-angle ticks). */
export declare function markLayer(marks: readonly (MarkSpec | PointEntity)[], themeOrId?: string | ThemeSpec): Layer;
export interface LabelSpec {
    readonly id?: string | undefined;
    readonly at: Point2D;
    readonly text: string;
    readonly latex?: string | undefined;
    readonly dx?: number | undefined;
    readonly dy?: number | undefined;
}
/** Build a scene layer for text and LaTeX annotations. */
export declare function labelLayer(labels: readonly LabelSpec[], themeOrId?: string | ThemeSpec): Layer;
