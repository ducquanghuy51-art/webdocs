'use client';

import React from 'react';
import {
  HeatmapMatrixView as BaseHeatmapMatrixView,
  type HeatmapMatrixViewProps as BaseHeatmapMatrixViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  useSlideDomainContext,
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
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BaseHeatmapMatrixView {...context} {...rest} />;
};
