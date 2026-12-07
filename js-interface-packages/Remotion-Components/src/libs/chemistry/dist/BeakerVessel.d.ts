import React from 'react';
export interface BeakerPrecipitateConfig {
    color: string;
    heightRatio?: number;
    label?: string;
}
export interface BeakerElectrodeStripConfig {
    label?: string;
    color?: string;
    coatingColor?: string;
}
export interface BeakerVesselProps {
    fillLevel?: number;
    startColor?: string;
    endColor?: string;
    colorTransitionFrames?: [number, number];
    labelLatex?: string;
    /** Deterministic rising gas bubbles (e.g. H2, CO2) */
    effervescence?: boolean;
    bubbleColor?: string;
    seed?: string;
    /** Settling solid precipitate layer at beaker bottom */
    precipitate?: BeakerPrecipitateConfig;
    /** Dipped metal strip showing gradual surface coating/reaction */
    electrodeStrip?: BeakerElectrodeStripConfig;
    /** Alcohol burner flame underneath beaker */
    heating?: boolean;
    width?: number;
    height?: number;
    style?: React.CSSProperties;
}
export declare const BeakerVessel: React.FC<BeakerVesselProps>;
