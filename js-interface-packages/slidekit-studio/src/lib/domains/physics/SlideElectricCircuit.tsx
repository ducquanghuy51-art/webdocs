'use client';

import React from 'react';
import {
  ElectricCircuitView as BaseElectricCircuitView,
  type ElectricCircuitViewProps as BaseElectricCircuitViewProps,
} from '@webdocs/domain-visuals/physics';
import {
  useSlideDomainContext,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideElectricCircuitProps = Omit<BaseElectricCircuitViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideElectricCircuit: React.FC<SlideElectricCircuitProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BaseElectricCircuitView {...context} {...rest} />;
};
