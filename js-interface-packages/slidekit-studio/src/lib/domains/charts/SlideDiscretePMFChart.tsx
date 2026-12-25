'use client';

import React from 'react';
import {
  DiscretePMFChartView as BaseDiscretePMFChartView,
  type DiscretePMFChartViewProps as BaseDiscretePMFChartViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideDiscretePMFChartProps = Omit<BaseDiscretePMFChartViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideDiscretePMFChart: React.FC<SlideDiscretePMFChartProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseDiscretePMFChartView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
