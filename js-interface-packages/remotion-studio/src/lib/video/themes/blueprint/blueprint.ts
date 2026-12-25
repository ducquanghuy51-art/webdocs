import { HIGH_CONTRAST_THEME, type VideoTheme } from '@lib/core';

export const VIDEO_BLUEPRINT_THEME: VideoTheme = {
  ...HIGH_CONTRAST_THEME,
  mode: 'dark',
  colors: {
    ...HIGH_CONTRAST_THEME.colors,
    background: '#0a1628',
    surface: '#11223d',
    surfaceElevated: '#172e52',
    border: 'rgba(56, 189, 248, 0.34)',
    accent: '#38bdf8',
    accentSoft: 'rgba(56, 189, 248, 0.16)',
  },
};
