'use client';

import React from 'react';
import {
  ElectricCircuitView as BaseElectricCircuitView,
  type ElectricCircuitViewProps as BaseElectricCircuitViewProps,
} from '@webdocs/domain-visuals/physics';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideElectricCircuitProps = Omit<BaseElectricCircuitViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideElectricCircuit: React.FC<SlideElectricCircuitProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseElectricCircuitView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
