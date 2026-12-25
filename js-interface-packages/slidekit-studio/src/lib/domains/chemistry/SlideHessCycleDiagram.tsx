'use client';

import React from 'react';
import {
  HessCycleDiagramView as BaseHessCycleDiagramView,
  type HessCycleDiagramViewProps as BaseHessCycleDiagramViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideHessCycleDiagramProps = Omit<
  BaseHessCycleDiagramViewProps,
  'theme' | 'progress'
> &
  SlideDomainBaseProps;

export const SlideHessCycleDiagram: React.FC<SlideHessCycleDiagramProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseHessCycleDiagramView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
