'use client';

import React from 'react';
import {
  BarChartView as BaseBarChartView,
  type BarChartViewProps as BaseBarChartViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideBarChartProps = Omit<BaseBarChartViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideBarChart: React.FC<SlideBarChartProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseBarChartView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
