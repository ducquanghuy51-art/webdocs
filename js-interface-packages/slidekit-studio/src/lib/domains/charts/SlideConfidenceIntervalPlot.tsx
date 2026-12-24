'use client';

import React from 'react';
import {
  ConfidenceIntervalPlotView as BaseConfidenceIntervalPlotView,
  type ConfidenceIntervalPlotViewProps as BaseConfidenceIntervalPlotViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideConfidenceIntervalPlotProps = Omit<BaseConfidenceIntervalPlotViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideConfidenceIntervalPlot: React.FC<SlideConfidenceIntervalPlotProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseConfidenceIntervalPlotView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
