import React from 'react';
import { EasingPreset, SpringPresetName, StaticBehavior } from '../../timeline/useMotionProgress';
import type { MotionTimingProps } from '../../kernel/tokens';
export interface FlipCard3DProps extends MotionTimingProps {
    /** Front face (or sole card content when `back` is omitted in `'unfold'` mode). */
    front: React.ReactNode;
    /** Optional back face; when provided, the card flips 0° → 180° from `front` to `back`. */
    back?: React.ReactNode;
    /** Rotation axis in 3D space (default `'y'`). */
    axis?: 'y' | 'x';
    /** Flip rotation direction: `1` (positive) or `-1` (negative; default `1`). */
    direction?: 1 | -1;
    /** Starting tilt angle in degrees when `back` is omitted (unfold mode; default `-78`). */
    fromAngleDeg?: number;
    /** CSS perspective depth in px (default `1200`). */
    perspectivePx?: number;
    /** Darkens the card gently around 90° edge-on orientation to simulate 3D shading (default `true`). */
    dynamicShading?: boolean;
    springPreset?: SpringPresetName;
    bounce?: number;
    /** Entrance / flip easing preset (default `'editorialOut'`). */
    easing?: EasingPreset;
    staticBehavior?: StaticBehavior;
    disabled?: boolean;
    style?: React.CSSProperties;
}
export declare const FlipCard3D: React.FC<FlipCard3DProps>;
