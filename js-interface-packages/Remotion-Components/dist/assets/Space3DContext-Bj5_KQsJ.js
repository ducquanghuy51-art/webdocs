var e=`import React, {createContext, useContext} from 'react';\r
import {Point2D, Point3D, ProjectedPoint} from '@lib/core';\r
\r
export type SpaceProjectionMode = 'cavalier' | 'orbit';\r
\r
export interface Space3DContextValue {\r
  projection: SpaceProjectionMode;\r
  viewBoxWidth: number;\r
  viewBoxHeight: number;\r
  origin: Point2D;\r
  scale: number;\r
  project: (p: Point3D) => ProjectedPoint;\r
  isFaceVisible: (vertices: readonly Point3D[]) => boolean;\r
}\r
\r
export const Space3DContext = createContext<Space3DContextValue | null>(null);\r
\r
export const useSpace3D = (): Space3DContextValue => {\r
  const ctx = useContext(Space3DContext);\r
  if (!ctx) {\r
    throw new Error('useSpace3D must be used inside <Space3DCanvas>.');\r
  }\r
  return ctx;\r
};\r
\r
export type SpacePointInput =\r
  | Point3D\r
  | readonly [number, number, number]\r
  | {readonly x: number; readonly y: number; readonly z?: number | undefined};\r
\r
export const normalizePoint3D = (pt: SpacePointInput): Point3D => {\r
  if (Array.isArray(pt)) {\r
    return {x: pt[0], y: pt[1], z: pt[2]};\r
  }\r
  const obj = pt as {readonly x: number; readonly y: number; readonly z?: number | undefined};\r
  return {x: obj.x, y: obj.y, z: obj.z ?? 0};\r
};\r
`;export{e as default};