import React from 'react';
export interface PhasorVector {
    id: string;
    amplitude: number;
    omega: number;
    phase0: number;
    label?: string;
    color?: string;
}
export interface PhasorDiagramProps {
    phasors: PhasorVector[];
    showResultant?: boolean;
    resultantLabel?: string;
    resultantColor?: string;
    showProjectionAxis?: boolean;
    axisLabel?: string;
    highlightSector?: [number, number];
    radiusPx?: number;
    cx?: number;
    cy?: number;
    halo?: boolean;
    delayFrames?: number;
    width?: number;
    height?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const PhasorDiagram: React.FC<PhasorDiagramProps>;
