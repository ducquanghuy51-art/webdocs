'use client';

import React from 'react';
import {
  HessCycleDiagramView as BaseHessCycleDiagramView,
  type HessCycleDiagramViewProps as BaseHessCycleDiagramViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideHessCycleDiagramProps = Omit<
  BaseHessCycleDiagramViewProps,
  'theme' | 'progress'
> &
  SlideDomainBaseProps;

export const SlideHessCycleDiagram: React.FC<SlideHessCycleDiagramProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseHessCycleDiagramView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
