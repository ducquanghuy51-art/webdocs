import React from 'react';
import { Point2D } from '@lib/core';
export type LabModuleType = 'round-flask' | 'condenser' | 'separatory-funnel' | 'delivery-tube' | 'gas-jar';
export type GasCollectionMethod = 'water-displacement' | 'upward-air' | 'downward-air';
export interface LabModuleSpec {
    id: string;
    type: LabModuleType;
    x: number;
    y: number;
    /** End point for 'delivery-tube' */
    to?: Point2D;
    labelLatex?: string;
    liquidColor?: string;
    upperLiquidColor?: string;
    upperLayerLabel?: string;
    lowerLayerLabel?: string;
    heating?: boolean;
    boiling?: boolean;
    hasSideArm?: boolean;
    condenserAngleDeg?: number;
    collectionMethod?: GasCollectionMethod;
    gasColor?: string;
    stopcockOpen?: boolean;
}
export interface LabApparatusProps {
    preset?: 'distillation' | 'gas-collection' | 'separatory-extraction' | 'custom';
    titleLatex?: string;
    collectionMethod?: GasCollectionMethod;
    modules?: LabModuleSpec[];
    showFlowArrows?: boolean;
    halo?: boolean;
    delayFrames?: number;
    width?: number;
    height?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export interface LabModulePorts {
    top: Point2D;
    sideArm: Point2D;
    bottom: Point2D;
    inlet: Point2D;
    outlet: Point2D;
}
export declare const getLabModulePorts: (mod: LabModuleSpec) => LabModulePorts;
export declare const LabApparatus: React.FC<LabApparatusProps>;
