import React from 'react';
export interface InclinedPlaneRigProps {
    angleDeg: number;
    baseLength?: number;
    baseOrigin?: [number, number];
    /** Normalized position along the slope from bottom (0) to top (1) */
    massPosition?: number | ((t: number) => number);
    blockSize?: number;
    blockLabel?: string;
    showForceDiagram?: boolean;
    frictionCoeff?: number;
    pulleyAtTop?: boolean;
    hangingMassLabel?: string;
    tensionLabel?: string;
    angleLabel?: string;
    color?: string;
    halo?: boolean;
    delayFrames?: number;
    width?: number;
    height?: number;
    pixelsPerMeter?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const InclinedPlaneRig: React.FC<InclinedPlaneRigProps>;
