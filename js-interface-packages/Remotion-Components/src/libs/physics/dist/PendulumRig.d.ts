import React from 'react';
export interface PendulumRigProps {
    pivot: [number, number];
    length: number;
    maxAngleRad: number;
    omega: number;
    phase?: number;
    /** Optional peg placed vertically below pivot (m) — models Con lắc vướng đinh */
    pegDistanceBelowPivot?: number;
    showForces?: boolean;
    bobRadius?: number;
    color?: string;
    angleLabel?: string;
    lengthLabel?: string;
    delayFrames?: number;
}
export declare const PendulumRig: React.FC<PendulumRigProps>;
