import React from 'react';
import { BaseEffectProps } from '../../timeline/useMotionProgress';
export type BlueprintGridVariant = 'graph-paper' | 'polar' | 'horizon-3d';
export interface BlueprintGridBackdropProps extends BaseEffectProps {
    /** Blueprint geometry mode ('graph-paper' dual-scale drafting grid, 'polar' radar circles, or 'horizon-3d' perspective plane). */
    variant?: BlueprintGridVariant;
    /** Major grid cell pitch in px at 1080p reference (default 120). */
    majorStepPx?: number;
    /** Number of minor subdivisions per major cell in 'graph-paper' (default 5). */
    subdivisions?: number;
    /** Polar center or 3D horizon vanishing point in percent (0..100). */
    origin?: {
        x: number;
        y: number;
    };
    /** Angular spokes in 'polar' or converging floor radials in 'horizon-3d' (default 12). */
    radialDivisions?: number;
    /** Renders subtle crosshairs at major intersections in 'graph-paper' (default true). */
    showCrosshairs?: boolean;
    /** Enables slow ambient sweep, drift, or horizon travel (default true; frozen under reducedMotion). */
    animated?: boolean;
    periodFrames?: number;
    periodSec?: number;
    /** Edge attenuation strength (0..1, default 0.65) blending grid smoothly into stage background. */
    radialFade?: number;
    color?: string;
    accentColor?: string;
    zIndex?: number;
}
export declare const BlueprintGridBackdrop: React.FC<BlueprintGridBackdropProps>;
