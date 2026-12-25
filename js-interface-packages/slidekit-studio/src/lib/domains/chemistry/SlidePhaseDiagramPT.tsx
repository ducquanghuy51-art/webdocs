'use client';

import React from 'react';
import {
  PhaseDiagramPTView as BasePhaseDiagramPTView,
  type PhaseDiagramPTViewProps as BasePhaseDiagramPTViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlidePhaseDiagramPTProps = Omit<BasePhaseDiagramPTViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlidePhaseDiagramPT: React.FC<SlidePhaseDiagramPTProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BasePhaseDiagramPTView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
