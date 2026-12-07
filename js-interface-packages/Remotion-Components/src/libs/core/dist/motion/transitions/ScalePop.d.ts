import React from 'react';
import { EasingPreset, NonSpringEasingPreset, SpringPresetName, StaticBehavior } from '../../timeline/useMotionProgress';
import type { MotionTimingProps } from '../../kernel/tokens';
export interface ScalePopProps extends MotionTimingProps {
    children: React.ReactNode;
    fromScale?: number;
    toScale?: number;
    fromOpacity?: number;
    origin?: string;
    easing?: EasingPreset;
    springPreset?: SpringPresetName;
    bounce?: number;
    damping?: number;
    stiffness?: number;
    mass?: number;
    overshootClamping?: boolean;
    /** Area-preserving squash & stretch factor in [0, 0.25] driven by instantaneous velocity dp/dt. */
    squashStretch?: number;
    outFrames?: number;
    outSec?: number;
    totalFrames?: number;
    totalSec?: number;
    exit?: 'auto' | 'none';
    exitEasing?: NonSpringEasingPreset;
    staticBehavior?: StaticBehavior;
    disabled?: boolean;
    style?: React.CSSProperties;
}
export declare const ScalePop: React.FC<ScalePopProps>;
