'use client';

import React from 'react';
import {
  PeriodicTableHighlightView as BasePeriodicTableHighlightView,
  type PeriodicTableHighlightViewProps as BasePeriodicTableHighlightViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlidePeriodicTableHighlightProps = Omit<BasePeriodicTableHighlightViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlidePeriodicTableHighlight: React.FC<SlidePeriodicTableHighlightProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BasePeriodicTableHighlightView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
