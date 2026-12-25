'use client';

import React from 'react';
import {
  HypothesisTestStageView as BaseHypothesisTestStageView,
  type HypothesisTestStageViewProps as BaseHypothesisTestStageViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  useSlideDomainContext,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideHypothesisTestStageProps = Omit<BaseHypothesisTestStageViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideHypothesisTestStage: React.FC<SlideHypothesisTestStageProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BaseHypothesisTestStageView {...context} {...rest} />;
};
