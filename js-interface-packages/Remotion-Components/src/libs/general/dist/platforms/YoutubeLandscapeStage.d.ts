import React from 'react';
import { type StageLayoutProps } from '@lib/core';
export interface YoutubeLandscapeStageProps extends Omit<StageLayoutProps, 'platform'> {
    /** Target landscape platform profile (defaults to `'youtube-16x9'`). */
    platform?: 'youtube-16x9' | 'facebook-video-16x9';
}
export declare const YoutubeLandscapeStage: React.FC<YoutubeLandscapeStageProps>;
