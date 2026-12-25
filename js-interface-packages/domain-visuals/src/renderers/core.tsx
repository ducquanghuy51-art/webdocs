import type { ReactNode } from 'react';
import {
  UNIFIED_STROKE_SCALE,
  clampProgress,
  normalizeVisualText,
  resolveProgressStage,
  resolveUnifiedSvgFontSize,
  resolveUnifiedVisualTheme,
  type DomainVisualBaseProps,
  type UnifiedVisualTheme,
  type VisualProgressStage,
  type VisualStrokeScale,
} from '../theme.js';

export interface CoreRendererContext {
  readonly theme: UnifiedVisualTheme;
  readonly progress: number;
  readonly stage: VisualProgressStage;
  readonly stroke: VisualStrokeScale;
  readonly font: (targetDomPx: number, viewBoxWidth?: number, renderedWidth?: number) => number;
  readonly text: (value: string) => string;
}

/**
 * Resolve UnifiedVisualTheme, progress (0..1), strokeScale, SVG font floor, and NFC text helper.
 */
export function resolveRendererContext(
  props: DomainVisualBaseProps & { readonly width?: number },
): CoreRendererContext {
  const theme = resolveUnifiedVisualTheme(props.theme, {
    medium: props.medium,
    overrides: props.tokens,
  });
  const progress = clampProgress(props.progress);
  const stage = resolveProgressStage(progress);
  const defaultWidth = props.width ?? 560;

  return {
    theme,
    progress,
    stage,
    stroke: UNIFIED_STROKE_SCALE,
    font: (targetDomPx, viewBoxWidth = defaultWidth, renderedWidth = defaultWidth) =>
      resolveUnifiedSvgFontSize(
        targetDomPx,
        viewBoxWidth,
        renderedWidth,
        theme.scaleFloors.minSvgLabelPx,
      ),
    text: normalizeVisualText,
  };
}

export interface CoreSvgCanvasProps {
  readonly ctx: CoreRendererContext;
  readonly width: number;
  readonly height: number;
  readonly title?: string;
  readonly ariaLabel: string;
  readonly className?: string;
  readonly children: ReactNode;
}

/**
 * Shared stateless SVG frame enforcing design-001 v2.0 tokens, L0 surface, and tabular-nums.
 */
export function CoreSvgCanvas({
  ctx,
  width,
  height,
  title,
  ariaLabel,
  className,
  children,
}: CoreSvgCanvasProps) {
  const normalizedTitle = title ? ctx.text(title) : undefined;
  const normalizedAria = ctx.text(normalizedTitle ?? ariaLabel);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      className={className}
      role="img"
      aria-label={normalizedAria}
      data-renderer-core="domain-visuals-v2"
      data-canonical-theme={ctx.theme.canonicalId}
      data-medium={ctx.theme.medium}
      style={{
        background: ctx.theme.surfaces.L0,
        fontFamily: ctx.theme.fontSans,
        fontVariantNumeric: 'tabular-nums',
        borderRadius: 12,
        display: 'block',
      }}
    >
      {normalizedTitle ? (
        <text
          x={20}
          y={26}
          fill={ctx.theme.ink}
          fontSize={ctx.font(16, width, width)}
          fontWeight={700}
        >
          {normalizedTitle}
        </text>
      ) : null}
      {children}
    </svg>
  );
}
