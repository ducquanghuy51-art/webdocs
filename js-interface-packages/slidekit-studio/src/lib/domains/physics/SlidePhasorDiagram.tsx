'use client';

import React from 'react';
import {
  PhasorDiagramView as BasePhasorDiagramView,
  type PhasorDiagramViewProps as BasePhasorDiagramViewProps,
} from '@webdocs/domain-visuals/physics';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlidePhasorDiagramProps = Omit<BasePhasorDiagramViewProps, 'theme' | 'progress'> &
  SlideDomainBaseProps;

export const SlidePhasorDiagram: React.FC<SlidePhasorDiagramProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BasePhasorDiagramView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
