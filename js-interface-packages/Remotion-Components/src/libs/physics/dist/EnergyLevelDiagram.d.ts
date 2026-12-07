import React from 'react';
export interface EnergyLevelItem {
    n: number;
    label?: string;
    energyEv: number;
}
export interface EnergyTransitionItem {
    id?: string;
    fromN: number;
    toN: number;
    label?: string;
    color?: string;
    showPhoton?: boolean;
    delayFrames?: number;
}
export interface EnergyLevelDiagramProps {
    levels?: EnergyLevelItem[];
    transitions?: EnergyTransitionItem[];
    /** Non-linear visual spacing so high shells (M, N, O, P) stay legible */
    useVisualSpacing?: boolean;
    halo?: boolean;
    width?: number;
    height?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const EnergyLevelDiagram: React.FC<EnergyLevelDiagramProps>;
