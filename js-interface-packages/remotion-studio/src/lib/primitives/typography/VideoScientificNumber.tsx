import React from 'react';
import {
  ScientificNumber,
  type ScientificNumberProps,
} from './ScientificNumber';

export type VideoScientificNumberProps = ScientificNumberProps;

/**
 * Canonical Remotion wrapper for scientific quantities (`ScientificNumber`).
 */
export const VideoScientificNumber: React.FC<VideoScientificNumberProps> = (
  props,
) => <ScientificNumber {...props} />;
