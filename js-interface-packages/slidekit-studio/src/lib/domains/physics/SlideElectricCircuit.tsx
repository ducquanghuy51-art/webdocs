'use client';

import React from 'react';
import {
  ElectricCircuitView as BaseElectricCircuitView,
  type ElectricCircuitViewProps as BaseElectricCircuitViewProps,
} from '@webdocs/domain-visuals/physics';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideElectricCircuitProps = Omit<BaseElectricCircuitViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideElectricCircuit: React.FC<SlideElectricCircuitProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseElectricCircuitView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
