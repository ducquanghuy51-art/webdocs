'use client';

import React from 'react';
import {
  SummaryStatsPanelView as BaseSummaryStatsPanelView,
  type SummaryStatsPanelViewProps as BaseSummaryStatsPanelViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  useSlideDomainContext,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideSummaryStatsPanelProps = Omit<BaseSummaryStatsPanelViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideSummaryStatsPanel: React.FC<SlideSummaryStatsPanelProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BaseSummaryStatsPanelView {...context} {...rest} />;
};
