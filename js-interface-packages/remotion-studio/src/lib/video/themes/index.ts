import {
  useVideoTheme as useCoreVideoTheme,
  type PartialVideoTheme,
  type VideoTheme,
} from '@lib/core';
import type { CanonicalThemeId } from '@webdocs/scene-renderer';
import { VIDEO_EDITORIAL_THEME } from './editorial/editorial';
import { VIDEO_MODERN_THEME } from './modern/modern';
import { VIDEO_BLUEPRINT_THEME } from './blueprint/blueprint';
import { VIDEO_CHALKBOARD_THEME } from './chalkboard/chalkboard';
import {
  CanonicalVideoThemeProvider,
  type CanonicalVideoThemeProviderProps,
} from './CanonicalVideoThemeProvider';

export const CANONICAL_THEME_IDS: readonly CanonicalThemeId[] = [
  'editorial',
  'modern',
  'blueprint',
  'chalkboard',
] as const;

export const VIDEO_CANONICAL_THEMES: Record<CanonicalThemeId, VideoTheme> = {
  editorial: VIDEO_EDITORIAL_THEME,
  modern: VIDEO_MODERN_THEME,
  blueprint: VIDEO_BLUEPRINT_THEME,
  chalkboard: VIDEO_CHALKBOARD_THEME,
};

export function resolveVideoTheme(
  input?: CanonicalThemeId | PartialVideoTheme | VideoTheme,
): VideoTheme {
  if (!input) {
    return VIDEO_MODERN_THEME;
  }
  if (typeof input === 'string') {
    return VIDEO_CANONICAL_THEMES[input] ?? VIDEO_MODERN_THEME;
  }
  const base = VIDEO_MODERN_THEME;
  const s = base.motion.springs;
  const inS = input.motion?.springs;
  return {
    mode: input.mode ?? base.mode,
    colors: {
      ...base.colors,
      ...input.colors,
    },
    typography: {
      ...base.typography,
      ...input.typography,
      scaleFloors: {
        ...base.typography.scaleFloors,
        ...input.typography?.scaleFloors,
      },
      lineHeights: {
        ...base.typography.lineHeights,
        ...input.typography?.lineHeights,
      },
      letterSpacings: {
        ...base.typography.letterSpacings,
        ...input.typography?.letterSpacings,
      },
    },
    layout: {
      ...base.layout,
      ...input.layout,
      spacing: {
        ...base.layout.spacing,
        ...input.layout?.spacing,
      },
      densityMultipliers: {
        ...base.layout.densityMultipliers,
        ...input.layout?.densityMultipliers,
      },
      strokeScale: {
        ...base.layout.strokeScale,
        ...input.layout?.strokeScale,
      },
    },
    motion: {
      defaultDamping: input.motion?.defaultDamping ?? base.motion.defaultDamping,
      defaultStiffness:
        input.motion?.defaultStiffness ?? base.motion.defaultStiffness,
      exitSpeedMultiplier:
        input.motion?.exitSpeedMultiplier ?? base.motion.exitSpeedMultiplier,
      springs: {
        spatial: { ...s.spatial, ...inS?.spatial },
        effects: { ...s.effects, ...inS?.effects },
        snappy: { ...s.snappy, ...inS?.snappy },
        gentle: { ...s.gentle, ...inS?.gentle },
        bouncy: { ...s.bouncy, ...inS?.bouncy },
        editorial: { ...s.editorial, ...inS?.editorial },
      },
    },
    effects: {
      ...base.effects,
      ...input.effects,
      elevationShadows: {
        ...base.effects.elevationShadows,
        ...input.effects?.elevationShadows,
      },
    },
  };
}

export const useVideoTheme = (): VideoTheme => useCoreVideoTheme();

export {
  CanonicalVideoThemeProvider,
  VIDEO_EDITORIAL_THEME,
  VIDEO_MODERN_THEME,
  VIDEO_BLUEPRINT_THEME,
  VIDEO_CHALKBOARD_THEME,
};
export type {
  CanonicalThemeId,
  VideoTheme,
  PartialVideoTheme,
  CanonicalVideoThemeProviderProps,
};
