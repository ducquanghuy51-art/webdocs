import React from 'react';
export interface RayOpticsBenchProps {
    lensType?: 'converging' | 'diverging';
    /** Magnitude of focal length f in arbitrary optical units (default 2.0) */
    focalLength?: number;
    /** Object distance d > 0 from lens on left side; static or function of time t */
    objectDistance?: number | ((t: number) => number);
    /** Object height AB (default 1.3) */
    objectHeight?: number;
    objectLabels?: [string, string];
    imageLabels?: [string, string];
    showRays?: boolean;
    showFocalLabels?: boolean;
    halo?: boolean;
    delayFrames?: number;
    width?: number;
    height?: number;
    pixelsPerUnit?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const RayOpticsBench: React.FC<RayOpticsBenchProps>;
