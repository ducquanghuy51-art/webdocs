'use client';

import React from 'react';
import {
  CodeWindowView as BaseCodeWindowView,
  type CodeWindowViewProps as BaseCodeWindowViewProps,
} from '@webdocs/domain-visuals/code';
import {
  useSlideDomainContext,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideCodeWindowProps = Omit<BaseCodeWindowViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideCodeWindow: React.FC<SlideCodeWindowProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BaseCodeWindowView {...context} {...rest} />;
};
