'use client';

import React from 'react';
import {
  SpringOscillatorView as BaseSpringOscillatorView,
  type SpringOscillatorViewProps as BaseSpringOscillatorViewProps,
} from '@webdocs/domain-visuals/physics';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideSpringOscillatorProps = Omit<BaseSpringOscillatorViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideSpringOscillator: React.FC<SlideSpringOscillatorProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseSpringOscillatorView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
