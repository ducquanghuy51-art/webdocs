import type { StageOrientation, StageSafeAreaPreset, StageSafeInsets } from './StageLayout';
export type PlatformProfileId = 'youtube-16x9' | 'facebook-video-16x9' | 'tiktok-9x16' | 'youtube-shorts-9x16' | 'facebook-reels-9x16' | 'facebook-feed-4x5' | 'square-1x1';
export type PlatformAspectLabel = '16:9' | '9:16' | '4:5' | '1:1';
export interface PlatformProfile {
    readonly id: PlatformProfileId;
    readonly label: string;
    readonly width: number;
    readonly height: number;
    readonly fps: number;
    readonly aspectLabel: PlatformAspectLabel;
    readonly orientation: StageOrientation;
    readonly safeArea: StageSafeAreaPreset;
    readonly safeInsets: StageSafeInsets;
    readonly recommendedMaxStepsPerScene: number;
}
export declare const PLATFORM_PROFILES: Record<PlatformProfileId, PlatformProfile>;
export declare function getPlatformProfile(id: PlatformProfileId): PlatformProfile;
export declare function resolvePlatformSafeArea(platform?: PlatformProfileId, explicitSafeArea?: StageSafeAreaPreset): StageSafeAreaPreset;
