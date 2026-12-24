import React from 'react';
import {
  ConfidenceIntervalPlotView as BaseConfidenceIntervalPlotView,
  type ConfidenceIntervalPlotViewProps as BaseConfidenceIntervalPlotViewProps,
} from '@webdocs/domain-visuals/charts';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoConfidenceIntervalPlotProps = Omit<BaseConfidenceIntervalPlotViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoConfidenceIntervalPlot: React.FC<VideoConfidenceIntervalPlotProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseConfidenceIntervalPlotView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
