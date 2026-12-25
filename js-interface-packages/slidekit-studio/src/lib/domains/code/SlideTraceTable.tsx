'use client';

import React from 'react';
import {
  TraceTableView as BaseTraceTableView,
  type TraceTableViewProps as BaseTraceTableViewProps,
} from '@webdocs/domain-visuals/code';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideTraceTableProps = Omit<BaseTraceTableViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideTraceTable: React.FC<SlideTraceTableProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseTraceTableView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
