import React from 'react';
export interface ReactionSpecies {
    coeff?: string;
    latex: string;
    state?: 's' | 'l' | 'g' | 'aq';
    precipitate?: boolean;
    gas?: boolean;
    oxidationNumber?: string;
}
export interface OxidationStep {
    fromSpeciesIdx: number;
    toSpeciesIdx: number;
    electronDeltaLabel: string;
    multiplier?: string;
}
export interface ReactionEquationProps {
    reactants: ReactionSpecies[];
    products: ReactionSpecies[];
    conditionLatex?: string;
    arrowType?: 'forward' | 'reversible' | 'equilibrium' | 'resonance';
    enthalpyLatex?: string;
    oxidationSteps?: OxidationStep[];
    showBalancing?: boolean;
    fontSize?: number;
    accentColor?: string;
    delayFrames?: number;
    style?: React.CSSProperties;
}
export declare const ReactionEquation: React.FC<ReactionEquationProps>;
