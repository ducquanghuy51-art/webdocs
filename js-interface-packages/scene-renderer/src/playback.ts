import type { SceneIR, ScenePlaybackState } from './types.js';

function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 1;
  return Math.max(0, Math.min(1, value));
}

/**
 * Cắt các layer của SceneIR theo bước rời rạc (0-based stepIndex).
 * Nếu `stepIndex` là undefined, giữ nguyên toàn bộ các layer.
 */
export function sliceSceneByStep(scene: SceneIR, stepIndex?: number): SceneIR {
  if (typeof stepIndex !== 'number' || !Number.isFinite(stepIndex)) {
    return scene;
  }
  const visibleCount = Math.max(0, Math.min(scene.layers.length, Math.floor(stepIndex) + 1));
  return {
    ...scene,
    layers: scene.layers.slice(0, visibleCount),
  };
}

export interface PrimitiveRevealState {
  visible: boolean;
  opacity: number;
  pathProgress: number;
}

/**
 * Tính trạng thái hiện/vẽ nét deterministic cho primitive thứ `index` trong tổng `total`
 * dựa trên `progress` (0..1) — dùng chung cho useSafeFrame() và motion.
 */
export function computePrimitiveReveal(
  index: number,
  total: number,
  progress?: number,
): PrimitiveRevealState {
  if (typeof progress !== 'number' || !Number.isFinite(progress) || progress >= 1) {
    return { visible: true, opacity: 1, pathProgress: 1 };
  }
  if (progress <= 0 || total <= 0) {
    return { visible: false, opacity: 0, pathProgress: 0 };
  }

  const count = Math.max(1, total);
  const windowSize = 1 / count;
  const start = Math.max(0, Math.min(count - 1, index)) * windowSize;
  const local = clamp01((progress - start) / windowSize);

  return {
    visible: local > 0,
    opacity: local,
    pathProgress: local,
  };
}

export function resolveScenePlayback(
  scene: SceneIR,
  playback?: ScenePlaybackState,
): {
  scopedScene: SceneIR;
  clampedProgress: number;
} {
  const scopedScene = sliceSceneByStep(scene, playback?.stepIndex);
  const clampedProgress =
    typeof playback?.progress === 'number' ? clamp01(playback.progress) : 1;
  return { scopedScene, clampedProgress };
}
