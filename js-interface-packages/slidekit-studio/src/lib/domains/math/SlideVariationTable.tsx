'use client';

import React from 'react';
import {
  VariationTableView as BaseVariationTableView,
  type VariationTableViewProps as BaseVariationTableViewProps,
} from '@webdocs/domain-visuals/math';
import {
  useSlideDomainContext,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideVariationTableProps = Omit<BaseVariationTableViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideVariationTable: React.FC<SlideVariationTableProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BaseVariationTableView {...context} {...rest} />;
};
