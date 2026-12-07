import React from 'react';
import { ScalarFnInput } from './fastcalcTypes';
export interface CobwebPlotProps {
    fn: ScalarFnInput;
    u0: number;
    steps?: number;
    showDiagonal?: boolean;
    showStepLabels?: boolean;
    maxStepLabels?: number;
    color?: string;
    diagonalColor?: string;
    delayFrames?: number;
    framesPerStep?: number;
}
export declare const CobwebPlot: React.FC<CobwebPlotProps>;
