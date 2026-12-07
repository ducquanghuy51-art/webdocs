import React from 'react';
export type ModularStepMode = 'add' | 'multiply' | 'power' | 'custom';
export interface ModularEdge {
    from: number;
    to: number;
    label?: string;
    color?: string;
    highlight?: boolean;
}
export interface ModularCircleProps {
    modulus: number;
    stepMode?: ModularStepMode;
    multiplier?: number;
    startValue?: number;
    steps?: number;
    edges?: ModularEdge[];
    highlightResidues?: number[];
    showArrows?: boolean;
    centerLabel?: string;
    radius?: number;
    width?: number;
    height?: number;
    delayFrames?: number;
    /** Stagger interval between edges in frames. */
    staggerFrames?: number;
    /** @deprecated Use `staggerFrames` instead. */
    stepStaggerFrames?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const ModularCircle: React.FC<ModularCircleProps>;
