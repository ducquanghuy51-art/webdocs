'use client';

import React from 'react';
import {
  RayOpticsBenchView as BaseRayOpticsBenchView,
  type RayOpticsBenchViewProps as BaseRayOpticsBenchViewProps,
} from '@webdocs/domain-visuals/physics';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideRayOpticsBenchProps = Omit<BaseRayOpticsBenchViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideRayOpticsBench: React.FC<SlideRayOpticsBenchProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseRayOpticsBenchView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
