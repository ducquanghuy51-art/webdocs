import React from 'react';
import { type MotionTimingProps } from '@lib/core';
import { type SpacePointInput } from './Space3DContext';
export interface SpaceVector3DProps extends MotionTimingProps {
    /** Vector tail in 3D coordinates (default `[0, 0, 0]`). */
    from?: SpacePointInput;
    /** Vector head in 3D coordinates (overrides `direction` when provided). */
    to?: SpacePointInput;
    /** Vector direction `(dx, dy, dz)` relative to `from` (used if `to` is omitted). */
    direction?: SpacePointInput;
    /** Draw dashed coordinate drop projections from `to` onto the `(Oxy)` plane. */
    showProjections?: boolean;
    color?: string;
    strokeWidth?: number;
    label?: string;
}
export declare const SpaceVector3D: React.FC<SpaceVector3DProps>;
