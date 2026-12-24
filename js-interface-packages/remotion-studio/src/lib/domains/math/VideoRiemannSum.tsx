import React from 'react';
import {
  RiemannSumView as BaseRiemannSumView,
  type RiemannSumViewProps as BaseRiemannSumViewProps,
} from '@webdocs/domain-visuals/math';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoRiemannSumProps = Omit<BaseRiemannSumViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoRiemannSum: React.FC<VideoRiemannSumProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseRiemannSumView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
