'use client';

import React from 'react';
import {
  EnergyLevelView as BaseEnergyLevelView,
  type EnergyLevelViewProps as BaseEnergyLevelViewProps,
} from '@webdocs/domain-visuals/physics';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideEnergyLevelProps = Omit<BaseEnergyLevelViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideEnergyLevel: React.FC<SlideEnergyLevelProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseEnergyLevelView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
