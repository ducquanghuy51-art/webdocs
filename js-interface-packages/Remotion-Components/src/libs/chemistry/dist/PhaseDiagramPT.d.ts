import React from 'react';
export interface PhaseStatePoint {
    /** Pressure in atm */
    p: number;
    /** Temperature in Kelvin */
    t: number;
    /** Optional LaTeX state label (e.g. 'A', 'B') */
    label?: string;
}
export interface PhaseDiagramPTProps {
    substance?: 'H2O' | 'CO2' | 'custom';
    triplePoint?: {
        t: number;
        p: number;
        label?: string;
    };
    criticalPoint?: {
        t: number;
        p: number;
        label?: string;
    };
    solidLiquidSlope?: 'negative' | 'positive';
    tDomain?: [number, number];
    pDomain?: [number, number];
    showRegions?: boolean;
    showSpecialPoints?: boolean;
    showReferenceLine1Atm?: boolean;
    stateTrajectory?: PhaseStatePoint[];
    animateTracer?: boolean;
    cyclePeriodSec?: number;
    /** @deprecated Use cyclePeriodSec instead. */
    cyclePeriodSeconds?: number;
    halo?: boolean;
    delayFrames?: number;
    width?: number;
    height?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const PhaseDiagramPT: React.FC<PhaseDiagramPTProps>;
