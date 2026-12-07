import React from 'react';
export interface TrajectoryMotionProps {
    positionAt: (t: number) => [number, number];
    velocityAt?: (t: number) => [number, number];
    accelerationAt?: (t: number) => [number, number];
    maxTimeSec?: number;
    /** @deprecated Use maxTimeSec instead. */
    maxTime?: number;
    samples?: number;
    showTrail?: boolean;
    showGuidePath?: boolean;
    showVelocity?: boolean;
    showAcceleration?: boolean;
    vectorScale?: number;
    strobeInterval?: number;
    showProjections?: boolean;
    objectRadius?: number;
    color?: string;
    label?: string;
    delayFrames?: number;
}
export declare const TrajectoryMotion: React.FC<TrajectoryMotionProps>;
