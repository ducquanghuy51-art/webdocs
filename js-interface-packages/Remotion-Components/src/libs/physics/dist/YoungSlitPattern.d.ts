import React from 'react';
export interface YoungSlitPatternProps {
    mode?: 'monochromatic' | 'white-light';
    /** Wavelength in nanometers (380..750 nm) used when mode === 'monochromatic' */
    wavelengthNm?: number;
    /** Slit separation a in mm (display value) */
    slitSeparationMm?: number;
    /** Screen distance D in meters (display value) */
    screenDistanceM?: number;
    /** Probe coordinate on screen expressed in fringe spacing units x / i (default 1.5 -> dark/bright contrast) */
    probeFringeOrder?: number | ((t: number) => number);
    probeLabel?: string;
    showFormulaCard?: boolean;
    halo?: boolean;
    delayFrames?: number;
    width?: number;
    height?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const YoungSlitPattern: React.FC<YoungSlitPatternProps>;
