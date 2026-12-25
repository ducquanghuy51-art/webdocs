'use client';

import React from 'react';
import {
  ContingencyTableView as BaseContingencyTableView,
  type ContingencyTableViewProps as BaseContingencyTableViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideContingencyTableProps = Omit<BaseContingencyTableViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideContingencyTable: React.FC<SlideContingencyTableProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseContingencyTableView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
