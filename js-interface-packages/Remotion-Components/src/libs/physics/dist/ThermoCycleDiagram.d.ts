import React from 'react';
export interface ThermoStateNode {
    id: string;
    label: string;
    /** Horizontal coordinate (V for p-V, T for p-T and V-T) */
    x: number;
    /** Vertical coordinate (p for p-V and p-T, V for V-T) */
    y: number;
}
export type ThermoProcessKind = 'isothermal' | 'adiabatic' | 'isobaric' | 'isochoric' | 'linear';
export interface ThermoProcessEdge {
    from: string;
    to: string;
    kind: ThermoProcessKind;
    gamma?: number;
    label?: string;
    color?: string;
}
export interface ThermoCycleDiagramProps {
    diagramType?: 'pV' | 'pT' | 'VT';
    states: ThermoStateNode[];
    processes: ThermoProcessEdge[];
    xDomain?: [number, number];
    yDomain?: [number, number];
    xLabel?: string;
    yLabel?: string;
    showWorkArea?: boolean;
    workLabel?: string;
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
export declare const ThermoCycleDiagram: React.FC<ThermoCycleDiagramProps>;
