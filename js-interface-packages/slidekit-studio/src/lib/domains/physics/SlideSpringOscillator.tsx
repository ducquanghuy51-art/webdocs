'use client';

import React from 'react';
import {
  SpringOscillatorView as BaseSpringOscillatorView,
  type SpringOscillatorViewProps as BaseSpringOscillatorViewProps,
} from '@webdocs/domain-visuals/physics';
import {
  useSlideDomainContext,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideSpringOscillatorProps = Omit<BaseSpringOscillatorViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideSpringOscillator: React.FC<SlideSpringOscillatorProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BaseSpringOscillatorView {...context} {...rest} />;
};
