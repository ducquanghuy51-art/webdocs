'use client';

import React from 'react';
import {
  SummaryStatsPanelView as BaseSummaryStatsPanelView,
  type SummaryStatsPanelViewProps as BaseSummaryStatsPanelViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideSummaryStatsPanelProps = Omit<BaseSummaryStatsPanelViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideSummaryStatsPanel: React.FC<SlideSummaryStatsPanelProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseSummaryStatsPanelView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
