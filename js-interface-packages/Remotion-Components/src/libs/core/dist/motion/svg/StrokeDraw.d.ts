import React from 'react';
import { EasingPreset, NonSpringEasingPreset, SpringPresetName, StaticBehavior } from '../../timeline/useMotionProgress';
import type { MotionTimingProps } from '../../kernel/tokens';
export type StrokeDrawDirection = 'forward' | 'reverse' | 'center-out';
export interface StrokeDrawRenderProps {
    pathLength: number;
    strokeDasharray: string;
    strokeDashoffset: number;
    strokeOpacity: number;
    fillOpacity: number;
    progress: number;
}
export interface StrokeDrawProps extends MotionTimingProps {
    /** Single SVG shape element (`<path>`, `<circle>`, `<rect>`, `<polygon>`, ...) or a render-prop receiving computed stroke props. */
    children: React.ReactElement<React.SVGProps<SVGElement>> | ((strokeProps: StrokeDrawRenderProps) => React.ReactNode);
    /** Drawing direction along the path (default `'forward'`). */
    direction?: StrokeDrawDirection;
    /** Fraction `[0, 0.85]` at the end of the reveal reserved for fading in the fill after outline draw (Manim `DrawBorderThenFill`; default `0`). */
    fillFadeRatio?: number;
    /** Settled fill opacity when animating fill (defaults to element `fillOpacity` or `1`). */
    targetFillOpacity?: number;
    /** Settled stroke opacity (defaults to element `strokeOpacity` or `1`). */
    targetStrokeOpacity?: number;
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
}
export declare const StrokeDraw: React.FC<StrokeDrawProps>;
