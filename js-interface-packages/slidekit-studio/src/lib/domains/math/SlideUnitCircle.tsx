'use client';

import React from 'react';
import {
  UnitCircleView as BaseUnitCircleView,
  type UnitCircleViewProps as BaseUnitCircleViewProps,
} from '@webdocs/domain-visuals/math';
import {
  useSlideDomainContext,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideUnitCircleProps = Omit<BaseUnitCircleViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideUnitCircle: React.FC<SlideUnitCircleProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BaseUnitCircleView {...context} {...rest} />;
};
