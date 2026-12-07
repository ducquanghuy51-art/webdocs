import React from 'react';
import { type BackdropQuietLevel, type BackdropStagePreset, type MotionTimingProps } from '@lib/core';
export type SlideContentAlign = 'center' | 'start' | 'stretch';
export interface SlideFrameProps extends MotionTimingProps {
    /** Small uppercase section kicker displayed above the slide title. */
    kicker?: React.ReactNode;
    /** Primary slide header title. */
    title?: React.ReactNode;
    /** Short subtitle displayed beneath the slide title. */
    subtitle?: React.ReactNode;
    /** Step indicator badge rendered at the start of the header (e.g. `1` or `'02'`). */
    step?: string | number;
    /** 1-based current slide index for counter badge and progress bar. */
    slideNumber?: number;
    /** Total slides count used with `slideNumber`. */
    totalSlides?: number;
    /** Displays slide completion progress bar along the bottom (defaults to `true` when `slideNumber` & `totalSlides` are provided). */
    showProgressBar?: boolean;
    /** Custom slot rendered at the right side of the header strip. */
    headerRight?: React.ReactNode;
    /** Custom metadata rendered at bottom-left above progress bar. */
    footerLeft?: React.ReactNode;
    /** Custom metadata rendered at bottom-right above progress bar. */
    footerRight?: React.ReactNode;
    /** Optional BackdropStage preset layered beneath the slide content. */
    backdropPreset?: BackdropStagePreset;
    /** Central quiet-zone contrast protection for `backdropPreset` (default `'subtle'`). */
    backdropQuietCenter?: BackdropQuietLevel;
    /** Vertical & horizontal alignment of the main body slot (default `'stretch'`). */
    contentAlign?: SlideContentAlign;
    /** Gap between header, body, and footer zones in pixels. */
    gap?: number;
    /** Extra inner padding in pixels added inside `SafeAreaBox`. */
    padding?: number;
    /** Accent color override for step badge, kicker, and progress bar. */
    accentColor?: string;
    /** Respects active StageContext safeInsets inside SafeAreaBox (default `true`). */
    respectSafeArea?: boolean;
    /** Animates header entry with Fade + MaskedRise (default `true`). */
    animateHeader?: boolean;
    children: React.ReactNode;
    style?: React.CSSProperties;
}
export declare const SlideFrame: React.FC<SlideFrameProps>;
