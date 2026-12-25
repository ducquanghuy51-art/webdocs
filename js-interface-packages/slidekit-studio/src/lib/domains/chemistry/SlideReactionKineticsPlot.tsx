'use client';

import React from 'react';
import {
  ReactionKineticsPlotView as BaseReactionKineticsPlotView,
  type ReactionKineticsPlotViewProps as BaseReactionKineticsPlotViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {
  useSlideDomainContext,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideReactionKineticsPlotProps = Omit<BaseReactionKineticsPlotViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideReactionKineticsPlot: React.FC<SlideReactionKineticsPlotProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BaseReactionKineticsPlotView {...context} {...rest} />;
};
