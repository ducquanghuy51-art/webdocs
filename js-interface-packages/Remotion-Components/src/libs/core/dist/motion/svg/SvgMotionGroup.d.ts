import React from 'react';
import { EasingPreset, NonSpringEasingPreset, SpringPresetName, StaticBehavior } from '../../timeline/useMotionProgress';
import type { MotionTimingProps } from '../../kernel/tokens';
export interface SvgMotionGroupProps extends MotionTimingProps {
    children: React.ReactNode;
    /** Transform anchor `[ox, oy]` in SVG user-space coordinates (eliminates CSS transform-origin browser differences). */
    origin?: [number, number];
    /** Initial horizontal offset in SVG user-space units (default `0`). */
    fromX?: number;
    /** Initial vertical offset in SVG user-space units (default `0`). */
    fromY?: number;
    /** Initial scale multiplier around `origin` (default `1`). */
    fromScale?: number;
    /** Target settled scale multiplier (default `1`). */
    toScale?: number;
    /** Initial rotation in degrees around `origin` (default `0`). */
    fromRotateDeg?: number;
    /** Initial SVG opacity (default `0`). */
    fromOpacity?: number;
    /** Area-preserving velocity squash & stretch factor in `[0, 0.25]` (default `0`). */
    squashStretch?: number;
    easing?: EasingPreset;
    exitEasing?: NonSpringEasingPreset;
    springPreset?: SpringPresetName;
    bounce?: number;
    damping?: number;
    stiffness?: number;
    mass?: number;
    overshootClamping?: boolean;
    outFrames?: number;
    outSec?: number;
    totalFrames?: number;
    totalSec?: number;
    exit?: 'auto' | 'none';
    exitX?: number;
    exitY?: number;
    staticBehavior?: StaticBehavior;
    disabled?: boolean;
    style?: React.CSSProperties;
}
export declare const SvgMotionGroup: React.FC<SvgMotionGroupProps>;
