import React from 'react';
export interface RigidBodyForce {
    id?: string;
    /** Signed coordinate r along the rod from pivot O (meters/units) */
    r: number;
    /** Force direction in degrees (0 = +x right, 90 = up, -90 = down) */
    angleDeg: number;
    magnitude?: number;
    label?: string;
    color?: string;
}
export interface RigidBodyPivotProps {
    beamLength?: number;
    forces: RigidBodyForce[];
    animateRotation?: boolean;
    showLeverArms?: boolean;
    showTorqueReadout?: boolean;
    halo?: boolean;
    delayFrames?: number;
    width?: number;
    height?: number;
    pixelsPerUnit?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const RigidBodyPivot: React.FC<RigidBodyPivotProps>;
