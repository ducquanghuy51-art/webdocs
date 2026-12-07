import React from 'react';
import { SpringPresetName } from '../../timeline/motionMath';
import { BaseEffectProps, EasingPreset } from '../../timeline/useMotionProgress';
export interface PrismSplitRevealProps extends BaseEffectProps {
    children: React.ReactNode;
    /** Initial chromatic channel separation distance in px at progress=0 (default 22). */
    spreadPx?: number;
    /** Vertical split ratio relative to spreadPx (default 0.3). */
    verticalRatio?: number;
    /** Custom two-channel optical dispersion tints (defaults to theme.effects.prismColors). */
    prismColors?: [string, string];
    /** Convergence easing or spring curve (default 'spring'). */
    easing?: EasingPreset;
    /** Perceptual spring preset used when easing='spring' (default 'snappy'). */
    springPreset?: SpringPresetName;
    /** Peak opacity of the chromatic ghost channels during flight (default 0.72). */
    ghostOpacity?: number;
}
export declare const PrismSplitReveal: React.FC<PrismSplitRevealProps>;
