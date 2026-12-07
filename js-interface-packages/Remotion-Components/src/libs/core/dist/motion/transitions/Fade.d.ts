import React from 'react';
import { EasingPreset, NonSpringEasingPreset, StaticBehavior } from '../../timeline/useMotionProgress';
export interface FadeProps {
    children: React.ReactNode;
    inFrames?: number;
    inSec?: number;
    outFrames?: number;
    outSec?: number;
    totalFrames?: number;
    totalSec?: number;
    delayFrames?: number;
    delaySec?: number;
    /** Starting / resting opacity (default 0). Useful for partial dimming (e.g. 0.25 → 1). */
    fromOpacity?: number;
    /** Target settled opacity (default 1). */
    toOpacity?: number;
    /** Entrance easing preset (default `'emphasizedDecelerate'`). */
    easing?: EasingPreset;
    /** Exit easing preset (default `'emphasizedAccelerate'`). */
    exitEasing?: NonSpringEasingPreset;
    /** Optional optical blur in pixels fading out as opacity enters (disabled when quality='fast' or reducedMotion). */
    blurPx?: number;
    /** Set `'auto'` alongside `totalFrames`/`totalSec` to derive exit duration via `theme.motion.exitSpeedMultiplier`. */
    exit?: 'auto' | 'none';
    staticBehavior?: StaticBehavior;
    style?: React.CSSProperties;
}
export declare const Fade: React.FC<FadeProps>;
