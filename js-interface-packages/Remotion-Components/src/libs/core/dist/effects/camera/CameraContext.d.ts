import React from 'react';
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
export declare const CameraContext: React.Context<CameraContextValue>;
export declare const useCameraContext: () => CameraContextValue;
export interface CameraContextProviderProps {
    value: CameraContextValue;
    children: React.ReactNode;
}
export declare const CameraContextProvider: React.FC<CameraContextProviderProps>;
