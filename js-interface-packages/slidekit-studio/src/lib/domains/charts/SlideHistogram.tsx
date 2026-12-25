'use client';

import React from 'react';
import {
  HistogramView as BaseHistogramView,
  type HistogramViewProps as BaseHistogramViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  useSlideDomainContext,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideHistogramProps = Omit<BaseHistogramViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideHistogram: React.FC<SlideHistogramProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BaseHistogramView {...context} {...rest} />;
};
