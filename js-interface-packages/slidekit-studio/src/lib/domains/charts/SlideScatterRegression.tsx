'use client';

import React from 'react';
import {
  ScatterRegressionView as BaseScatterRegressionView,
  type ScatterRegressionViewProps as BaseScatterRegressionViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  useSlideDomainContext,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideScatterRegressionProps = Omit<BaseScatterRegressionViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideScatterRegression: React.FC<SlideScatterRegressionProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BaseScatterRegressionView {...context} {...rest} />;
};
