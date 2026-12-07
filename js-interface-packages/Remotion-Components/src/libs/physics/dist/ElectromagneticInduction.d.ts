import React from 'react';
export interface ElectromagneticInductionProps {
    /** Magnetic field direction into plane ('cross') or out of plane ('dot') */
    magneticDirection?: 'cross' | 'dot';
    magneticStrengthB?: number;
    railSeparationL?: number;
    resistanceR?: number;
    /** Rod speed v(t) along +x rail direction (m/s); static or oscillating e.g. 2*cos(omega*t) */
    rodVelocity?: number | ((t: number) => number);
    rodLabel?: string;
    showReadoutCard?: boolean;
    halo?: boolean;
    delayFrames?: number;
    width?: number;
    height?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const ElectromagneticInduction: React.FC<ElectromagneticInductionProps>;
