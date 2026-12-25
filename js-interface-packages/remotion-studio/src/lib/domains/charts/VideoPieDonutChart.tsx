import React from 'react';
import {
  PieDonutChartView as BasePieDonutChartView,
  type PieDonutChartViewProps as BasePieDonutChartViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  useResolvedVideoDomainContext,
  type VideoDomainVisualProps,
} from '../shared/theme';

export type VideoPieDonutChartProps = Omit<
  BasePieDonutChartViewProps,
  keyof VideoDomainVisualProps
> &
  VideoDomainVisualProps;

export const VideoPieDonutChart: React.FC<VideoPieDonutChartProps> = ({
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
    <BasePieDonutChartView
      {...rest}
      progress={ctx.progress}
      theme={ctx.theme}
    />
  );
};
