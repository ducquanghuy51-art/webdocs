import type { SpotlightRegion } from './types';

/**
 * Clamps a normalized Spotlight region (`[0..100]%`) and picks an unobstructed
 * callout anchor position outside the illuminated aperture.
 */
export function resolveSpotlightCallout(region: SpotlightRegion): {
  clamped: { x: number; y: number; width: number; height: number };
  calloutSide: 'top' | 'bottom' | 'left' | 'right';
  anchorX: number;
  anchorY: number;
} {
  const width = Math.max(6, Math.min(96, region.width));
  const height = Math.max(6, Math.min(96, region.height));
  const x = Math.max(1, Math.min(99 - width, region.x));
  const y = Math.max(1, Math.min(99 - height, region.y));

  const spaceBottom = 100 - (y + height);
  const spaceTop = y;
  const spaceRight = 100 - (x + width);
  const spaceLeft = x;

  let calloutSide: 'top' | 'bottom' | 'left' | 'right';
  if (region.labelSide) {
    calloutSide = region.labelSide;
  } else if (spaceBottom >= 24) {
    calloutSide = 'bottom';
  } else if (spaceTop >= 24) {
    calloutSide = 'top';
  } else if (spaceRight >= spaceLeft) {
    calloutSide = 'right';
  } else {
    calloutSide = 'left';
  }

  const cx = x + width / 2;
  const cy = y + height / 2;
  if (calloutSide === 'bottom') {
    return {
      clamped: { x, y, width, height },
      calloutSide,
      anchorX: Math.max(18, Math.min(82, cx)),
      anchorY: Math.min(94, y + height + 5),
    };
  }
  if (calloutSide === 'top') {
    return {
      clamped: { x, y, width, height },
      calloutSide,
      anchorX: Math.max(18, Math.min(82, cx)),
      anchorY: Math.max(6, y - 5),
    };
  }
  if (calloutSide === 'right') {
    return {
      clamped: { x, y, width, height },
      calloutSide,
      anchorX: Math.min(96, x + width + 4),
      anchorY: Math.max(16, Math.min(84, cy)),
    };
  }
  return {
    clamped: { x, y, width, height },
    calloutSide,
    anchorX: Math.max(4, x - 4),
    anchorY: Math.max(16, Math.min(84, cy)),
  };
}
