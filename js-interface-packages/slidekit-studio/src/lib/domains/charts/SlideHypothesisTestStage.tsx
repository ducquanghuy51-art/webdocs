'use client';

import React from 'react';
import {
  HypothesisTestStageView as BaseHypothesisTestStageView,
  type HypothesisTestStageViewProps as BaseHypothesisTestStageViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideHypothesisTestStageProps = Omit<BaseHypothesisTestStageViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideHypothesisTestStage: React.FC<SlideHypothesisTestStageProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseHypothesisTestStageView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
