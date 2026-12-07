import React from 'react';
import { MotionTimingProps, Point3D } from '@lib/core';
export type PolyhedronPreset = 'pyramid-quad' | 'pyramid-tri' | 'prism-tri' | 'box';
export interface PolyhedronParams {
    a?: number;
    b?: number;
    h?: number;
    apexAt?: 'center' | 'A';
}
export interface Polyhedron3DProps extends MotionTimingProps {
    preset?: PolyhedronPreset;
    params?: PolyhedronParams;
    vertices?: Record<string, Point3D>;
    faces?: string[][];
    labels?: Record<string, string>;
    hiddenEdges?: Array<[string, string]>;
    showVertices?: boolean;
    showLabels?: boolean;
    faceFill?: string;
    stroke?: string;
    strokeWidth?: number;
}
export declare const Polyhedron3D: React.FC<Polyhedron3DProps>;
