var e=`import React from 'react';
import {StageLayout, type StageLayoutProps} from '@lib/core';

export interface YoutubeLandscapeStageProps
  extends Omit<StageLayoutProps, 'platform'> {
  /** Target landscape platform profile (defaults to \`'youtube-16x9'\`). */
  platform?: 'youtube-16x9' | 'facebook-video-16x9';
}

export const YoutubeLandscapeStage: React.FC<YoutubeLandscapeStageProps> = ({
  platform = 'youtube-16x9',
  ...rest
}) => <StageLayout platform={platform} {...rest} />;
`;export{e as default};