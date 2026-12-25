import React, {createContext, useContext} from 'react';

export interface PhysicsContextValue {
  width: number;
  height: number;
  pixelsPerMeter: number;
  origin: [number, number];
  timeScale: number;
  stageClipId?: string;
  toSvgX: (metersX: number) => number;
  toSvgY: (metersY: number) => number;
}

export const PhysicsContext = createContext<PhysicsContextValue | null>(null);

export const usePhysicsStage = (): PhysicsContextValue => {
  const ctx = useContext(PhysicsContext);
  if (!ctx) {
    throw new Error('Physics components must be rendered inside <PhysicsStage>.');
  }
  return ctx;
};
