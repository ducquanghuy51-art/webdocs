import React from 'react';
import { BaseEffectProps } from '../../timeline/useMotionProgress';
export type ParticlePreset = 'dust' | 'sparks' | 'confetti' | 'electrons' | 'flow';
export type ParticleShape = 'circle' | 'rect' | 'streak' | 'star' | 'hexagon';
export interface ParticleFieldProps extends BaseEffectProps {
    preset?: ParticlePreset;
    shape?: ParticleShape;
    count?: number;
    colors?: string[];
    minSize?: number;
    maxSize?: number;
    speed?: number;
    origin?: {
        x: number;
        y: number;
    };
    /** Depth strata layers (1..3): smaller background particles drift slower and fainter. */
    depthStrata?: 1 | 2 | 3;
    /** Soft fade padding (px) around stage borders to eliminate wrap-around pop-in seams. */
    edgeFadePx?: number;
    /** Attenuates particle opacity inside central focal zone (0..0.9). */
    avoidCenterPct?: number;
    /** Enforces exact phase wrapping across durationInFrames for seamless loops. */
    seamlessLoop?: boolean;
    zIndex?: number;
}
export declare const ParticleField: React.FC<ParticleFieldProps>;
