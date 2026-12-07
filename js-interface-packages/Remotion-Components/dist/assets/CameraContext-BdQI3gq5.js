var e=`import React, {createContext, useContext} from 'react';\r
\r
export interface CameraContextValue {\r
  isActive: boolean;\r
  /** Offset from stage center in design pixels caused by active camera pan. */\r
  panOffsetX: number;\r
  panOffsetY: number;\r
  zoom: number;\r
  rotationDeg: number;\r
  shakeX: number;\r
  shakeY: number;\r
}\r
\r
const DEFAULT_CAMERA_CONTEXT: CameraContextValue = {\r
  isActive: false,\r
  panOffsetX: 0,\r
  panOffsetY: 0,\r
  zoom: 1,\r
  rotationDeg: 0,\r
  shakeX: 0,\r
  shakeY: 0,\r
};\r
\r
export const CameraContext = createContext<CameraContextValue>(DEFAULT_CAMERA_CONTEXT);\r
\r
export const useCameraContext = (): CameraContextValue => useContext(CameraContext);\r
\r
export interface CameraContextProviderProps {\r
  value: CameraContextValue;\r
  children: React.ReactNode;\r
}\r
\r
export const CameraContextProvider: React.FC<CameraContextProviderProps> = ({\r
  value,\r
  children,\r
}) => <CameraContext.Provider value={value}>{children}</CameraContext.Provider>;\r
`;export{e as default};