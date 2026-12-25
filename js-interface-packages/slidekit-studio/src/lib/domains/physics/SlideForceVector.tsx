'use client';

import React from 'react';
import {
  ForceVectorView as BaseForceVectorView,
  type ForceVectorViewProps as BaseForceVectorViewProps,
} from '@webdocs/domain-visuals/physics';
import {
  useSlideDomainContext,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideForceVectorProps = Omit<BaseForceVectorViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideForceVector: React.FC<SlideForceVectorProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BaseForceVectorView {...context} {...rest} />;
};
