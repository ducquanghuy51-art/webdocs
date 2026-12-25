'use client';

import React from 'react';
import {
  BarChartView as BaseBarChartView,
  type BarChartViewProps as BaseBarChartViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  useSlideDomainContext,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideBarChartProps = Omit<BaseBarChartViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideBarChart: React.FC<SlideBarChartProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BaseBarChartView {...context} {...rest} />;
};
