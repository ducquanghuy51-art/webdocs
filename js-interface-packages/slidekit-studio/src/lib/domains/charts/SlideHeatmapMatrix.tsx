'use client';

import React from 'react';
import {
  HeatmapMatrixView as BaseHeatmapMatrixView,
  type HeatmapMatrixViewProps as BaseHeatmapMatrixViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideHeatmapMatrixProps = Omit<BaseHeatmapMatrixViewProps, 'theme' | 'progress'> &
  SlideDomainBaseProps;

export const SlideHeatmapMatrix: React.FC<SlideHeatmapMatrixProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseHeatmapMatrixView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
