'use client';

import React from 'react';
import {
  HessCycleDiagramView as BaseHessCycleDiagramView,
  type HessCycleDiagramViewProps as BaseHessCycleDiagramViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {
  useSlideDomainContext,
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
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BaseHessCycleDiagramView {...context} {...rest} />;
};
