'use client';

import { useMemo, type CSSProperties, type ReactNode } from 'react';
import { FastComputeErrorBox, type CanonicalThemeId } from '@webdocs/scene-renderer';
import { motion, useReducedMotion } from 'motion/react';
import { themeCssVars } from '@webdocs/scene-renderer/theme';
import { SlideThemeProvider, useSlideTheme } from '../../../../core/tokens';
import type { VisualAnnotation } from '../../../../core/types';
import { SlideDiagramFrame } from '../../../../primitives/surfaces/SlideDiagramFrame';
import {
  FastSceneView,
  computeFastCalcIntegralVisual,
  computeFastGeo3dCube,
  computeFastGeoFigure,
  type IntegralVisualPreset,
} from '../../../../compute';
import { SpotlightDiagramSvg, type VisualDiagramPreset } from './diagrams';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';

export interface SlideVisualSpotlightTemplateProps {
  readonly kicker?: string;
  readonly title?: string;
  readonly figureNumber?: string;
  readonly caption?: string;
  readonly diagramPreset?: VisualDiagramPreset;
  readonly annotations?: VisualAnnotation[];
  readonly fastGeoPreset?: 'euler-line' | 'circumcircle' | 'cube-3d';
  readonly fastCalcPreset?: IntegralVisualPreset;
  readonly visual?: ReactNode;
  readonly theme?: CanonicalThemeId;
}

export const slideVisualSpotlightSampleProps: Required<
  Omit<SlideVisualSpotlightTemplateProps, 'theme' | 'fastGeoPreset' | 'fastCalcPreset' | 'visual'>
> = {
  kicker: 'Trực quan Hình học · Đại số Tuyến tính',
  title: 'Phân rã Trực giao & Sai số Xấp xỉ Bình phương Tối thiểu',
  figureNumber: 'Hình 3.4',
  caption:
    'Hình chiếu vuông góc của véc-tơ u xuống không gian con sinh bởi v tối thiểu hóa chuẩn Euclid của sai số e.',
  diagramPreset: 'vector-projection',
  annotations: [
    {
      id: 'va1',
      code: 'A1',
      title: 'Thành phần song song proj_v(u)',
      detail: 'Tọa độ chiếu duy nhất nằm trên đường thẳng sinh bởi véc-tơ cơ sở v.',
    },
    {
      id: 'va2',
      code: 'A2',
      title: 'Véc-tơ phần dư trực giao e',
      detail: 'Thỏa mãn tích vô hướng e · v = 0, đảm bảo khoảng cách ‖e‖ nhỏ nhất theo định lý Pythagoras.',
    },
    {
      id: 'va3',
      code: 'A3',
      title: 'Ý nghĩa trong Hồi quy Tuyến tính',
      detail: 'Hệ phương trình chuẩn AᵀAx = Aᵀb chính là điều kiện trực giao của sai số dự đoán.',
    },
  ],
};

export function buildSlideVisualSpotlightMdx(props: SlideVisualSpotlightTemplateProps): string {
  const merged = { ...slideVisualSpotlightSampleProps, ...props };
  return buildStandardMdxSnippet('SlideVisualSpotlightTemplate', merged.title, merged as Record<string, unknown>);
}

export function buildSlideVisualSpotlightJsx(props: SlideVisualSpotlightTemplateProps): string {
  const merged = { ...slideVisualSpotlightSampleProps, ...props };
  return buildStandardJsxSnippet(
    'SlideVisualSpotlightTemplate',
    'ProjectionVisualSlide',
    merged as Record<string, unknown>,
  );
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function SlideVisualSpotlightTemplate(props: SlideVisualSpotlightTemplateProps) {
  const theme = useSlideTheme(props.theme);
  const activeId = theme.id;
  const prefersReducedMotion = useReducedMotion();
  const dur = (s: number) => (prefersReducedMotion ? 0 : s);

  const merged = { ...slideVisualSpotlightSampleProps, ...props };
  const isBlueprint = activeId === 'blueprint';
  const cssVars = themeCssVars(theme) as CSSProperties;

  const fastComputeVisual = useMemo(() => {
    if (props.fastCalcPreset) {
      try {
        const scene = computeFastCalcIntegralVisual({
          preset: props.fastCalcPreset,
          width: 480,
          height: 300,
          theme: activeId,
        }).scene;
        return { scene, error: null as unknown };
      } catch (error) {
        return { scene: null, error };
      }
    }
    if (!props.fastGeoPreset) return null;
    try {
      const scene =
        props.fastGeoPreset === 'cube-3d'
          ? computeFastGeo3dCube({ width: 480, height: 300, theme: activeId }).scene
          : computeFastGeoFigure({ preset: props.fastGeoPreset, width: 480, height: 300, theme: activeId }).scene;
      return { scene, error: null as unknown };
    } catch (error) {
      return { scene: null, error };
    }
  }, [props.fastCalcPreset, props.fastGeoPreset, activeId]);

  return (
    <SlideThemeProvider theme={activeId}>
      <section
        data-slide-theme={activeId}
        aria-label={`Trực quan hóa: ${merged.title}`}
        style={{
          ...cssVars,
          backgroundColor: 'var(--theme-background)',
          color: 'var(--theme-text-primary)',
          fontFamily: 'var(--theme-font-body)',
        }}
        className={`w-full h-full relative overflow-hidden flex flex-col justify-between px-[64px] pt-[44px] pb-[36px] ${
          isBlueprint ? 'blueprint-grid' : ''
        }`}
      >
        <header
          className="pb-3 border-b flex items-end justify-between gap-6"
          style={{ borderColor: 'var(--theme-border)' }}
        >
          <div>
            <p
              className="text-[12px] font-semibold uppercase tracking-[0.14em] mb-1.5"
              style={{ color: 'var(--theme-accent)' }}
            >
              {merged.kicker}
            </p>
            <h1
              className="font-display text-[34px] leading-[1.15] font-semibold tracking-[-0.02em]"
              style={{ color: 'var(--theme-text-primary)' }}
            >
              {merged.title}
            </h1>
          </div>
          <span className="font-mono text-[12px] shrink-0" style={{ color: 'var(--theme-text-secondary)' }}>
            70 / 30 SPOTLIGHT
          </span>
        </header>

        <div className="flex-1 grid grid-cols-12 gap-8 items-center py-5 min-h-0">
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur(0.48), ease: EASE }}
            className="col-span-8"
          >
            <SlideDiagramFrame
              aspectRatio="16/9"
              figureNumber={merged.figureNumber}
              caption={merged.caption}
              viewportClassName="border"
            >
              {props.visual ??
                (fastComputeVisual ? (
                  <div className="w-full h-[300px]">
                    {fastComputeVisual.error ? (
                      <FastComputeErrorBox error={fastComputeVisual.error} />
                    ) : (
                      <FastSceneView
                        scene={fastComputeVisual.scene!}
                        theme={activeId}
                        ariaLabel={merged.title}
                      />
                    )}
                  </div>
                ) : (
                  <SpotlightDiagramSvg
                    preset={merged.diagramPreset}
                    palette={{
                      grid: theme.colors.grid,
                      axis: theme.colors.axis,
                      ink: theme.colors.textPrimary,
                      muted: theme.colors.textSecondary,
                      primary: theme.colors.accent,
                      secondary: theme.colors.secondary,
                      surface: theme.colors.surface,
                    }}
                  />
                ))}
            </SlideDiagramFrame>
          </motion.div>

          <aside
            className="col-span-4 flex flex-col justify-center divide-y"
            style={{ borderColor: 'var(--theme-border)' }}
          >
            {merged.annotations.slice(0, 3).map((item, idx) => (
              <motion.div
                key={item.id || idx}
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: dur(0.4), delay: dur(0.14 + idx * 0.08), ease: EASE }}
                className="py-4 first:pt-0 last:pb-0"
                style={{ borderColor: 'var(--theme-border)' }}
              >
                <div className="flex items-center gap-2.5 mb-1.5">
                  <span
                    className="font-mono text-[12px] font-semibold tabular-nums"
                    style={{ color: 'var(--theme-accent)' }}
                  >
                    {item.code}
                  </span>
                  <h2
                    className="text-[16px] font-semibold leading-snug"
                    style={{ color: 'var(--theme-text-primary)' }}
                  >
                    {item.title}
                  </h2>
                </div>
                <p className="text-[14px] leading-[1.55]" style={{ color: 'var(--theme-text-secondary)' }}>
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </aside>
        </div>

        <footer
          className="pt-3 border-t flex items-center justify-between text-[12px] font-mono uppercase"
          style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-text-secondary)' }}
        >
          <span>DIAGRAM FRAME · {merged.figureNumber.toUpperCase()}</span>
          <span>{activeId} THEME</span>
        </footer>
      </section>
    </SlideThemeProvider>
  );
}
