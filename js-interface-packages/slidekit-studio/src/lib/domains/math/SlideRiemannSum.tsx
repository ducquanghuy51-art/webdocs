'use client';

import React from 'react';
import {
  RiemannSumView as BaseRiemannSumView,
  type RiemannSumViewProps as BaseRiemannSumViewProps,
} from '@webdocs/domain-visuals/math';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideRiemannSumProps = Omit<BaseRiemannSumViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideRiemannSum: React.FC<SlideRiemannSumProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseRiemannSumView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
