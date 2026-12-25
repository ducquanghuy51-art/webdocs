'use client';

import React from 'react';
import {
  GeometryCanvasView as BaseGeometryCanvasView,
  type GeometryCanvasViewProps as BaseGeometryCanvasViewProps,
} from '@webdocs/domain-visuals/math';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideGeometryCanvasProps = Omit<BaseGeometryCanvasViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideGeometryCanvas: React.FC<SlideGeometryCanvasProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseGeometryCanvasView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
