'use client';

import React from 'react';
import {
  ContingencyTableView as BaseContingencyTableView,
  type ContingencyTableViewProps as BaseContingencyTableViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  useSlideDomainContext,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideContingencyTableProps = Omit<BaseContingencyTableViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideContingencyTable: React.FC<SlideContingencyTableProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BaseContingencyTableView {...context} {...rest} />;
};
