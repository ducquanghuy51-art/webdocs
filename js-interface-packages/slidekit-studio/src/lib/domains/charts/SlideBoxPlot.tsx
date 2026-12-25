'use client';

import React from 'react';
import {
  BoxPlotView as BaseBoxPlotView,
  type BoxPlotViewProps as BaseBoxPlotViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  useSlideDomainContext,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideBoxPlotProps = Omit<BaseBoxPlotViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideBoxPlot: React.FC<SlideBoxPlotProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BaseBoxPlotView {...context} {...rest} />;
};
