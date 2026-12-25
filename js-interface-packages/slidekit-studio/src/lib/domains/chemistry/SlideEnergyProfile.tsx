'use client';

import React from 'react';
import {
  EnergyProfileView as BaseEnergyProfileView,
  type EnergyProfileViewProps as BaseEnergyProfileViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideEnergyProfileProps = Omit<BaseEnergyProfileViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideEnergyProfile: React.FC<SlideEnergyProfileProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseEnergyProfileView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
