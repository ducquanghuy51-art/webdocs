'use client';

import React from 'react';
import {
  GraphCanvasView as BaseGraphCanvasView,
  type GraphCanvasViewProps as BaseGraphCanvasViewProps,
} from '@webdocs/domain-visuals/math';
import {
  useSlideDomainContext,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideGraphCanvasProps = Omit<BaseGraphCanvasViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideGraphCanvas: React.FC<SlideGraphCanvasProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BaseGraphCanvasView {...context} {...rest} />;
};
