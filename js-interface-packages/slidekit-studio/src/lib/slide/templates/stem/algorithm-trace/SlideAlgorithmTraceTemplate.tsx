'use client';

import { useEffect } from 'react';
import type { AlgorithmFrame, TemplateProps } from '@webdocs/domain-visuals/contracts';
import { computeFastGraphTrace, FastSceneView } from '../../../../compute';
import { useSlideStep } from '../../../../core/state/StepContext';
import { useSlideTheme } from '../../../../core/tokens';
import { SlideTraceTable } from '../../../../domains/code';
import { SplitSlideLayout } from '../../../../layouts/split';
import { SlideCodeBlock } from '../../../../primitives/code/SlideCodeBlock';
import { SlideRichMathText } from '../../../../primitives/typography/SlideRichMathText';
import { FitCode } from '../../shared/FitCode';
import { isSparse, SparseStage } from '../../shared/SparseStage';
import { defineSlideTemplate } from '../../shared/define-slide-template';
import { StemFacts, StemFigure } from '../parts';
import { algorithmTraceProfile } from './profile';

export type SlideAlgorithmTraceTemplateProps = TemplateProps<'slide', 'algorithm-trace'>;

/** Mảng ở một bước: chỉ số, giá trị, con trỏ, lời giải thích và bất biến. */
function ArrayFrame({ frame, targetLabel }: { readonly frame: AlgorithmFrame; readonly targetLabel?: string }) {
  const theme = useSlideTheme();
  const { colors, spacing, textSizes } = theme;
  const small = { fontSize: textSizes.caption };
  return (
    <div data-part="trace-frame" style={{ display: 'flex', flexDirection: 'column', gap: spacing[16] }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: spacing[16], fontSize: textSizes.body, fontWeight: 700 }}>
        <span>{frame.stepLabel}</span>
        <span style={{ fontFamily: theme.fonts.mono, fontWeight: 400 }}>{targetLabel}</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${frame.values.length}, minmax(0, 1fr))`, gap: spacing[4] }}>
        {frame.values.map((value, index) => {
          const state = frame.cellStates[index] ?? 'default';
          const marks = frame.pointers.filter((pointer) => pointer.index === index);
          const marked = state === 'active' || state === 'sorted';
          return (
            <div key={index} data-cell-state={state} style={{ textAlign: 'center', minWidth: 0 }}>
              <div style={{ fontSize: textSizes.label, color: colors.textSecondary, fontFamily: theme.fonts.mono }}>{index}</div>
              <div
                style={{
                  padding: `${spacing[8]}px 0`,
                  border: `${marked ? theme.stroke.emphasis : theme.stroke.grid}px solid ${marked ? colors.accent : colors.border}`,
                  borderRadius: theme.radius.sm,
                  backgroundColor: marked ? colors.surface : undefined,
                  color: state === 'eliminated' ? colors.textSecondary : colors.textPrimary,
                  textDecoration: state === 'eliminated' ? 'line-through' : undefined,
                  fontSize: textSizes.body,
                  fontWeight: marked ? 700 : 400,
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {value}
              </div>
              <div style={{ fontSize: textSizes.label, fontWeight: 600, minHeight: '1.5em' }}>
                {marks.map((mark) => mark.label).join(', ')}
              </div>
            </div>
          );
        })}
      </div>
      <SlideRichMathText content={frame.detail} lineHeight={1.4} style={small} />
      <div style={{ borderLeft: `${theme.stroke.emphasis}px solid ${colors.accent}`, paddingLeft: spacing[12] }}>
        <SlideRichMathText content={frame.invariant} lineHeight={1.4} style={small} />
      </div>
    </div>
  );
}

/** Dòng "3" hoặc "3-5"; mỗi bước của slide là một khung mảng. */
function AlgorithmTraceBody({
  traceTable,
  timeComplexity,
  spaceComplexity,
  frames: givenFrames = [],
  targetLabel,
  code,
  language,
  filename,
  fastGraphDemo,
  fastGraphSource,
  fastGraphTarget,
  title,
}: SlideAlgorithmTraceTemplateProps) {
  const theme = useSlideTheme();
  const { spacing } = theme;
  const { currentStep, isWithinDeck, registerStep, printMode } = useSlideStep();

  const graph =
    fastGraphDemo || (fastGraphSource && fastGraphTarget)
      ? computeFastGraphTrace({ source: fastGraphSource, target: fastGraphTarget, theme: theme.id })
      : null;
  const frames: readonly AlgorithmFrame[] = graph
    ? graph.frames.map(({ codeLines, explanation, invariantNote, pointers, ...frame }) => ({
        ...frame,
        lines: codeLines,
        detail: explanation,
        invariant: invariantNote,
        pointers: pointers.map(({ index, label }) => ({ index, label })),
      }))
    : givenFrames;

  const steps = frames.length;
  useEffect(() => {
    if (!isWithinDeck) return;
    const cleanups = Array.from({ length: Math.max(0, steps - 1) }, (_, index) => registerStep(index + 1));
    return () => cleanups.forEach((cleanup) => cleanup());
  }, [isWithinDeck, steps, registerStep]);

  // Ngoài bộ slide và khi in thì hiện khung cuối, là kết quả.
  const index = !isWithinDeck || printMode ? steps - 1 : Math.min(steps - 1, Math.max(0, currentStep));
  const frame = frames[index];

  const facts = [
    ...(targetLabel && !frame ? [{ label: 'Cần tìm', value: targetLabel }] : []),
    ...(timeComplexity ? [{ label: 'Thời gian', value: timeComplexity }] : []),
    ...(spaceComplexity ? [{ label: 'Bộ nhớ phụ', value: spaceComplexity }] : []),
  ];

  // Bảng vết một hai hàng: mỗi hàng là một thẻ lớn, hàng cuối là kết quả.
  if (traceTable && !code && !graph && !frame && facts.length === 0) {
    const rows = traceTable.steps.map((row) => traceTable.columns.map((column) => `${column} = ${row.values[column] ?? ''}`).join(', '));
    if (isSparse(rows.length, rows)) {
      return (
        <SparseStage
          label="Các bước chạy"
          connector="→"
          items={traceTable.steps.map((row, position) => ({ mark: `Bước ${row.step}`, title: rows[position], accent: position === rows.length - 1 }))}
        />
      );
    }
  }

  const main = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: spacing[16], minWidth: 0 }}>
      {graph ? <FastSceneView svg={graph.svg} ariaLabel={title} /> : null}
      {traceTable ? <StemFigure max={720}>{(width) => <SlideTraceTable {...traceTable} width={width} />}</StemFigure> : null}
      {frame ? <ArrayFrame frame={frame} targetLabel={targetLabel} /> : null}
    </div>
  );

  if (!code) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: spacing[16] }}>
        {main}
        {facts.length > 0 ? <StemFacts items={facts} dense /> : null}
      </div>
    );
  }

  // Mã có dòng dài thì cột mã được phần rộng hơn.
  const longLines = code.split('\n').some((line) => line.length > 40);

  return (
    <SplitSlideLayout
      ratio={longLines ? [5, 4] : [1, 1]}
      align="start"
      style={{ height: 'auto' }}
      primary={
        <div style={{ display: 'flex', flexDirection: 'column', gap: spacing[12], minWidth: 0 }}>
          <FitCode>
            <SlideCodeBlock code={code} title={filename} language={language} highlightLines={frame?.lines} printMode={printMode} />
          </FitCode>
          {facts.length > 0 ? <StemFacts items={facts} dense /> : null}
        </div>
      }
      secondary={main}
    />
  );
}

export const SlideAlgorithmTraceTemplate = defineSlideTemplate(algorithmTraceProfile, AlgorithmTraceBody);
