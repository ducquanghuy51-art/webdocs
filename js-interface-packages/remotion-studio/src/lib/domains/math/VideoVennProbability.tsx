import React from 'react';
import {
  VennProbabilityView as BaseVennProbabilityView,
  type VennProbabilityViewProps as BaseVennProbabilityViewProps,
} from '@webdocs/domain-visuals/math';
import {
  useResolvedVideoDomainContext,
  type VideoDomainVisualProps,
} from '../shared/theme';

export type VideoVennProbabilityProps = Omit<
  BaseVennProbabilityViewProps,
  keyof VideoDomainVisualProps
> &
  VideoDomainVisualProps;

export const VideoVennProbability: React.FC<VideoVennProbabilityProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({
    startFrame,
    durationFrames,
    progress,
    theme,
  });
  return (
    <BaseVennProbabilityView
      {...rest}
      progress={ctx.progress}
      theme={ctx.theme}
    />
  );
};
