'use client';

import React from 'react';
import {
  LineChartView as BaseLineChartView,
  type LineChartViewProps as BaseLineChartViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideLineChartProps = Omit<BaseLineChartViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideLineChart: React.FC<SlideLineChartProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseLineChartView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
