import React from 'react';
export type CircuitElementType = 'battery' | 'ac-source' | 'resistor' | 'capacitor' | 'inductor' | 'ammeter' | 'voltmeter' | 'bulb' | 'switch' | 'wire';
export interface CircuitBranch {
    id: string;
    from: [number, number];
    to: [number, number];
    type: CircuitElementType;
    label?: string;
    /** Scalar DC current or time-varying I(t); non-zero values animate charge flow along this branch */
    current?: number | ((t: number) => number);
    /** Switch state when type === 'switch' */
    switchClosed?: boolean | ((t: number) => boolean);
    /** Reading displayed beside 'ammeter' or 'voltmeter' */
    meterReading?: string;
    resistorStyle?: 'iec' | 'zigzag';
    color?: string;
}
export interface ElectricCircuitProps {
    branches: CircuitBranch[];
    cellSize?: number;
    resistorStyle?: 'iec' | 'zigzag';
    showChargeFlow?: boolean;
    showJunctions?: boolean;
    halo?: boolean;
    delayFrames?: number;
    width?: number;
    height?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const ElectricCircuit: React.FC<ElectricCircuitProps>;
