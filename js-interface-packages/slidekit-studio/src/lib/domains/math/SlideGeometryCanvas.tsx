'use client';

import React from 'react';
import {
  GeometryCanvasView as BaseGeometryCanvasView,
  type GeometryCanvasViewProps as BaseGeometryCanvasViewProps,
} from '@webdocs/domain-visuals/math';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideGeometryCanvasProps = Omit<BaseGeometryCanvasViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideGeometryCanvas: React.FC<SlideGeometryCanvasProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseGeometryCanvasView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
