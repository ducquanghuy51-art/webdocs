import React from 'react';
import { NonSpringEasingPreset } from '../../timeline/motionMath';
import { BaseEffectProps } from '../../timeline/useMotionProgress';
export interface CameraKeyframe {
    atFrame?: number;
    atSec?: number;
    /** Target focus X coordinate (percentage 0..100 when unit='percent', or px when unit='px'). */
    x?: number;
    /** Target focus Y coordinate (percentage 0..100 when unit='percent', or px when unit='px'). */
    y?: number;
    /** Camera magnification factor (1 = overview, >1 = zoom in, <1 = zoom out). */
    zoom?: number;
    /** Viewport rotation in degrees around the active focus point. */
    rotationDeg?: number;
    /** Subtle 2.5D stage X tilt in degrees when perspectivePx > 0. */
    tiltXDeg?: number;
    /** Subtle 2.5D stage Y tilt in degrees when perspectivePx > 0. */
    tiltYDeg?: number;
    /** Transition easing arriving at this keyframe. */
    easing?: NonSpringEasingPreset | ((t: number) => number);
}
export interface CameraShakeEvent {
    atFrame?: number;
    atSec?: number;
    durationFrames?: number;
    durationSec?: number;
    amplitudePx?: number;
    /** Optional directional impulse vector (e.g. [1, 0] for horizontal impact). */
    direction?: [number, number];
    frequencyHz?: number;
    dampingLambda?: number;
    seed?: string;
}
export interface CameraRigProps extends BaseEffectProps {
    children: React.ReactNode;
    keyframes: CameraKeyframe[];
    /** Unit for keyframe x/y focus coordinates (default 'percent'). */
    unit?: 'px' | 'percent';
    /** Damped deterministic camera shake events. */
    shakes?: CameraShakeEvent[];
    /** Optional 2.5D perspective depth in px (0 disables 3D tilt). */
    perspectivePx?: number;
    /** Default easing curve used between keyframes (default 'editorialOut'). */
    defaultEasing?: NonSpringEasingPreset | ((t: number) => number);
    /** Clips overflow cleanly to the stage viewport (default true). */
    clipToStage?: boolean;
    /** Optional explicit stage width override in px. */
    width?: number;
    /** Optional explicit stage height override in px. */
    height?: number;
}
export declare const CameraRig: React.FC<CameraRigProps>;
