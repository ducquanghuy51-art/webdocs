import React from 'react';
import { type MotionTimingProps } from '@lib/core';
export type FocusInsetMode = 'marginalia' | 'pip';
export type FocusPipCorner = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
export type FocusMarginaliaSide = 'left' | 'right';
export type FocusInsetSurface = 'glass' | 'card' | 'subtle';
export interface FocusInsetFrameProps extends MotionTimingProps {
    /** Primary focal stage content (graph, simulation, diagram, code editor). */
    primary: React.ReactNode;
    /** Secondary reference rail or floating Picture-in-Picture inset content. */
    inset: React.ReactNode;
    /** Layout mode: `'marginalia'` (Tufte ~70/30 rail) or `'pip'` (100% stage + corner overlay). */
    mode?: FocusInsetMode;
    /** Side placement for the marginalia rail in `'marginalia'` mode (default `'right'`). */
    marginaliaSide?: FocusMarginaliaSide;
    /** Width fraction (`0.22..0.42`) allocated to the marginalia rail on landscape stages (default `0.30`). */
    marginaliaRatio?: number;
    /** Corner anchor for the floating inset card in `'pip'` mode (default `'bottom-right'`). */
    pipCorner?: FocusPipCorner;
    /** Width percentage (`18..65`) of the floating PiP card (defaults to `30` landscape, `36` square, `46` portrait). */
    pipWidthPct?: number;
    /** Additional margin in pixels from `StageContext.safeInsets` in `'pip'` mode (default `28`). */
    pipMarginPx?: number;
    /** Visual container surface for the inset slot (defaults to `'glass'` in `'pip'`, `'card'` in `'marginalia'`). */
    insetSurface?: FocusInsetSurface;
    /** Optional small header title rendered inside the inset panel. */
    insetTitle?: React.ReactNode;
    /** Optional header strip placed above the frame. */
    header?: React.ReactNode;
    /** Gap in pixels in `'marginalia'` mode. */
    gap?: number;
    /** Outer padding in pixels in `'marginalia'` mode. */
    padding?: number;
    /** Animates the inset card appearance (default `true`). */
    animateInset?: boolean;
    /** Respects `StageContext.safeInsets` (default `true`). */
    respectSafeArea?: boolean;
    /** Accent tint for borders and inset header. */
    accentColor?: string;
    style?: React.CSSProperties;
}
export declare const FocusInsetFrame: React.FC<FocusInsetFrameProps>;
