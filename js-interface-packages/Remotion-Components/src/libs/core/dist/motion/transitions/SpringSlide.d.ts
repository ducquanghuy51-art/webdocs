import React from 'react';
import { EasingPreset, NonSpringEasingPreset, SpringPresetName, StaticBehavior } from '../../timeline/useMotionProgress';
export interface SpringSlideProps {
    children: React.ReactNode;
    fromX?: number;
    fromY?: number;
    delayFrames?: number;
    delaySec?: number;
    durationFrames?: number;
    durationSec?: number;
    damping?: number;
    stiffness?: number;
    mass?: number;
    overshootClamping?: boolean;
    /** Motion easing or `'spring'` (default `'spring'`). */
    easing?: EasingPreset;
    /** Semantic spring personality preset from `theme.motion.springs`. */
    springPreset?: SpringPresetName;
    /** Perceptual bounce factor in `[-0.95, 0.95]` (0 = critically damped). */
    bounce?: number;
    /** Optional entrance/exit opacity paired with the slide (avoids nesting `<Fade>`). */
    fromOpacity?: number;
    /** Optional parabolic vertical arc height (px) during motion following Disney Arcs principle (0 at start & end). */
    arcHeight?: number;
    /** Optional exit animation duration in frames (requires `totalFrames`/`totalSec`). */
    outFrames?: number;
    outSec?: number;
    totalFrames?: number;
    totalSec?: number;
    exit?: 'auto' | 'none';
    exitX?: number;
    exitY?: number;
    exitEasing?: NonSpringEasingPreset;
    staticBehavior?: StaticBehavior;
    style?: React.CSSProperties;
}
export declare const SpringSlide: React.FC<SpringSlideProps>;
