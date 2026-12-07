import React from 'react';
import { BaseEffectProps } from '../../timeline/useMotionProgress';
export type BackdropStagePreset = 'studio-aurora' | 'engineering-blueprint' | 'academic-notebook' | 'quantum-mesh' | 'topographic-zen' | 'cyber-constellation' | 'horizon-stage';
export type BackdropQuietLevel = 'none' | 'subtle' | 'strong';
export interface BackdropStageProps extends BaseEffectProps {
    /** Curated STEM multi-layer backdrop composition calibrated for all 4 video themes. */
    preset?: BackdropStagePreset;
    /** Central figure-ground contrast protection ('none' | 'subtle' | 'strong', default 'subtle'). */
    quietCenter?: BackdropQuietLevel;
    /** Adds subtle AtmosphericVignette edge framing (default true). */
    withVignette?: boolean;
    /** Adds micro-texture FilmGrainOverlay matching theme polarity (default true). */
    withGrain?: boolean;
    /** Focal center [x%, y%] passed to vignette and quiet-zone attenuation (default [50, 50]). */
    focusCenter?: [number, number];
    /** Optional accent color override across composed backdrop layers. */
    accentColor?: string;
    zIndex?: number;
    children?: React.ReactNode;
}
export declare const BackdropStage: React.FC<BackdropStageProps>;
