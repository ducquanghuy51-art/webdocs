'use client';

import React from 'react';
import {
  VectorField2DView as BaseVectorField2DView,
  type VectorField2DViewProps as BaseVectorField2DViewProps,
} from '@webdocs/domain-visuals/math';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideVectorField2DProps = Omit<BaseVectorField2DViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideVectorField2D: React.FC<SlideVectorField2DProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseVectorField2DView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
