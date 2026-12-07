import React from 'react';
export interface LowerThirdProps {
    heading: string;
    subheading?: string;
    position?: 'bottom-left' | 'bottom-right';
    accentColor?: string;
    delayFrames?: number;
    delaySec?: number;
    outFrames?: number;
    totalFrames?: number;
    style?: React.CSSProperties;
}
export declare const LowerThird: React.FC<LowerThirdProps>;
