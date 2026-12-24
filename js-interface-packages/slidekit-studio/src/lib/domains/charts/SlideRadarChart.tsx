'use client';

import React from 'react';
import {
  RadarChartView as BaseRadarChartView,
  type RadarChartViewProps as BaseRadarChartViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideRadarChartProps = Omit<BaseRadarChartViewProps, 'theme' | 'progress'> &
  SlideDomainBaseProps;

export const SlideRadarChart: React.FC<SlideRadarChartProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseRadarChartView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
