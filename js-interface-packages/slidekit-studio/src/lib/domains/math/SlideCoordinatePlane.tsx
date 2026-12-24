'use client';

import React from 'react';
import {
  CoordinatePlaneView as BaseCoordinatePlaneView,
  type CoordinatePlaneViewProps as BaseCoordinatePlaneViewProps,
} from '@webdocs/domain-visuals/math';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideCoordinatePlaneProps = Omit<BaseCoordinatePlaneViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideCoordinatePlane: React.FC<SlideCoordinatePlaneProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseCoordinatePlaneView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
