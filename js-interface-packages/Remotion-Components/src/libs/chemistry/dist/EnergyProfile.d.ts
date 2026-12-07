import React from 'react';
import { MotionTimingProps } from '@lib/core';
export interface EnergyIntermediateStep {
    energy: number;
    peakBefore: number;
    label?: string;
}
export interface EnergyProfileProps extends MotionTimingProps {
    reactantEnergy: number;
    activationPeak: number;
    productEnergy: number;
    /** Optional catalyzed activation peak rendered as dashed comparison curve */
    catalystActivationPeak?: number;
    catalystLabel?: string;
    /** Optional intermediate valleys creating multi-step reaction coordinate profile */
    intermediates?: EnergyIntermediateStep[];
    unit?: string;
    width?: number;
    height?: number;
    /** @deprecated Use `durationFrames` instead. */
    drawDuration?: number;
    showLabels?: boolean;
    labels?: {
        yAxis?: string;
        xAxis?: string;
        reactants?: string;
        products?: string;
    };
    curveColor?: string;
    style?: React.CSSProperties;
}
export declare const EnergyProfile: React.FC<EnergyProfileProps>;
