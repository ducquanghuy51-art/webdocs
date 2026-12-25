'use client';

import React from 'react';
import {
  PhaseDiagramPTView as BasePhaseDiagramPTView,
  type PhaseDiagramPTViewProps as BasePhaseDiagramPTViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {
  useSlideDomainContext,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlidePhaseDiagramPTProps = Omit<BasePhaseDiagramPTViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlidePhaseDiagramPT: React.FC<SlidePhaseDiagramPTProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BasePhaseDiagramPTView {...context} {...rest} />;
};
