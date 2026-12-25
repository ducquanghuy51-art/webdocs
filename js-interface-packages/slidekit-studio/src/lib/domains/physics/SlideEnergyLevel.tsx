'use client';

import React from 'react';
import {
  EnergyLevelView as BaseEnergyLevelView,
  type EnergyLevelViewProps as BaseEnergyLevelViewProps,
} from '@webdocs/domain-visuals/physics';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideEnergyLevelProps = Omit<BaseEnergyLevelViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideEnergyLevel: React.FC<SlideEnergyLevelProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseEnergyLevelView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
