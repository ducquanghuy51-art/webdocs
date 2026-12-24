'use client';

import React from 'react';
import {
  StepDerivationBoardView as BaseStepDerivationBoardView,
  type StepDerivationBoardViewProps as BaseStepDerivationBoardViewProps,
} from '@webdocs/domain-visuals/math';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideStepDerivationBoardProps = Omit<BaseStepDerivationBoardViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideStepDerivationBoard: React.FC<SlideStepDerivationBoardProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseStepDerivationBoardView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
