'use client';

import React from 'react';
import {
  PhaseDiagramPTView as BasePhaseDiagramPTView,
  type PhaseDiagramPTViewProps as BasePhaseDiagramPTViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlidePhaseDiagramPTProps = Omit<BasePhaseDiagramPTViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlidePhaseDiagramPT: React.FC<SlidePhaseDiagramPTProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BasePhaseDiagramPTView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
