import React from 'react';
import {
  HistogramView as BaseHistogramView,
  type HistogramViewProps as BaseHistogramViewProps,
} from '@webdocs/domain-visuals/charts';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoHistogramProps = Omit<BaseHistogramViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoHistogram: React.FC<VideoHistogramProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseHistogramView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
