import React from 'react';
import { MotionTimingProps } from '@lib/core';
export interface HalfPlaneRegionProps extends MotionTimingProps {
    a: number;
    b: number;
    c: number;
    operator: '<=' | '>=' | '<' | '>';
    shadeTarget?: 'solution' | 'excluded';
    pattern?: 'hatch' | 'solid';
    hatchAngle?: number;
    hatchSpacing?: number;
    color?: string;
    showBoundary?: boolean;
    label?: string;
}
export declare const HalfPlaneRegion: React.FC<HalfPlaneRegionProps>;
