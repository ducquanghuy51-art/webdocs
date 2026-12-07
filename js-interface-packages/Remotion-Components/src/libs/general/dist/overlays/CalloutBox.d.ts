import React from 'react';
export interface CalloutBoxProps {
    label?: string;
    children: React.ReactNode;
    accentColor?: string;
    backgroundColor?: string;
    delayFrames?: number;
    delaySec?: number;
    wipeDurationFrames?: number;
    wipeDurationSec?: number;
    width?: number | string;
    style?: React.CSSProperties;
}
export declare const CalloutBox: React.FC<CalloutBoxProps>;
