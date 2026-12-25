import type { CanonicalThemeId } from '@webdocs/scene-renderer';

export interface SlideCoreThemeTokens {
  readonly id: CanonicalThemeId;
  readonly bg: string;
  readonly surface: string;
  readonly surfaceElevated: string;
  readonly surfaceOverlay: string;
  readonly text: string;
  readonly muted: string;
  readonly accent: string;
  readonly accentSoft: string;
  readonly border: string;
}

export const SLIDE_SPACING_SCALE = {
  s1: 4,
  s2: 8,
  s3: 12,
  s4: 16,
  s5: 24,
  s6: 32,
  s7: 48,
  s8: 64,
} as const;

export const SLIDE_TYPOGRAPHY_STANDARDS = {
  measureMaxCh: 62,
  minBodyPx: 18,
  minCaptionPx: 13,
  lineHeights: {
    display: 1.16,
    heading: 1.25,
    body: 1.52,
    code: 1.45,
  },
  letterSpacings: {
    display: '-0.02em',
    heading: '-0.01em',
    body: '0em',
    code: '0em',
  },
} as const;

export const SLIDE_CORE_TOKENS: Readonly<Record<CanonicalThemeId, SlideCoreThemeTokens>> = {
  editorial: {
    id: 'editorial',
    bg: '#f7f2e6',
    surface: '#ffffff',
    surfaceElevated: '#f1ead9',
    surfaceOverlay: 'rgba(255, 255, 255, 0.96)',
    text: '#2a231a',
    muted: '#6a5d49',
    accent: '#8a2a1f',
    accentSoft: 'rgba(138, 42, 31, 0.12)',
    border: '#d8ccb0',
  },
  modern: {
    id: 'modern',
    bg: '#09090b',
    surface: '#141418',
    surfaceElevated: '#1f1f26',
    surfaceOverlay: 'rgba(9, 9, 11, 0.92)',
    text: '#fafafa',
    muted: '#a1a1aa',
    accent: '#38bdf8',
    accentSoft: 'rgba(56, 189, 248, 0.16)',
    border: '#27272a',
  },
  blueprint: {
    id: 'blueprint',
    bg: '#0a1628',
    surface: '#11223d',
    surfaceElevated: '#172e52',
    surfaceOverlay: 'rgba(10, 22, 40, 0.94)',
    text: '#f8fafc',
    muted: '#94a3b8',
    accent: '#38bdf8',
    accentSoft: 'rgba(56, 189, 248, 0.16)',
    border: 'rgba(56, 189, 248, 0.34)',
  },
  chalkboard: {
    id: 'chalkboard',
    bg: '#14261c',
    surface: '#1b3326',
    surfaceElevated: '#234231',
    surfaceOverlay: 'rgba(20, 38, 28, 0.92)',
    text: '#f7f4e9',
    muted: '#a6bfb0',
    accent: '#facc15',
    accentSoft: 'rgba(250, 204, 21, 0.16)',
    border: 'rgba(134, 239, 172, 0.28)',
  },
};

export function buildSlideThemeCssVars(themeId: CanonicalThemeId = 'editorial'): Record<string, string> {
  const t = SLIDE_CORE_TOKENS[themeId] ?? SLIDE_CORE_TOKENS.editorial;
  return {
    '--slide-bg': t.bg,
    '--slide-surface': t.surface,
    '--slide-surface-elevated': t.surfaceElevated,
    '--slide-surface-overlay': t.surfaceOverlay,
    '--slide-text': t.text,
    '--slide-muted': t.muted,
    '--slide-accent': t.accent,
    '--slide-accent-soft': t.accentSoft,
    '--slide-border': t.border,
    '--slide-measure-max': `${SLIDE_TYPOGRAPHY_STANDARDS.measureMaxCh}ch`,
    '--slide-space-1': `${SLIDE_SPACING_SCALE.s1}px`,
    '--slide-space-2': `${SLIDE_SPACING_SCALE.s2}px`,
    '--slide-space-3': `${SLIDE_SPACING_SCALE.s3}px`,
    '--slide-space-4': `${SLIDE_SPACING_SCALE.s4}px`,
    '--slide-space-5': `${SLIDE_SPACING_SCALE.s5}px`,
    '--slide-space-6': `${SLIDE_SPACING_SCALE.s6}px`,
    '--slide-space-7': `${SLIDE_SPACING_SCALE.s7}px`,
    '--slide-space-8': `${SLIDE_SPACING_SCALE.s8}px`,
  };
}
