'use client';

import React from 'react';
import {
  ScatterRegressionView as BaseScatterRegressionView,
  type ScatterRegressionViewProps as BaseScatterRegressionViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideScatterRegressionProps = Omit<BaseScatterRegressionViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideScatterRegression: React.FC<SlideScatterRegressionProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseScatterRegressionView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
