import React from 'react';
import { type StageLayoutProps } from '@lib/core';
export interface SocialFeedStageProps extends Omit<StageLayoutProps, 'platform'> {
    /** Target social feed aspect profile (defaults to `'facebook-feed-4x5'`). */
    platform?: 'facebook-feed-4x5' | 'square-1x1';
}
export declare const SocialFeedStage: React.FC<SocialFeedStageProps>;
