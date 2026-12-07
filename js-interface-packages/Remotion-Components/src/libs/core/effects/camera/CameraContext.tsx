import React, {createContext, useContext} from 'react';

export interface CameraContextValue {
  isActive: boolean;
  /** Offset from stage center in design pixels caused by active camera pan. */
  panOffsetX: number;
  panOffsetY: number;
  zoom: number;
  rotationDeg: number;
  shakeX: number;
  shakeY: number;
}

const DEFAULT_CAMERA_CONTEXT: CameraContextValue = {
  isActive: false,
  panOffsetX: 0,
  panOffsetY: 0,
  zoom: 1,
  rotationDeg: 0,
  shakeX: 0,
  shakeY: 0,
};

export const CameraContext = createContext<CameraContextValue>(DEFAULT_CAMERA_CONTEXT);

export const useCameraContext = (): CameraContextValue => useContext(CameraContext);

export interface CameraContextProviderProps {
  value: CameraContextValue;
  children: React.ReactNode;
}

export const CameraContextProvider: React.FC<CameraContextProviderProps> = ({
  value,
  children,
}) => <CameraContext.Provider value={value}>{children}</CameraContext.Provider>;
