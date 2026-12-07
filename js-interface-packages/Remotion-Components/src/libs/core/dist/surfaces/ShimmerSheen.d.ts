import React from 'react';
import { NonSpringEasingPreset } from '../timeline/motionMath';
import { BaseEffectProps } from '../timeline/useMotionProgress';
export type ShimmerSheenMode = 'loop' | 'impulse';
export interface ShimmerSheenProps extends BaseEffectProps {
    children?: React.ReactNode;
    /** 'loop' sweeps periodically across the surface; 'impulse' sweeps once at delay/duration. */
    mode?: ShimmerSheenMode;
    /** Sweep band angle in degrees (default 115deg diagonal). */
    angleDeg?: number;
    /** Width of the illuminated sheen band as a percentage of the container width (default 34). */
    bandWidthPct?: number;
    /** Cycle period in frames when mode='loop'. */
    periodFrames?: number;
    /** Cycle period in seconds when mode='loop' (default 3s). */
    periodSec?: number;
    /** Fraction of each loop cycle kept dark/resting between sweeps (0..0.85, default 0.45). */
    pauseRatio?: number;
    /** Specular sheen color (defaults to theme.effects.sheenColor). */
    color?: string;
    /** Border radius matching the wrapped container. */
    borderRadius?: number;
    /** Easing curve across each active sweep pass. */
    easing?: NonSpringEasingPreset | ((t: number) => number);
    /** Z-index of the sheen layer over children. */
    zIndex?: number;
}
export declare const ShimmerSheen: React.FC<ShimmerSheenProps>;
