'use client';

import React from 'react';
import {
  PeriodicTableHighlightView as BasePeriodicTableHighlightView,
  type PeriodicTableHighlightViewProps as BasePeriodicTableHighlightViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {
  useSlideDomainContext,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlidePeriodicTableHighlightProps = Omit<BasePeriodicTableHighlightViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlidePeriodicTableHighlight: React.FC<SlidePeriodicTableHighlightProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BasePeriodicTableHighlightView {...context} {...rest} />;
};
