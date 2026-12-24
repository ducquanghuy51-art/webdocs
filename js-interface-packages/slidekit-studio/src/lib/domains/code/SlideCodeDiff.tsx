'use client';

import React from 'react';
import {
  CodeDiffView as BaseCodeDiffView,
  type CodeDiffViewProps as BaseCodeDiffViewProps,
} from '@webdocs/domain-visuals/code';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideCodeDiffProps = Omit<BaseCodeDiffViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideCodeDiff: React.FC<SlideCodeDiffProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseCodeDiffView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
