import React from 'react';
import { BaseEffectProps } from '../../timeline/useMotionProgress';
export type FilmGrainVariant = 'silver-halide' | 'paper-fibers';
export interface FilmGrainOverlayProps extends BaseEffectProps {
    /** Grain texture aesthetic ('silver-halide' cinema grain vs 'paper-fibers' woven editorial texture). */
    variant?: FilmGrainVariant;
    opacity?: number;
    baseFrequency?: number | string;
    numOctaves?: number;
    animated?: boolean;
    holdFrames?: number;
    /** Caches noise in a small tiled SVG pattern (30x faster in Chromium; defaults to true outside 'high'). */
    tiled?: boolean;
    /** Tile side length in px when tiled=true (default 256, clamped 64..512). */
    tileSizePx?: number;
    /** Optional CSS mix-blend-mode override. */
    blendMode?: React.CSSProperties['mixBlendMode'];
    zIndex?: number;
}
export declare const FilmGrainOverlay: React.FC<FilmGrainOverlayProps>;
