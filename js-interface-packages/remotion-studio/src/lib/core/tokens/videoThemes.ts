import {
  CANONICAL_THEME_IDS,
  DEFAULT_THEME_ID,
  MEDIUM_TUNING_LIMITS,
  resolveTheme,
  withAlpha,
  type CanonicalThemeId,
  type EffectLevel,
  type ResolvedTheme,
} from '@webdocs/scene-renderer/theme';
import {resolveThemeMotion} from '../timeline/themeMotion';
import type {VideoTheme, VideoThemeEffects} from './tokens';

/** Mức hiệu ứng của phần tinh chỉnh đổi thành hệ số. */
const EFFECT_STRENGTH: Readonly<Record<EffectLevel, number>> = {none: 0, subtle: 0.5, restrained: 1};
const GRAIN_OPACITY_AT_FULL = 0.06;
const GLASS_BLUR_PX = 14;

/** Độ đậm của lớp tối. Nền tối cần bóng đậm hơn nhiều thì mới thấy. */
const SHADE_ALPHA = {
  dark: {contact: 0.6, ambient: 0.45, vignette: 0.42, spotlight: 0.76, rim: 0.36, sheen: 0.2},
  light: {contact: 0.08, ambient: 0.1, vignette: 0.12, spotlight: 0.54, rim: 0.12, sheen: 0.5},
} as const;

function buildEffects({colors, mode, shadow, glow, grain}: ResolvedTheme): VideoThemeEffects {
  const alpha = SHADE_ALPHA[mode];
  const strength = EFFECT_STRENGTH[shadow];
  /** Bóng hai lớp: bóng sát vật thể và bóng tỏa. */
  const elevation = (contactPx: number, ambientPx: number, spread: number) => {
    const contact = withAlpha(colors.scrim, alpha.contact * strength);
    const ambient = withAlpha(colors.scrim, alpha.ambient * spread * strength);
    return `0 ${contactPx}px ${contactPx * 3}px ${contact}, 0 ${ambientPx}px ${ambientPx * 2}px ${ambient}`;
  };

  return {
    spotlightBackdrop: withAlpha(colors.scrim, alpha.spotlight),
    spotlightRing: colors.accent,
    glassBg: colors.surfaceOverlay,
    glassBorder: colors.border,
    glassBlurPx: GLASS_BLUR_PX,
    sheenColor: withAlpha(mode === 'dark' ? colors.textPrimary : colors.surface, alpha.sheen),
    highlightMarker: colors.highlightSoft,
    highlightStroke: colors.highlight,
    glowStrength: EFFECT_STRENGTH[glow],
    grainOpacity: EFFECT_STRENGTH[grain] * GRAIN_OPACITY_AT_FULL,
    auroraPalette: [colors.accent, colors.secondary, colors.highlight],
    glassFallbackBg: colors.surface,
    glassRimTopLeft: colors.border,
    glassRimBottomRight: withAlpha(colors.scrim, alpha.rim),
    elevationShadows: {
      sm: elevation(1, 6, 0.7),
      md: elevation(2, 16, 1),
      lg: elevation(4, 26, 1.2),
      floating: elevation(7, 34, 1.4),
    },
    calloutLineColor: colors.axis,
    calloutHaloColor: colors.halo,
    vignetteColor: withAlpha(colors.scrim, alpha.vignette),
    prismColors: [colors.accent, colors.highlight],
  };
}

/** Đưa theme của phương tiện `video` về tên trường mà component Remotion đọc. */
function buildVideoTheme(id: CanonicalThemeId): VideoTheme {
  const theme = resolveTheme(id, 'screen', 'video');
  const {colors, fonts, textSizes, stroke, spacing, radius} = theme;
  const {minTextPx} = MEDIUM_TUNING_LIMITS.video;

  return {
    id,
    mode: theme.mode,
    colors: {
      background: colors.background,
      surface: colors.surface,
      surfaceElevated: colors.surfaceElevated,
      surfaceOverlay: colors.surfaceOverlay,
      surfaceCode: colors.codeBackground,
      surfaceCodeHeader: colors.surfaceElevated,
      border: colors.border,
      borderSubtle: colors.borderSubtle,
      borderStrong: colors.borderStrong,
      textPrimary: colors.textPrimary,
      textSecondary: colors.textSecondary,
      textMuted: colors.textSecondary,
      textOnAccent: colors.textOnAccent,
      accent: colors.accent,
      accentSoft: colors.accentSoft,
      secondary: colors.secondary,
      highlight: colors.highlight,
      highlightSoft: colors.highlightSoft,
      grid: colors.grid,
      axis: colors.axis,
      halo: colors.halo,
      scrim: colors.scrim,
      success: colors.tones.success.ink,
      warning: colors.tones.warning.ink,
      danger: colors.tones.danger.ink,
      tones: colors.tones,
      seriesPalette: [...colors.series],
    },
    typography: {
      fontFamily: fonts.body,
      displayFamily: fonts.display,
      displayWeight: fonts.displayWeight,
      monoFamily: fonts.mono,
      fontFaces: fonts.faces,
      titleSize: textSizes.display,
      headingSize: textSizes.title,
      subtitleSize: textSizes.subtitle,
      bodySize: textSizes.body,
      labelSize: textSizes.label,
      captionSize: textSizes.caption,
      figureLabelSize: textSizes.figureLabel,
      codeSize: textSizes.code,
      measureMaxCh: theme.measureCh,
      scaleFloors: {
        minBodyPx: minTextPx.body,
        minCaptionPx: minTextPx.caption,
        minSvgLabelPx: minTextPx.figureLabel,
      },
      lineHeights: theme.lineHeights,
      letterSpacings: theme.letterSpacing,
    },
    layout: {
      radiusSm: radius.sm,
      radiusMd: radius.md,
      radiusLg: radius.lg,
      strokeThin: stroke.axis,
      strokeBase: stroke.primary,
      strokeBold: stroke.emphasis,
      strokeCap: stroke.cap,
      borderStyle: stroke.borderStyle,
      panelPadding: spacing[24],
      spacing: {
        s1: spacing[4],
        s2: spacing[8],
        s3: spacing[12],
        s4: spacing[16],
        s5: spacing[24],
        s6: spacing[32],
        s7: spacing[48],
        s8: spacing[64],
      },
      strokeScale: {
        grid: stroke.grid,
        axis: stroke.axis,
        primary: stroke.primary,
        emphasis: stroke.emphasis,
      },
    },
    motion: resolveThemeMotion(id, theme.motion.tempo),
    effects: buildEffects(theme),
  };
}

/** Bốn theme của studio, dựng một lần từ nguồn chung. */
export const VIDEO_THEMES = Object.fromEntries(
  CANONICAL_THEME_IDS.map((id) => [id, buildVideoTheme(id)]),
) as Readonly<Record<CanonicalThemeId, VideoTheme>>;

/** Theme của component đứng ngoài `<VideoThemeProvider>`. */
export const DEFAULT_THEME: VideoTheme = VIDEO_THEMES[DEFAULT_THEME_ID];
