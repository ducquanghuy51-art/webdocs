import React from 'react';
import { EasingPreset, NonSpringEasingPreset, StaticBehavior } from '../../timeline/useMotionProgress';
import type { MotionTimingProps } from '../../kernel/tokens';
export type WipeDirection = 'ltr' | 'rtl' | 'ttb' | 'btt' | 'center-x' | 'center-y' | 'circle' | 'diagonal';
export interface ClipWipeProps extends MotionTimingProps {
    children: React.ReactNode;
    direction?: WipeDirection;
    /** Reveal easing curve (default `'editorialOut'`). */
    easing?: EasingPreset;
    /** Optional soft feathered gradient edge (in pixels) during linear wipe transitions. */
    featherPx?: number;
    outFrames?: number;
    outSec?: number;
    totalFrames?: number;
    totalSec?: number;
    exit?: 'auto' | 'none';
    exitEasing?: NonSpringEasingPreset;
    staticBehavior?: StaticBehavior;
    style?: React.CSSProperties;
}
export declare const ClipWipe: React.FC<ClipWipeProps>;
