import {createContext, useContext} from 'react';
import type {SpacingStep} from '@webdocs/scene-renderer/theme';
import {
  resolveSpacing,
  useRenderCapabilities,
  useVideoTheme,
  type VideoTheme,
  type VideoThemeDensityMode,
} from '@lib/core';
import {
  computeStageType,
  type StageContextValue,
  type StageSafeInsets,
  type StageType,
} from '../math/layoutMath';

/** Tham số theo khung hình mà mọi layout video cùng nhận. */
export interface LayoutFrameProps {
  /** Nhân thêm lên khoảng cách của theme khi cảnh thưa hoặc dày nội dung. */
  density?: VideoThemeDensityMode;
  /** Lề ngoài tính bằng px, cộng vào vùng an toàn. Mặc định theo thang của theme. */
  padding?: number;
  /** Tránh vùng bị giao diện mạng xã hội che. Mặc định bật khi sân khấu có vùng an toàn. */
  respectSafeArea?: boolean;
  delayFrames?: number;
  durationFrames?: number;
  /** Tắt chuyển động vào. */
  animate?: boolean;
}

export interface LayoutFrame {
  theme: VideoTheme;
  stage: StageContextValue;
  /** Một đơn vị px ở khổ 1080. */
  unit: number;
  type: StageType;
  /** Một bậc của thang khoảng cách, đã nhân mật độ và cỡ sân khấu. */
  space: (step: SpacingStep) => number;
  /** Lề trong đã gồm vùng an toàn. */
  insets: StageSafeInsets;
  /** Có chạy chuyển động vào hay không, sau khi xét yêu cầu giảm chuyển động. */
  moving: boolean;
}

/** `VideoFrame` đã chừa lề, nên layout đặt bên trong không chừa thêm lần nữa. */
export const LayoutNestingContext = createContext(false);

/** Kích thước, khoảng cách và lề mà năm layout cùng dùng. */
export function useLayoutFrame(
  stage: StageContextValue,
  {density = 'standard', padding, respectSafeArea, animate = true}: LayoutFrameProps,
): LayoutFrame {
  const theme = useVideoTheme();
  const {reducedMotion} = useRenderCapabilities();
  const nested = useContext(LayoutNestingContext);
  const type = computeStageType(stage.width, stage.height, theme.textSizes);
  const space = (step: SpacingStep) => resolveSpacing(theme, step, density, type.unit);
  const margin = padding ?? (nested ? 0 : space(stage.isPortrait ? 32 : 64));
  const safe =
    respectSafeArea ?? (!nested && stage.safeArea !== 'none')
      ? stage.safeInsets
      : {top: 0, right: 0, bottom: 0, left: 0};
  return {
    theme,
    stage,
    unit: type.unit,
    type,
    space,
    insets: {
      top: safe.top + margin,
      right: safe.right + margin,
      bottom: safe.bottom + margin,
      left: safe.left + margin,
    },
    moving: animate && !reducedMotion,
  };
}

/** Lề của `useLayoutFrame` viết thành CSS. */
export function insetPadding(insets: StageSafeInsets) {
  return {
    paddingTop: insets.top,
    paddingRight: insets.right,
    paddingBottom: insets.bottom,
    paddingLeft: insets.left,
  };
}
