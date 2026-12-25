'use client';

import React from 'react';
import {
  DiscretePMFChartView as BaseDiscretePMFChartView,
  type DiscretePMFChartViewProps as BaseDiscretePMFChartViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideDiscretePMFChartProps = Omit<BaseDiscretePMFChartViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideDiscretePMFChart: React.FC<SlideDiscretePMFChartProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseDiscretePMFChartView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
