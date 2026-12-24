'use client';

import React from 'react';
import {
  NumberLineView as BaseNumberLineView,
  type NumberLineViewProps as BaseNumberLineViewProps,
} from '@webdocs/domain-visuals/math';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideNumberLineProps = Omit<BaseNumberLineViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideNumberLine: React.FC<SlideNumberLineProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseNumberLineView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
