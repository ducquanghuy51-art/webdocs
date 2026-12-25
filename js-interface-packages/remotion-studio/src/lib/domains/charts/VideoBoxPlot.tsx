import React from 'react';
import {
  BoxPlotView as BaseBoxPlotView,
  type BoxPlotViewProps as BaseBoxPlotViewProps,
} from '@webdocs/domain-visuals/charts';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoBoxPlotProps = Omit<BaseBoxPlotViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoBoxPlot: React.FC<VideoBoxPlotProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseBoxPlotView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
