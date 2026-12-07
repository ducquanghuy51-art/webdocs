import React from 'react';
export interface VectorArrowProps {
    from: [number, number];
    to: [number, number];
    color?: string;
    strokeWidth?: number;
    headSize?: number;
    dashed?: boolean;
    label?: string;
    labelOffset?: number;
    halo?: boolean;
    delayFrames?: number;
}
export declare const VectorArrow: React.FC<VectorArrowProps>;
