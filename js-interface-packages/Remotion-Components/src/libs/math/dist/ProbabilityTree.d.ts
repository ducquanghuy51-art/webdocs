import React from 'react';
export interface ProbabilityNode {
    id: string;
    label: string;
    edgeLabel?: string;
    terminalLabel?: string;
    highlight?: boolean;
    color?: string;
    children?: ProbabilityNode[];
}
export interface ProbabilityTreeProps {
    rootLabel?: string;
    branches: ProbabilityNode[];
    orientation?: 'horizontal' | 'vertical';
    width?: number;
    height?: number;
    delayFrames?: number;
    /** Stagger interval between tree depth levels in frames. */
    staggerFrames?: number;
    /** @deprecated Use `staggerFrames` instead. */
    levelStaggerFrames?: number;
    style?: React.CSSProperties;
}
export declare const ProbabilityTree: React.FC<ProbabilityTreeProps>;
