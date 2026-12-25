'use client';

import React from 'react';
import {
  StepDerivationBoardView as BaseStepDerivationBoardView,
  type StepDerivationBoardViewProps as BaseStepDerivationBoardViewProps,
} from '@webdocs/domain-visuals/math';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideStepDerivationBoardProps = Omit<BaseStepDerivationBoardViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideStepDerivationBoard: React.FC<SlideStepDerivationBoardProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseStepDerivationBoardView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
