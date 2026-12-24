'use client';

import React from 'react';
import {
  ContingencyTableView as BaseContingencyTableView,
  type ContingencyTableViewProps as BaseContingencyTableViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideContingencyTableProps = Omit<BaseContingencyTableViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideContingencyTable: React.FC<SlideContingencyTableProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseContingencyTableView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
