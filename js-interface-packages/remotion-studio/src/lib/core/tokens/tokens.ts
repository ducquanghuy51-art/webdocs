import {MEDIUM_TUNING_LIMITS, type ResolvedTheme, type SpacingStep} from '@webdocs/scene-renderer/theme';
import type {VideoThemeMotion} from '../timeline/themeMotion';

/** Cỡ chữ nhỏ nhất còn đọc được trong video, đơn vị px. */
export const MIN_TEXT_PX = MEDIUM_TUNING_LIMITS.video.minTextPx;

export interface VideoThemeElevationShadows {
  sm: string;
  md: string;
  lg: string;
  floating: string;
}

/** Lớp sáng tối riêng của video, tính từ vai trò màu và mức hiệu ứng của theme. */
export interface VideoThemeEffects {
  /** Màn tối quanh vùng đang rọi sáng. */
  spotlightBackdrop: string;
  /** Vệt sáng quét qua bề mặt. */
  sheenColor: string;
  glassBlurPx: number;
  /** Mép khuất sáng của mặt kính, phía dưới bên phải. */
  glassRimBottomRight: string;
  /** Hệ số phát sáng, 0 là tắt. */
  glowStrength: number;
  grainOpacity: number;
  /** Bóng sát vật thể kèm bóng tỏa, theo bốn độ cao. */
  elevationShadows: VideoThemeElevationShadows;
  /** Màu tối ở rìa khung hình. */
  vignetteColor: string;
}

export type VideoThemeDensityMode = 'spacious' | 'standard' | 'dense';

/**
 * Theme mà component video đọc qua `useVideoTheme()`: theme của nguồn chung, giữ nguyên tên vai trò
 * và nhóm số đo, thêm hằng số lò xo và lớp sáng tối mà chỉ video cần.
 */
export interface VideoTheme extends ResolvedTheme {
  readonly motion: ResolvedTheme['motion'] & VideoThemeMotion;
  readonly effects: VideoThemeEffects;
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
  step: SpacingStep,
  density: VideoThemeDensityMode = 'standard',
  stageScale = 1,
): number {
  return Math.round(theme.spacing[step] * DENSITY_MULTIPLIERS[density] * stageScale);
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
