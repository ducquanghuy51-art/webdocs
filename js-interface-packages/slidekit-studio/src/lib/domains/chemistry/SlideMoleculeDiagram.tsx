'use client';

import React from 'react';
import {
  MoleculeDiagramView as BaseMoleculeDiagramView,
  type MoleculeDiagramViewProps as BaseMoleculeDiagramViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideMoleculeDiagramProps = Omit<BaseMoleculeDiagramViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideMoleculeDiagram: React.FC<SlideMoleculeDiagramProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseMoleculeDiagramView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
