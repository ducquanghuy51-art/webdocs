import React from 'react';
export type FileTreeStatus = 'added' | 'modified' | 'deleted' | 'active';
export interface FileTreeNode {
    name: string;
    path?: string;
    kind: 'folder' | 'file';
    status?: FileTreeStatus;
    badge?: string;
    description?: string;
    expanded?: boolean;
    expandAtFrame?: number;
    children?: FileTreeNode[];
}
export interface FileTreeActiveStep {
    path: string;
    startFrame: number;
}
export interface FileTreeExplorerProps {
    title?: string;
    nodes: FileTreeNode[];
    activePath?: string;
    activeSteps?: FileTreeActiveStep[];
    delayFrames?: number;
    staggerFrames?: number;
    width?: number | string;
    rowHeight?: number;
    fontSize?: number;
    showIndentGuides?: boolean;
    accentColor?: string;
    style?: React.CSSProperties;
}
export declare const FileTreeExplorer: React.FC<FileTreeExplorerProps>;
