'use client';

import React from 'react';
import {
  BarChartView as BaseBarChartView,
  type BarChartViewProps as BaseBarChartViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideBarChartProps = Omit<BaseBarChartViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideBarChart: React.FC<SlideBarChartProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseBarChartView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
