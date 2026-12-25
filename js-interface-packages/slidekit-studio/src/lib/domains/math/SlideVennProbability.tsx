'use client';

import React from 'react';
import {
  VennProbabilityView as BaseVennProbabilityView,
  type VennProbabilityViewProps as BaseVennProbabilityViewProps,
} from '@webdocs/domain-visuals/math';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideVennProbabilityProps = Omit<BaseVennProbabilityViewProps, 'theme' | 'progress'> &
  SlideDomainBaseProps;

export const SlideVennProbability: React.FC<SlideVennProbabilityProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseVennProbabilityView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
