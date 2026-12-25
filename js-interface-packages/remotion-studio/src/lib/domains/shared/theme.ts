import {interpolate} from 'remotion';
import {useSafeFrame, useVideoTheme} from '@lib/core';
import {resolveMediumProgress, type VisualThemeInput} from '@webdocs/domain-visuals/theme';

export interface VideoDomainVisualProps {
  readonly startFrame?: number;
  readonly durationFrames?: number;
  readonly beatDelayFrames?: number;
  readonly progress?: number;
  readonly theme?: VisualThemeInput;
}

export type RemotionDomainVisualProps = VideoDomainVisualProps;

/**
 * Compute deterministic 0..1 animation progress from useSafeFrame().
 */
export function useDomainVisualProgress(startFrame = 0, durationFrames = 24): number {
  const frame = useSafeFrame();
  return interpolate(frame, [startFrame, startFrame + Math.max(1, durationFrames)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
}

export function useResolvedVideoDomainContext(props: VideoDomainVisualProps): {
  progress: number;
  theme: VisualThemeInput;
  medium: 'video';
  latexMode: 'svg-foreign-object';
} {
  const frame = useSafeFrame();
  const videoTheme = useVideoTheme();
  const progress = resolveMediumProgress({
    medium: 'video',
    progress: props.progress,
    frame,
    startFrame: (props.startFrame ?? 0) + (props.beatDelayFrames ?? 0),
    durationFrames: props.durationFrames ?? 24,
  });
  return {progress, theme: props.theme ?? videoTheme.id, medium: 'video', latexMode: 'svg-foreign-object'};
}
