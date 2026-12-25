'use client';

import React from 'react';
import {
  HistogramView as BaseHistogramView,
  type HistogramViewProps as BaseHistogramViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideHistogramProps = Omit<BaseHistogramViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideHistogram: React.FC<SlideHistogramProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseHistogramView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
