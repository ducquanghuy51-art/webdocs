'use client';

import { createContext, useContext, useMemo, type CSSProperties, type ReactNode } from 'react';
import { LayoutGroup, motion, type Transition } from 'motion/react';

export interface MorphContextValue {
  enabled: boolean;
  namespace: string;
  transition: Transition;
}

const DEFAULT_MORPH_TRANSITION: Transition = {
  duration: 0.72,
  ease: [0.22, 1, 0.36, 1],
};

const MorphContext = createContext<MorphContextValue>({
  enabled: false,
  namespace: 'slide-kit-morph',
  transition: DEFAULT_MORPH_TRANSITION,
});

/**
 * Pure helper generating a scoped Motion `layoutId` so independent SlideDecks
 * or A/B compare stages on the same page never collide.
 */
export function buildMorphLayoutId(namespace: string, morphId: string): string {
  const cleanNs = namespace.trim() || 'slide-kit-morph';
  const cleanId = morphId.trim();
  return `${cleanNs}::${cleanId}`;
}

export interface SlideMorphProviderProps {
  enabled: boolean;
  namespace?: string;
  transition?: Transition;
  children: ReactNode;
}

export function SlideMorphProvider({
  enabled,
  namespace = 'slide-kit-morph',
  transition = DEFAULT_MORPH_TRANSITION,
  children,
}: SlideMorphProviderProps) {
  const value = useMemo<MorphContextValue>(
    () => ({
      enabled,
      namespace,
      transition,
    }),
    [enabled, namespace, transition],
  );

  return (
    <MorphContext.Provider value={value}>
      {enabled ? <LayoutGroup id={namespace}>{children}</LayoutGroup> : children}
    </MorphContext.Provider>
  );
}

export function useMorphContext(): MorphContextValue {
  return useContext(MorphContext);
}

export interface SlideMorphElementProps {
  /** Shared semantic identifier linking matching objects across consecutive slides. */
  morphId: string;
  /** Layout projection mode (`true` morphs position + size; `'position'` preserves scale). */
  layoutMode?: boolean | 'position' | 'size' | 'preserve-aspect';
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

/**
 * Marks a visual element (headline, KaTeX card, diagram frame, KPI badge) for
 * Apple Keynote *Magic Move* / PowerPoint *Morph* shared-element transitions.
 * Automatically becomes a zero-overhead `<div>` when non-morph transitions,
 * Reduced Motion, or Print Mode are active.
 */
export function SlideMorphElement({
  morphId,
  layoutMode = true,
  className = '',
  style,
  children,
}: SlideMorphElementProps) {
  const { enabled, namespace, transition } = useMorphContext();

  if (!enabled) {
    return (
      <div data-morph-id={morphId} data-morph-active="false" className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      layoutId={buildMorphLayoutId(namespace, morphId)}
      layout={layoutMode}
      transition={{ layout: transition }}
      data-morph-id={morphId}
      data-morph-active="true"
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

