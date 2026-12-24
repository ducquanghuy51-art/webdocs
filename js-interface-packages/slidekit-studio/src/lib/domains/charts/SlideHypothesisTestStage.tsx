'use client';

import React from 'react';
import {
  HypothesisTestStageView as BaseHypothesisTestStageView,
  type HypothesisTestStageViewProps as BaseHypothesisTestStageViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideHypothesisTestStageProps = Omit<BaseHypothesisTestStageViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideHypothesisTestStage: React.FC<SlideHypothesisTestStageProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseHypothesisTestStageView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
