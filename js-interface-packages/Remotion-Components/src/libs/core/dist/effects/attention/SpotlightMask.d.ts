import React from 'react';
import { BaseEffectProps, NonSpringEasingPreset, RateFunctionName } from '../../timeline/useMotionProgress';
export type SpotlightShape = 'rect' | 'circle' | 'pill';
export type SpotlightBlurMode = 'auto' | 'gradient' | 'filter';
export interface SpotlightTargetLabel {
    text?: string;
    latex?: string;
    placement?: 'top' | 'bottom';
    color?: string;
    backgroundColor?: string;
    fontSize?: number;
}
export interface SpotlightTarget {
    /** Keyframe frame offset (relative to component delay). */
    atFrame?: number;
    /** Keyframe time offset in seconds (converted via fps when `atFrame` is omitted). */
    atSec?: number;
    /** Targets sharing the same `group` (or identical timestamp) illuminate simultaneously for side-by-side comparison. */
    group?: string;
    x: number;
    y: number;
    width: number;
    height: number;
    shape?: SpotlightShape;
    borderRadius?: number;
    /** Optional annotation badge anchored cleanly to this spotlight cutout. */
    label?: SpotlightTargetLabel;
}
export interface SpotlightMaskProps extends BaseEffectProps {
    targets: SpotlightTarget[];
    unit?: 'px' | 'percent';
    anchor?: 'center' | 'top-left';
    dimColor?: string;
    dimOpacity?: number;
    featherPx?: number;
    /** Controls mask feathering engine: 'auto' uses zero-blur radial gradients for circles & caps filter cost. */
    blurMode?: SpotlightBlurMode;
    ringColor?: string;
    ringWidth?: number;
    showRing?: boolean;
    transitionFrames?: number;
    transitionSec?: number;
    /** Easing curve for gliding between spotlight steps (default 'editorialOut'). */
    transitionEasing?: NonSpringEasingPreset | ((t: number) => number);
    /** Easing curve for mask fade-in / fade-out envelope. */
    easing?: NonSpringEasingPreset | ((t: number) => number);
    /** Optional Manim-style rate function modulating the transition progression. */
    rateFunction?: RateFunctionName | ((t: number) => number);
    inFrames?: number;
    inSec?: number;
    outFrames?: number;
    outSec?: number;
    totalFrames?: number;
    totalSec?: number;
    zIndex?: number;
}
export declare const SpotlightMask: React.FC<SpotlightMaskProps>;
