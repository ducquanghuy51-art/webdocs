import React from 'react';
export interface SeedContextValue {
    seed: string;
}
export interface SeedProviderProps {
    seed: string;
    children: React.ReactNode;
}
export declare const SeedProvider: React.FC<SeedProviderProps>;
/**
 * Resolves a deterministic, collision-free random seed combining any enclosing
 * `SeedProvider` hierarchy with React tree-order identity (`useSvgId()`).
 */
export declare function useDeterministicSeed(explicitSeed?: string, scopePrefix?: string): string;
