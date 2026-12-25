import React from 'react';
import { VideoStageLayout, type VideoStageLayoutProps } from '../shell/VideoStageLayout';

export interface VideoYoutubeStageProps
  extends Omit<VideoStageLayoutProps, 'platform'> {
  /** Target landscape platform profile (defaults to `'youtube-16x9'`). */
  platform?: 'youtube-16x9' | 'facebook-video-16x9';
}

export const VideoYoutubeStage: React.FC<VideoYoutubeStageProps> = ({
  platform = 'youtube-16x9',
  ...rest
}) => <VideoStageLayout platform={platform} {...rest} />;
