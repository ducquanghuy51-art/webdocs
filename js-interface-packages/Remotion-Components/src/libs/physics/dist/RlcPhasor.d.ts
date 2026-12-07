import React from 'react';
export interface RlcPhasorProps {
    ur: number | ((t: number) => number);
    ul: number | ((t: number) => number);
    uc: number | ((t: number) => number);
    mode?: 'origin' | 'polygon';
    currentLabel?: string;
    urLabel?: string;
    ulLabel?: string;
    ucLabel?: string;
    uTotalLabel?: string;
    phaseLabel?: string;
    showResonanceBadge?: boolean;
    showProjections?: boolean;
    scalePxPerUnit?: number;
    origin?: [number, number];
    halo?: boolean;
    delayFrames?: number;
    width?: number;
    height?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const RlcPhasor: React.FC<RlcPhasorProps>;
