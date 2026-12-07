import React from 'react';
export interface PulleySystemProps {
    variant?: 'atwood' | 'movable' | 'table-edge';
    m1?: number;
    m2?: number;
    frictionCoeff?: number;
    massLabels?: [string, string];
    showForces?: boolean;
    halo?: boolean;
    delayFrames?: number;
    width?: number;
    height?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const PulleySystem: React.FC<PulleySystemProps>;
