import type {
  CanonicalThemeId,
  HexColor,
  LayerColor,
  ThemeColors,
  ThemeFontFace,
} from '@webdocs/scene-renderer/theme';
import type {VideoThemeMotion} from '../timeline/themeMotion';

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

export type VideoThemeDensityMode = 'spacious' | 'standard' | 'dense';

export interface VideoThemeSpacing {
  s1: number;
  s2: number;
  s3: number;
  s4: number;
  s5: number;
  s6: number;
  s7: number;
  s8: number;
}

export interface VideoThemeStrokeScale {
  grid: number;
  axis: number;
  primary: number;
  emphasis: number;
}

export interface VideoThemeScaleFloors {
  minBodyPx: number;
  minCaptionPx: number;
  minSvgLabelPx: number;
}

export interface VideoThemeLineHeights {
  display: number;
  heading: number;
  body: number;
  code: number;
}

export interface VideoThemeLetterSpacings {
  display: string;
  heading: string;
  body: string;
  code: string;
}

export interface VideoThemeLayout {
  radiusSm: number;
  radiusMd: number;
  radiusLg: number;
  strokeThin: number;
  strokeBase: number;
  strokeBold: number;
  strokeCap: 'round' | 'butt';
  borderStyle: 'solid' | 'dashed';
  panelPadding: number;
  spacing: VideoThemeSpacing;
  strokeScale: VideoThemeStrokeScale;
}

/**
 * Theme mà component video đọc qua `useVideoTheme()`. Không có giá trị nào được viết ở đây:
 * mọi trường do `videoThemes.ts` tính từ `@webdocs/scene-renderer/theme`.
 */
export interface VideoTheme {
  id: CanonicalThemeId;
  mode: 'dark' | 'light';
  colors: {
    background: HexColor;
    surface: HexColor;
    surfaceElevated: HexColor;
    surfaceOverlay: LayerColor;
    surfaceCode: HexColor;
    surfaceCodeHeader: HexColor;
    border: LayerColor;
    borderSubtle: LayerColor;
    borderStrong: HexColor;
    textPrimary: HexColor;
    textSecondary: HexColor;
    textMuted: HexColor;
    textOnAccent: HexColor;
    accent: HexColor;
    accentSoft: LayerColor;
    secondary: HexColor;
    highlight: HexColor;
    highlightSoft: LayerColor;
    grid: LayerColor;
    axis: HexColor;
    halo: HexColor;
    scrim: HexColor;
    success: HexColor;
    warning: HexColor;
    danger: HexColor;
    /** Mực, nền nhạt và viền của năm sắc thái. */
    tones: ThemeColors['tones'];
    seriesPalette: HexColor[];
  };
  typography: {
    /** Phông thân bài. */
    fontFamily: string;
    /** Phông tiêu đề, luôn đi cùng `displayWeight`. */
    displayFamily: string;
    displayWeight: number;
    monoFamily: string;
    /** Mọi kiểu chữ có thật của theme; không dùng độ đậm ngoài danh sách này. */
    fontFaces: readonly ThemeFontFace[];
    titleSize: number;
    headingSize: number;
    subtitleSize: number;
    bodySize: number;
    labelSize: number;
    captionSize: number;
    figureLabelSize: number;
    codeSize: number;
    measureMaxCh: number;
    scaleFloors: VideoThemeScaleFloors;
    lineHeights: VideoThemeLineHeights;
    letterSpacings: VideoThemeLetterSpacings;
  };
  layout: VideoThemeLayout;
  motion: VideoThemeMotion;
  effects: VideoThemeEffects;
}

export interface MotionTimingProps {
  delayFrames?: number;
  durationFrames?: number;
  /** Delay in seconds (converted via active `fps` when `delayFrames` is omitted). */
  delaySec?: number;
  /** Duration in seconds (converted via active `fps` when `durationFrames` is omitted). */
  durationSec?: number;
}

/** Mật độ do từng khung bố cục chọn, nhân thêm lên khoảng cách đã tinh chỉnh của theme. */
const DENSITY_MULTIPLIERS: Readonly<Record<VideoThemeDensityMode, number>> = {
  spacious: 1.25,
  standard: 1,
  dense: 0.8,
};

/** Khoảng cách của theme, nhân mật độ của khung và tỷ lệ sân khấu. */
export function resolveSpacing(
  theme: VideoTheme,
  step: keyof VideoThemeSpacing,
  density: VideoThemeDensityMode = 'standard',
  stageScale = 1,
): number {
  return Math.round(theme.layout.spacing[step] * DENSITY_MULTIPLIERS[density] * stageScale);
}

/** Convert target DOM pixel size into SVG viewBox font size so DOM and SVG labels stay visually equal. */
export function resolveSvgFontSize(
  targetDomPx: number,
  viewBoxWidth: number,
  renderedWidth: number,
  minDomPx = 16,
): number {
  const clampedDom = Math.max(targetDomPx, minDomPx);
  const safeRendered = Math.max(1, renderedWidth);
  return Number((clampedDom * (viewBoxWidth / safeRendered)).toFixed(2));
}

/** Compute modular type scale font size from a base pixel size and step offset. */
export function resolveModularFontSize(
  basePx: number,
  step: number,
  ratio = 1.25,
): number {
  return Number((basePx * Math.pow(ratio, step)).toFixed(1));
}
