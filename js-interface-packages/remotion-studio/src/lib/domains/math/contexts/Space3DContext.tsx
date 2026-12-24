import React, {createContext, useContext} from 'react';
import {Point2D, Point3D, ProjectedPoint} from '@lib/core';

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

export const Space3DContext = createContext<Space3DContextValue | null>(null);

export const useSpace3D = (): Space3DContextValue => {
  const ctx = useContext(Space3DContext);
  if (!ctx) {
    throw new Error('useSpace3D must be used inside <Space3DCanvas>.');
  }
  return ctx;
};

export type SpacePointInput =
  | Point3D
  | readonly [number, number, number]
  | {readonly x: number; readonly y: number; readonly z?: number | undefined};

export const normalizePoint3D = (pt: SpacePointInput): Point3D => {
  if (Array.isArray(pt)) {
    return {x: pt[0], y: pt[1], z: pt[2]};
  }
  const obj = pt as {readonly x: number; readonly y: number; readonly z?: number | undefined};
  return {x: obj.x, y: obj.y, z: obj.z ?? 0};
};
