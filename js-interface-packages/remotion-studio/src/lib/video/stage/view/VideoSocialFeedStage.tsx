import React from 'react';
import { VideoStageLayout, type VideoStageLayoutProps } from '../shell/VideoStageLayout';

export interface VideoSocialFeedStageProps
  extends Omit<VideoStageLayoutProps, 'platform'> {
  /** Target social feed aspect profile (defaults to `'facebook-feed-4x5'`). */
  platform?: 'facebook-feed-4x5' | 'square-1x1';
}

export const VideoSocialFeedStage: React.FC<VideoSocialFeedStageProps> = ({
  platform = 'facebook-feed-4x5',
  ...rest
}) => <VideoStageLayout platform={platform} {...rest} />;
