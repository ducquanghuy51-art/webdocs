'use client';

import React from 'react';
import {
  EnergyProfileView as BaseEnergyProfileView,
  type EnergyProfileViewProps as BaseEnergyProfileViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {
  useSlideDomainContext,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideEnergyProfileProps = Omit<BaseEnergyProfileViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideEnergyProfile: React.FC<SlideEnergyProfileProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BaseEnergyProfileView {...context} {...rest} />;
};
