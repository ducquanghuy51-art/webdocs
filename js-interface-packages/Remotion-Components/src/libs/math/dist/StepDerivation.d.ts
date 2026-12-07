import React from 'react';
export interface DerivationStep {
    id: string;
    left?: string;
    relation?: string;
    right: string;
    note?: string;
    noteMath?: string;
    accent?: 'default' | 'highlight' | 'result';
    delayFrames?: number;
}
export interface StepDerivationProps {
    steps: DerivationStep[];
    alignRelations?: boolean;
    focusMode?: 'all' | 'active-bright';
    inactiveOpacity?: number;
    fontSize?: number;
    /** Stagger interval between derivation steps in frames. */
    staggerFrames?: number;
    /** @deprecated Use `staggerFrames` instead. */
    stepStaggerFrames?: number;
    width?: number | string;
    style?: React.CSSProperties;
}
export declare const StepDerivation: React.FC<StepDerivationProps>;
