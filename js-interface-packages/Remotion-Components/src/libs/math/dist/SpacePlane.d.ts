import React from 'react';
import { type MotionTimingProps } from '@lib/core';
import { type SpacePointInput } from './Space3DContext';
export interface SpacePlaneProps extends MotionTimingProps {
    /** Point on the plane in 3D math coordinates (used with `normal`). */
    point?: SpacePointInput;
    /** Plane normal vector `(a, b, c)` (default `[0, 0, 1]`). */
    normal?: SpacePointInput;
    /** Optional explicit 4 corner points overriding `point` + `normal`. */
    corners?: readonly [
        SpacePointInput,
        SpacePointInput,
        SpacePointInput,
        SpacePointInput
    ];
    /** Half-width of the rendered plane patch in math units (default `2.4`). */
    halfSize?: number;
    /** Number of grid subdivisions per axis (default `4`, `0` disables grid). */
    gridDivisions?: number;
    /** Draw the normal vector arrow originating at `point`. */
    showNormal?: boolean;
    /** Length of the normal vector arrow in math units (default `1.2`). */
    normalLength?: number;
    fill?: string;
    fillOpacity?: number;
    stroke?: string;
    label?: string;
}
export declare const SpacePlane: React.FC<SpacePlaneProps>;
