import React from 'react';
export interface NuclearDecayViewProps {
    rows?: number;
    cols?: number;
    /** Half-life T in seconds */
    halfLifeSec?: number;
    seed?: string;
    parentLabel?: string;
    daughterLabel?: string;
    showCurve?: boolean;
    halo?: boolean;
    delayFrames?: number;
    width?: number;
    height?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const NuclearDecayView: React.FC<NuclearDecayViewProps>;
