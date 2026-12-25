'use client';

import React from 'react';
import {
  ElectrochemicalCellView as BaseElectrochemicalCellView,
  type ElectrochemicalCellViewProps as BaseElectrochemicalCellViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {
  useSlideDomainContext,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideElectrochemicalCellProps = Omit<BaseElectrochemicalCellViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideElectrochemicalCell: React.FC<SlideElectrochemicalCellProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BaseElectrochemicalCellView {...context} {...rest} />;
};
