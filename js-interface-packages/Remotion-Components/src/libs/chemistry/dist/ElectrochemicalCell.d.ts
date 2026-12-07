import React from 'react';
export interface GalvanicElectrodeConfig {
    metal: string;
    ion: string;
    standardPotential: number;
    color?: string;
}
export interface ElectrochemicalCellProps {
    cellType?: 'galvanic' | 'electrolysis';
    anode?: GalvanicElectrodeConfig;
    cathode?: GalvanicElectrodeConfig;
    saltBridge?: string;
    showElectronFlow?: boolean;
    showVoltmeter?: boolean;
    /** Electrolysis mode props */
    electrolyteFormula?: string;
    currentAmps?: number;
    molarMassA?: number;
    valenceN?: number;
    anodeReaction?: string;
    cathodeReaction?: string;
    anodeGas?: boolean;
    cathodeGas?: boolean;
    seed?: string;
    delayFrames?: number;
    width?: number;
    height?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const ElectrochemicalCell: React.FC<ElectrochemicalCellProps>;
