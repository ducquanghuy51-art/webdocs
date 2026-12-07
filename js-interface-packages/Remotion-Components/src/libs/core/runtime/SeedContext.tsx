import React, {createContext, useContext, useMemo} from 'react';
import {useSvgId} from '../kernel/useSvgId';

export interface SeedContextValue {
  seed: string;
}

export interface SeedProviderProps {
  seed: string;
  children: React.ReactNode;
}

const SeedContext = createContext<SeedContextValue | null>(null);

export const SeedProvider: React.FC<SeedProviderProps> = ({seed, children}) => {
  const parent = useContext(SeedContext);

  const value = useMemo<SeedContextValue>(
    () => ({
      seed: parent ? `${parent.seed}:${seed}` : seed,
    }),
    [parent, seed]
  );

  return <SeedContext.Provider value={value}>{children}</SeedContext.Provider>;
};

/**
 * Resolves a deterministic, collision-free random seed combining any enclosing
 * `SeedProvider` hierarchy with React tree-order identity (`useSvgId()`).
 */
export function useDeterministicSeed(
  explicitSeed?: string,
  scopePrefix = 'fx'
): string {
  const ctx = useContext(SeedContext);
  const instanceToken = useSvgId(scopePrefix);

  if (explicitSeed !== undefined) {
    return ctx ? `${ctx.seed}:${explicitSeed}` : explicitSeed;
  }

  return ctx ? `${ctx.seed}:${instanceToken}` : instanceToken;
}
