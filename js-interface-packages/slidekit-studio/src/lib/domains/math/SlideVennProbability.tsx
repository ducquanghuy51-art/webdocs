'use client';

import React from 'react';
import {
  VennProbabilityView as BaseVennProbabilityView,
  type VennProbabilityViewProps as BaseVennProbabilityViewProps,
} from '@webdocs/domain-visuals/math';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideVennProbabilityProps = Omit<BaseVennProbabilityViewProps, 'theme' | 'progress'> &
  SlideDomainBaseProps;

export const SlideVennProbability: React.FC<SlideVennProbabilityProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseVennProbabilityView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
