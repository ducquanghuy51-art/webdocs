'use client';

import React from 'react';
import {
  ReactionKineticsPlotView as BaseReactionKineticsPlotView,
  type ReactionKineticsPlotViewProps as BaseReactionKineticsPlotViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideReactionKineticsPlotProps = Omit<BaseReactionKineticsPlotViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideReactionKineticsPlot: React.FC<SlideReactionKineticsPlotProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseReactionKineticsPlotView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
