'use client';

import React from 'react';
import {
  CodeDiffView as BaseCodeDiffView,
  type CodeDiffViewProps as BaseCodeDiffViewProps,
} from '@webdocs/domain-visuals/code';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideCodeDiffProps = Omit<BaseCodeDiffViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideCodeDiff: React.FC<SlideCodeDiffProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseCodeDiffView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
