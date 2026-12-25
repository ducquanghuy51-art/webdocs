'use client';

import React from 'react';
import {
  PieDonutChartView as BasePieDonutChartView,
  type PieDonutChartViewProps as BasePieDonutChartViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  useSlideDomainContext,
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
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BasePieDonutChartView {...context} {...rest} />;
};
