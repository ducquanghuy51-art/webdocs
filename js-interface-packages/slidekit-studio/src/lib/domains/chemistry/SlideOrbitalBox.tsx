'use client';

import React from 'react';
import {
  OrbitalBoxView as BaseOrbitalBoxView,
  type OrbitalBoxViewProps as BaseOrbitalBoxViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideOrbitalBoxProps = Omit<BaseOrbitalBoxViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideOrbitalBox: React.FC<SlideOrbitalBoxProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseOrbitalBoxView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
