import React from 'react';
import type { StaticBehavior } from '../../timeline/useMotionProgress';
export interface MotionBeatContextValue {
    beatIndex: number;
    startFrame: number;
    durationFrames: number;
    totalChoreographyFrames: number;
}
export declare const useMotionBeat: () => MotionBeatContextValue | null;
export interface MotionBeatProps {
    children: React.ReactNode;
    /** Beat duration in frames (used to compute subsequent beat start frames). */
    durationFrames?: number;
    /** Beat duration in seconds (FPS-independent when `durationFrames` is omitted). */
    durationSec?: number;
    /** Fraction `[0, 0.95]` of this beat overlapped by the next beat (overrides parent `defaultOverlapRatio`). */
    overlapRatio?: number;
    /** Extra pause in frames inserted after this beat before the next beat begins. */
    gapFrames?: number;
    /** Extra pause in seconds inserted after this beat before the next beat begins. */
    gapSec?: number;
    /** Optional explicit start frame relative to the choreography root. */
    startFrame?: number;
    /** Optional explicit start time in seconds relative to the choreography root. */
    startSec?: number;
    /** Optional sub-timeline playback speed multiplier forwarded to `StaticFrameProvider`. */
    playbackRate?: number;
    /** Optional cyclical loop length in frames forwarded to `StaticFrameProvider`. */
    loopFrames?: number;
    /** Keeps this beat visible instead of hiding before its `startFrame`. */
    visibleBeforeStart?: boolean;
    style?: React.CSSProperties;
}
export declare const MotionBeat: React.FC<MotionBeatProps>;
export interface MotionChoreographyProps {
    children: React.ReactNode;
    /** Initial delay in frames before Beat 0 starts (default `0`). */
    delayFrames?: number;
    /** Initial delay in seconds before Beat 0 starts. */
    delaySec?: number;
    /** Default fraction `[0, 0.95]` of each beat overlapped by the next beat (default `0`). */
    defaultOverlapRatio?: number;
    /** Default gap in frames between consecutive beats (default `0`). */
    defaultGapFrames?: number;
    /** Default gap in seconds between consecutive beats. */
    defaultGapSec?: number;
    /** Container arrangement (default `'column'`). */
    layout?: 'column' | 'row' | 'stack' | 'contents';
    /** Gap in px between beats for `'column'` and `'row'` layouts (default `20`). */
    gap?: number;
    /** Controls beat rendering before its scheduled `startFrame` (default `'hidden'` preserves layout box). */
    beforeStart?: 'hidden' | 'unmount' | 'visible';
    staticBehavior?: StaticBehavior;
    style?: React.CSSProperties;
}
export declare const MotionChoreography: React.FC<MotionChoreographyProps>;
