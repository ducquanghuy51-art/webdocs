import {interpolate} from 'remotion';

export function computeScenePlaybackProgress(
  frame: number,
  delayFrames: number,
  durationFrames: number,
): number {
  const autoProgress =
    durationFrames <= 0
      ? frame >= delayFrames
        ? 1
        : 0
      : interpolate(frame, [delayFrames, delayFrames + durationFrames], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
  return Math.max(0, Math.min(1, autoProgress));
}
