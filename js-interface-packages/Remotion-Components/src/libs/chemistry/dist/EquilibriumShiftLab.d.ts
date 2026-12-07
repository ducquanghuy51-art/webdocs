import React from 'react';
export type EquilibriumDisturbance = 'add-reactant' | 'remove-product' | 'increase-pressure' | 'increase-temp' | 'decrease-temp' | 'catalyst';
export interface EquilibriumSpeciesConfig {
    labelLatex: string;
    coeff: number;
    initialConc: number;
    color?: string;
}
export interface EquilibriumShiftLabProps {
    reactants?: EquilibriumSpeciesConfig[];
    products?: EquilibriumSpeciesConfig[];
    enthalpySign?: 'exothermic' | 'endothermic';
    disturbance?: EquilibriumDisturbance;
    disturbanceTimeSec?: number;
    maxTimeSec?: number;
    showMoleBars?: boolean;
    showLeChatelierBanner?: boolean;
    halo?: boolean;
    delayFrames?: number;
    width?: number;
    height?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const EquilibriumShiftLab: React.FC<EquilibriumShiftLabProps>;
