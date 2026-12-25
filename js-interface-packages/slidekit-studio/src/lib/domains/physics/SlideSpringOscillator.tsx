'use client';

import React from 'react';
import {
  SpringOscillatorView as BaseSpringOscillatorView,
  type SpringOscillatorViewProps as BaseSpringOscillatorViewProps,
} from '@webdocs/domain-visuals/physics';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideSpringOscillatorProps = Omit<BaseSpringOscillatorViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideSpringOscillator: React.FC<SlideSpringOscillatorProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseSpringOscillatorView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
