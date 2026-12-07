import React from 'react';
import { EasingPreset, SpringPresetName, StaticBehavior } from '../timeline/useMotionProgress';
import type { MotionTimingProps } from '../kernel/tokens';
export type KineticTextPreset = 'mask-up' | 'blur-fade' | 'spring-pop' | 'wave-rise' | 'typewriter';
export type KineticTextSplitBy = 'word' | 'grapheme' | 'line';
export type KineticTextOrder = 'forward' | 'reverse' | 'center-out';
export interface KineticTextProps extends MotionTimingProps {
    /** Text to animate (automatically normalized to Unicode NFC to preserve Vietnamese diacritics). */
    text: string;
    /** Tokenization granularity: `'word'`, `'grapheme'`, or `'line'` (default `'word'`). */
    splitBy?: KineticTextSplitBy;
    /** Animation preset (default `'mask-up'`). */
    preset?: KineticTextPreset;
    /** Per-token stagger in frames (default `4` for word, `2` for grapheme, `8` for line). */
    staggerFrames?: number;
    /** Per-token stagger in seconds (FPS-independent). */
    staggerSec?: number;
    /** Optional bounded total reveal window in frames (distributes tokens with `lagRatio` so none overflow timeline). */
    totalRevealFrames?: number;
    /** Optional bounded total reveal window in seconds. */
    totalRevealSec?: number;
    /** Overlap ratio in `[0.01, 1]` used with `totalReveal*` (default `0.18`). */
    lagRatio?: number;
    /** Reveal cascade order (default `'forward'`). */
    order?: KineticTextOrder;
    /** Safe padding inside mask-up clip windows to protect tall Vietnamese diacritics & descenders (default `'0.16em'`). */
    overflowPadding?: string | number;
    /** Optical blur radius in px for `'blur-fade'` preset (default `10`). */
    blurPx?: number;
    /** Displays deterministic blinking cursor when `preset="typewriter"` (default `true`). */
    showCursor?: boolean;
    /** Custom cursor glyph for `'typewriter'` (default `'▎'`). */
    cursorChar?: string;
    easing?: EasingPreset;
    springPreset?: SpringPresetName;
    staticBehavior?: StaticBehavior;
    disabled?: boolean;
    style?: React.CSSProperties;
}
interface TextSegment {
    text: string;
    isWhitespace: boolean;
    animIndex: number;
}
export declare const segmentKineticText: (rawText: string, splitBy?: KineticTextSplitBy) => {
    normalized: string;
    segments: TextSegment[];
    animatedCount: number;
};
export declare const KineticText: React.FC<KineticTextProps>;
export {};
