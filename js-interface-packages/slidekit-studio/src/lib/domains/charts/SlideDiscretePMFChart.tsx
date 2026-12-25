'use client';

import React from 'react';
import {
  DiscretePMFChartView as BaseDiscretePMFChartView,
  type DiscretePMFChartViewProps as BaseDiscretePMFChartViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  useSlideDomainContext,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideDiscretePMFChartProps = Omit<BaseDiscretePMFChartViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideDiscretePMFChart: React.FC<SlideDiscretePMFChartProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BaseDiscretePMFChartView {...context} {...rest} />;
};
