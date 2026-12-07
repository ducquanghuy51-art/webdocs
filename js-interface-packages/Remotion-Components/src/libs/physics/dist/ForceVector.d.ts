import React from 'react';
export interface ForceVectorProps {
    origin: [number, number];
    fx: number;
    fy: number;
    originAt?: (t: number) => [number, number];
    vectorAt?: (t: number) => [number, number];
    anchorMode?: 'tail' | 'tip';
    scale?: number;
    label?: string;
    fxLabel?: string;
    fyLabel?: string;
    showAngleArc?: boolean;
    angleRefDeg?: number;
    angleLabel?: string;
    halo?: boolean;
    color?: string;
    strokeWidth?: number;
    showComponents?: boolean;
    delayFrames?: number;
}
export declare const ForceVector: React.FC<ForceVectorProps>;
