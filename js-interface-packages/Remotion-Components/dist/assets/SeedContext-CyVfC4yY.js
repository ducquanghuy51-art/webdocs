var e=`import React, {createContext, useContext, useMemo} from 'react';\r
import {useSvgId} from '../kernel/useSvgId';\r
\r
export interface SeedContextValue {\r
  seed: string;\r
}\r
\r
export interface SeedProviderProps {\r
  seed: string;\r
  children: React.ReactNode;\r
}\r
\r
const SeedContext = createContext<SeedContextValue | null>(null);\r
\r
export const SeedProvider: React.FC<SeedProviderProps> = ({seed, children}) => {\r
  const parent = useContext(SeedContext);\r
\r
  const value = useMemo<SeedContextValue>(\r
    () => ({\r
      seed: parent ? \`\${parent.seed}:\${seed}\` : seed,\r
    }),\r
    [parent, seed]\r
  );\r
\r
  return <SeedContext.Provider value={value}>{children}</SeedContext.Provider>;\r
};\r
\r
/**\r
 * Resolves a deterministic, collision-free random seed combining any enclosing\r
 * \`SeedProvider\` hierarchy with React tree-order identity (\`useSvgId()\`).\r
 */\r
export function useDeterministicSeed(\r
  explicitSeed?: string,\r
  scopePrefix = 'fx'\r
): string {\r
  const ctx = useContext(SeedContext);\r
  const instanceToken = useSvgId(scopePrefix);\r
\r
  if (explicitSeed !== undefined) {\r
    return ctx ? \`\${ctx.seed}:\${explicitSeed}\` : explicitSeed;\r
  }\r
\r
  return ctx ? \`\${ctx.seed}:\${instanceToken}\` : instanceToken;\r
}\r
`;export{e as default};