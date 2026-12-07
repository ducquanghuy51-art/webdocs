import React from 'react';
import type { StaticBehavior } from '../timeline/useMotionProgress';
export type EmphasisType = 'pop' | 'shake-x' | 'nod-y' | 'wiggle' | 'jello-squash' | 'heartbeat' | 'float-ambient';
export interface EmphasisImpulseProps {
    children: React.ReactNode;
    /** Micro-choreography emphasis pattern (default `'pop'`). */
    type?: EmphasisType;
    /** Frame index when the impulse begins (default `0`). */
    atFrame?: number;
    /** Trigger time in seconds (converted via active `fps` when `atFrame` is omitted). */
    atSec?: number;
    /** Impulse duration in frames (default `24`, or `60` for `'float-ambient'`). */
    durationFrames?: number;
    /** Impulse duration in seconds. */
    durationSec?: number;
    /** Normalized amplitude multiplier in `[0, 2]` (default `1`). */
    intensity?: number;
    /** Optional periodic repeat interval in frames (`> 0`). */
    repeatEveryFrames?: number;
    /** Optional periodic repeat interval in seconds (`> 0`). */
    repeatEverySec?: number;
    /** CSS transform origin (default `'center center'`). */
    origin?: string;
    staticBehavior?: StaticBehavior;
    disabled?: boolean;
    style?: React.CSSProperties;
}
export declare const EmphasisImpulse: React.FC<EmphasisImpulseProps>;
