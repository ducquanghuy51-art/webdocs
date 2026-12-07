import React from 'react';
import type {PerceptualSpringConfig, SpringPresetName} from '../timeline/motionMath';

export interface VideoThemeElevationShadows {
  sm: string;
  md: string;
  lg: string;
  floating: string;
}

export interface VideoThemeEffects {
  spotlightBackdrop: string;
  spotlightRing: string;
  glassBg: string;
  glassBorder: string;
  glassBlurPx: number;
  sheenColor: string;
  highlightMarker: string;
  highlightStroke: string;
  glowStrength: number;
  grainOpacity: number;
  auroraPalette: [string, string, string];
  /** Opaque fallback surface when quality='fast' disables backdrop blur. */
  glassFallbackBg: string;
  /** Top-left 45deg directional specular rim highlight for Liquid Glass surfaces. */
  glassRimTopLeft: string;
  /** Bottom-right shadowed edge rim for Liquid Glass surfaces. */
  glassRimBottomRight: string;
  /** Layered contact + ambient shadow elevations tuned per theme. */
  elevationShadows: VideoThemeElevationShadows;
  /** Default leader stroke and background halo separation colors for LeaderCallout. */
  calloutLineColor: string;
  calloutHaloColor: string;
  /** Edge vignette color for AtmosphericVignette. */
  vignetteColor: string;
  /** Secondary chromatic dispersion tint pair for PrismSplitReveal & optical trails. */
  prismColors: [string, string];
}

export interface VideoThemeLayout {
  radiusSm: number;
  radiusMd: number;
  radiusLg: number;
  strokeThin: number;
  strokeBase: number;
  strokeBold: number;
  panelPadding: number;
}

export interface VideoThemeMotion {
  defaultDamping: number;
  defaultStiffness: number;
  /** Asymmetric exit duration multiplier relative to entrance duration (Material 3 / Apple default: 0.7). */
  exitSpeedMultiplier: number;
  /** Perceptual spring presets tuned to each theme's visual personality. */
  springs: Record<SpringPresetName, PerceptualSpringConfig>;
}

export interface VideoTheme {
  mode: 'dark' | 'light';
  colors: {
    background: string;
    surface: string;
    surfaceElevated: string;
    surfaceOverlay: string;
    surfaceCode: string;
    surfaceCodeHeader: string;
    border: string;
    borderSubtle: string;
    textPrimary: string;
    textSecondary: string;
    textMuted: string;
    textOnAccent: string;
    accent: string;
    accentSoft: string;
    grid: string;
    axis: string;
    success: string;
    warning: string;
    danger: string;
    seriesPalette: string[];
  };
  typography: {
    fontFamily: string;
    monoFamily: string;
    titleSize: number;
    headingSize: number;
    subtitleSize: number;
    bodySize: number;
    labelSize: number;
    captionSize: number;
    codeSize: number;
    lineHeightRatio: number;
    mathScale?: number;
  };
  layout: VideoThemeLayout;
  motion: VideoThemeMotion;
  effects: VideoThemeEffects;
}

export interface PartialVideoTheme {
  mode?: 'dark' | 'light';
  colors?: Partial<VideoTheme['colors']>;
  typography?: Partial<VideoTheme['typography']>;
  layout?: Partial<VideoThemeLayout>;
  motion?: Partial<Omit<VideoThemeMotion, 'springs'>> & {
    springs?: Partial<Record<SpringPresetName, Partial<PerceptualSpringConfig>>>;
  };
  effects?: Partial<Omit<VideoThemeEffects, 'elevationShadows'>> & {
    elevationShadows?: Partial<VideoThemeElevationShadows>;
  };
}

export const DARK_THEME: VideoTheme = {
  mode: 'dark',
  colors: {
    background: '#0f172a',
    surface: '#1e293b',
    surfaceElevated: '#1e293b',
    surfaceOverlay: 'rgba(15, 23, 42, 0.92)',
    surfaceCode: '#0b1120',
    surfaceCodeHeader: '#111a2e',
    border: 'rgba(148, 163, 184, 0.25)',
    borderSubtle: 'rgba(148, 163, 184, 0.14)',
    textPrimary: '#f8fafc',
    textSecondary: '#cbd5e1',
    textMuted: '#94a3b8',
    textOnAccent: '#0f172a',
    accent: '#38bdf8',
    accentSoft: 'rgba(56, 189, 248, 0.28)',
    grid: '#1e293b',
    axis: '#cbd5e1',
    success: '#34d399',
    warning: '#fbbf24',
    danger: '#f87171',
    seriesPalette: ['#38bdf8', '#a78bfa', '#34d399', '#fbbf24', '#f472b6'],
  },
  typography: {
    fontFamily: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
    monoFamily: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
    titleSize: 96,
    headingSize: 56,
    subtitleSize: 38,
    bodySize: 28,
    labelSize: 22,
    captionSize: 18,
    codeSize: 22,
    lineHeightRatio: 1.45,
    mathScale: 1,
  },
  layout: {
    radiusSm: 6,
    radiusMd: 10,
    radiusLg: 16,
    strokeThin: 1.5,
    strokeBase: 2.5,
    strokeBold: 4,
    panelPadding: 28,
  },
  motion: {
    defaultDamping: 20,
    defaultStiffness: 120,
    exitSpeedMultiplier: 0.7,
    springs: {
      spatial: {durationSec: 0.45, bounce: 0.14},
      effects: {durationSec: 0.35, bounce: 0},
      snappy: {durationSec: 0.32, bounce: 0.12},
      gentle: {durationSec: 0.65, bounce: 0.05},
      bouncy: {durationSec: 0.5, bounce: 0.32},
      editorial: {durationSec: 0.55, bounce: -0.1},
    },
  },
  effects: {
    spotlightBackdrop: 'rgba(2, 6, 23, 0.76)',
    spotlightRing: 'rgba(56, 189, 248, 0.78)',
    glassBg: 'rgba(30, 41, 59, 0.62)',
    glassBorder: 'rgba(248, 250, 252, 0.16)',
    glassBlurPx: 14,
    sheenColor: 'rgba(255, 255, 255, 0.20)',
    highlightMarker: 'rgba(251, 191, 36, 0.34)',
    highlightStroke: '#fbbf24',
    glowStrength: 1,
    grainOpacity: 0.035,
    auroraPalette: ['#38bdf8', '#818cf8', '#34d399'],
    glassFallbackBg: 'rgba(30, 41, 59, 0.94)',
    glassRimTopLeft: 'rgba(248, 250, 252, 0.28)',
    glassRimBottomRight: 'rgba(2, 6, 23, 0.36)',
    elevationShadows: {
      sm: '0 1px 3px rgba(2, 6, 23, 0.55), 0 6px 14px rgba(2, 6, 23, 0.35)',
      md: '0 2px 6px rgba(2, 6, 23, 0.60), 0 18px 36px rgba(2, 6, 23, 0.48)',
      lg: '0 4px 10px rgba(2, 6, 23, 0.65), 0 28px 56px rgba(2, 6, 23, 0.56)',
      floating: '0 8px 18px rgba(2, 6, 23, 0.72), 0 36px 72px rgba(2, 6, 23, 0.64)',
    },
    calloutLineColor: '#cbd5e1',
    calloutHaloColor: 'rgba(15, 23, 42, 0.88)',
    vignetteColor: 'rgba(2, 6, 23, 0.42)',
    prismColors: ['#38bdf8', '#f472b6'],
  },
};

export const LIGHT_THEME: VideoTheme = {
  mode: 'light',
  colors: {
    background: '#f8fafc',
    surface: '#ffffff',
    surfaceElevated: '#f1f5f9',
    surfaceOverlay: 'rgba(255, 255, 255, 0.94)',
    surfaceCode: '#ffffff',
    surfaceCodeHeader: '#f1f5f9',
    border: 'rgba(15, 23, 42, 0.16)',
    borderSubtle: 'rgba(15, 23, 42, 0.08)',
    textPrimary: '#0f172a',
    textSecondary: '#334155',
    textMuted: '#64748b',
    textOnAccent: '#ffffff',
    accent: '#0284c7',
    accentSoft: 'rgba(2, 132, 199, 0.18)',
    grid: '#e2e8f0',
    axis: '#475569',
    success: '#059669',
    warning: '#d97706',
    danger: '#dc2626',
    seriesPalette: ['#0284c7', '#7c3aed', '#059669', '#d97706', '#db2777'],
  },
  typography: {
    fontFamily: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
    monoFamily: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
    titleSize: 96,
    headingSize: 56,
    subtitleSize: 38,
    bodySize: 28,
    labelSize: 22,
    captionSize: 18,
    codeSize: 22,
    lineHeightRatio: 1.45,
    mathScale: 1,
  },
  layout: {
    radiusSm: 6,
    radiusMd: 10,
    radiusLg: 16,
    strokeThin: 1.5,
    strokeBase: 2.5,
    strokeBold: 4,
    panelPadding: 28,
  },
  motion: {
    defaultDamping: 20,
    defaultStiffness: 120,
    exitSpeedMultiplier: 0.7,
    springs: {
      spatial: {durationSec: 0.45, bounce: 0.12},
      effects: {durationSec: 0.35, bounce: 0},
      snappy: {durationSec: 0.32, bounce: 0.1},
      gentle: {durationSec: 0.65, bounce: 0.04},
      bouncy: {durationSec: 0.5, bounce: 0.28},
      editorial: {durationSec: 0.55, bounce: -0.1},
    },
  },
  effects: {
    spotlightBackdrop: 'rgba(15, 23, 42, 0.56)',
    spotlightRing: 'rgba(2, 132, 199, 0.85)',
    glassBg: 'rgba(255, 255, 255, 0.76)',
    glassBorder: 'rgba(15, 23, 42, 0.12)',
    glassBlurPx: 14,
    sheenColor: 'rgba(255, 255, 255, 0.55)',
    highlightMarker: 'rgba(253, 224, 71, 0.58)',
    highlightStroke: '#d97706',
    glowStrength: 0.45,
    grainOpacity: 0.03,
    auroraPalette: ['#0284c7', '#6366f1', '#059669'],
    glassFallbackBg: 'rgba(255, 255, 255, 0.96)',
    glassRimTopLeft: 'rgba(255, 255, 255, 0.95)',
    glassRimBottomRight: 'rgba(15, 23, 42, 0.10)',
    elevationShadows: {
      sm: '0 1px 2px rgba(15, 23, 42, 0.06), 0 4px 10px rgba(15, 23, 42, 0.06)',
      md: '0 1px 3px rgba(15, 23, 42, 0.08), 0 14px 30px rgba(15, 23, 42, 0.10)',
      lg: '0 3px 8px rgba(15, 23, 42, 0.08), 0 24px 48px rgba(15, 23, 42, 0.14)',
      floating: '0 6px 14px rgba(15, 23, 42, 0.10), 0 32px 64px rgba(15, 23, 42, 0.18)',
    },
    calloutLineColor: '#334155',
    calloutHaloColor: 'rgba(248, 250, 252, 0.92)',
    vignetteColor: 'rgba(15, 23, 42, 0.10)',
    prismColors: ['#0284c7', '#db2777'],
  },
};

export const ACADEMIC_PAPER_THEME: VideoTheme = {
  mode: 'light',
  colors: {
    background: '#faf8f5',
    surface: '#ffffff',
    surfaceElevated: '#f3efe6',
    surfaceOverlay: 'rgba(255, 255, 255, 0.96)',
    surfaceCode: '#f7f4ec',
    surfaceCodeHeader: '#ede8dc',
    border: 'rgba(28, 25, 23, 0.20)',
    borderSubtle: 'rgba(28, 25, 23, 0.10)',
    textPrimary: '#1c1917',
    textSecondary: '#44403c',
    textMuted: '#57534e',
    textOnAccent: '#ffffff',
    accent: '#1d4ed8',
    accentSoft: 'rgba(29, 78, 216, 0.14)',
    grid: '#e7e2d8',
    axis: '#44403c',
    success: '#047857',
    warning: '#b45309',
    danger: '#b91c1c',
    seriesPalette: ['#1d4ed8', '#047857', '#b45309', '#6d28d9', '#be185d'],
  },
  typography: {
    fontFamily: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
    monoFamily: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
    titleSize: 92,
    headingSize: 54,
    subtitleSize: 36,
    bodySize: 28,
    labelSize: 22,
    captionSize: 18,
    codeSize: 22,
    lineHeightRatio: 1.5,
    mathScale: 1.02,
  },
  layout: {
    radiusSm: 4,
    radiusMd: 6,
    radiusLg: 10,
    strokeThin: 1.5,
    strokeBase: 2.2,
    strokeBold: 3.5,
    panelPadding: 28,
  },
  motion: {
    defaultDamping: 22,
    defaultStiffness: 120,
    exitSpeedMultiplier: 0.72,
    springs: {
      spatial: {durationSec: 0.52, bounce: 0},
      effects: {durationSec: 0.38, bounce: 0},
      snappy: {durationSec: 0.34, bounce: 0},
      gentle: {durationSec: 0.7, bounce: 0},
      bouncy: {durationSec: 0.52, bounce: 0.14},
      editorial: {durationSec: 0.58, bounce: -0.15},
    },
  },
  effects: {
    spotlightBackdrop: 'rgba(28, 25, 23, 0.52)',
    spotlightRing: 'rgba(29, 78, 216, 0.85)',
    glassBg: 'rgba(255, 255, 255, 0.84)',
    glassBorder: 'rgba(28, 25, 23, 0.14)',
    glassBlurPx: 10,
    sheenColor: 'rgba(255, 255, 255, 0.48)',
    highlightMarker: 'rgba(250, 204, 21, 0.45)',
    highlightStroke: '#b45309',
    glowStrength: 0.25,
    grainOpacity: 0.025,
    auroraPalette: ['#1d4ed8', '#047857', '#b45309'],
    glassFallbackBg: 'rgba(255, 255, 255, 0.98)',
    glassRimTopLeft: 'rgba(255, 255, 255, 0.98)',
    glassRimBottomRight: 'rgba(28, 25, 23, 0.12)',
    elevationShadows: {
      sm: '0 1px 2px rgba(28, 25, 23, 0.05), 0 3px 8px rgba(28, 25, 23, 0.05)',
      md: '0 1px 2px rgba(28, 25, 23, 0.07), 0 10px 24px rgba(28, 25, 23, 0.08)',
      lg: '0 2px 6px rgba(28, 25, 23, 0.08), 0 18px 36px rgba(28, 25, 23, 0.11)',
      floating: '0 4px 10px rgba(28, 25, 23, 0.09), 0 24px 48px rgba(28, 25, 23, 0.14)',
    },
    calloutLineColor: '#1c1917',
    calloutHaloColor: 'rgba(250, 248, 245, 0.95)',
    vignetteColor: 'rgba(68, 64, 60, 0.12)',
    prismColors: ['#1d4ed8', '#b45309'],
  },
};

export const HIGH_CONTRAST_THEME: VideoTheme = {
  mode: 'dark',
  colors: {
    background: '#05080f',
    surface: '#0d1424',
    surfaceElevated: '#141e33',
    surfaceOverlay: 'rgba(5, 8, 15, 0.96)',
    surfaceCode: '#05080f',
    surfaceCodeHeader: '#141e33',
    border: 'rgba(248, 250, 252, 0.48)',
    borderSubtle: 'rgba(248, 250, 252, 0.26)',
    textPrimary: '#ffffff',
    textSecondary: '#f1f5f9',
    textMuted: '#cbd5e1',
    textOnAccent: '#05080f',
    accent: '#22d3ee',
    accentSoft: 'rgba(34, 211, 238, 0.28)',
    grid: '#1e293b',
    axis: '#f8fafc',
    success: '#4ade80',
    warning: '#facc15',
    danger: '#fb7185',
    seriesPalette: ['#22d3ee', '#facc15', '#4ade80', '#fb7185', '#c084fc'],
  },
  typography: {
    fontFamily: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
    monoFamily: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
    titleSize: 96,
    headingSize: 56,
    subtitleSize: 38,
    bodySize: 30,
    labelSize: 24,
    captionSize: 20,
    codeSize: 24,
    lineHeightRatio: 1.5,
    mathScale: 1.05,
  },
  layout: {
    radiusSm: 6,
    radiusMd: 10,
    radiusLg: 14,
    strokeThin: 2,
    strokeBase: 3,
    strokeBold: 4.5,
    panelPadding: 32,
  },
  motion: {
    defaultDamping: 22,
    defaultStiffness: 135,
    exitSpeedMultiplier: 0.65,
    springs: {
      spatial: {durationSec: 0.36, bounce: 0.04},
      effects: {durationSec: 0.26, bounce: 0},
      snappy: {durationSec: 0.26, bounce: 0.06},
      gentle: {durationSec: 0.52, bounce: 0},
      bouncy: {durationSec: 0.42, bounce: 0.18},
      editorial: {durationSec: 0.45, bounce: -0.1},
    },
  },
  effects: {
    spotlightBackdrop: 'rgba(2, 6, 23, 0.86)',
    spotlightRing: 'rgba(34, 211, 238, 0.95)',
    glassBg: 'rgba(13, 20, 36, 0.88)',
    glassBorder: 'rgba(255, 255, 255, 0.36)',
    glassBlurPx: 10,
    sheenColor: 'rgba(255, 255, 255, 0.24)',
    highlightMarker: 'rgba(250, 204, 21, 0.42)',
    highlightStroke: '#facc15',
    glowStrength: 0.9,
    grainOpacity: 0.015,
    auroraPalette: ['#22d3ee', '#4ade80', '#facc15'],
    glassFallbackBg: 'rgba(13, 20, 36, 0.98)',
    glassRimTopLeft: 'rgba(255, 255, 255, 0.55)',
    glassRimBottomRight: 'rgba(5, 8, 15, 0.85)',
    elevationShadows: {
      sm: '0 0 0 1px rgba(255, 255, 255, 0.22), 0 6px 14px rgba(0, 0, 0, 0.72)',
      md: '0 0 0 1px rgba(255, 255, 255, 0.28), 0 18px 36px rgba(0, 0, 0, 0.80)',
      lg: '0 0 0 1px rgba(255, 255, 255, 0.34), 0 28px 56px rgba(0, 0, 0, 0.88)',
      floating: '0 0 0 1.5px rgba(255, 255, 255, 0.42), 0 36px 72px rgba(0, 0, 0, 0.92)',
    },
    calloutLineColor: '#f8fafc',
    calloutHaloColor: 'rgba(5, 8, 15, 0.96)',
    vignetteColor: 'rgba(0, 0, 0, 0.55)',
    prismColors: ['#22d3ee', '#facc15'],
  },
};

export const DEFAULT_THEME: VideoTheme = DARK_THEME;

export interface MotionTimingProps {
  delayFrames?: number;
  durationFrames?: number;
  /** Delay in seconds (converted via active `fps` when `delayFrames` is omitted). */
  delaySec?: number;
  /** Duration in seconds (converted via active `fps` when `durationFrames` is omitted). */
  durationSec?: number;
}
