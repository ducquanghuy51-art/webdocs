'use client';

import React from 'react';
import {
  HistogramView as BaseHistogramView,
  type HistogramViewProps as BaseHistogramViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideHistogramProps = Omit<BaseHistogramViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideHistogram: React.FC<SlideHistogramProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseHistogramView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
