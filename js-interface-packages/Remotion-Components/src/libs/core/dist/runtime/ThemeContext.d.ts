import React from 'react';
import { PartialVideoTheme, VideoTheme } from '../kernel/tokens';
export interface VideoThemeProviderProps {
    theme?: PartialVideoTheme | VideoTheme;
    children: React.ReactNode;
}
export declare const VideoThemeProvider: React.FC<VideoThemeProviderProps>;
export declare const useVideoTheme: () => VideoTheme;
