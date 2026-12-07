import React from 'react';
export interface BohrAtomElectronTransition {
    fromShell: number;
    toShell: number;
    delayFrames?: number;
}
export interface BohrAtomProps {
    symbol: string;
    protons?: number;
    shells: number[];
    angularSpeed?: number;
    size?: number;
    nucleusColor?: string;
    electronColor?: string;
    delayFrames?: number;
    /** Highlight outermost valence electron shell */
    highlightValenceShell?: boolean;
    /** Ionization state: +1 ejects 1 outer electron; -1 captures 1 incoming electron */
    ionCharge?: number;
    /** Optional quantum jump between shells accompanied by photon emission/absorption */
    electronTransition?: BohrAtomElectronTransition;
    style?: React.CSSProperties;
}
export declare const BohrAtom: React.FC<BohrAtomProps>;
