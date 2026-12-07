import React from 'react';
import { BaseEffectProps, EasingPreset, NonSpringEasingPreset, RateFunctionName } from '../timeline/useMotionProgress';
export type EquationSweepMode = 'reveal' | 'sweep-highlight' | 'dual-wave';
export interface EquationSweepProps extends BaseEffectProps {
    /** LaTeX equation string (rendered safely via <Latex> with trust: false). */
    latex?: string;
    displayMode?: boolean;
    fontSize?: number;
    color?: string;
    /** Optional custom equation node (used when `latex` is omitted). */
    children?: React.ReactNode;
    mode?: EquationSweepMode;
    direction?: 'ltr' | 'rtl';
    /** Width of the luminous scan beam in pixels. */
    beamWidthPx?: number;
    beamColor?: string;
    /** Base opacity of unread terms in `'sweep-highlight'` mode. */
    dimBaseOpacity?: number;
    easing?: EasingPreset | ((t: number) => number);
    rateFunction?: RateFunctionName | ((t: number) => number);
    outFrames?: number;
    outSec?: number;
    totalFrames?: number;
    totalSec?: number;
    exit?: 'auto' | 'none';
    exitEasing?: NonSpringEasingPreset | ((t: number) => number);
}
export declare const EquationSweep: React.FC<EquationSweepProps>;
