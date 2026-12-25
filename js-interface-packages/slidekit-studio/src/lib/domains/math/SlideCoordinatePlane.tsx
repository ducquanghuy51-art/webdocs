'use client';

import React from 'react';
import {
  CoordinatePlaneView as BaseCoordinatePlaneView,
  type CoordinatePlaneViewProps as BaseCoordinatePlaneViewProps,
} from '@webdocs/domain-visuals/math';
import {
  useSlideDomainContext,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideCoordinatePlaneProps = Omit<BaseCoordinatePlaneViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideCoordinatePlane: React.FC<SlideCoordinatePlaneProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BaseCoordinatePlaneView {...context} {...rest} />;
};
