'use client';

import React from 'react';
import {
  PieDonutChartView as BasePieDonutChartView,
  type PieDonutChartViewProps as BasePieDonutChartViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlidePieDonutChartProps = Omit<BasePieDonutChartViewProps, 'theme' | 'progress'> &
  SlideDomainBaseProps;

export const SlidePieDonutChart: React.FC<SlidePieDonutChartProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BasePieDonutChartView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
