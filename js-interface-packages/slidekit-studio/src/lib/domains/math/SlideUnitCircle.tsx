'use client';

import React from 'react';
import {
  UnitCircleView as BaseUnitCircleView,
  type UnitCircleViewProps as BaseUnitCircleViewProps,
} from '@webdocs/domain-visuals/math';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideUnitCircleProps = Omit<BaseUnitCircleViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideUnitCircle: React.FC<SlideUnitCircleProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseUnitCircleView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
