'use client';

import React from 'react';
import {
  StepDerivationBoardView as BaseStepDerivationBoardView,
  type StepDerivationBoardViewProps as BaseStepDerivationBoardViewProps,
} from '@webdocs/domain-visuals/math';
import {
  useSlideDomainContext,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideStepDerivationBoardProps = Omit<BaseStepDerivationBoardViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideStepDerivationBoard: React.FC<SlideStepDerivationBoardProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BaseStepDerivationBoardView {...context} {...rest} />;
};
