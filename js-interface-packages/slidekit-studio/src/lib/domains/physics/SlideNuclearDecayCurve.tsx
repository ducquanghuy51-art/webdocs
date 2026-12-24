'use client';

import React from 'react';
import {
  NuclearDecayCurveView as BaseNuclearDecayCurveView,
  type NuclearDecayCurveViewProps as BaseNuclearDecayCurveViewProps,
} from '@webdocs/domain-visuals/physics';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideNuclearDecayCurveProps = Omit<
  BaseNuclearDecayCurveViewProps,
  'theme' | 'progress'
> &
  SlideDomainBaseProps;

export const SlideNuclearDecayCurve: React.FC<SlideNuclearDecayCurveProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseNuclearDecayCurveView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
