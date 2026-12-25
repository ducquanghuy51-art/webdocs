'use client';

import React from 'react';
import {
  CodeWindowView as BaseCodeWindowView,
  type CodeWindowViewProps as BaseCodeWindowViewProps,
} from '@webdocs/domain-visuals/code';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideCodeWindowProps = Omit<BaseCodeWindowViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideCodeWindow: React.FC<SlideCodeWindowProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseCodeWindowView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
