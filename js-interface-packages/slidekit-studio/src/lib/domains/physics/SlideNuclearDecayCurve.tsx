'use client';

import React from 'react';
import {
  NuclearDecayCurveView as BaseNuclearDecayCurveView,
  type NuclearDecayCurveViewProps as BaseNuclearDecayCurveViewProps,
} from '@webdocs/domain-visuals/physics';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideNuclearDecayCurveProps = Omit<
  BaseNuclearDecayCurveViewProps,
  'theme' | 'progress'
> &
  SlideDomainBaseProps;

export const SlideNuclearDecayCurve: React.FC<SlideNuclearDecayCurveProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseNuclearDecayCurveView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
