import type {
  StageOrientation,
  StageSafeAreaPreset,
  StageSafeInsets,
} from './StageLayout';

export type PlatformProfileId =
  | 'youtube-16x9'
  | 'facebook-video-16x9'
  | 'tiktok-9x16'
  | 'youtube-shorts-9x16'
  | 'facebook-reels-9x16'
  | 'facebook-feed-4x5'
  | 'square-1x1';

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

function computeInsets(
  width: number,
  height: number,
  safeArea: StageSafeAreaPreset
): StageSafeInsets {
  if (safeArea === 'broadcast-action') {
    const padX = Math.round(width * 0.035);
    const padY = Math.round(height * 0.035);
    return {top: padY, right: padX, bottom: padY, left: padX};
  }
  if (safeArea === 'broadcast-title') {
    const padX = Math.round(width * 0.08);
    const padY = Math.round(height * 0.06);
    return {top: padY, right: padX, bottom: padY, left: padX};
  }
  if (safeArea === 'social-vertical') {
    return {
      top: Math.round(height * 0.12),
      right: Math.round(width * 0.15),
      bottom: Math.round(height * 0.28),
      left: Math.round(width * 0.05),
    };
  }
  return {top: 0, right: 0, bottom: 0, left: 0};
}

function buildProfile(
  id: PlatformProfileId,
  label: string,
  width: number,
  height: number,
  fps: number,
  aspectLabel: PlatformAspectLabel,
  orientation: StageOrientation,
  safeArea: StageSafeAreaPreset,
  recommendedMaxStepsPerScene: number
): PlatformProfile {
  return {
    id,
    label,
    width,
    height,
    fps,
    aspectLabel,
    orientation,
    safeArea,
    safeInsets: computeInsets(width, height, safeArea),
    recommendedMaxStepsPerScene,
  };
}

export const PLATFORM_PROFILES: Record<PlatformProfileId, PlatformProfile> = {
  'youtube-16x9': buildProfile(
    'youtube-16x9',
    'YouTube Video (16:9)',
    1920,
    1080,
    30,
    '16:9',
    'landscape',
    'broadcast-action',
    5
  ),
  'facebook-video-16x9': buildProfile(
    'facebook-video-16x9',
    'Facebook Video (16:9)',
    1920,
    1080,
    30,
    '16:9',
    'landscape',
    'broadcast-action',
    5
  ),
  'tiktok-9x16': buildProfile(
    'tiktok-9x16',
    'TikTok (9:16)',
    1080,
    1920,
    30,
    '9:16',
    'portrait',
    'social-vertical',
    3
  ),
  'youtube-shorts-9x16': buildProfile(
    'youtube-shorts-9x16',
    'YouTube Shorts (9:16)',
    1080,
    1920,
    30,
    '9:16',
    'portrait',
    'social-vertical',
    3
  ),
  'facebook-reels-9x16': buildProfile(
    'facebook-reels-9x16',
    'Facebook Reels (9:16)',
    1080,
    1920,
    30,
    '9:16',
    'portrait',
    'social-vertical',
    3
  ),
  'facebook-feed-4x5': buildProfile(
    'facebook-feed-4x5',
    'Facebook / Instagram Feed (4:5)',
    1080,
    1350,
    30,
    '4:5',
    'portrait',
    'broadcast-action',
    3
  ),
  'square-1x1': buildProfile(
    'square-1x1',
    'Square Post (1:1)',
    1080,
    1080,
    30,
    '1:1',
    'square',
    'broadcast-action',
    3
  ),
};

export function getPlatformProfile(id: PlatformProfileId): PlatformProfile {
  return PLATFORM_PROFILES[id];
}

export function resolvePlatformSafeArea(
  platform?: PlatformProfileId,
  explicitSafeArea?: StageSafeAreaPreset
): StageSafeAreaPreset {
  if (explicitSafeArea !== undefined) return explicitSafeArea;
  if (platform !== undefined) return PLATFORM_PROFILES[platform].safeArea;
  return 'none';
}
