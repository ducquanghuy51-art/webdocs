import React from 'react';
export interface ReactionKineticsViewProps {
    reactantALabel?: string;
    reactantBLabel?: string;
    productLabel?: string;
    temperatureK?: number;
    compareTemperatureK?: number;
    activationEnergyKJ?: number;
    catalystActivationKJ?: number;
    particleCount?: number;
    showCollisionChamber?: boolean;
    showMaxwellBoltzmann?: boolean;
    seed?: string;
    halo?: boolean;
    delayFrames?: number;
    width?: number;
    height?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const ReactionKineticsView: React.FC<ReactionKineticsViewProps>;
