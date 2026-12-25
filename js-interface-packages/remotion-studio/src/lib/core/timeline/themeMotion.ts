import type {CanonicalThemeId} from '@webdocs/scene-renderer/theme';
import type {PerceptualSpringConfig, SpringPresetName} from './motionMath';

export interface VideoThemeMotion {
  defaultDamping: number;
  defaultStiffness: number;
  /** Tỷ lệ thời gian rời cảnh so với lúc vào cảnh. */
  exitSpeedMultiplier: number;
  springs: Record<SpringPresetName, PerceptualSpringConfig>;
}

const LIVELY_MOTION: VideoThemeMotion = {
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
};

/** Trang in lật chậm, không nảy. */
const CALM_MOTION: VideoThemeMotion = {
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
};

/** Máy vẽ kỹ thuật: nhanh, dứt khoát. */
const PRECISE_MOTION: VideoThemeMotion = {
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
};

const THEME_MOTION: Readonly<Record<CanonicalThemeId, VideoThemeMotion>> = {
  editorial: CALM_MOTION,
  modern: LIVELY_MOTION,
  blueprint: PRECISE_MOTION,
  chalkboard: LIVELY_MOTION,
};

/**
 * Hằng số lò xo của từng theme. Đây là kỹ thuật chuyển động của Remotion, không phải bảng theme;
 * nhịp nhanh chậm chung lấy từ `motion.tempo` của phần tinh chỉnh video.
 */
export function resolveThemeMotion(id: CanonicalThemeId, tempo: number): VideoThemeMotion {
  const motion = THEME_MOTION[id];
  if (tempo === 1) {
    return motion;
  }
  const springs = Object.fromEntries(
    Object.entries(motion.springs).map(([name, spring]) => [
      name,
      {...spring, durationSec: spring.durationSec / tempo},
    ]),
  ) as VideoThemeMotion['springs'];
  return {...motion, springs};
}
