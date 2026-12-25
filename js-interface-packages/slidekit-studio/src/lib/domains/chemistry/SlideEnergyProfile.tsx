'use client';

import React from 'react';
import {
  EnergyProfileView as BaseEnergyProfileView,
  type EnergyProfileViewProps as BaseEnergyProfileViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideEnergyProfileProps = Omit<BaseEnergyProfileViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideEnergyProfile: React.FC<SlideEnergyProfileProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseEnergyProfileView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
