'use client';

import React from 'react';
import {
  TraceTableView as BaseTraceTableView,
  type TraceTableViewProps as BaseTraceTableViewProps,
} from '@webdocs/domain-visuals/code';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideTraceTableProps = Omit<BaseTraceTableViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideTraceTable: React.FC<SlideTraceTableProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseTraceTableView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
