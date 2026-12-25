'use client';

import React from 'react';
import {
  PhasorDiagramView as BasePhasorDiagramView,
  type PhasorDiagramViewProps as BasePhasorDiagramViewProps,
} from '@webdocs/domain-visuals/physics';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlidePhasorDiagramProps = Omit<BasePhasorDiagramViewProps, 'theme' | 'progress'> &
  SlideDomainBaseProps;

export const SlidePhasorDiagram: React.FC<SlidePhasorDiagramProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BasePhasorDiagramView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
