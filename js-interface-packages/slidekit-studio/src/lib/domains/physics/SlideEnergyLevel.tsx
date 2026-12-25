'use client';

import React from 'react';
import {
  EnergyLevelView as BaseEnergyLevelView,
  type EnergyLevelViewProps as BaseEnergyLevelViewProps,
} from '@webdocs/domain-visuals/physics';
import {
  useSlideDomainContext,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideEnergyLevelProps = Omit<BaseEnergyLevelViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideEnergyLevel: React.FC<SlideEnergyLevelProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BaseEnergyLevelView {...context} {...rest} />;
};
