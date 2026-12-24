import React from 'react';
import {
  BarChartView as BaseBarChartView,
  type BarChartViewProps as BaseBarChartViewProps,
} from '@webdocs/domain-visuals/charts';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoBarChartProps = Omit<BaseBarChartViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoBarChart: React.FC<VideoBarChartProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseBarChartView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
