import React from 'react';
import { type Point2D } from '../../kernel/geometry';
import { EasingPreset, NonSpringEasingPreset, SpringPresetName, StaticBehavior } from '../../timeline/useMotionProgress';
import type { MotionTimingProps } from '../../kernel/tokens';
export interface ArcMotionProps extends MotionTimingProps {
    children: React.ReactNode;
    /** Starting stage coordinate `{x, y}` in pixels. */
    from: Point2D;
    /** Target stage coordinate `{x, y}` in pixels. */
    to: Point2D;
    /** Relative perpendicular curvature vs chord AB in `[-1, 1]` (positive arcs upward/left, negative downward; default `0.28`). */
    curvature?: number;
    /** Explicit quadratic Bezier control point overriding `curvature`. */
    controlPoint?: Point2D;
    /** Automatically rotates the element to follow the instantaneous arc tangent (default `false`). */
    autoOrient?: boolean;
    /** Additional rotation offset in degrees added to the tangent angle when `autoOrient` is true (default `0`). */
    orientOffsetDeg?: number;
    /** Draws a subtle dashed SVG guide along the quadratic Bezier curve (default `false`). */
    showGhostPath?: boolean;
    /** Optional stroke color override for `showGhostPath`. */
    ghostPathColor?: string;
    /** Stroke width in px for `showGhostPath` (default `2`). */
    ghostStrokeWidth?: number;
    /** Optional starting opacity faded to 1 on entrance (default `1`). */
    fromOpacity?: number;
    /** Entrance easing preset (default `'editorialOut'`). */
    easing?: EasingPreset;
    /** Exit easing preset (default `'emphasizedAccelerate'`). */
    exitEasing?: NonSpringEasingPreset;
    springPreset?: SpringPresetName;
    bounce?: number;
    outFrames?: number;
    outSec?: number;
    totalFrames?: number;
    totalSec?: number;
    exit?: 'auto' | 'none';
    staticBehavior?: StaticBehavior;
    disabled?: boolean;
    style?: React.CSSProperties;
}
export declare const ArcMotion: React.FC<ArcMotionProps>;
