'use client';

import React from 'react';
import {
  ProbabilityTreeView as BaseProbabilityTreeView,
  type ProbabilityTreeViewProps as BaseProbabilityTreeViewProps,
} from '@webdocs/domain-visuals/math';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideProbabilityTreeProps = Omit<BaseProbabilityTreeViewProps, 'theme' | 'progress'> &
  SlideDomainBaseProps;

export const SlideProbabilityTree: React.FC<SlideProbabilityTreeProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseProbabilityTreeView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
