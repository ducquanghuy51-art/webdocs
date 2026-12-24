'use client';

import React from 'react';
import {
  HeatmapMatrixView as BaseHeatmapMatrixView,
  type HeatmapMatrixViewProps as BaseHeatmapMatrixViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideHeatmapMatrixProps = Omit<BaseHeatmapMatrixViewProps, 'theme' | 'progress'> &
  SlideDomainBaseProps;

export const SlideHeatmapMatrix: React.FC<SlideHeatmapMatrixProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseHeatmapMatrixView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
