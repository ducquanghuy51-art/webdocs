import React from 'react';
import {
  DiscretePMFChartView as BaseDiscretePMFChartView,
  type DiscretePMFChartViewProps as BaseDiscretePMFChartViewProps,
} from '@webdocs/domain-visuals/charts';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoDiscretePMFChartProps = Omit<BaseDiscretePMFChartViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoDiscretePMFChart: React.FC<VideoDiscretePMFChartProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseDiscretePMFChartView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
