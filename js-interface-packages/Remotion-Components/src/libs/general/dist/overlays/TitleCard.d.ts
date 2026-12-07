import React from 'react';
import { type BackdropQuietLevel, type BackdropStagePreset, type MotionTimingProps } from '@lib/core';
export type TitleCardVariant = 'centered' | 'editorial' | 'chapter' | 'split-hero' | 'glass-card';
export type TitleCardMotionPreset = 'spring-slide' | 'masked-rise' | 'kinetic';
export interface TitleCardProps extends MotionTimingProps {
    /** Main display title (supports plain string, JSX, or <Latex />). */
    title: React.ReactNode;
    /** Optional subtitle displayed below the main title. */
    subtitle?: React.ReactNode;
    /** Small uppercase kicker above the title (e.g. "CHAPTER 02 · CALCULUS"). */
    eyebrow?: React.ReactNode;
    /** Chapter or section index (prominently styled in `'chapter'` and `'split-hero'`). */
    chapterNumber?: string | number;
    /** Optional metadata footer line (author, course, duration). */
    meta?: React.ReactNode;
    /** Visual composition archetype (default `'centered'`). */
    variant?: TitleCardVariant;
    /** Text alignment override (defaults to `'left'` for `'editorial'` / `'split-hero'`, `'center'` otherwise). */
    align?: 'center' | 'left';
    /** Entrance animation style for text lines (default `'spring-slide'`). */
    motionPreset?: TitleCardMotionPreset;
    /** Draws an animated accent hairline between title and metadata. */
    showAccentRule?: boolean;
    /** Optional BackdropStage preset layered beneath the title card. */
    backdropPreset?: BackdropStagePreset;
    /** Central figure-ground scrim intensity when `backdropPreset` is enabled (default `'strong'`). */
    backdropQuietCenter?: BackdropQuietLevel;
    fadeInFrames?: number;
    /** @deprecated Prefer `outFrames`; kept for full backward compatibility. */
    fadeOutEndFrames?: number;
    /** Exit fade duration in frames before `totalFrames`. */
    outFrames?: number;
    totalFrames?: number;
    accentColor?: string;
    /** Applies StageContext safeInsets padding (default `true`). */
    respectSafeArea?: boolean;
    style?: React.CSSProperties;
}
export declare const TitleCard: React.FC<TitleCardProps>;
