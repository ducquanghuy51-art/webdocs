'use client';

import React from 'react';
import {
  OrbitalBoxView as BaseOrbitalBoxView,
  type OrbitalBoxViewProps as BaseOrbitalBoxViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideOrbitalBoxProps = Omit<BaseOrbitalBoxViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideOrbitalBox: React.FC<SlideOrbitalBoxProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseOrbitalBoxView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
