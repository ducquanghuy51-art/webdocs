import React from 'react';
import { SpringPresetName, StaticBehavior } from '../../timeline/useMotionProgress';
export type StaggerEffect = 'fade-slide' | 'scale-pop' | 'fade' | 'clip-ltr' | 'blur-fade' | 'masked-rise';
export type StaggerOrder = 'forward' | 'reverse' | 'center-out' | 'edges-in' | 'grid-radial' | 'seeded-random';
export type StaggerDistribution = 'linear' | 'easeOut' | 'easeIn';
export type StaggerLayout = 'column' | 'row' | 'grid';
export interface StaggerGroupProps {
    children: React.ReactNode;
    staggerFrames?: number;
    staggerSec?: number;
    initialDelayFrames?: number;
    initialDelaySec?: number;
    durationFrames?: number;
    durationSec?: number;
    /** Optional bounded total reveal window for the whole group (Manim LaggedStart style). */
    totalStaggerFrames?: number;
    /** Optional bounded total reveal window in seconds (FPS-independent). */
    totalStaggerSec?: number;
    /** Manim-inspired lag ratio in [0.01, 1] used with `totalStagger*` so all items finish strictly inside the total window. */
    lagRatio?: number;
    /** Easing distribution applied across item start delays (`'linear' | 'easeOut' | 'easeIn'`). */
    distribution?: StaggerDistribution;
    effect?: StaggerEffect;
    order?: StaggerOrder;
    /** Focal origin when `order="grid-radial"` (`'center'`, `'top-left'`, or `[row, col]`). */
    gridOrigin?: [number, number] | 'center' | 'top-left';
    /** Deterministic seed for `order="seeded-random"`. */
    seed?: string;
    fromX?: number;
    fromY?: number;
    fromOpacity?: number;
    blurPx?: number;
    layout?: StaggerLayout;
    columns?: number;
    gap?: number;
    springPreset?: SpringPresetName;
    bounce?: number;
    damping?: number;
    stiffness?: number;
    outFrames?: number;
    outSec?: number;
    totalFrames?: number;
    totalSec?: number;
    staticBehavior?: StaticBehavior;
    disabled?: boolean;
    style?: React.CSSProperties;
    itemStyle?: React.CSSProperties;
}
export declare const StaggerGroup: React.FC<StaggerGroupProps>;
