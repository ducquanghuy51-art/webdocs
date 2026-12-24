import { DARK_THEME, type VideoTheme } from '@lib/core';

export const VIDEO_CHALKBOARD_THEME: VideoTheme = {
  ...DARK_THEME,
  mode: 'dark',
  colors: {
    ...DARK_THEME.colors,
    background: '#14261c',
    surface: '#1b3326',
    surfaceElevated: '#234231',
    surfaceOverlay: 'rgba(20, 38, 28, 0.92)',
    border: 'rgba(134, 239, 172, 0.28)',
    borderSubtle: 'rgba(134, 239, 172, 0.16)',
    textPrimary: '#f7f4e9',
    textSecondary: '#d9e6dc',
    textMuted: '#a6bfb0',
    textOnAccent: '#14261c',
    accent: '#facc15',
    accentSoft: 'rgba(250, 204, 21, 0.16)',
    grid: 'rgba(247, 244, 233, 0.10)',
    axis: 'rgba(247, 244, 233, 0.45)',
    seriesPalette: ['#4ade80', '#facc15', '#38bdf8', '#fb7185', '#c084fc'],
  },
};
