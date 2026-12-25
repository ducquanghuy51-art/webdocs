'use client';

import React from 'react';
import {
  LineChartView as BaseLineChartView,
  type LineChartViewProps as BaseLineChartViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  useSlideDomainContext,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideLineChartProps = Omit<BaseLineChartViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideLineChart: React.FC<SlideLineChartProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BaseLineChartView {...context} {...rest} />;
};
