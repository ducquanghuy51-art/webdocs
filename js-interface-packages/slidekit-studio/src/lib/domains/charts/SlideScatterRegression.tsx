'use client';

import React from 'react';
import {
  ScatterRegressionView as BaseScatterRegressionView,
  type ScatterRegressionViewProps as BaseScatterRegressionViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideScatterRegressionProps = Omit<BaseScatterRegressionViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideScatterRegression: React.FC<SlideScatterRegressionProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseScatterRegressionView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
