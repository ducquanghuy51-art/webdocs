import React from 'react';
export interface GasPistonChamberProps {
    /** Normalized volume ratio inside cylinder (0.28..1.0), static or function of time t */
    volumeAt?: number | ((t: number) => number);
    /** Gas temperature in Kelvin (e.g. 200..900 K), controls molecule speeds */
    temperatureAt?: number | ((t: number) => number);
    /** Optional custom pressure readout function or ideal-gas ratio p ~ T / V */
    pressureAt?: (t: number, volume: number, temp: number) => number;
    moleculeCount?: number;
    thermalWall?: 'conductive' | 'adiabatic';
    heatFlux?: 'heating' | 'cooling' | 'none';
    showGauges?: boolean;
    seed?: string;
    x?: number;
    y?: number;
    width?: number;
    height?: number;
    delayFrames?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const GasPistonChamber: React.FC<GasPistonChamberProps>;
