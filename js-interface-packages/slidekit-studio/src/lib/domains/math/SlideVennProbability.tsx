'use client';

import React from 'react';
import {
  VennProbabilityView as BaseVennProbabilityView,
  type VennProbabilityViewProps as BaseVennProbabilityViewProps,
} from '@webdocs/domain-visuals/math';
import {
  useSlideDomainContext,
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
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BaseVennProbabilityView {...context} {...rest} />;
};
