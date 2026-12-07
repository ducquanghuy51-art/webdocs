import React from 'react';
export interface WaveInterference2DProps {
    sourceDistance?: number;
    wavelength?: number;
    frequency?: number;
    /** Phase difference deltaPhi = phi2 - phi1 in radians (default 0: in-phase sources) */
    phaseDiffRad?: number;
    maxRadius?: number;
    showHyperbolas?: boolean;
    showWavefronts?: boolean;
    probePoint?: [number, number];
    probeLabel?: string;
    sourceLabels?: [string, string];
    halo?: boolean;
    delayFrames?: number;
    width?: number;
    height?: number;
    pixelsPerMeter?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const WaveInterference2D: React.FC<WaveInterference2DProps>;
