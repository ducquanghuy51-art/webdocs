import React from 'react';
import { EasingPreset, EffectQuality, NonSpringEasingPreset, SpringPresetName, StaticBehavior } from '../../timeline/useMotionProgress';
import type { MotionTimingProps } from '../../kernel/tokens';
export interface BlurFocusRevealProps extends MotionTimingProps {
    children: React.ReactNode;
    /** Starting optical blur radius in px (default `12`; automatically bypassed when `quality='fast'` or `reducedMotion`). */
    fromBlurPx?: number;
    /** Initial subtle scale factor (default `0.96`; try `1.04` for focus-in from foreground). */
    fromScale?: number;
    /** Initial vertical offset in px (default `8`). */
    fromY?: number;
    /** Entrance easing preset (default `'editorialOut'`). */
    easing?: EasingPreset;
    /** Exit easing preset (default `'emphasizedAccelerate'`). */
    exitEasing?: NonSpringEasingPreset;
    springPreset?: SpringPresetName;
    bounce?: number;
    outFrames?: number;
    outSec?: number;
    totalFrames?: number;
    totalSec?: number;
    exit?: 'auto' | 'none';
    quality?: EffectQuality;
    staticBehavior?: StaticBehavior;
    disabled?: boolean;
    style?: React.CSSProperties;
}
export declare const BlurFocusReveal: React.FC<BlurFocusRevealProps>;
