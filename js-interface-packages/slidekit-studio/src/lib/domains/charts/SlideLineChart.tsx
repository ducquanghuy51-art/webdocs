'use client';

import React from 'react';
import {
  LineChartView as BaseLineChartView,
  type LineChartViewProps as BaseLineChartViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideLineChartProps = Omit<BaseLineChartViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideLineChart: React.FC<SlideLineChartProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseLineChartView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
