import React from 'react';
import { BaseEffectProps } from '../../timeline/useMotionProgress';
export type ContourWaveVariant = 'topographic' | 'silks';
export interface ContourWaveBackdropProps extends BaseEffectProps {
    /** Visual style ('topographic' Marching Squares isolines or 'silks' layered harmonic waves). */
    variant?: ContourWaveVariant;
    /** Number of contour thresholds or silk layers (default 7, clamped by quality tier). */
    levels?: number;
    /** Spatial frequency multiplier (default 1). */
    frequency?: number;
    /** Wave amplitude in px for 'silks' (default 52) or field steepness scale for 'topographic' (default 1). */
    amplitude?: number;
    /** Renders gradient ribbon skirts beneath silk curves (only used in 'silks', default true). */
    filledBands?: boolean;
    /** Attenuates central focal region (0..0.9, default 0.45) to preserve foreground text readability. */
    quietCenter?: number;
    periodFrames?: number;
    periodSec?: number;
    colors?: string[];
    strokeWidth?: number;
    zIndex?: number;
}
export declare const ContourWaveBackdrop: React.FC<ContourWaveBackdropProps>;
