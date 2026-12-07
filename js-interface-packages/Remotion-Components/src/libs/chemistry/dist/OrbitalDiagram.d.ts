import React from 'react';
export interface OrbitalSubshell {
    label: string;
    boxes: Array<'empty' | 'up' | 'down' | 'paired'>;
    highlight?: boolean;
}
export interface OrbitalDiagramProps {
    mode?: 'boxes' | 'shapes' | 'both';
    subshells?: OrbitalSubshell[];
    aoShape?: 's' | 'px' | 'py' | 'pz' | 'dz2' | 'dx2y2';
    elementLabel?: string;
    showRulesCheck?: boolean;
    delayFrames?: number;
    width?: number;
    height?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const OrbitalDiagram: React.FC<OrbitalDiagramProps>;
