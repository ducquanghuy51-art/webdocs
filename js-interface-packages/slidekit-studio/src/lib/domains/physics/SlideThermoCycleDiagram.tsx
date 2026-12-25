'use client';

import React from 'react';
import {
  ThermoCycleDiagramView as BaseThermoCycleDiagramView,
  type ThermoCycleDiagramViewProps as BaseThermoCycleDiagramViewProps,
} from '@webdocs/domain-visuals/physics';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideThermoCycleDiagramProps = Omit<BaseThermoCycleDiagramViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideThermoCycleDiagram: React.FC<SlideThermoCycleDiagramProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseThermoCycleDiagramView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
