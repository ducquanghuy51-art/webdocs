import React from 'react';
export interface StepBadgeProps {
    step: number | string;
    label: string;
    description?: string;
    accentColor?: string;
    delayFrames?: number;
    delaySec?: number;
    size?: number;
    style?: React.CSSProperties;
}
export declare const StepBadge: React.FC<StepBadgeProps>;
