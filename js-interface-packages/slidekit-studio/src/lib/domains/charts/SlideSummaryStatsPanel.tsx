'use client';

import React from 'react';
import {
  SummaryStatsPanelView as BaseSummaryStatsPanelView,
  type SummaryStatsPanelViewProps as BaseSummaryStatsPanelViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideSummaryStatsPanelProps = Omit<BaseSummaryStatsPanelViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideSummaryStatsPanel: React.FC<SlideSummaryStatsPanelProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseSummaryStatsPanelView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
