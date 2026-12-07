import React from 'react';
export interface OrganicSubstituent {
    /** 1-based vertex index on ring or chain */
    position: number;
    groupLatex: string;
    bondOrder?: 1 | 2 | 3;
    stereo?: 'none' | 'wedge' | 'dash';
    highlight?: boolean;
    color?: string;
}
export interface OrganicStructureBuilderProps {
    template?: 'benzene' | 'naphthalene' | 'cyclohexane' | 'cyclopentane' | 'zigzag-chain';
    chainLength?: number;
    substituents?: OrganicSubstituent[];
    /** 1-based bond indices along backbone to draw as double bonds */
    doubleBonds?: number[];
    /** 1-based bond indices along backbone to draw as triple bonds */
    tripleBonds?: number[];
    showNumbering?: boolean;
    skeletal?: boolean;
    bondLength?: number;
    delayFrames?: number;
    width?: number;
    height?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const OrganicStructureBuilder: React.FC<OrganicStructureBuilderProps>;
