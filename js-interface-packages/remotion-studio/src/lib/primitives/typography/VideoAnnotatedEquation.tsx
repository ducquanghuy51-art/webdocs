import React from 'react';
import {
  AnnotatedEquation,
  type AnnotatedEquationProps,
} from './AnnotatedEquation';

export type VideoAnnotatedEquationProps = AnnotatedEquationProps;

/**
 * Canonical Remotion wrapper for annotated equations (`AnnotatedEquation`).
 */
export const VideoAnnotatedEquation: React.FC<VideoAnnotatedEquationProps> = (
  props,
) => <AnnotatedEquation {...props} />;
