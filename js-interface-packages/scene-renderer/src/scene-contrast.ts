import { normalizePrimitive } from './primitive.js';
import type { SceneIR } from './types.js';

function luminance(color: unknown): number | null {
  if (typeof color !== 'string') return null;
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(color)?.[1];
  if (!hex) return null;
  const full = hex.length === 3 ? [...hex].map((c) => c + c).join('') : hex;
  const [r, g, b] = [0, 2, 4].map((i) => {
    const v = parseInt(full.slice(i, i + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Cảnh có chữ hoặc đường gần như chìm vào nền tối hay không. Gói `fast*` ghi sẵn màu vào từng
 * primitive, nên cảnh dựng cho nền sáng không đổi màu theo theme của trang.
 */
export function needsLightSurface(scene: SceneIR, background: string): boolean {
  const base = luminance(background);
  if (base === null || base > 0.2) return false;
  return scene.layers.some((layer) =>
    (layer.primitives as readonly object[]).some((raw) => {
      const prim = normalizePrimitive(raw, scene) as unknown as Record<string, unknown>;
      const ink = luminance(prim.kind === 'text' ? (prim.fill ?? prim.color) : prim.kind === 'line' ? prim.stroke : null);
      if (ink === null) return false;
      const ratio = (Math.max(ink, base) + 0.05) / (Math.min(ink, base) + 0.05);
      return ratio < (prim.kind === 'text' ? 3 : 2);
    }),
  );
}
