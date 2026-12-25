import React from 'react';
import {
  VideoThemeProvider as CoreVideoThemeProvider,
  type PartialVideoTheme,
  type VideoTheme,
} from '@lib/core';
import type { CanonicalThemeId } from '@webdocs/scene-renderer';
import { VIDEO_EDITORIAL_THEME } from './editorial/editorial';
import { VIDEO_MODERN_THEME } from './modern/modern';
import { VIDEO_BLUEPRINT_THEME } from './blueprint/blueprint';
import { VIDEO_CHALKBOARD_THEME } from './chalkboard/chalkboard';

const THEME_MAP: Record<CanonicalThemeId, VideoTheme> = {
  editorial: VIDEO_EDITORIAL_THEME,
  modern: VIDEO_MODERN_THEME,
  blueprint: VIDEO_BLUEPRINT_THEME,
  chalkboard: VIDEO_CHALKBOARD_THEME,
};

export interface CanonicalVideoThemeProviderProps {
  theme?: CanonicalThemeId | PartialVideoTheme | VideoTheme;
  children: React.ReactNode;
}

export const CanonicalVideoThemeProvider: React.FC<CanonicalVideoThemeProviderProps> = ({
  theme,
  children,
}) => {
  const resolved = typeof theme === 'string' ? THEME_MAP[theme] : theme;
  return <CoreVideoThemeProvider theme={resolved}>{children}</CoreVideoThemeProvider>;
};
