'use client';

import React from 'react';
import {
  TraceTableView as BaseTraceTableView,
  type TraceTableViewProps as BaseTraceTableViewProps,
} from '@webdocs/domain-visuals/code';
import {
  useSlideDomainContext,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideTraceTableProps = Omit<BaseTraceTableViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideTraceTable: React.FC<SlideTraceTableProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BaseTraceTableView {...context} {...rest} />;
};
