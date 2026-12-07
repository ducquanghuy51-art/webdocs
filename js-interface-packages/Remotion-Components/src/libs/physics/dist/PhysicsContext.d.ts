import React from 'react';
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
export declare const PhysicsContext: React.Context<PhysicsContextValue | null>;
export declare const usePhysicsStage: () => PhysicsContextValue;
