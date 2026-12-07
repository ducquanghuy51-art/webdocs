import React from 'react';
import { type PlatformProfileId } from './platformProfiles';
export declare const STAGE_Z_LAYERS: {
    readonly backdrop: 0;
    readonly content: 10;
    readonly annotations: 20;
    readonly spotlight: 30;
    readonly hud: 40;
    readonly atmosphere: 50;
};
export type StageOrientation = 'landscape' | 'portrait' | 'square';
export type StageSafeAreaPreset = 'none' | 'broadcast-action' | 'broadcast-title' | 'social-vertical';
export interface StageSafeInsets {
    top: number;
    right: number;
    bottom: number;
    left: number;
}
export interface StageContextValue {
    width: number;
    height: number;
    aspectRatio: number;
    orientation: StageOrientation;
    isPortrait: boolean;
    isLandscape: boolean;
    isSquare: boolean;
    scaleFrom1080p: number;
    safeArea: StageSafeAreaPreset;
    safeInsets: StageSafeInsets;
    zLayers: typeof STAGE_Z_LAYERS;
}
export declare function computeStageSafeInsets(width: number, height: number, safeArea?: StageSafeAreaPreset): StageSafeInsets;
export declare function deriveStageContextValue(width: number, height: number, safeArea?: StageSafeAreaPreset): StageContextValue;
export declare function useStageContext(): StageContextValue;
export interface StageLayoutProps {
    children: React.ReactNode;
    backgroundColor?: string;
    padding?: number;
    align?: 'center' | 'start';
    safeArea?: StageSafeAreaPreset;
    /** Optional target platform profile; derives default `safeArea` when `safeArea` is omitted. */
    platform?: PlatformProfileId;
    /** When true, applies safe-area insets directly to StageLayout padding (default: false so backdrops stay full-bleed edge-to-edge). */
    applySafeInsets?: boolean;
    /** Draws dashed visual guide lines around the active safe-area bounds during authoring. */
    showSafeGuides?: boolean;
    style?: React.CSSProperties;
}
export declare const StageLayout: React.FC<StageLayoutProps>;
