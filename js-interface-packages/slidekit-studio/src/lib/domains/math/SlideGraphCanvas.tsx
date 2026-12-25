'use client';

import React from 'react';
import {
  GraphCanvasView as BaseGraphCanvasView,
  type GraphCanvasViewProps as BaseGraphCanvasViewProps,
} from '@webdocs/domain-visuals/math';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideGraphCanvasProps = Omit<BaseGraphCanvasViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideGraphCanvas: React.FC<SlideGraphCanvasProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseGraphCanvasView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
