var e=`import katex from 'katex';\r
import React, {createContext, useContext} from 'react';\r
import type {VideoTheme} from '../kernel/tokens';\r
\r
export interface MathRenderRequest {\r
  latex: string;\r
  displayMode: boolean;\r
  fontSize: number | string;\r
  color: string;\r
  theme: VideoTheme;\r
}\r
\r
export type MathRenderOutput =\r
  | {\r
      kind: 'html';\r
      html: string;\r
    }\r
  | {\r
      /** Standalone vector SVG markup (e.g. MathJax SVG / Typst WASM) with no <foreignObject> dependency. */\r
      kind: 'svg';\r
      svgMarkup: string;\r
      viewBox?: string;\r
      widthPx?: number;\r
      heightPx?: number;\r
    };\r
\r
export interface MathRenderBackend {\r
  /** Stable identifier for the active math backend (e.g. 'katex-dom', 'mathjax-svg', 'typst-wasm'). */\r
  id: string;\r
  /** True when the backend emits pure vector SVG without requiring <foreignObject>. */\r
  supportsPureSvg: boolean;\r
  render: (request: MathRenderRequest) => MathRenderOutput;\r
}\r
\r
/**\r
 * Default synchronous KaTeX DOM backend (\`trust: false\`, XSS-safe).\r
 */\r
export const KATEX_DOM_BACKEND: MathRenderBackend = {\r
  id: 'katex-dom',\r
  supportsPureSvg: false,\r
  render: ({latex, displayMode}) => ({\r
    kind: 'html',\r
    html: katex.renderToString(latex, {\r
      displayMode,\r
      throwOnError: false,\r
      trust: false,\r
      strict: false,\r
    }),\r
  }),\r
};\r
\r
const MathBackendContext = createContext<MathRenderBackend>(KATEX_DOM_BACKEND);\r
\r
export interface MathBackendProviderProps {\r
  backend: MathRenderBackend;\r
  children: React.ReactNode;\r
}\r
\r
export const MathBackendProvider: React.FC<MathBackendProviderProps> = ({\r
  backend,\r
  children,\r
}) => {\r
  return (\r
    <MathBackendContext.Provider value={backend}>\r
      {children}\r
    </MathBackendContext.Provider>\r
  );\r
};\r
\r
export function useMathBackend(): MathRenderBackend {\r
  return useContext(MathBackendContext);\r
}\r
`;export{e as default};