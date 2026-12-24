import React from 'react';
import {
  RadarChartView as BaseRadarChartView,
  type RadarChartViewProps as BaseRadarChartViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  useResolvedVideoDomainContext,
  type VideoDomainVisualProps,
} from '../shared/theme';

export type VideoRadarChartProps = Omit<
  BaseRadarChartViewProps,
  keyof VideoDomainVisualProps
> &
  VideoDomainVisualProps;

export const VideoRadarChart: React.FC<VideoRadarChartProps> = ({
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
    <BaseRadarChartView
      {...rest}
      progress={ctx.progress}
      theme={ctx.theme}
    />
  );
};
