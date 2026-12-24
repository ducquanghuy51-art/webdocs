import React from 'react';
import {
  LineChartView as BaseLineChartView,
  type LineChartViewProps as BaseLineChartViewProps,
} from '@webdocs/domain-visuals/charts';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoLineChartProps = Omit<BaseLineChartViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoLineChart: React.FC<VideoLineChartProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseLineChartView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
