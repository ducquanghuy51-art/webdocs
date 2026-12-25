import type {SpacingStep} from '@webdocs/scene-renderer/theme';
import {MIN_HOLD_FRAMES} from '@webdocs/domain-visuals/contracts';
import {
  applyEasing,
  resolveSpacing,
  useRenderCapabilities,
  useSafeFrame,
  useSafeVideoConfig,
  useVideoTheme,
  type VideoTheme,
  type VideoThemeDensityMode,
} from '@lib/core';
import {computeStageType, type StageType} from '../../../layouts/math/layoutMath';
import {useStageContext, type StageContextValue} from '../../stage/shell/VideoStageLayout';

export interface TemplateTiming {
  delayFrames: number;
  /** Số khung hình dựng cảnh khi có đủ thời gian. */
  enterFrames: number;
  /** Số khung hình giữ yên ở cuối. */
  holdFrames: number;
  durationInFrames: number;
}

/**
 * Hệ số co nhịp dựng cảnh. Cảnh ngắn hơn cần thiết thì mọi nhịp nhanh lên cùng một tỷ lệ,
 * để hình cuối vẫn được giữ đủ lâu; cảnh dài hơn thì nhịp giữ nguyên.
 */
export function resolvePace({
  delayFrames,
  enterFrames,
  holdFrames,
  durationInFrames,
}: TemplateTiming): number {
  const room = durationInFrames - delayFrames - Math.max(MIN_HOLD_FRAMES, holdFrames);
  return Math.max(0, Math.min(1, room / Math.max(1, enterFrames)));
}

export interface TemplateScene {
  theme: VideoTheme;
  stage: StageContextValue;
  type: StageType;
  unit: number;
  /** Một bậc của thang khoảng cách, đã nhân mật độ và cỡ sân khấu. */
  space: (step: SpacingStep) => number;
  /** Tiến độ 0 đến 1 của một nhịp bắt đầu ở khung `start`, tính từ lúc cảnh vào. */
  progress: (start: number, frames?: number) => number;
  /** Nhịp quy ra khung hình thật, cho các khối tự nhận `delayFrames` và `durationFrames`. */
  timing: (start: number, frames: number) => {delayFrames: number; durationFrames: number};
  /** Phần đã chạy của cả cảnh, từ 0 đến 1. */
  elapsed: number;
}

export function useTemplateScene(
  timing: Omit<TemplateTiming, 'durationInFrames'>,
  density: VideoThemeDensityMode,
): TemplateScene {
  const theme = useVideoTheme();
  const stage = useStageContext();
  const frame = useSafeFrame();
  const {durationInFrames} = useSafeVideoConfig();
  const {reducedMotion} = useRenderCapabilities();
  // Khổ vuông và khổ dọc không đủ chỗ cho khoảng cách rộng.
  const spacing = density === 'spacious' && !stage.isLandscape ? 'standard' : density;
  const type = computeStageType(stage.width, stage.height, theme.textSizes);
  const pace = resolvePace({...timing, durationInFrames});
  const local = frame - timing.delayFrames;
  return {
    theme,
    stage,
    type,
    unit: type.unit,
    space: (step) => resolveSpacing(theme, step, spacing, type.unit),
    progress: (start, frames = 16) => {
      if (reducedMotion) return 1;
      const length = Math.max(1, frames * pace);
      const linear = Math.max(0, Math.min(1, (local - start * pace) / length));
      return applyEasing(linear, 'easeOutCubic');
    },
    timing: (start, frames) => ({
      delayFrames: timing.delayFrames + start * pace,
      durationFrames: Math.max(1, frames * pace),
    }),
    elapsed: Math.max(0, Math.min(1, (frame + 1) / Math.max(1, durationInFrames))),
  };
}

/** Hiện dần và nhích lên nửa dòng chữ. */
export function risingStyle(progress: number, distance: number): React.CSSProperties {
  return progress >= 1
    ? {}
    : {opacity: progress, transform: `translateY(${((1 - progress) * distance).toFixed(2)}px)`};
}

/** Áp dụng `maxItems`: các mục được hiện và số mục còn lại. */
export function limitItems<T>(
  items: readonly T[],
  maxItems: number = items.length,
): {shown: readonly T[]; hidden: number} {
  const shown = items.slice(0, Math.max(1, maxItems));
  return {shown, hidden: items.length - shown.length};
}
