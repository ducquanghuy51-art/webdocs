'use client';

import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { CanonicalThemeId } from '@webdocs/scene-renderer';
import { themeCssVars } from '@webdocs/scene-renderer/theme';
import { SlideThemeProvider, useSlideTheme } from '../../../../core/tokens';
import { useSlideStep } from '../../../../core/state/StepContext';
import type { AlgorithmTraceFrame } from '../../../../core/types';
import { SlideCodeBlock, SlideFootnoteReferenceBar } from '../../../../primitives';
import { FastSceneView, computeFastGraphTrace } from '../../../../compute';
import { SlideTraceTable, type SlideTraceTableProps } from '../../../../domains/code';
import { resolveAlgorithmTraceFrame } from '../../shared/stem-geometry';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';

export interface SlideAlgorithmTraceTemplateProps {
  readonly eyebrow?: string;
  readonly sectionCode?: string;
  readonly title?: string;
  readonly filename?: string;
  readonly language?: string;
  readonly code?: string;
  readonly targetLabel?: string;
  readonly timeComplexity?: string;
  readonly spaceComplexity?: string;
  readonly frames?: AlgorithmTraceFrame[];
  readonly fastGraphDemo?: boolean;
  readonly fastGraphSource?: string;
  readonly fastGraphTarget?: string;
  readonly traceTable?: Omit<SlideTraceTableProps, 'theme'>;
  readonly sourceCitation?: string;
  readonly sectionTag?: string;
  readonly theme?: CanonicalThemeId;
}

export const slideAlgorithmTraceSampleProps: Required<
  Omit<SlideAlgorithmTraceTemplateProps, 'theme' | 'fastGraphDemo' | 'fastGraphSource' | 'fastGraphTarget' | 'traceTable'>
> = {
  eyebrow: 'Khoa học Máy tính · Truy vết Trạng thái Giải thuật',
  sectionCode: 'ALGO · BINARY SEARCH',
  title: 'Truy vết Tìm kiếm Nhị phân & Bất biến Đoạn Tìm kiếm [lo, hi]',
  filename: 'binarySearch.ts',
  language: 'typescript',
  code: `function binarySearch(a: number[], target: number): number {
  let lo = 0, hi = a.length - 1;
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (a[mid] === target) return mid;
    if (a[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`,
  targetLabel: 'target = 23',
  timeComplexity: 'O(log n)',
  spaceComplexity: 'O(1)',
  frames: [
    {
      id: 'f1',
      stepLabel: 'Bước 1 · Khởi tạo',
      codeLines: '2-4',
      explanation: 'Tính mid = 3 (a[3] = 16 < 23). Vì mảng tăng dần, loại bỏ toàn bộ nửa trái [0..3].',
      values: [4, 7, 11, 16, 23, 31, 42, 58],
      pointers: [
        { index: 0, label: 'lo', tone: 'positive' },
        { index: 3, label: 'mid', tone: 'accent' },
        { index: 7, label: 'hi', tone: 'warning' },
      ],
      cellStates: ['default', 'default', 'default', 'active', 'default', 'default', 'default', 'default'],
      invariantNote: 'Bất biến: Nếu 23 ∈ a thì 23 ∈ a[0..7] (8 phần tử).',
    },
    {
      id: 'f2',
      stepLabel: 'Bước 2 · Thu hẹp nửa phải',
      codeLines: '4-7',
      explanation: 'Cập nhật lo = 4, tính mid = 5 (a[5] = 31 > 23). Loại bỏ nửa phải [5..7].',
      values: [4, 7, 11, 16, 23, 31, 42, 58],
      pointers: [
        { index: 4, label: 'lo', tone: 'positive' },
        { index: 5, label: 'mid', tone: 'accent' },
        { index: 7, label: 'hi', tone: 'warning' },
      ],
      cellStates: ['eliminated', 'eliminated', 'eliminated', 'eliminated', 'default', 'active', 'default', 'default'],
      invariantNote: 'Bất biến: 23 ∈ a[4..7] — không gian tìm kiếm giảm còn 4 phần tử.',
    },
    {
      id: 'f3',
      stepLabel: 'Bước 3 · Hội tụ đích',
      codeLines: '4-5',
      explanation: 'Cập nhật hi = 4 ⇒ lo = mid = hi = 4. Khớp a[4] === 23, trả về chỉ số 4.',
      values: [4, 7, 11, 16, 23, 31, 42, 58],
      pointers: [{ index: 4, label: 'lo=mid=hi', tone: 'positive' }],
      cellStates: ['eliminated', 'eliminated', 'eliminated', 'eliminated', 'sorted', 'eliminated', 'eliminated', 'eliminated'],
      invariantNote: 'Kết luận: Tìm thấy sau đúng 3 phép so sánh = ⌈log₂(8)⌉.',
    },
  ],
  sourceCitation: 'Cormen, T. H. et al. Introduction to Algorithms (CLRS), Ch. 2 Loop Invariants.',
  sectionTag: 'Giải thuật · Algorithm Trace',
};

export function buildSlideAlgorithmTraceMdx(props: SlideAlgorithmTraceTemplateProps): string {
  const merged = { ...slideAlgorithmTraceSampleProps, ...props };
  return buildStandardMdxSnippet('SlideAlgorithmTraceTemplate', merged.title, merged as Record<string, unknown>);
}

export function buildSlideAlgorithmTraceJsx(props: SlideAlgorithmTraceTemplateProps): string {
  const merged = { ...slideAlgorithmTraceSampleProps, ...props };
  return buildStandardJsxSnippet(
    'SlideAlgorithmTraceTemplate',
    'AlgorithmTraceSlide',
    merged as Record<string, unknown>,
  );
}

export function SlideAlgorithmTraceTemplate(props: SlideAlgorithmTraceTemplateProps) {
  const theme = useSlideTheme(props.theme);
  const activeId = theme.id;
  const prefersReduced = Boolean(useReducedMotion());
  const { currentStep, isWithinDeck, registerStep, printMode } = useSlideStep();
  const [manualFrame, setManualFrame] = useState(1);

  const merged = { ...slideAlgorithmTraceSampleProps, ...props };
  const isBlueprint = activeId === 'blueprint';
  const cssVars = themeCssVars(theme) as CSSProperties;

  const enableFastGraph = Boolean(
    props.fastGraphDemo || (props.fastGraphSource?.trim() && props.fastGraphTarget?.trim()),
  );
  const graphTrace = useMemo(() => {
    if (!enableFastGraph) return null;
    try {
      return computeFastGraphTrace({
        source: props.fastGraphSource?.trim() || undefined,
        target: props.fastGraphTarget?.trim() || undefined,
        theme: activeId,
      });
    } catch {
      return null;
    }
  }, [enableFastGraph, props.fastGraphSource, props.fastGraphTarget, activeId]);
  const effectiveFrames = graphTrace ? graphTrace.frames : merged.frames;

  useEffect(() => {
    if (!isWithinDeck) return;
    const cleanups = effectiveFrames.map((_, idx) => registerStep(idx + 1));
    return () => cleanups.forEach((fn) => fn());
  }, [isWithinDeck, effectiveFrames, registerStep]);

  const activeStep = printMode
    ? effectiveFrames.length
    : isWithinDeck && Number.isFinite(currentStep) && currentStep > 0
      ? currentStep
      : manualFrame;

  const resolved = resolveAlgorithmTraceFrame(effectiveFrames, activeStep);
  const instant = prefersReduced || printMode;

  return (
    <SlideThemeProvider theme={activeId}>
      <section
        data-slide-theme={activeId}
        aria-label={merged.title}
        style={{ ...cssVars, backgroundColor: 'var(--theme-background)', color: 'var(--theme-text-primary)', fontFamily: 'var(--theme-font-body)' }}
        className={`w-full h-full relative overflow-hidden flex flex-col justify-between px-[64px] pt-[38px] pb-[32px] ${
          isBlueprint ? 'blueprint-grid' : ''
        }`}
      >
        <header className="flex flex-col gap-1.5 border-b pb-3" style={{ borderColor: 'var(--theme-border)' }}>
          <div className="flex items-baseline justify-between">
            <span
              className="font-sans text-[12px] font-semibold uppercase tracking-[0.18em]"
              style={{ color: 'var(--theme-accent)' }}
            >
              {merged.eyebrow}
            </span>
            <span
              className="font-mono text-[11px] uppercase tracking-[0.14em] tabular-nums"
              style={{ color: 'var(--theme-text-secondary)' }}
            >
              {merged.sectionCode} · TIME {merged.timeComplexity} · SPACE {merged.spaceComplexity}
            </span>
          </div>
          <h1
            className="font-display text-[30px] leading-[1.16] tracking-[-0.02em] font-semibold"
            style={{ color: 'var(--theme-text-primary)', textWrap: 'balance' }}
          >
            {merged.title}
          </h1>
        </header>

        <div className="grid grid-cols-12 gap-7 items-stretch flex-1 py-4">
          <div className="col-span-6 flex flex-col justify-between gap-3">
            <SlideCodeBlock
              style={{ fontSize: 'calc(var(--theme-size-code) - 4px)' }}
              code={merged.code}
              title={merged.filename}
              language={merged.language}
              highlightLines={resolved.frame.codeLines}
              printMode={printMode}
            />

            <div
              className="border px-4 py-3 flex items-center justify-between"
              style={{ backgroundColor: 'var(--theme-surface)', borderColor: 'var(--theme-border)' }}
            >
              <span
                className="font-mono text-[11px] uppercase tracking-[0.12em]"
                style={{ color: 'var(--theme-text-secondary)' }}
              >
                ĐỘ PHỨC TẠP CHUẨN
              </span>
              <div className="flex items-center gap-5 font-mono text-[13px] font-bold tabular-nums">
                <span style={{ color: 'var(--theme-accent)' }}>Time: {merged.timeComplexity}</span>
                <span style={{ color: 'var(--theme-text-primary)' }}>Space: {merged.spaceComplexity}</span>
              </div>
            </div>
          </div>

          <div
            className="col-span-6 border p-5 flex flex-col justify-between gap-4"
            style={{ backgroundColor: 'var(--theme-surface)', borderColor: 'var(--theme-border)' }}
          >
            {props.traceTable && <SlideTraceTable theme={activeId} {...props.traceTable} />}
            {graphTrace && (
              <div
                className="w-full h-[145px] border rounded p-1.5"
                style={{ backgroundColor: 'var(--theme-background)', borderColor: 'var(--theme-border)' }}
              >
                <FastSceneView svg={graphTrace.svg} ariaLabel={merged.title} />
              </div>
            )}

            <div
              className="flex items-center justify-between border-b pb-2.5"
              style={{ borderColor: 'var(--theme-border)' }}
            >
              <div className="flex items-center gap-2">
                <span
                  className="font-mono text-[11.5px] font-bold uppercase tracking-[0.12em]"
                  style={{ color: 'var(--theme-accent)' }}
                >
                  {resolved.frame.stepLabel}
                </span>
                <span className="font-mono text-[11px] font-semibold" style={{ color: 'var(--theme-text-secondary)' }}>
                  · {merged.targetLabel}
                </span>
              </div>
              <div className="flex items-center gap-1" role="tablist" aria-label="Chọn bước truy vết">
                {effectiveFrames.map((fr, idx) => {
                  const isSelected = idx === resolved.frameIndex;
                  return (
                    <button
                      key={fr.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setManualFrame(idx + 1)}
                      className="px-2 py-0.5 font-mono text-[11px] tabular-nums border transition-colors cursor-pointer"
                      style={{
                        backgroundColor: isSelected ? 'var(--theme-accent)' : 'var(--theme-background)',
                        color: isSelected ? '#ffffff' : 'var(--theme-text-secondary)',
                        borderColor: isSelected ? 'var(--theme-accent)' : 'var(--theme-border)',
                      }}
                    >
                      #{idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="py-4 flex flex-col gap-3">
              <div className="grid grid-cols-8 gap-2">
                {resolved.frame.values.map((val, idx) => {
                  const state = resolved.frame.cellStates[idx] ?? 'default';
                  const ptrs = resolved.activePointersByCell.get(idx) ?? [];
                  const cellBorder =
                    state === 'sorted'
                      ? '#0F766E'
                      : state === 'active'
                        ? 'var(--theme-accent)'
                        : 'var(--theme-border)';

                  return (
                    <div key={idx} className="flex flex-col items-center gap-1.5">
                      <span className="font-mono text-[10px] tabular-nums" style={{ color: 'var(--theme-text-secondary)' }}>
                        [{idx}]
                      </span>
                      <motion.div
                        animate={instant ? undefined : { scale: state === 'active' || state === 'sorted' ? 1.05 : 1 }}
                        transition={{ duration: 0.25 }}
                        className={`w-full h-[54px] border-2 flex items-center justify-center font-mono text-[17px] font-bold tabular-nums ${
                          state === 'eliminated' ? 'opacity-40 line-through' : ''
                        }`}
                        style={{
                          backgroundColor: 'var(--theme-background)',
                          borderColor: cellBorder,
                          color: state === 'sorted' ? '#0F766E' : 'var(--theme-text-primary)',
                        }}
                      >
                        {val}
                      </motion.div>
                      <div className="min-h-[20px] flex flex-col items-center gap-0.5">
                        {ptrs.map((p) => (
                          <span
                            key={p.label}
                            className="font-mono text-[10px] font-bold leading-tight"
                            style={{ color: p.tone === 'positive' ? '#0F766E' : p.tone === 'warning' ? '#B45309' : 'var(--theme-accent)' }}
                          >
                            ▲ {p.label}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div
                className="flex items-center justify-between text-[11px] font-mono border-t pt-2"
                style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-text-secondary)' }}
              >
                <span>Vùng khả dụng: {resolved.activeWindowSize} phần tử</span>
                <span>Đã loại: {resolved.eliminatedCount}</span>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 border-t pt-3.5" style={{ borderColor: 'var(--theme-border)' }}>
              <p className="font-sans text-[14px] leading-[1.55]" style={{ color: 'var(--theme-text-primary)' }}>
                {resolved.frame.explanation}
              </p>
              <div
                className="border px-3.5 py-2 font-mono text-[12px]"
                style={{ backgroundColor: 'var(--theme-background)', borderColor: 'var(--theme-border)', color: 'var(--theme-accent)' }}
              >
                {resolved.frame.invariantNote}
              </div>
            </div>
          </div>
        </div>

        <SlideFootnoteReferenceBar
          sectionTag={merged.sectionTag}
          references={[{ id: 'ref-1', marker: '[1]', text: merged.sourceCitation }]}
        />
      </section>
    </SlideThemeProvider>
  );
}
