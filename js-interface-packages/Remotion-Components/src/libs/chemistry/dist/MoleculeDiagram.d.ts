import React from 'react';
export interface MoleculeAtom {
    id: string;
    symbol: string;
    x: number;
    y: number;
    color?: string;
    highlight?: boolean;
    /** Render `symbol` directly as KaTeX LaTeX without `\text{...}` wrapping (e.g. `CH_3`, `NH_4^+`). */
    rawLatex?: boolean;
    /** Number of lone electron pairs (0..3) rendered around the outer side of the atom */
    lonePairs?: number;
    /** Formal or partial charge badge rendered near atom (e.g. "\\delta^+", "\\delta^-", "+") */
    formalCharge?: string;
    /** Hide explicit C label at vertex for skeletal organic formulas */
    skeletalCarbon?: boolean;
}
export interface MoleculeBond {
    from: string;
    to: string;
    order?: 1 | 2 | 3;
    stereo?: 'none' | 'wedge' | 'dash';
    kind?: 'covalent' | 'coordinate' | 'hbond';
    state?: 'intact' | 'breaking' | 'forming';
}
export interface MoleculeCurvedArrow {
    id?: string;
    from: [number, number] | string;
    to: [number, number] | string;
    electrons?: 1 | 2;
    bendPx?: number;
    color?: string;
    delayFrames?: number;
}
export interface MoleculeAromaticRing {
    atomIds: string[];
    radius?: number;
}
export interface MoleculeDiagramProps {
    atoms: MoleculeAtom[];
    bonds: MoleculeBond[];
    aromaticRings?: MoleculeAromaticRing[];
    curvedArrows?: MoleculeCurvedArrow[];
    width?: number;
    height?: number;
    atomRadius?: number;
    bondColor?: string;
    backgroundColor?: string;
    delayFrames?: number;
    staggerFrames?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const MoleculeDiagram: React.FC<MoleculeDiagramProps>;
