'use client';

import React from 'react';
import {
  RiemannSumView as BaseRiemannSumView,
  type RiemannSumViewProps as BaseRiemannSumViewProps,
} from '@webdocs/domain-visuals/math';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideRiemannSumProps = Omit<BaseRiemannSumViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideRiemannSum: React.FC<SlideRiemannSumProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseRiemannSumView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
