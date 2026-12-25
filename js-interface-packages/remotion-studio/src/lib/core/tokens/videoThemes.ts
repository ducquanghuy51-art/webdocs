import {
  CANONICAL_THEME_IDS,
  DEFAULT_THEME_ID,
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
    glassBlurPx: GLASS_BLUR_PX,
    sheenColor: withAlpha(mode === 'dark' ? colors.textPrimary : colors.surface, alpha.sheen),
    glowStrength: EFFECT_STRENGTH[glow],
    grainOpacity: EFFECT_STRENGTH[grain] * GRAIN_OPACITY_AT_FULL,
    glassRimBottomRight: withAlpha(colors.scrim, alpha.rim),
    elevationShadows: {
      sm: elevation(1, 6, 0.7),
      md: elevation(2, 16, 1),
      lg: elevation(4, 26, 1.2),
      floating: elevation(7, 34, 1.4),
    },
    vignetteColor: withAlpha(colors.scrim, alpha.vignette),
  };
}

/** Theme của phương tiện `video`, thêm chuyển động và lớp sáng tối. */
function buildVideoTheme(id: CanonicalThemeId): VideoTheme {
  const theme = resolveTheme(id, 'screen', 'video');
  return {
    ...theme,
    motion: {...theme.motion, ...resolveThemeMotion(id, theme.motion.tempo)},
    effects: buildEffects(theme),
  };
}

/** Bốn theme của studio, dựng một lần từ nguồn chung. */
export const VIDEO_THEMES = Object.fromEntries(
  CANONICAL_THEME_IDS.map((id) => [id, buildVideoTheme(id)]),
) as Readonly<Record<CanonicalThemeId, VideoTheme>>;

/** Theme của component đứng ngoài `<VideoThemeProvider>`. */
export const DEFAULT_THEME: VideoTheme = VIDEO_THEMES[DEFAULT_THEME_ID];
