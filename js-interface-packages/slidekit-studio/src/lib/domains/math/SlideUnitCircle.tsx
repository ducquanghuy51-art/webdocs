'use client';

import React from 'react';
import {
  UnitCircleView as BaseUnitCircleView,
  type UnitCircleViewProps as BaseUnitCircleViewProps,
} from '@webdocs/domain-visuals/math';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideUnitCircleProps = Omit<BaseUnitCircleViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideUnitCircle: React.FC<SlideUnitCircleProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseUnitCircleView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
