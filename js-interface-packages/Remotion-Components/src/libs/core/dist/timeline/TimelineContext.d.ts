import React from 'react';
export interface SubTimelineTransform {
    /** Frame offset subtracted from the parent frame before scaling (default: 0). */
    offsetFrames?: number;
    /** Playback speed multiplier applied to the shifted frame (e.g. 0.5 for half-speed, 2 for double-speed; default: 1). */
    playbackRate?: number;
    /** Optional positive loop length in frames; wraps local frames cyclically into `[0, loopFrames)`. */
    loopFrames?: number;
}
export interface StaticFrameContextValue {
    frame?: number;
    defaultFrame: number;
    fps: number;
    width: number;
    height: number;
    durationInFrames: number;
    /** Optional chained sub-timeline transform applied to the active base frame (Remotion or parent static). */
    transformFrame?: (rawFrame: number) => number;
}
export interface StaticFrameProviderProps extends SubTimelineTransform {
    children: React.ReactNode;
    /**
     * Explicit frame to pin animations to. When set, overrides the Remotion timeline
     * (or supplies the active frame outside Remotion).
     */
    frame?: number;
    /**
     * Fallback frame used when rendered outside Remotion without an explicit `frame`.
     * Defaults to 120 so entrance animations and curves appear in their settled state.
     */
    defaultFrame?: number;
    /** Canvas frame rate used outside Remotion (default: 30). */
    fps?: number;
    /** Canvas width used outside Remotion (default: 1920). */
    width?: number;
    /** Canvas height used outside Remotion (default: 1080). */
    height?: number;
    /** Composition duration used outside Remotion (default: 180). */
    durationInFrames?: number;
}
export interface SafeVideoConfig {
    width: number;
    height: number;
    fps: number;
    durationInFrames: number;
    /** True when rendered outside Remotion `<Player>`/`<Composition>` or pinned via `StaticFrameProvider`. */
    isStatic: boolean;
    /** True when an explicit `frame` was pinned via `StaticFrameProvider`. */
    hasExplicitFrame: boolean;
}
export interface SafeTimeInfo {
    frame: number;
    seconds: number;
    fps: number;
    durationFrames: number;
    durationSec: number;
    isStatic: boolean;
    hasExplicitFrame: boolean;
}
export interface ResolveTimingFramesOptions {
    frames?: number;
    seconds?: number;
    fps: number;
    fallbackFrames?: number;
    fallbackSeconds?: number;
}
export declare const DEFAULT_STATIC_FRAME = 120;
export declare const DEFAULT_STATIC_VIDEO_CONFIG: Omit<StaticFrameContextValue, 'frame' | 'transformFrame'>;
/**
 * Pure closed-form sub-timeline frame mapper supporting `offsetFrames`, `playbackRate`,
 * and cyclic `loopFrames` without depending on Remotion `<Sequence>`.
 */
export declare function computeSubTimelineFrame(baseFrame: number, { offsetFrames, playbackRate, loopFrames }: SubTimelineTransform): number;
export declare const StaticFrameProvider: React.FC<StaticFrameProviderProps>;
/**
 * Resolves a timing duration or delay into frames, giving explicit `frames` priority
 * over FPS-independent `seconds`, then `fallbackSeconds`, then `fallbackFrames`.
 */
export declare function resolveTimingFrames({ frames, seconds, fps, fallbackFrames, fallbackSeconds, }: ResolveTimingFramesOptions): number;
/**
 * Safe drop-in replacement for Remotion's `useCurrentFrame()`.
 * Tracks the active Remotion timeline inside `<Composition>` / `<Player>`,
 * applies any enclosing `StaticFrameProvider` sub-timeline transforms (`offsetFrames`,
 * `playbackRate`, `loopFrames`), and safely falls back outside Remotion.
 */
export declare function useSafeFrame(fallbackFrame?: number): number;
/**
 * Safe drop-in replacement for Remotion's `useVideoConfig()`.
 * Reads active Remotion dimensions/fps inside `<Composition>` / `<Player>`,
 * or falls back to `StaticFrameProvider` / 1920×1080@30fps defaults in standard React apps.
 */
export declare function useSafeVideoConfig(): SafeVideoConfig;
/**
 * Returns dual-unit timeline information (frames and seconds) safely across
 * Remotion compositions, Player embeds, and static/SSR environments.
 */
export declare function useSafeTime(fallbackFrame?: number): SafeTimeInfo;
