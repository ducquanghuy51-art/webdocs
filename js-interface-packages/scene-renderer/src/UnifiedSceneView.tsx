import { useMemo, useState, type PointerEvent as ReactPointerEvent } from 'react';
import katex from 'katex';
import type { HitTestResult, ScenePrimitive } from 'fastcalc/types';
import { hitTestUnifiedScene } from './hit-test.js';
import { extractLatexOverlays } from './latex-overlay.js';
import { computePrimitiveReveal, resolveScenePlayback } from './playback.js';
import { normalizePrimitive } from './primitive.js';
import { needsLightSurface } from './scene-contrast.js';
import { DEFAULT_THEME_ID, resolveTheme } from './theme/index.js';
import type { UnifiedSceneRendererProps } from './types.js';
import {
  normalizeViewportPadding,
  projectScenePoint,
  resolveSceneViewportMetrics,
} from './viewport.js';

export function resolveScenePoint(
  scene: Parameters<typeof projectScenePoint>[0],
  point: readonly [number, number] | { x: number; y: number } | undefined | null,
  coordinateSpace?: 'world' | 'screen',
): readonly [number, number] {
  if (!point) return [0, 0];
  if (coordinateSpace === 'screen') {
    if ('x' in point && 'y' in point) return [point.x, point.y];
    return [point[0], point[1]];
  }
  return projectScenePoint(scene, point as [number, number] | { x: number; y: number });
}

function renderKatexHtml(latex: string): string {
  try {
    return katex.renderToString(latex, {
      throwOnError: false,
      strict: false,
      trust: false,
    });
  } catch {
    return latex;
  }
}

const LATEX_SHIFT = { start: '0', middle: '-50%', end: '-100%' } as const;
const LATEX_ORIGIN = { start: 'left center', middle: 'center', end: 'right center' } as const;

export function UnifiedSceneView({
  scene,
  fallbackSvg,
  theme = DEFAULT_THEME_ID,
  edition = 'screen',
  medium = 'slide',
  viewport,
  playback,
  latexOverlay,
  interactive = true,
  hitTestTolerancePx = 12,
  ariaLabel,
  className = '',
}: UnifiedSceneRendererProps) {
  const [hovered, setHovered] = useState<HitTestResult | null>(null);

  const requested = resolveTheme(theme, edition, medium);
  // Cảnh dựng cho nền sáng đặt trên theme tối: vẽ cả cảnh bằng bản in (nền sáng) của theme đó.
  const lightPlate = useMemo(
    () => needsLightSurface(scene, requested.colors.background),
    [scene, requested.colors.background],
  );
  const { colors, fonts, radius, stroke, textSizes } = lightPlate ? resolveTheme(theme, 'paper', medium) : requested;
  const metrics = useMemo(
    () => resolveSceneViewportMetrics(scene, viewport),
    [scene, viewport],
  );
  const { scopedScene, clampedProgress } = useMemo(
    () => resolveScenePlayback(scene, playback),
    [scene, playback],
  );

  const allPrimitives = useMemo(() => {
    const out: Array<{ layerId: string; prim: ScenePrimitive }> = [];
    for (const layer of scopedScene.layers) {
      if (!layer.visible) continue;
      for (const prim of layer.primitives as readonly ScenePrimitive[]) {
        out.push({ layerId: layer.id, prim });
      }
    }
    return out;
  }, [scopedScene]);

  const latexItems = useMemo(() => {
    if (latexOverlay?.enabled === false) return [];
    return extractLatexOverlays(scopedScene, metrics);
  }, [latexOverlay?.enabled, scopedScene, metrics]);

  const overlayMode = latexOverlay?.mode ?? 'dom-overlay';
  const overlayScale = latexOverlay?.scale ?? 1;

  if (allPrimitives.length === 0 && fallbackSvg) {
    return (
      <div
        role="img"
        aria-label={ariaLabel ?? scene.title ?? 'Biểu đồ SceneIR'}
        className={className}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: viewport?.maxWidth,
          aspectRatio: `${metrics.width} / ${metrics.height}`,
        }}
        dangerouslySetInnerHTML={{ __html: fallbackSvg }}
      />
    );
  }

  const handlePointerMove = (e: ReactPointerEvent<SVGSVGElement>) => {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const extraPad = Math.max(0, metrics.padding - normalizeViewportPadding(scopedScene.viewport.padding).max);
    const totalW = metrics.width + extraPad * 2;
    const totalH = metrics.height + extraPad * 2;
    const px = ((e.clientX - rect.left) / rect.width) * totalW - extraPad;
    const py = ((e.clientY - rect.top) / rect.height) * totalH - extraPad;
    const hit = hitTestUnifiedScene(scopedScene, [px, py], hitTestTolerancePx);
    setHovered(hit.hit ? hit : null);
  };

  return (
    <div
      className={className}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: viewport?.maxWidth,
        aspectRatio: `${metrics.width} / ${metrics.height}`,
        color: colors.textPrimary,
        ...(lightPlate ? { background: colors.background, borderRadius: radius.md } : null),
      }}
    >
      <svg
        viewBox={metrics.viewBox}
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label={ariaLabel ?? scene.title ?? 'Biểu đồ SceneIR'}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setHovered(null)}
        style={{
          width: '100%',
          height: '100%',
          display: 'block',
          overflow: 'visible',
        }}
      >
        {(() => {
          let runningIdx = 0;
          const total = allPrimitives.length;
          return scopedScene.layers.filter((layer) => layer.visible).map((layer, layerIdx) => (
            <g key={`${layer.id}-${layerIdx}`} data-layer={layer.id}>
              {(layer.primitives as readonly ScenePrimitive[]).map((rawPrim, idx) => {
                const prim = normalizePrimitive(rawPrim, scopedScene);
                const reveal = computePrimitiveReveal(runningIdx, total, clampedProgress);
                runningIdx += 1;
                if (!reveal.visible) return null;
                const isHovered = Boolean(hovered?.hit && prim.id && hovered.targetId === prim.id);
                const primKey = `${prim.id ?? prim.kind}-${layerIdx}-${idx}`;
                const baseOpacity =
                  'opacity' in prim && typeof prim.opacity === 'number' ? prim.opacity : 1;
                const effectiveOpacity = baseOpacity * reveal.opacity;

                const space = (prim as unknown as { coordinateSpace?: 'world' | 'screen' }).coordinateSpace;
                const textStyle = prim as unknown as { fontWeight?: string | number; baseline?: string; rotationDeg?: number };
                switch (prim.kind) {
                  case 'line': {
                    const p1 = resolveScenePoint(scopedScene, prim.from, space);
                    const p2 = resolveScenePoint(scopedScene, prim.to, space);
                    return (
                      <line
                        key={primKey}
                        x1={p1[0]}
                        y1={p1[1]}
                        x2={p2[0]}
                        y2={p2[1]}
                        stroke={prim.stroke ?? colors.textPrimary}
                        strokeWidth={(prim.width ?? 1.8) + (isHovered ? 1.4 : 0)}
                        strokeDasharray={prim.dash?.join(' ')}
                        strokeLinecap="round"
                        opacity={effectiveOpacity}
                      />
                    );
                  }
                  case 'polyline': {
                    const pts = prim.points
                      .map((p) => resolveScenePoint(scopedScene, p, space))
                      .map((p) => `${p[0]},${p[1]}`)
                      .join(' ');
                    if (prim.closed) {
                      return (
                        <polygon
                          key={primKey}
                          points={pts}
                          fill={prim.fill ?? 'none'}
                          stroke={prim.stroke ?? colors.accent}
                          strokeWidth={(prim.width ?? 2) + (isHovered ? 1.5 : 0)}
                          strokeDasharray={prim.dash?.join(' ')}
                          opacity={effectiveOpacity}
                        />
                      );
                    }
                    return (
                      <polyline
                        key={primKey}
                        points={pts}
                        fill={prim.fill ?? 'none'}
                        stroke={prim.stroke ?? colors.accent}
                        strokeWidth={(prim.width ?? 2) + (isHovered ? 1.5 : 0)}
                        strokeDasharray={prim.dash?.join(' ')}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity={effectiveOpacity}
                      />
                    );
                  }
                  case 'circle': {
                    const rawCircle = prim as unknown as {
                      center?: [number, number] | { x: number; y: number };
                      radiusPx?: number;
                      radius?: number;
                      r?: number;
                    };
                    const center = resolveScenePoint(scopedScene, rawCircle.center, space);
                    const baseR = rawCircle.radiusPx ?? rawCircle.radius ?? rawCircle.r ?? 4;
                    return (
                      <circle
                        key={primKey}
                        cx={center[0]}
                        cy={center[1]}
                        r={baseR + (isHovered ? 2 : 0)}
                        fill={prim.fill ?? 'none'}
                        stroke={prim.stroke ?? colors.highlight}
                        strokeWidth={(prim.width ?? 1.8) + (isHovered ? 1 : 0)}
                        opacity={effectiveOpacity}
                      />
                    );
                  }
                  case 'rect': {
                    if (prim.isPixelSpace) {
                      return (
                        <rect
                          key={primKey}
                          x={prim.x}
                          y={prim.y}
                          width={prim.width}
                          height={prim.height}
                          fill={prim.fill ?? 'none'}
                          stroke={prim.stroke ?? colors.accent}
                          strokeWidth={(prim.strokeWidth ?? 1) + (isHovered ? 1 : 0)}
                          opacity={effectiveOpacity}
                        />
                      );
                    }
                    const topLeft = projectScenePoint(scopedScene, [prim.x, prim.y + prim.height]);
                    const bottomRight = projectScenePoint(scopedScene, [prim.x + prim.width, prim.y]);
                    return (
                      <rect
                        key={primKey}
                        x={Math.min(topLeft[0], bottomRight[0])}
                        y={Math.min(topLeft[1], bottomRight[1])}
                        width={Math.abs(bottomRight[0] - topLeft[0])}
                        height={Math.abs(bottomRight[1] - topLeft[1])}
                        fill={prim.fill ?? 'none'}
                        stroke={prim.stroke ?? colors.accent}
                        strokeWidth={(prim.strokeWidth ?? 1) + (isHovered ? 1 : 0)}
                        opacity={effectiveOpacity}
                      />
                    );
                  }
                  case 'text': {
                    if (prim.latex && latexOverlay?.enabled !== false) {
                      return null;
                    }
                    const rawText = prim as unknown as {
                      at?: [number, number] | { x: number; y: number };
                      position?: [number, number] | { x: number; y: number };
                      point?: [number, number] | { x: number; y: number };
                    };
                    const pos = resolveScenePoint(
                      scopedScene,
                      rawText.at ?? rawText.position ?? rawText.point,
                      space,
                    );
                    return (
                      <text
                        key={primKey}
                        x={pos[0]}
                        y={pos[1]}
                        fill={prim.fill ?? colors.textPrimary}
                        fontSize={prim.fontSize ?? 12}
                        textAnchor={prim.align ?? 'start'}
                        fontWeight={textStyle.fontWeight === 'semibold' ? 600 : textStyle.fontWeight === 'medium' ? 500 : textStyle.fontWeight}
                        dominantBaseline={
                          textStyle.baseline === 'middle' ? 'central' : textStyle.baseline === 'top' ? 'hanging' : undefined
                        }
                        transform={textStyle.rotationDeg ? `rotate(${textStyle.rotationDeg} ${pos[0]} ${pos[1]})` : undefined}
                        dx={prim.dx}
                        dy={prim.dy}
                        opacity={effectiveOpacity}
                      >
                        {prim.text}
                      </text>
                    );
                  }
                  default: {
                    const extKind = (prim as unknown as { kind: string }).kind;
                    if (extKind === 'polygon') {
                    const rawPoly = prim as unknown as {
                      points?: Array<[number, number] | { x: number; y: number }>;
                      fill?: string;
                      stroke?: string;
                      width?: number;
                      strokeWidth?: number;
                      dash?: readonly number[];
                      coordinateSpace?: 'world' | 'screen';
                    };
                    const pts = (rawPoly.points ?? [])
                      .map((p) =>
                        rawPoly.coordinateSpace === 'screen'
                          ? (Array.isArray(p) ? p : [p.x, p.y])
                          : projectScenePoint(scopedScene, p),
                      )
                      .map((p) => `${p[0]},${p[1]}`)
                      .join(' ');
                    return (
                      <polygon
                        key={primKey}
                        points={pts}
                        fill={rawPoly.fill ?? 'none'}
                        stroke={rawPoly.stroke ?? colors.accent}
                        strokeWidth={(rawPoly.strokeWidth ?? rawPoly.width ?? 1.8) + (isHovered ? 1.4 : 0)}
                        strokeDasharray={rawPoly.dash?.join(' ')}
                        opacity={effectiveOpacity}
                      />
                    );
                  }
                  if (extKind === 'arrow') {
                    const rawArrow = prim as unknown as {
                      from?: [number, number] | { x: number; y: number };
                      to?: [number, number] | { x: number; y: number };
                      headSize?: number;
                      stroke?: string;
                      fill?: string;
                      width?: number;
                      strokeWidth?: number;
                      dash?: readonly number[];
                      coordinateSpace?: 'world' | 'screen';
                    };
                    const p1 =
                      rawArrow.coordinateSpace === 'screen' && rawArrow.from
                        ? (Array.isArray(rawArrow.from) ? rawArrow.from : [rawArrow.from.x, rawArrow.from.y])
                        : projectScenePoint(scopedScene, rawArrow.from);
                    const p2 =
                      rawArrow.coordinateSpace === 'screen' && rawArrow.to
                        ? (Array.isArray(rawArrow.to) ? rawArrow.to : [rawArrow.to.x, rawArrow.to.y])
                        : projectScenePoint(scopedScene, rawArrow.to);
                    const dx = p2[0] - p1[0];
                    const dy = p2[1] - p1[1];
                    const len = Math.hypot(dx, dy);
                    const headLen = Math.min(rawArrow.headSize ?? 10, Math.max(4, len * 0.45));
                    const angle = Math.atan2(dy, dx);
                    const spread = Math.PI / 6;
                    const hx1 = p2[0] - headLen * Math.cos(angle - spread);
                    const hy1 = p2[1] - headLen * Math.sin(angle - spread);
                    const hx2 = p2[0] - headLen * Math.cos(angle + spread);
                    const hy2 = p2[1] - headLen * Math.sin(angle + spread);
                    const color = rawArrow.stroke ?? rawArrow.fill ?? colors.accent;
                    const sw = (rawArrow.strokeWidth ?? rawArrow.width ?? 2) + (isHovered ? 1.4 : 0);
                    return (
                      <g key={primKey} opacity={effectiveOpacity}>
                        <line
                          x1={p1[0]}
                          y1={p1[1]}
                          x2={p2[0]}
                          y2={p2[1]}
                          stroke={color}
                          strokeWidth={sw}
                          strokeDasharray={rawArrow.dash?.join(' ')}
                          strokeLinecap="round"
                        />
                        {len > 1 && (
                          <polygon
                            points={`${p2[0]},${p2[1]} ${hx1},${hy1} ${hx2},${hy2}`}
                            fill={color}
                          />
                        )}
                      </g>
                    );
                  }
                  if (extKind === 'arc') {
                    const rawArc = prim as unknown as {
                      center?: [number, number] | { x: number; y: number };
                      radiusPx?: number;
                      radius?: number;
                      startAngle?: number;
                      endAngle?: number;
                      fill?: string;
                      stroke?: string;
                      width?: number;
                      strokeWidth?: number;
                      dash?: readonly number[];
                      coordinateSpace?: 'world' | 'screen';
                      radiusSpace?: 'world' | 'screen';
                    };
                    const c =
                      rawArc.coordinateSpace === 'screen' && rawArc.center
                        ? (Array.isArray(rawArc.center) ? rawArc.center : [rawArc.center.x, rawArc.center.y])
                        : projectScenePoint(scopedScene, rawArc.center);
                    let rPx = rawArc.radiusPx ?? rawArc.radius ?? 16;
                    if (rawArc.radiusSpace === 'world' && typeof rawArc.radius === 'number') {
                      const [xMin, xMax] = scopedScene.viewport.x;
                      const span = Math.abs(xMax - xMin);
                      if (span > 0) rPx = (rawArc.radius / span) * metrics.width;
                    }
                    const a0 = rawArc.startAngle ?? 0;
                    const a1 = rawArc.endAngle ?? Math.PI / 2;
                    const sx = c[0] + rPx * Math.cos(a0);
                    const sy = c[1] - rPx * Math.sin(a0);
                    const ex = c[0] + rPx * Math.cos(a1);
                    const ey = c[1] - rPx * Math.sin(a1);
                    const delta = a1 - a0;
                    const largeArc = Math.abs(delta) > Math.PI ? 1 : 0;
                    const sweep = delta >= 0 ? 0 : 1;
                    return (
                      <path
                        key={primKey}
                        d={`M ${sx.toFixed(2)} ${sy.toFixed(2)} A ${rPx.toFixed(2)} ${rPx.toFixed(2)} 0 ${largeArc} ${sweep} ${ex.toFixed(2)} ${ey.toFixed(2)}`}
                        fill={rawArc.fill ?? 'none'}
                        stroke={rawArc.stroke ?? colors.highlight}
                        strokeWidth={(rawArc.strokeWidth ?? rawArc.width ?? 1.8) + (isHovered ? 1.2 : 0)}
                        strokeDasharray={rawArc.dash?.join(' ')}
                        opacity={effectiveOpacity}
                      />
                    );
                  }
                  if (extKind === 'symbol') {
                    const rawSym = prim as unknown as {
                      at?: [number, number] | { x: number; y: number };
                      symbol?: string;
                      size?: number;
                      stroke?: string;
                      fill?: string;
                      coordinateSpace?: 'world' | 'screen';
                    };
                    const pos =
                      rawSym.coordinateSpace === 'screen' && rawSym.at
                        ? (Array.isArray(rawSym.at) ? rawSym.at : [rawSym.at.x, rawSym.at.y])
                        : projectScenePoint(scopedScene, rawSym.at);
                    const r = Math.max(4, (rawSym.size ?? 12) * 0.45);
                    return (
                      <g key={primKey} opacity={effectiveOpacity}>
                        <circle
                          cx={pos[0]}
                          cy={pos[1]}
                          r={r}
                          fill={rawSym.fill ?? 'none'}
                          stroke={rawSym.stroke ?? colors.accent}
                          strokeWidth={1.6}
                        />
                        {rawSym.symbol && (
                          <text
                            x={pos[0]}
                            y={pos[1]}
                            fontSize={Math.max(9, r * 1.1)}
                            textAnchor="middle"
                            dominantBaseline="central"
                            fill={rawSym.stroke ?? colors.textPrimary}
                          >
                            {rawSym.symbol.slice(0, 2)}
                          </text>
                        )}
                      </g>
                    );
                  }
                  if (extKind === 'ellipse') {
                    const rawEll = prim as unknown as {
                      center?: [number, number] | { x: number; y: number };
                      rxPx?: number;
                      ryPx?: number;
                      rx?: number;
                      ry?: number;
                      fill?: string;
                      stroke?: string;
                      width?: number;
                      strokeWidth?: number;
                      dash?: readonly number[];
                      coordinateSpace?: 'world' | 'screen';
                    };
                    const center = resolveScenePoint(scopedScene, rawEll.center, rawEll.coordinateSpace ?? space);
                    const rx = rawEll.rxPx ?? rawEll.rx ?? 16;
                    const ry = rawEll.ryPx ?? rawEll.ry ?? 10;
                    return (
                      <ellipse
                        key={primKey}
                        cx={center[0]}
                        cy={center[1]}
                        rx={rx + (isHovered ? 1.5 : 0)}
                        ry={ry + (isHovered ? 1.5 : 0)}
                        fill={rawEll.fill ?? 'none'}
                        stroke={rawEll.stroke ?? colors.accent}
                        strokeWidth={(rawEll.strokeWidth ?? rawEll.width ?? 1.8) + (isHovered ? 1.2 : 0)}
                        strokeDasharray={rawEll.dash?.join(' ')}
                        opacity={effectiveOpacity}
                      />
                    );
                  }
                  if (extKind === 'path') {
                    const rawPath = prim as unknown as {
                      d?: string;
                      fill?: string;
                      stroke?: string;
                      width?: number;
                      strokeWidth?: number;
                      dash?: readonly number[];
                    };
                    if (!rawPath.d) return null;
                    return (
                      <path
                        key={primKey}
                        d={rawPath.d}
                        fill={rawPath.fill ?? 'none'}
                        stroke={rawPath.stroke ?? colors.accent}
                        strokeWidth={(rawPath.strokeWidth ?? rawPath.width ?? 1.8) + (isHovered ? 1.2 : 0)}
                        strokeDasharray={rawPath.dash?.join(' ')}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity={effectiveOpacity}
                      />
                    );
                  }
                  if (extKind === 'curved-arrow') {
                    const rawCurved = prim as unknown as {
                      from?: [number, number] | { x: number; y: number };
                      control?: [number, number] | { x: number; y: number };
                      to?: [number, number] | { x: number; y: number };
                      headSize?: number;
                      stroke?: string;
                      fill?: string;
                      width?: number;
                      strokeWidth?: number;
                      dash?: readonly number[];
                      coordinateSpace?: 'world' | 'screen';
                    };
                    const cs = rawCurved.coordinateSpace ?? space;
                    const p1 = resolveScenePoint(scopedScene, rawCurved.from, cs);
                    const ctrl = resolveScenePoint(scopedScene, rawCurved.control, cs);
                    const p2 = resolveScenePoint(scopedScene, rawCurved.to, cs);
                    const angle = Math.atan2(p2[1] - ctrl[1], p2[0] - ctrl[0]);
                    const headLen = rawCurved.headSize ?? 8;
                    const spread = Math.PI / 6;
                    const hx1 = p2[0] - headLen * Math.cos(angle - spread);
                    const hy1 = p2[1] - headLen * Math.sin(angle - spread);
                    const hx2 = p2[0] - headLen * Math.cos(angle + spread);
                    const hy2 = p2[1] - headLen * Math.sin(angle + spread);
                    const color = rawCurved.stroke ?? rawCurved.fill ?? colors.accent;
                    const sw = (rawCurved.strokeWidth ?? rawCurved.width ?? 2) + (isHovered ? 1.2 : 0);
                    return (
                      <g key={primKey} opacity={effectiveOpacity}>
                        <path
                          d={`M ${p1[0]} ${p1[1]} Q ${ctrl[0]} ${ctrl[1]} ${p2[0]} ${p2[1]}`}
                          fill="none"
                          stroke={color}
                          strokeWidth={sw}
                          strokeDasharray={rawCurved.dash?.join(' ')}
                          strokeLinecap="round"
                        />
                        <polygon points={`${p2[0]},${p2[1]} ${hx1},${hy1} ${hx2},${hy2}`} fill={color} />
                      </g>
                    );
                  }
                  return null;
                  }
                }
              })}
            </g>
          ));
        })()}

        {overlayMode === 'svg-foreign-object' &&
          latexItems.map((item, idx) => (
            <foreignObject
              key={`${item.id}-${idx}`}
              x={item.xPx - (item.align === 'start' ? 0 : item.align === 'end' ? 120 : 60)}
              y={item.yPx - 16}
              width={120}
              height={32}
              style={{ overflow: 'visible', pointerEvents: 'none' }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  // Khung rộng cố định chỉ để neo; công thức dài tràn ra chứ không xuống dòng.
                  whiteSpace: 'nowrap',
                  justifyContent: item.align === 'start' ? 'flex-start' : item.align === 'end' ? 'flex-end' : 'center',
                  fontSize: `${13 * overlayScale}px`,
                  color: colors.textPrimary,
                }}
                dangerouslySetInnerHTML={{ __html: renderKatexHtml(item.latex) }}
              />
            </foreignObject>
          ))}
      </svg>

      {overlayMode === 'dom-overlay' &&
        latexItems.map((item, idx) => (
          <div
            key={`${item.id}-${idx}`}
            style={{
              position: 'absolute',
              left: `${item.xPercent}%`,
              top: `${item.yPercent}%`,
              transform: `translate(${LATEX_SHIFT[item.align]}, -50%) scale(${overlayScale})`,
              transformOrigin: LATEX_ORIGIN[item.align],
              pointerEvents: 'none',
              whiteSpace: 'nowrap',
              fontSize: '13px',
              color: colors.textPrimary,
            }}
            dangerouslySetInnerHTML={{ __html: renderKatexHtml(item.latex) }}
          />
        ))}

      {interactive && hovered?.hit && (
        <div
          role="status"
          style={{
            position: 'absolute',
            right: '8px',
            bottom: '8px',
            padding: '4px 8px',
            borderRadius: radius.md,
            fontSize: textSizes.figureLabel,
            fontFamily: fonts.mono,
            backgroundColor: colors.surfaceElevated,
            color: colors.textPrimary,
            border: `${stroke.grid}px solid ${colors.border}`,
            pointerEvents: 'none',
          }}
        >
          {hovered.targetId ?? hovered.primitiveKind ?? 'primitive'}
        </div>
      )}
    </div>
  );
}
