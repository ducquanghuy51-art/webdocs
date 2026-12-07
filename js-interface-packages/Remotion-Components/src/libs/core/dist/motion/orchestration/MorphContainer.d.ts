import React from 'react';
import { NonSpringEasingPreset, SpringPresetName } from '../../timeline/motionMath';
import type { StaticBehavior } from '../../timeline/useMotionProgress';
export interface MorphGeometryState {
    /** Keyframe timestamp in frames (default `index * 30` when both `atFrame` and `atSec` are omitted). */
    atFrame?: number;
    /** Keyframe timestamp in seconds (FPS-independent). */
    atSec?: number;
    x: number;
    y: number;
    width: number;
    height: number;
    borderRadius?: number;
    rotationDeg?: number;
    scale?: number;
    opacity?: number;
    backgroundColor?: string;
    borderColor?: string;
    borderWidth?: number;
    easing?: NonSpringEasingPreset | ((t: number) => number);
}
export interface MorphContainerCurrentState {
    x: number;
    y: number;
    width: number;
    height: number;
    borderRadius: number;
    rotationDeg: number;
    scale: number;
    opacity: number;
    backgroundColor: string;
    borderColor: string;
    borderWidth: number;
    stateIndex: number;
    segmentProgress: number;
}
export interface MorphContainerProps {
    /** Two or more keyframed geometric states in stage coordinates (`px`). */
    states: MorphGeometryState[];
    /** Optional transition window in frames between consecutive states (holds at target state for remaining segment). */
    transitionFrames?: number;
    /** Optional transition window in seconds between consecutive states. */
    transitionSec?: number;
    /** Default easing preset between states when a state does not specify its own (default `'editorialOut'`). */
    easing?: NonSpringEasingPreset | ((t: number) => number);
    /** Optional perceptual spring preset applied across segments instead of cubic easing. */
    springPreset?: SpringPresetName;
    /** Optional perceptual bounce in `[-0.95, 0.95]`. */
    bounce?: number;
    /** Optional children or render-prop receiving interpolated geometric state. */
    children: React.ReactNode | ((current: MorphContainerCurrentState) => React.ReactNode);
    staticBehavior?: StaticBehavior;
    disabled?: boolean;
    style?: React.CSSProperties;
}
export declare const MorphContainer: React.FC<MorphContainerProps>;
