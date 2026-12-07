import React from 'react';
import { StageSafeAreaPreset } from './StageLayout';
export interface SafeAreaBoxProps {
    children: React.ReactNode;
    safeArea?: StageSafeAreaPreset;
    extraPadding?: number;
    align?: 'stretch' | 'center' | 'start' | 'end';
    justify?: 'center' | 'start' | 'end' | 'space-between';
    style?: React.CSSProperties;
}
export declare const SafeAreaBox: React.FC<SafeAreaBoxProps>;
