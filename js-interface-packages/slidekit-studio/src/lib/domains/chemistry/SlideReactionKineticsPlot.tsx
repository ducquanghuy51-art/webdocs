'use client';

import React from 'react';
import {
  ReactionKineticsPlotView as BaseReactionKineticsPlotView,
  type ReactionKineticsPlotViewProps as BaseReactionKineticsPlotViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideReactionKineticsPlotProps = Omit<BaseReactionKineticsPlotViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideReactionKineticsPlot: React.FC<SlideReactionKineticsPlotProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseReactionKineticsPlotView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
