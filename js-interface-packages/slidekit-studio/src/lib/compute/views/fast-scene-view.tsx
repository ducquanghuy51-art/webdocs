'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import {
  UnifiedSceneView,
  type InterfaceThemeName,
  type SceneIR as UnifiedSceneIR,
  type ScenePlaybackState,
  FastComputeErrorBox,
  type ThemeId,
} from '@webdocs/scene-renderer';
import type { SceneIR } from 'fastcalc/types';
import { useSlideStep } from '../../core/state/StepContext';
import { extractInteractiveSceneMetadata } from '../runtime/scene-helpers';
import type { SlideComputeStyleId } from '../theme/theme-mapper';

export interface FastSceneViewProps {
  /** SceneIR object produced by any `js-compute-packages` IR builder. */
  scene?: SceneIR;
  /** Pre-rendered SVG string fallback or standalone SVG markup. */
  svg?: string;
  /** Optional lazy SVG render callback executed inside an error boundary. */
  render?: () => string;
  /** Render mode: unified SVG+KaTeX (default) or DPR-aware 2D `<canvas>`. */
  renderer?: 'svg' | 'canvas';
  /** 2D canvas draw callback when `renderer="canvas"`. */
  draw?: (ctx: CanvasRenderingContext2D, size: { width: number; height: number }) => void;
  style?: SlideComputeStyleId;
  theme?: InterfaceThemeName | ThemeId;
  playback?: ScenePlaybackState;
  visibleLayerCount?: number;
  stepIndex?: number;
  animatePaths?: boolean;
  showLatexOverlay?: boolean;
  interactiveHitTest?: boolean;
  interactive?: boolean;
  hitTestTolerancePx?: number;
  dark?: boolean;
  ariaLabel?: string;
  className?: string;
}


const SLIDE_STYLE_TO_UNIFIED_THEME: Record<SlideComputeStyleId, InterfaceThemeName> = {
  'academic-editorial': 'slidekit-editorial',
  'obsidian-kinetic': 'slidekit-kinetic',
  'blueprint-studio': 'slidekit-blueprint',
};

function FastCanvasSurface({
  draw,
  ariaLabel,
  className = '',
  dark = false,
}: {
  draw: (ctx: CanvasRenderingContext2D, size: { width: number; height: number }) => void;
  ariaLabel?: string;
  className?: string;
  dark?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [renderError, setRenderError] = useState<unknown>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const paint = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(1, Math.round(rect.width));
      const height = Math.max(1, Math.round(rect.height));
      const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      try {
        draw(ctx, { width, height });
        setRenderError(null);
      } catch (err) {
        setRenderError(err);
      } finally {
        ctx.restore();
      }
    };

    paint();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => paint());
    observer.observe(container);
    return () => observer.disconnect();
  }, [draw]);

  if (renderError) {
    return <FastComputeErrorBox error={renderError} dark={dark} />;
  }

  return (
    <div ref={containerRef} className={`w-full h-full relative ${className}`}>
      <canvas ref={canvasRef} aria-label={ariaLabel} className="block w-full h-full" />
    </div>
  );
}

/**
 * Canonical `SceneIR` view for `slidekit-studio`, powered by `@webdocs/scene-renderer`'s `UnifiedSceneView`
 * with optional DPR-aware 2D `<canvas>` mode via `renderer="canvas"`.
 */
export function FastSceneView({
  scene,
  svg,
  render,
  renderer,
  draw,
  style = 'academic-editorial',
  theme,
  playback,
  visibleLayerCount,
  stepIndex,
  animatePaths = true,
  showLatexOverlay = true,
  interactiveHitTest,
  interactive,
  hitTestTolerancePx = 14,
  dark = false,
  ariaLabel,
  className = '',
}: FastSceneViewProps) {
  const prefersReduced = Boolean(useReducedMotion());
  const { printMode } = useSlideStep();

  if (renderer === 'canvas' || (draw && !scene && !svg && !render)) {
    if (!draw) {
      return <FastComputeErrorBox error={new Error('Thiếu hàm draw cho renderer="canvas".')} dark={dark} />;
    }
    return <FastCanvasSurface draw={draw} ariaLabel={ariaLabel} className={className} dark={dark} />;
  }

  const effectiveAnimate = !(prefersReduced || printMode) && animatePaths;
  const resolvedStepIndex =
    typeof stepIndex === 'number'
      ? stepIndex
      : typeof visibleLayerCount === 'number'
        ? Math.max(0, visibleLayerCount - 1)
        : undefined;
  const resolvedTheme =
    theme ??
    (dark ? 'slidekit-kinetic' : (SLIDE_STYLE_TO_UNIFIED_THEME[style] ?? 'slidekit-editorial'));

  if (scene) {
    return (
      <div className={`relative w-full h-full select-none flex items-center justify-center ${className}`}>
        <UnifiedSceneView
          scene={scene as unknown as UnifiedSceneIR}
          fallbackSvg={svg}
          theme={resolvedTheme}
          playback={
            playback ?? {
              ...(resolvedStepIndex !== undefined ? { stepIndex: resolvedStepIndex } : {}),
              progress: 1,
              animatePaths: effectiveAnimate,
            }
          }
          latexOverlay={{ enabled: showLatexOverlay, mode: 'dom-overlay' }}
          interactive={interactive ?? interactiveHitTest ?? true}
          hitTestTolerancePx={hitTestTolerancePx}
          ariaLabel={ariaLabel}
        />
      </div>
    );
  }

  const result = useMemo(() => {
    try {
      const markup = svg ?? (render ? render() : '');
      return { markup, error: null as unknown };
    } catch (err) {
      return { markup: '', error: err };
    }
  }, [svg, render]);

  if (result.error) {
    return <FastComputeErrorBox error={result.error} dark={dark} />;
  }

  return (
    <div
      role="img"
      aria-label={ariaLabel}
      className={`w-full h-full flex items-center justify-center [&_svg]:w-full [&_svg]:h-full [&_svg]:max-w-full [&_svg]:max-h-full [&_svg]:block ${className}`}
      dangerouslySetInnerHTML={{ __html: result.markup }}
    />
  );
}
