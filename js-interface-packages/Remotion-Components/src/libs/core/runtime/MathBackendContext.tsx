import katex from 'katex';
import React, {createContext, useContext} from 'react';
import type {VideoTheme} from '../kernel/tokens';

export interface MathRenderRequest {
  latex: string;
  displayMode: boolean;
  fontSize: number | string;
  color: string;
  theme: VideoTheme;
}

export type MathRenderOutput =
  | {
      kind: 'html';
      html: string;
    }
  | {
      /** Standalone vector SVG markup (e.g. MathJax SVG / Typst WASM) with no <foreignObject> dependency. */
      kind: 'svg';
      svgMarkup: string;
      viewBox?: string;
      widthPx?: number;
      heightPx?: number;
    };

export interface MathRenderBackend {
  /** Stable identifier for the active math backend (e.g. 'katex-dom', 'mathjax-svg', 'typst-wasm'). */
  id: string;
  /** True when the backend emits pure vector SVG without requiring <foreignObject>. */
  supportsPureSvg: boolean;
  render: (request: MathRenderRequest) => MathRenderOutput;
}

/**
 * Default synchronous KaTeX DOM backend (`trust: false`, XSS-safe).
 */
export const KATEX_DOM_BACKEND: MathRenderBackend = {
  id: 'katex-dom',
  supportsPureSvg: false,
  render: ({latex, displayMode}) => ({
    kind: 'html',
    html: katex.renderToString(latex, {
      displayMode,
      throwOnError: false,
      trust: false,
      strict: false,
    }),
  }),
};

const MathBackendContext = createContext<MathRenderBackend>(KATEX_DOM_BACKEND);

export interface MathBackendProviderProps {
  backend: MathRenderBackend;
  children: React.ReactNode;
}

export const MathBackendProvider: React.FC<MathBackendProviderProps> = ({
  backend,
  children,
}) => {
  return (
    <MathBackendContext.Provider value={backend}>
      {children}
    </MathBackendContext.Provider>
  );
};

export function useMathBackend(): MathRenderBackend {
  return useContext(MathBackendContext);
}
