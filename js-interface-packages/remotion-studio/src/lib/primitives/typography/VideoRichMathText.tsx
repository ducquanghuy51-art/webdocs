import React from 'react';
import { RichMathText, type RichMathTextProps } from './RichMathText';

export type VideoRichMathTextProps = RichMathTextProps;

/**
 * Canonical Remotion wrapper for mixed scientific text (`RichMathText`).
 */
export const VideoRichMathText: React.FC<VideoRichMathTextProps> = (props) => (
  <RichMathText {...props} />
);
