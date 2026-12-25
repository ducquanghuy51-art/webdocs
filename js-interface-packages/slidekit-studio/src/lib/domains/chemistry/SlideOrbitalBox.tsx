'use client';

import React from 'react';
import {
  OrbitalBoxView as BaseOrbitalBoxView,
  type OrbitalBoxViewProps as BaseOrbitalBoxViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {
  useSlideDomainContext,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideOrbitalBoxProps = Omit<BaseOrbitalBoxViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideOrbitalBox: React.FC<SlideOrbitalBoxProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BaseOrbitalBoxView {...context} {...rest} />;
};
