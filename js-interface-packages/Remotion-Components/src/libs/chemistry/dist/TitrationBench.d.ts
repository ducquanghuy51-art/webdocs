import React from 'react';
export interface TitrationBenchProps {
    analyteFormula?: string;
    titrantFormula?: string;
    analyteVolumeMl?: number;
    analyteMolarity?: number;
    titrantMolarity?: number;
    mode?: 'strong-acid-strong-base' | 'weak-acid-strong-base';
    pKa?: number;
    indicator?: 'phenolphthalein' | 'methyl-orange' | 'bromothymol-blue';
    volumeAddedAt?: number | ((t: number) => number);
    width?: number;
    height?: number;
    delayFrames?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const TitrationBench: React.FC<TitrationBenchProps>;
