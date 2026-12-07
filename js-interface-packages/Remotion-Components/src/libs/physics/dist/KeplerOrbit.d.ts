import React from 'react';
export interface KeplerOrbitProps {
    /** Orbital eccentricity e in [0.05, 0.78] */
    eccentricity?: number;
    /** Semi-major axis a in SVG pixels */
    semiMajorPx?: number;
    /** Period T in seconds */
    orbitalPeriodSec?: number;
    /** Highlight two equal-area swept sectors near perihelion and aphelion */
    showEqualAreaSectors?: boolean;
    /** Draw dynamic orbital velocity vector tangent to ellipse */
    showVelocity?: boolean;
    /** Draw empty second focus F2 */
    showSecondFocus?: boolean;
    sunLabel?: string;
    planetLabel?: string;
    halo?: boolean;
    delayFrames?: number;
    width?: number;
    height?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const KeplerOrbit: React.FC<KeplerOrbitProps>;
