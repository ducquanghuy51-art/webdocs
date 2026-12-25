'use client';

import React from 'react';
import {
  RadarChartView as BaseRadarChartView,
  type RadarChartViewProps as BaseRadarChartViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideRadarChartProps = Omit<BaseRadarChartViewProps, 'theme' | 'progress'> &
  SlideDomainBaseProps;

export const SlideRadarChart: React.FC<SlideRadarChartProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseRadarChartView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
