import React from 'react';
import { EasingPreset, NonSpringEasingPreset, SpringPresetName, StaticBehavior } from '../../timeline/useMotionProgress';
import type { MotionTimingProps } from '../../kernel/tokens';
export type MaskedRiseDirection = 'up' | 'down' | 'left' | 'right';
export interface MaskedRiseProps extends MotionTimingProps {
    children: React.ReactNode;
    /** Direction the content rises into its mask window (default `'up'`). */
    direction?: MaskedRiseDirection;
    /** Initial displacement percentage outside the mask boundary (default `108`). */
    distancePct?: number;
    /** Subtle editorial starting rotation in degrees that settles to 0 (default `0`, try `1.5`–`2.5` for display titles). */
    tiltDeg?: number;
    /** Safe padding inside the `overflow: hidden` mask to prevent clipping Vietnamese diacritics or descenders (default `'0.16em'`). */
    overflowPadding?: string | number;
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
    staticBehavior?: StaticBehavior;
    disabled?: boolean;
    style?: React.CSSProperties;
}
export declare const MaskedRise: React.FC<MaskedRiseProps>;
