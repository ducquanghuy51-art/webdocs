'use client';

import React from 'react';
import {
  CollisionTrackView as BaseCollisionTrackView,
  type CollisionTrackViewProps as BaseCollisionTrackViewProps,
} from '@webdocs/domain-visuals/physics';
import {
  useSlideDomainContext,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideCollisionTrackProps = Omit<BaseCollisionTrackViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideCollisionTrack: React.FC<SlideCollisionTrackProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BaseCollisionTrackView {...context} {...rest} />;
};
