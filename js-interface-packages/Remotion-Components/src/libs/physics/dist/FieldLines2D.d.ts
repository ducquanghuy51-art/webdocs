import React from 'react';
export interface ElectricChargePoint {
    id?: string;
    x: number;
    y: number;
    q: number;
    label?: string;
}
export interface MagneticParticleConfig {
    id?: string;
    x0: number;
    y0: number;
    vx0: number;
    vy0: number;
    q: number;
    m: number;
    label?: string;
    color?: string;
}
export interface FieldLines2DProps {
    mode?: 'electrostatic' | 'magnetic-uniform';
    charges?: ElectricChargePoint[];
    linesPerCharge?: number;
    magneticDirection?: 'cross' | 'dot';
    magneticStrengthB?: number;
    magneticLabel?: string;
    particles?: MagneticParticleConfig[];
    showLorentzForces?: boolean;
    domainX?: [number, number];
    domainY?: [number, number];
    halo?: boolean;
    delayFrames?: number;
    width?: number;
    height?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const FieldLines2D: React.FC<FieldLines2DProps>;
