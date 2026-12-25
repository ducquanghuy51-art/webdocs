'use client';

import React from 'react';
import {
  ForceVectorView as BaseForceVectorView,
  type ForceVectorViewProps as BaseForceVectorViewProps,
} from '@webdocs/domain-visuals/physics';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideForceVectorProps = Omit<BaseForceVectorViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideForceVector: React.FC<SlideForceVectorProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseForceVectorView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
