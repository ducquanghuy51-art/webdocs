'use client';

import React from 'react';
import {
  CoordinatePlaneView as BaseCoordinatePlaneView,
  type CoordinatePlaneViewProps as BaseCoordinatePlaneViewProps,
} from '@webdocs/domain-visuals/math';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideCoordinatePlaneProps = Omit<BaseCoordinatePlaneViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideCoordinatePlane: React.FC<SlideCoordinatePlaneProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseCoordinatePlaneView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
