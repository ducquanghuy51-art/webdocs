import React from 'react';
import { BaseEffectProps, NonSpringEasingPreset } from '../../timeline/useMotionProgress';
export type PulseWaveMode = 'loop' | 'impulse';
export type PulseWaveShape = 'circle' | 'rect' | 'pill' | 'crosshair';
export interface SvgPulseWaveProps extends BaseEffectProps {
    cx: number;
    cy: number;
    rings?: number;
    minRadius?: number;
    maxRadius?: number;
    /** Ring geometry shape (circle, rect border ripple, pill border ripple, or crosshair radar lock). */
    shape?: PulseWaveShape;
    /** Optional base box width for 'rect' / 'pill' shapes (defaults to minRadius * 2). */
    boxWidth?: number;
    /** Optional base box height for 'rect' / 'pill' shapes (defaults to minRadius * 2). */
    boxHeight?: number;
    /** Base corner radius for 'rect' shape. */
    borderRadius?: number;
    color?: string;
    strokeWidth?: number;
    fillCenterDot?: boolean;
    centerDotRadius?: number;
    mode?: PulseWaveMode;
    easing?: NonSpringEasingPreset | ((t: number) => number);
    periodFrames?: number;
    periodSec?: number;
}
export interface PulseWaveProps extends Omit<SvgPulseWaveProps, 'cx' | 'cy'> {
    children?: React.ReactNode;
    cx?: number | string;
    cy?: number | string;
    size?: number;
}
export declare const SvgPulseWave: React.FC<SvgPulseWaveProps>;
export declare const PulseWave: React.FC<PulseWaveProps>;
