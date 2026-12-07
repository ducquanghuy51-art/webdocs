import React from 'react';
import { type StageLayoutProps } from '@lib/core';
export interface VerticalShortStageProps extends Omit<StageLayoutProps, 'platform'> {
    /** Target vertical short-video platform (defaults to `'tiktok-9x16'`). */
    platform?: 'tiktok-9x16' | 'youtube-shorts-9x16' | 'facebook-reels-9x16';
    /** Optional short hook banner pinned cleanly below the top social-vertical safe area. */
    hookBanner?: React.ReactNode;
}
export declare const VerticalShortStage: React.FC<VerticalShortStageProps>;
