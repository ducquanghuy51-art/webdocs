'use client';

import React from 'react';
import {
  PeriodicTableHighlightView as BasePeriodicTableHighlightView,
  type PeriodicTableHighlightViewProps as BasePeriodicTableHighlightViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlidePeriodicTableHighlightProps = Omit<BasePeriodicTableHighlightViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlidePeriodicTableHighlight: React.FC<SlidePeriodicTableHighlightProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BasePeriodicTableHighlightView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
