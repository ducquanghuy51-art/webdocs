import React from 'react';
import { BaseEffectProps, EasingPreset } from '../timeline/useMotionProgress';
import { GlassElevation } from './GlassSurface';
import { ShimmerSheenMode } from './ShimmerSheen';
export type TiltCardMode = 'float' | 'entrance';
export interface TiltCard3DProps extends BaseEffectProps {
    children: React.ReactNode;
    mode?: TiltCardMode;
    perspective?: number;
    maxRotateX?: number;
    maxRotateY?: number;
    tiltX?: number;
    tiltY?: number;
    fromRotateX?: number;
    fromRotateY?: number;
    periodFrames?: number;
    periodSec?: number;
    easing?: EasingPreset;
    showSheen?: boolean;
    glass?: boolean;
    /** Depth elevation preset mapped to theme.effects.elevationShadows. */
    elevation?: GlassElevation;
    /** Enables 45deg Liquid Glass edge rim light modulated by Fresnel tilt intensity. */
    rimLight?: boolean;
    /** Enables optional ShimmerSheen light pass across the card face. */
    shimmer?: boolean;
    /** ShimmerSheen mode when shimmer=true. */
    shimmerMode?: ShimmerSheenMode;
    /** Frost noise opacity when glass=true at quality='high'. */
    frostNoiseOpacity?: number;
    borderRadius?: number;
    padding?: number;
}
export declare const TiltCard3D: React.FC<TiltCard3DProps>;
