'use client';

import React from 'react';
import {
  MoleculeDiagramView as BaseMoleculeDiagramView,
  type MoleculeDiagramViewProps as BaseMoleculeDiagramViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideMoleculeDiagramProps = Omit<BaseMoleculeDiagramViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideMoleculeDiagram: React.FC<SlideMoleculeDiagramProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseMoleculeDiagramView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
