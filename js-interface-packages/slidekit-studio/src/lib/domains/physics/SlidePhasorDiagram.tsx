'use client';

import React from 'react';
import {
  PhasorDiagramView as BasePhasorDiagramView,
  type PhasorDiagramViewProps as BasePhasorDiagramViewProps,
} from '@webdocs/domain-visuals/physics';
import {
  useSlideDomainContext,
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
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BasePhasorDiagramView {...context} {...rest} />;
};
