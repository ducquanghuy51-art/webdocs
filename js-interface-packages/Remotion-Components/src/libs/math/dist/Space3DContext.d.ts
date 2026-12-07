import React from 'react';
import { Point2D, Point3D, ProjectedPoint } from '@lib/core';
export type SpaceProjectionMode = 'cavalier' | 'orbit';
export interface Space3DContextValue {
    projection: SpaceProjectionMode;
    viewBoxWidth: number;
    viewBoxHeight: number;
    origin: Point2D;
    scale: number;
    project: (p: Point3D) => ProjectedPoint;
    isFaceVisible: (vertices: readonly Point3D[]) => boolean;
}
export declare const Space3DContext: React.Context<Space3DContextValue | null>;
export declare const useSpace3D: () => Space3DContextValue;
export type SpacePointInput = Point3D | readonly [number, number, number] | {
    readonly x: number;
    readonly y: number;
    readonly z?: number | undefined;
};
export declare const normalizePoint3D: (pt: SpacePointInput) => Point3D;
