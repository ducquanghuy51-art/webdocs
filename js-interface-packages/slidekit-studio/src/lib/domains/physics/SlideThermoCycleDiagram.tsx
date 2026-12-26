'use client';

import React from 'react';
import {
  ThermoCycleDiagramView as BaseThermoCycleDiagramView,
  type ThermoCycleDiagramViewProps as BaseThermoCycleDiagramViewProps,
} from '@webdocs/domain-visuals/physics';
import {
  useSlideDomainContext,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideThermoCycleDiagramProps = Omit<BaseThermoCycleDiagramViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideThermoCycleDiagram: React.FC<SlideThermoCycleDiagramProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BaseThermoCycleDiagramView {...context} {...rest} />;
};
