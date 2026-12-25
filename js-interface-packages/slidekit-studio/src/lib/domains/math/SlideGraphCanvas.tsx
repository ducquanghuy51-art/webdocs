'use client';

import React from 'react';
import {
  GraphCanvasView as BaseGraphCanvasView,
  type GraphCanvasViewProps as BaseGraphCanvasViewProps,
} from '@webdocs/domain-visuals/math';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideGraphCanvasProps = Omit<BaseGraphCanvasViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideGraphCanvas: React.FC<SlideGraphCanvasProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseGraphCanvasView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
