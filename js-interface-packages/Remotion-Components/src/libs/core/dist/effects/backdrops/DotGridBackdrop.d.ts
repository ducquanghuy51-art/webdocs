import React from 'react';
import { BaseEffectProps } from '../../timeline/useMotionProgress';
export type DotGridVariant = 'pattern' | 'ripple' | 'radar' | 'wave-mask';
export type DotGridShape = 'dot' | 'cross' | 'plus' | 'diamond' | 'hex';
export type DotGridRenderMode = 'auto' | 'mask' | 'nodes';
export interface DotGridBackdropProps extends BaseEffectProps {
    variant?: DotGridVariant;
    shape?: DotGridShape;
    /** Rendering strategy ('mask' uses <=12 SVG nodes via SVG pattern + gradient mask; 'nodes' scales individual markers). */
    renderMode?: DotGridRenderMode;
    spacing?: number;
    dotRadius?: number;
    color?: string;
    accentColor?: string;
    origin?: {
        x: number;
        y: number;
    };
    unit?: 'percent' | 'px';
    periodFrames?: number;
    periodSec?: number;
    bandWidth?: number;
    /** Softly fades grid markers near viewport edges (0..50% of canvas size). */
    edgeFadePct?: number;
    /** Attenuates grid density in the central focal region (0..0.85). */
    quietCenter?: number;
    zIndex?: number;
}
export declare const DotGridBackdrop: React.FC<DotGridBackdropProps>;
