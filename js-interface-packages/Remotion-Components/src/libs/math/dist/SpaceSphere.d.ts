import React from 'react';
import { type MotionTimingProps } from '@lib/core';
import { type SpacePointInput } from './Space3DContext';
export interface SpaceSphereProps extends MotionTimingProps {
    /** Center of the sphere in 3D math coordinates. */
    center?: SpacePointInput;
    /** Sphere radius in 3D math units. */
    radius?: number;
    showCenter?: boolean;
    showEquator?: boolean;
    showMeridian?: boolean;
    /** Optional planar cross-section center (from `fastgeo` `intersectSpherePlane`). */
    sectionCenter?: SpacePointInput;
    /** Optional planar cross-section radius (from `computeSphereSectionRadius`). */
    sectionRadius?: number;
    /** Normal vector of the cross-section plane (default `[0, 0, 1]`). */
    sectionNormal?: SpacePointInput;
    stroke?: string;
    fill?: string;
    sectionColor?: string;
    label?: string;
}
export declare const SpaceSphere: React.FC<SpaceSphereProps>;
