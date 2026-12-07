import React from 'react';
export type LatticeType = 'sc' | 'bcc' | 'fcc' | 'nacl' | 'diamond';
export interface CrystalLattice3DProps {
    latticeType?: LatticeType;
    yawDeg?: number | ((t: number) => number);
    pitchDeg?: number;
    highlightUnitSlice?: boolean;
    showPackingInfo?: boolean;
    atomRadiiMode?: 'ball-and-stick' | 'space-filling';
    delayFrames?: number;
    width?: number;
    height?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const CrystalLattice3D: React.FC<CrystalLattice3DProps>;
