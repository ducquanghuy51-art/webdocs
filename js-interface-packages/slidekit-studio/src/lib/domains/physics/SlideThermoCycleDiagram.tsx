'use client';

import React from 'react';
import {
  ThermoCycleDiagramView as BaseThermoCycleDiagramView,
  type ThermoCycleDiagramViewProps as BaseThermoCycleDiagramViewProps,
} from '@webdocs/domain-visuals/physics';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideThermoCycleDiagramProps = Omit<BaseThermoCycleDiagramViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideThermoCycleDiagram: React.FC<SlideThermoCycleDiagramProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseThermoCycleDiagramView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
