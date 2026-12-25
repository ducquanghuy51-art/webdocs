'use client';

import React from 'react';
import {
  PieDonutChartView as BasePieDonutChartView,
  type PieDonutChartViewProps as BasePieDonutChartViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlidePieDonutChartProps = Omit<BasePieDonutChartViewProps, 'theme' | 'progress'> &
  SlideDomainBaseProps;

export const SlidePieDonutChart: React.FC<SlidePieDonutChartProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BasePieDonutChartView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
