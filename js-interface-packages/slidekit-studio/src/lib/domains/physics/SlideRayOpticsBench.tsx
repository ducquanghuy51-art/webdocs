'use client';

import React from 'react';
import {
  RayOpticsBenchView as BaseRayOpticsBenchView,
  type RayOpticsBenchViewProps as BaseRayOpticsBenchViewProps,
} from '@webdocs/domain-visuals/physics';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideRayOpticsBenchProps = Omit<BaseRayOpticsBenchViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideRayOpticsBench: React.FC<SlideRayOpticsBenchProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseRayOpticsBenchView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
