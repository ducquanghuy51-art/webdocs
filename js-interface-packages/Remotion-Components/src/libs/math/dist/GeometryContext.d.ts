import React from 'react';
/**
 * 2D point input compatible with both plain tuples `[x, y]` / `readonly [x, y]`
 * and object entities such as `fastgeo` `PointEntity` (`{ x, y }`).
 */
export type GeoPointInput = readonly [number, number] | {
    readonly x: number;
    readonly y: number;
};
/**
 * Line or segment entity shape compatible with `fastgeo` `LineEntity`.
 */
export interface GeoLineInput {
    readonly p1: GeoPointInput;
    readonly p2: GeoPointInput;
    readonly segment?: boolean | undefined;
}
/**
 * Circle or arc entity shape compatible with `fastgeo` `CircleEntity` / `ArcEntity`.
 */
export interface GeoCircleInput {
    readonly center: GeoPointInput;
    readonly radius: number;
    readonly startAngle?: number | undefined;
    readonly endAngle?: number | undefined;
    readonly anticlockwise?: boolean | undefined;
}
/**
 * Triangle/polygon entity shape compatible with `fastgeo` `TriangleEntity`.
 */
export interface GeoTriangleInput {
    readonly vertices: readonly GeoPointInput[];
}
/**
 * Vector entity shape compatible with `fastgeo` `VectorEntity`.
 */
export interface GeoVectorInput {
    readonly dx: number;
    readonly dy: number;
    readonly origin?: GeoPointInput | undefined;
}
export declare function normalizeGeoPoint(pt: GeoPointInput): [number, number];
export interface GeoConicInput {
    readonly center: GeoPointInput;
    readonly a: number;
    readonly b?: number | undefined;
}
export type GeoBoundableInput = GeoPointInput | GeoLineInput | GeoCircleInput | GeoConicInput | GeoTriangleInput | GeoVectorInput | ReadonlyArray<GeoBoundableInput> | null | undefined;
export interface ComputeGeoDomainsOptions {
    /** Extra margin ratio around detected bounding box on each side (default: 0.15). */
    paddingRatio?: number;
    /** Minimum span for degenerate/single-point inputs (default: 2). */
    minSpan?: number;
}
/**
 * Pure deterministic bounding-box solver for `GeometryCanvas`.
 * Supports points, lines, circles (`center ± radius`), triangles, and nested arrays
 * (for computing a static Union Bounding Box across animation frames).
 */
export declare function computeGeoDomains(entities: ReadonlyArray<GeoBoundableInput>, options?: ComputeGeoDomainsOptions): {
    xDomain: [number, number];
    yDomain: [number, number];
};
export interface GeometryContextValue {
    xDomain: [number, number];
    yDomain: [number, number];
    viewBoxWidth: number;
    viewBoxHeight: number;
    pxPerUnit: number;
    plotBounds: {
        left: number;
        right: number;
        top: number;
        bottom: number;
    };
    toSvgX: (x: number) => number;
    toSvgY: (y: number) => number;
}
export declare const GeometryContext: React.Context<GeometryContextValue | null>;
export declare const useGeometryCanvas: () => GeometryContextValue;
