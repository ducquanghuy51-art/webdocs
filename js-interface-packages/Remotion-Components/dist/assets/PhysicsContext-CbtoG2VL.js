var e=`import React, {createContext, useContext} from 'react';\r
\r
export interface PhysicsContextValue {\r
  width: number;\r
  height: number;\r
  pixelsPerMeter: number;\r
  origin: [number, number];\r
  timeScale: number;\r
  stageClipId?: string;\r
  toSvgX: (metersX: number) => number;\r
  toSvgY: (metersY: number) => number;\r
}\r
\r
export const PhysicsContext = createContext<PhysicsContextValue | null>(null);\r
\r
export const usePhysicsStage = (): PhysicsContextValue => {\r
  const ctx = useContext(PhysicsContext);\r
  if (!ctx) {\r
    throw new Error('Physics components must be rendered inside <PhysicsStage>.');\r
  }\r
  return ctx;\r
};\r
`;export{e as default};