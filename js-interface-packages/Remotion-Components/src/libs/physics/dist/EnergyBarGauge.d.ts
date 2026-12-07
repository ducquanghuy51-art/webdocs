import React from 'react';
export interface EnergyBarGaugeProps {
    omega?: number;
    amplitude?: number;
    phase?: number;
    kineticFn?: (t: number) => number;
    potentialFn?: (t: number) => number;
    maxEnergy?: number;
    x?: number;
    y?: number;
    width?: number;
    height?: number;
    title?: string;
    kineticLabel?: string;
    potentialLabel?: string;
    totalLabel?: string;
    delayFrames?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const EnergyBarGauge: React.FC<EnergyBarGaugeProps>;
