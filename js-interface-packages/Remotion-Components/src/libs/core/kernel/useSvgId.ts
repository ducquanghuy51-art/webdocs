import {useId} from 'react';

/**
 * Generates a collision-free, selector-safe DOM ID for SVG <defs> elements
 * (<mask>, <clipPath>, <filter>, <pattern>, <linearGradient>, <marker>).
 */
export function useSvgId(prefix = 'svg'): string {
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const cleanPrefix = prefix.replace(/[^a-zA-Z0-9_-]/g, '');
  return cleanPrefix ? `${cleanPrefix}-${rawId}` : rawId;
}
