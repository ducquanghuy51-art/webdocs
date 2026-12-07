import React from 'react';
import { BaseEffectProps } from '../../timeline/useMotionProgress';
export type MotionBlurTintMode = 'neutral' | 'chromatic' | 'accent';
export interface MotionBlurTrailProps extends BaseEffectProps {
    children: React.ReactNode;
    ghostCount?: number;
    stepFrames?: number;
    /** Time step between trailing historical frames in seconds (used when stepFrames is omitted). */
    stepSec?: number;
    maxOpacity?: number;
    decay?: number;
    blurPx?: number;
    /** Earliest frame where trailing ghosts are emitted (prevents idle DOM duplication). */
    activeStartFrame?: number;
    activeStartSec?: number;
    /** Latest inclusive frame where trailing ghosts are emitted (0 ghosts after motion settles). */
    activeEndFrame?: number;
    activeEndSec?: number;
    /** Visual tint applied to historical echo layers ('neutral' | 'chromatic' | 'accent'). */
    tintMode?: MotionBlurTintMode;
}
export declare const MotionBlurTrail: React.FC<MotionBlurTrailProps>;
