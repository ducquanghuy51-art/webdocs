import React from 'react';
import { BaseEffectProps } from '../timeline/useMotionProgress';
import { ShimmerSheenMode } from './ShimmerSheen';
export type GlassElevation = 'flat' | 'sm' | 'md' | 'lg' | 'floating';
export interface GlassSurfaceProps extends BaseEffectProps {
    children: React.ReactNode;
    /** Depth elevation level mapped directly to theme.effects.elevationShadows. */
    elevation?: GlassElevation;
    borderRadius?: number;
    padding?: number;
    /** Renders subtle 45deg Liquid Glass specular top-left rim bevel and bottom-right shadow rim. */
    rimLight?: boolean;
    /** Rim highlight intensity multiplier (0..1). */
    rimIntensity?: number;
    /** Subtle tactile glass grain texture opacity (only rendered at quality='high' when > 0). */
    frostNoiseOpacity?: number;
    /** Optional automated ShimmerSheen light pass across the glass panel. */
    sheen?: boolean;
    /** ShimmerSheen animation mode when sheen=true. */
    sheenMode?: ShimmerSheenMode;
    /** Explicit surface background override. */
    backgroundColor?: string;
    /** Explicit border color override. */
    borderColor?: string;
}
export declare const GlassSurface: React.FC<GlassSurfaceProps>;
