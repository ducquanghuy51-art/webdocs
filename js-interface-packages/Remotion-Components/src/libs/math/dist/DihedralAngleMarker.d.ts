import React from 'react';
import { MotionTimingProps, Point3D } from '@lib/core';
export interface DihedralAngleMarkerProps extends MotionTimingProps {
    apex: Point3D | [number, number, number];
    ray1: Point3D | [number, number, number];
    ray2: Point3D | [number, number, number];
    radius?: number;
    showRays?: boolean;
    color?: string;
    label?: string;
}
export declare const DihedralAngleMarker: React.FC<DihedralAngleMarkerProps>;
