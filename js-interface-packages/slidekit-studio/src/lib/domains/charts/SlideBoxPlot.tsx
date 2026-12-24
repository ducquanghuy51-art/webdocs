'use client';

import React from 'react';
import {
  BoxPlotView as BaseBoxPlotView,
  type BoxPlotViewProps as BaseBoxPlotViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideBoxPlotProps = Omit<BaseBoxPlotViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideBoxPlot: React.FC<SlideBoxPlotProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseBoxPlotView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
