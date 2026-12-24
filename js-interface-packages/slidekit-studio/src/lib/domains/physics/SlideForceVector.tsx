'use client';

import React from 'react';
import {
  ForceVectorView as BaseForceVectorView,
  type ForceVectorViewProps as BaseForceVectorViewProps,
} from '@webdocs/domain-visuals/physics';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideForceVectorProps = Omit<BaseForceVectorViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideForceVector: React.FC<SlideForceVectorProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseForceVectorView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
