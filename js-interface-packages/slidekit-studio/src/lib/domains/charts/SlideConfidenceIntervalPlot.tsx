'use client';

import React from 'react';
import {
  ConfidenceIntervalPlotView as BaseConfidenceIntervalPlotView,
  type ConfidenceIntervalPlotViewProps as BaseConfidenceIntervalPlotViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideConfidenceIntervalPlotProps = Omit<BaseConfidenceIntervalPlotViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideConfidenceIntervalPlot: React.FC<SlideConfidenceIntervalPlotProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseConfidenceIntervalPlotView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
