'use client';

import React from 'react';
import {
  NumberLineView as BaseNumberLineView,
  type NumberLineViewProps as BaseNumberLineViewProps,
} from '@webdocs/domain-visuals/math';
import {
  useSlideDomainContext,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideNumberLineProps = Omit<BaseNumberLineViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideNumberLine: React.FC<SlideNumberLineProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BaseNumberLineView {...context} {...rest} />;
};
