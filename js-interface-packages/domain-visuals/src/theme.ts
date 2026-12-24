import {
  CANONICAL_THEME_IDS,
  resolveUnifiedTheme,
  type CanonicalThemeId,
  type InterfaceMedium,
  type InterfaceThemeName,
  type ThemeId,
} from '@webdocs/scene-renderer';
import { clampProgress } from './progress.js';

export {
  CANONICAL_THEME_IDS,
  type CanonicalThemeId,
  type InterfaceMedium,
};

export {
  clampProgress,
  resolveMediumProgress,
  resolveProgressStage,
  resolveStaggeredProgress,
  type VisualProgressInput,
  type VisualProgressStage,
} from './progress.js';

export type VisualThemeInput = CanonicalThemeId | InterfaceThemeName | ThemeId;

export interface VisualSpacingScale {
  readonly s1: number;
  readonly s2: number;
  readonly s3: number;
  readonly s4: number;
  readonly s5: number;
  readonly s6: number;
  readonly s7: number;
  readonly s8: number;
}

export const UNIFIED_SPACING_SCALE: VisualSpacingScale = {
  s1: 4,
  s2: 8,
  s3: 12,
  s4: 16,
  s5: 24,
  s6: 32,
  s7: 48,
  s8: 64,
};

export interface VisualSurfaceLevels {
  readonly L0: string;
  readonly L1: string;
  readonly L2: string;
  readonly L3: string;
}

export interface VisualStrokeScale {
  readonly grid: number;
  readonly axis: number;
  readonly primary: number;
  readonly emphasis: number;
}

export const UNIFIED_STROKE_SCALE: VisualStrokeScale = {
  grid: 1.1,
  axis: 1.75,
  primary: 3,
  emphasis: 4,
};

export interface VisualScaleFloors {
  readonly minBodyPx: number;
  readonly minCaptionPx: number;
  readonly minSvgLabelPx: number;
}

export const UNIFIED_SCALE_FLOORS_BY_MEDIUM: Readonly<Record<InterfaceMedium, VisualScaleFloors>> = {
  video: { minBodyPx: 24, minCaptionPx: 18, minSvgLabelPx: 16 },
  slide: { minBodyPx: 18, minCaptionPx: 14, minSvgLabelPx: 12 },
  book: { minBodyPx: 15, minCaptionPx: 12, minSvgLabelPx: 11 },
};

export interface VisualTypographySpec {
  readonly fontSans: string;
  readonly fontMono: string;
  readonly numericVariant: 'tabular-nums';
  readonly lineHeights: {
    readonly display: number;
    readonly heading: number;
    readonly body: number;
    readonly code: number;
  };
}

export interface VisualThemeTokens {
  readonly themeId: ThemeId;
  readonly mode: 'light' | 'dark';
  readonly canvas: string;
  readonly surface: string;
  readonly grid: string;
  readonly axis: string;
  readonly ink: string;
  readonly muted: string;
  readonly primary: string;
  readonly secondary: string;
  readonly accent: string;
  readonly highlight: string;
  readonly contrastRatio: number;
  readonly passesWcagAa: boolean;
  readonly fontSans: string;
  readonly fontMono: string;
}

export interface UnifiedVisualTheme extends VisualThemeTokens {
  readonly canonicalId: CanonicalThemeId;
  readonly medium: InterfaceMedium;
  readonly surfaces: VisualSurfaceLevels;
  readonly spacing: VisualSpacingScale;
  readonly strokeScale: VisualStrokeScale;
  readonly scaleFloors: VisualScaleFloors;
  readonly typography: VisualTypographySpec;
}

export type DomainLatexMode = 'none' | 'dom-overlay' | 'svg-foreign-object';

export interface DomainVisualBaseProps {
  readonly theme?: VisualThemeInput;
  readonly medium?: InterfaceMedium;
  readonly tokens?: Partial<VisualThemeTokens>;
  /** Tiến trình hiển thị 0..1 (mặc định 1 cho Slide/Sách; nhận 0..1 từ frame ở Remotion). */
  readonly progress?: number;
  readonly width?: number;
  readonly height?: number;
  readonly title?: string;
  readonly className?: string;
  /** Optional prefix for SVG <defs>/<marker> IDs to guarantee uniqueness across multiple visuals. */
  readonly idPrefix?: string;
  /** Optional KaTeX rendering mode for scientific labels (defaults to 'none'). */
  readonly latexMode?: DomainLatexMode;
}

const CANONICAL_THEME_ALIASES: Readonly<Record<string, CanonicalThemeId>> = {
  editorial: 'editorial',
  'slidekit-editorial': 'editorial',
  'remotion-light': 'editorial',
  'book-classic': 'editorial',
  'manuscript-parchment': 'editorial',
  'ams-classic': 'editorial',
  'sgk-vietnam': 'editorial',
  modern: 'modern',
  'slidekit-kinetic': 'modern',
  'remotion-dark': 'modern',
  'book-modern': 'modern',
  'obsidian-glass': 'modern',
  'cinema-dark': 'modern',
  'swiss-editorial': 'modern',
  blueprint: 'blueprint',
  'slidekit-blueprint': 'blueprint',
  'book-notebook': 'blueprint',
  'blueprint-cad': 'blueprint',
  chalkboard: 'chalkboard',
  'slidekit-chalkboard': 'chalkboard',
  'remotion-chalkboard': 'chalkboard',
  'book-chalkboard': 'chalkboard',
  'chalkboard-atelier': 'chalkboard',
};

/**
 * Resolve any VisualThemeInput alias into one of the 4 CanonicalThemeId values.
 */
export function resolveCanonicalThemeId(theme: VisualThemeInput = 'editorial'): CanonicalThemeId {
  return CANONICAL_THEME_ALIASES[theme] ?? 'editorial';
}

interface CanonicalPaletteSpec {
  readonly mode: 'light' | 'dark';
  readonly canvas: string;
  readonly surface: string;
  readonly grid: string;
  readonly axis: string;
  readonly ink: string;
  readonly muted: string;
  readonly primary: string;
  readonly secondary: string;
  readonly accent: string;
  readonly highlight: string;
}

/**
 * 4 locked canonical palettes specified in design-003.
 */
export const CANONICAL_DESIGN_PALETTES: Readonly<Record<CanonicalThemeId, CanonicalPaletteSpec>> = {
  editorial: {
    mode: 'light',
    canvas: '#f7f2e6',
    surface: '#fcf9f2',
    grid: 'rgba(26, 22, 18, 0.12)',
    axis: '#3d352d',
    ink: '#1a1612',
    muted: '#635a4f',
    primary: '#8a2a1f',
    secondary: '#1f4f6b',
    accent: '#a6631b',
    highlight: '#c2410c',
  },
  modern: {
    mode: 'dark',
    canvas: '#09090b',
    surface: '#18181b',
    grid: 'rgba(244, 244, 245, 0.11)',
    axis: '#71717a',
    ink: '#f4f4f5',
    muted: '#a1a1aa',
    primary: '#38bdf8',
    secondary: '#a78bfa',
    accent: '#f59e0b',
    highlight: '#fb7185',
  },
  blueprint: {
    mode: 'dark',
    canvas: '#0a1628',
    surface: '#10203a',
    grid: 'rgba(56, 189, 248, 0.14)',
    axis: '#38bdf8',
    ink: '#e0f2fe',
    muted: '#7dd3fc',
    primary: '#38bdf8',
    secondary: '#34d399',
    accent: '#facc15',
    highlight: '#fb923c',
  },
  chalkboard: {
    mode: 'dark',
    canvas: '#14261c',
    surface: '#1b3326',
    grid: 'rgba(248, 250, 252, 0.12)',
    axis: '#cbd5e1',
    ink: '#f8fafc',
    muted: '#bbf7d0',
    primary: '#facc15',
    secondary: '#7dd3fc',
    accent: '#fb923c',
    highlight: '#f472b6',
  },
};

function hexToRelativeLuminance(hex: string): number {
  const clean = hex.trim().replace(/^#/, '');
  const full =
    clean.length === 3
      ? `${clean[0]}${clean[0]}${clean[1]}${clean[1]}${clean[2]}${clean[2]}`
      : clean;
  const r = parseInt(full.slice(0, 2), 16) / 255;
  const g = parseInt(full.slice(2, 4), 16) / 255;
  const b = parseInt(full.slice(4, 6), 16) / 255;
  const linear = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
}

/**
 * Compute WCAG 2.1 contrast ratio between two hex colors.
 */
export function computeHexContrastRatio(hexA: string, hexB: string): number {
  if (!hexA.startsWith('#') || !hexB.startsWith('#')) return 1;
  const l1 = hexToRelativeLuminance(hexA);
  const l2 = hexToRelativeLuminance(hexB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

export function resolveVisualTokens(
  theme: VisualThemeInput = 'editorial',
  overrides?: Partial<VisualThemeTokens>,
): VisualThemeTokens {
  const res = resolveUnifiedTheme(theme);
  const canonicalId = resolveCanonicalThemeId(theme);
  const palette = CANONICAL_DESIGN_PALETTES[canonicalId];
  const ink = overrides?.ink ?? palette.ink;
  const canvas = overrides?.canvas ?? palette.canvas;
  const contrastRatio = computeHexContrastRatio(ink, canvas);
  const base: VisualThemeTokens = {
    themeId: res.fastThemeId,
    mode: palette.mode,
    canvas: palette.canvas,
    surface: palette.surface,
    grid: palette.grid,
    axis: palette.axis,
    ink: palette.ink,
    muted: palette.muted,
    primary: palette.primary,
    secondary: palette.secondary,
    accent: palette.accent,
    highlight: palette.highlight,
    contrastRatio,
    passesWcagAa: contrastRatio >= 4.5,
    fontSans: 'Plus Jakarta Sans, system-ui, -apple-system, sans-serif',
    fontMono: 'JetBrains Mono, ui-monospace, SFMono-Regular, monospace',
  };
  return overrides ? { ...base, ...overrides, contrastRatio, passesWcagAa: contrastRatio >= 4.5 } : base;
}

/**
 * Resolve the full UnifiedVisualTheme contract (tokens, L0-L3 surfaces, spacing, strokeScale, scaleFloors, typography).
 */
export function resolveUnifiedVisualTheme(
  theme: VisualThemeInput = 'editorial',
  options?: {
    readonly medium?: InterfaceMedium;
    readonly overrides?: Partial<VisualThemeTokens>;
  },
): UnifiedVisualTheme {
  const medium = options?.medium ?? 'slide';
  const tokens = resolveVisualTokens(theme, options?.overrides);
  const canonicalId = resolveCanonicalThemeId(theme);
  const surfaces: VisualSurfaceLevels =
    tokens.mode === 'dark'
      ? {
          L0: tokens.canvas,
          L1: 'rgba(255,255,255,0.04)',
          L2: 'rgba(255,255,255,0.08)',
          L3: 'rgba(255,255,255,0.14)',
        }
      : {
          L0: tokens.canvas,
          L1: 'rgba(15,23,42,0.03)',
          L2: 'rgba(15,23,42,0.06)',
          L3: 'rgba(15,23,42,0.10)',
        };

  return {
    ...tokens,
    canonicalId,
    medium,
    surfaces,
    spacing: UNIFIED_SPACING_SCALE,
    strokeScale: UNIFIED_STROKE_SCALE,
    scaleFloors: UNIFIED_SCALE_FLOORS_BY_MEDIUM[medium],
    typography: {
      fontSans: tokens.fontSans,
      fontMono: tokens.fontMono,
      numericVariant: 'tabular-nums',
      lineHeights: {
        display: 1.15,
        heading: 1.25,
        body: 1.54,
        code: 1.45,
      },
    },
  };
}

/**
 * Convert target DOM pixel size into SVG viewBox font size so DOM and SVG labels stay visually equal.
 */
export function resolveUnifiedSvgFontSize(
  targetDomPx: number,
  viewBoxWidth: number,
  renderedWidth: number,
  minDomPx = 16,
): number {
  const clampedDom = Math.max(targetDomPx, minDomPx);
  const safeRendered = Math.max(1, renderedWidth);
  return Number((clampedDom * (viewBoxWidth / safeRendered)).toFixed(2));
}

/**
 * Normalize Vietnamese and scientific text to Unicode NFC form.
 */
export function normalizeVisualText(text: string): string {
  return text.normalize('NFC');
}
