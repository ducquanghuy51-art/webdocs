import React from 'react';
export interface CircularMotionRigProps {
    radiusPx?: number;
    omega0?: number;
    /** Optional angular acceleration alpha (rad/s^2) adding tangential acceleration a_t */
    angularAccel?: number;
    initialAngleRad?: number;
    showSweptArc?: boolean;
    showVectors?: boolean;
    massLabel?: string;
    halo?: boolean;
    delayFrames?: number;
    width?: number;
    height?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const CircularMotionRig: React.FC<CircularMotionRigProps>;
