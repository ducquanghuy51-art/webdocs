'use client';

import React from 'react';
import {
  RayOpticsBenchView as BaseRayOpticsBenchView,
  type RayOpticsBenchViewProps as BaseRayOpticsBenchViewProps,
} from '@webdocs/domain-visuals/physics';
import {
  useSlideDomainContext,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideRayOpticsBenchProps = Omit<BaseRayOpticsBenchViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideRayOpticsBench: React.FC<SlideRayOpticsBenchProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BaseRayOpticsBenchView {...context} {...rest} />;
};
