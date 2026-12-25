'use client';

import React from 'react';
import {
  BoxPlotView as BaseBoxPlotView,
  type BoxPlotViewProps as BaseBoxPlotViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideBoxPlotProps = Omit<BaseBoxPlotViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideBoxPlot: React.FC<SlideBoxPlotProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseBoxPlotView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
