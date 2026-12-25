'use client';

import React from 'react';
import {
  CodeWindowView as BaseCodeWindowView,
  type CodeWindowViewProps as BaseCodeWindowViewProps,
} from '@webdocs/domain-visuals/code';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideCodeWindowProps = Omit<BaseCodeWindowViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideCodeWindow: React.FC<SlideCodeWindowProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseCodeWindowView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
