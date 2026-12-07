import React from 'react';
export interface StandingWaveProps {
    boundary?: 'fixed-fixed' | 'fixed-free';
    /** Number of loops for fixed-fixed (k >= 1), or harmonic order for fixed-free ((2k - 1) * lambda / 4) */
    harmonics?: number;
    amplitude?: number;
    omega?: number;
    length?: number;
    origin?: [number, number];
    showEnvelope?: boolean;
    showNodes?: boolean;
    showWavelengthMarkers?: boolean;
    samples?: number;
    color?: string;
    label?: string;
    halo?: boolean;
    delayFrames?: number;
    width?: number;
    height?: number;
    pixelsPerMeter?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const StandingWave: React.FC<StandingWaveProps>;
