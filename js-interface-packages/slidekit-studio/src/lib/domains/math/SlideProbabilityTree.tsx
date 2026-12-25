'use client';

import React from 'react';
import {
  ProbabilityTreeView as BaseProbabilityTreeView,
  type ProbabilityTreeViewProps as BaseProbabilityTreeViewProps,
} from '@webdocs/domain-visuals/math';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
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
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseProbabilityTreeView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
