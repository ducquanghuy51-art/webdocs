'use client';

import React from 'react';
import {
  ProbabilityTreeView as BaseProbabilityTreeView,
  type ProbabilityTreeViewProps as BaseProbabilityTreeViewProps,
} from '@webdocs/domain-visuals/math';
import {
  useSlideDomainContext,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideProbabilityTreeProps = Omit<BaseProbabilityTreeViewProps, 'theme' | 'progress'> &
  SlideDomainBaseProps;

export const SlideProbabilityTree: React.FC<SlideProbabilityTreeProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BaseProbabilityTreeView {...context} {...rest} />;
};
