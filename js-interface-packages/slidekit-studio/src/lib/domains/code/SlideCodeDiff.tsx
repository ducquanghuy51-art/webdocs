'use client';

import React from 'react';
import {
  CodeDiffView as BaseCodeDiffView,
  type CodeDiffViewProps as BaseCodeDiffViewProps,
} from '@webdocs/domain-visuals/code';
import {
  useSlideDomainContext,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideCodeDiffProps = Omit<BaseCodeDiffViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideCodeDiff: React.FC<SlideCodeDiffProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BaseCodeDiffView {...context} {...rest} />;
};
