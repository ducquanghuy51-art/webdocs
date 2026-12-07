import React from 'react';
import { BaseEffectProps, EasingPreset, NonSpringEasingPreset, RateFunctionName } from '../../timeline/useMotionProgress';
export type HighlightVariant = 'marker' | 'underline' | 'double-underline' | 'circle' | 'bracket' | 'strikethrough' | 'cross' | 'box' | 'underline-wave';
export interface HighlighterSweepProps extends BaseEffectProps {
    children: React.ReactNode;
    variant?: HighlightVariant;
    color?: string;
    strokeWidth?: number;
    organicRoughness?: number;
    padding?: number;
    easing?: EasingPreset | ((t: number) => number);
    rateFunction?: RateFunctionName | ((t: number) => number);
    outFrames?: number;
    outSec?: number;
    totalFrames?: number;
    totalSec?: number;
    exit?: 'auto' | 'none';
    exitEasing?: NonSpringEasingPreset | ((t: number) => number);
}
export declare const HighlighterSweep: React.FC<HighlighterSweepProps>;
