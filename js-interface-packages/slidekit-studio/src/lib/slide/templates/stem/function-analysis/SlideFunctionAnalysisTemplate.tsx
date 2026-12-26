'use client';

import { useMemo, type CSSProperties } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { CanonicalThemeId } from '@webdocs/scene-renderer';
import { CANONICAL_TEMPLATE_SAMPLES } from '@webdocs/domain-visuals/templates';
import { themeCssVars } from '@webdocs/scene-renderer/theme';
import { SlideThemeProvider, useSlideTheme } from '../../../../core/tokens';
import { useSlideStep } from '../../../../core/state/StepContext';
import type { FunctionPlotSpec } from '../../../../core/types';
import {
  SlideFootnoteReferenceBar,
  SlideLiveFormulaInspector,
  type FormulaExpressionPart,
  type FormulaTokenTerm,
} from '../../../../primitives';
import { sampleFunctionCurve } from '../../shared/stem-geometry';
import { FastSceneView, computeFastCalcPlot } from '../../../../compute';
import { SlideVariationTable, type SlideVariationTableProps } from '../../../../domains/math';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';

export interface SlideFunctionAnalysisTemplateProps {
  readonly eyebrow?: string;
  readonly sectionCode?: string;
  readonly title?: string;
  readonly subtitle?: string;
  readonly plot?: FunctionPlotSpec;
  readonly fastCalcExpression?: string;
  readonly variationTable?: Omit<SlideVariationTableProps, 'theme'>;
  readonly formulaTitle?: string;
  readonly equationTag?: string;
  readonly formulaParts?: FormulaExpressionPart[];
  readonly formulaTerms?: FormulaTokenTerm[];
  readonly sourceCitation?: string;
  readonly sectionTag?: string;
  readonly theme?: CanonicalThemeId;
}

const FUNCTION_ANALYSIS_SAMPLE = CANONICAL_TEMPLATE_SAMPLES['function-analysis'];

export const slideFunctionAnalysisSampleProps: Required<
  Omit<SlideFunctionAnalysisTemplateProps, 'theme' | 'fastCalcExpression' | 'variationTable'>
> = {
  eyebrow: FUNCTION_ANALYSIS_SAMPLE.defaultEyebrow,
  sectionCode: FUNCTION_ANALYSIS_SAMPLE.groupTag,
  title: FUNCTION_ANALYSIS_SAMPLE.defaultTitle,
  subtitle:
    'Phân tích hàm đa thức bậc ba qua dấu đạo hàm bậc nhất f′(x), điểm uốn f″(x) = 0 và phần diện tích tích phân trên đoạn [−1, 2].',
  plot: {
    preset: 'cubic-extrema',
    xMin: -3,
    xMax: 4,
    yMin: -4,
    yMax: 4,
    xLabel: 'x',
    yLabel: 'f(x)',
    integralRange: [-1, 2],
    keyPoints: [
      { id: 'kp-max', x: -1, y: 2.167, label: 'Cực đại (−1, 13/6)', kind: 'extremum' },
      { id: 'kp-inf', x: 0.5, y: -0.083, label: 'Điểm uốn (0.5, −0.08)', kind: 'inflection' },
      { id: 'kp-min', x: 2, y: -2.333, label: 'Cực tiểu (2, −7/3)', kind: 'extremum' },
    ],
  },
  formulaTitle: 'Giải phẫu Biểu thức & Đạo hàm',
  equationTag: 'Eq. (3.4)',
  formulaParts: [
    { latex: 'f(x) = ' },
    { latex: '\\frac{1}{3}x^3', termId: 'cubic' },
    { latex: ' - \\frac{1}{2}x^2', termId: 'quad' },
    { latex: ' - 2x + 1', termId: 'linear' },
  ],
  formulaTerms: [
    {
      id: 'cubic',
      symbolLatex: '\\tfrac{1}{3}x^3',
      label: 'Số hạng dẫn bậc 3',
      description: 'Quyết định chiều hướng vô cực (+∞ khi x → +∞) và đạo hàm bậc 2 tuyến tính f″(x) = 2x − 1.',
      colorIndex: 0,
    },
    {
      id: 'quad',
      symbolLatex: '-\\tfrac{1}{2}x^2',
      label: 'Độ lệch điểm uốn',
      description: 'Dịch chuyển tâm đối xứng của đồ thị sang x = 1/2 nơi f″(x) đổi dấu từ lõm sang lồi.',
      colorIndex: 1,
    },
    {
      id: 'linear',
      symbolLatex: '-2x + 1',
      label: 'Hệ số tạo hai cực trị',
      description: 'Làm f′(x) = (x + 1)(x − 2) có hai nghiệm phân biệt x = −1 và x = 2.',
      colorIndex: 2,
    },
  ],
  sourceCitation: 'Stewart, J. Calculus: Early Transcendentals · Ch. 4 Applications of Differentiation.',
  sectionTag: 'Toán Giải tích · Function Analysis',
};

export function buildSlideFunctionAnalysisMdx(props: SlideFunctionAnalysisTemplateProps): string {
  const merged = { ...slideFunctionAnalysisSampleProps, ...props };
  return buildStandardMdxSnippet('SlideFunctionAnalysisTemplate', merged.title, merged as Record<string, unknown>);
}

export function buildSlideFunctionAnalysisJsx(props: SlideFunctionAnalysisTemplateProps): string {
  const merged = { ...slideFunctionAnalysisSampleProps, ...props };
  return buildStandardJsxSnippet(
    'SlideFunctionAnalysisTemplate',
    'FunctionAnalysisSlide',
    merged as Record<string, unknown>,
  );
}

const PLOT_BOX = {
  width: 560,
  height: 360,
  padLeft: 44,
  padRight: 22,
  padTop: 22,
  padBottom: 34,
};

export function SlideFunctionAnalysisTemplate(props: SlideFunctionAnalysisTemplateProps) {
  const theme = useSlideTheme(props.theme);
  const activeId = theme.id;
  const prefersReduced = Boolean(useReducedMotion());
  const { printMode } = useSlideStep();
  const instant = prefersReduced || printMode;

  const merged = { ...slideFunctionAnalysisSampleProps, ...props };
  const geom = useMemo(() => sampleFunctionCurve(merged.plot, PLOT_BOX), [merged.plot]);
  const isBlueprint = activeId === 'blueprint';
  const cssVars = themeCssVars(theme) as CSSProperties;

  return (
    <SlideThemeProvider theme={activeId}>
      <section
        data-slide-theme={activeId}
        data-template-purpose="function-analysis"
        data-template-group={FUNCTION_ANALYSIS_SAMPLE.groupTag}
        aria-label={merged.title}
        style={{ ...cssVars, backgroundColor: 'var(--theme-background)', color: 'var(--theme-text-primary)', fontFamily: 'var(--theme-font-body)' }}
        className={`w-full h-full relative overflow-hidden flex flex-col justify-between px-[64px] pt-[42px] pb-[34px] ${
          isBlueprint ? 'blueprint-grid' : ''
        }`}
      >
        <header className="flex flex-col gap-1.5 border-b pb-3.5" style={{ borderColor: 'var(--theme-border)' }}>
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
              {merged.sectionCode}
            </span>
          </div>
          <h1
            className="font-display text-[34px] leading-[1.16] tracking-[-0.02em] font-semibold"
            style={{ color: 'var(--theme-text-primary)', textWrap: 'balance' }}
          >
            {merged.title}
          </h1>
        </header>

        <div className="grid grid-cols-12 gap-7 items-center flex-1 py-4">
          <motion.div
            initial={instant ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: instant ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-6 border p-5 flex flex-col gap-3"
            style={{ backgroundColor: 'var(--theme-surface)', borderColor: 'var(--theme-border)' }}
          >
            <div
              className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.14em]"
              style={{ color: 'var(--theme-text-secondary)' }}
            >
              <span>ĐỒ THỊ TỌA ĐỘ ĐỀ-CÁC</span>
              <span className="font-semibold" style={{ color: 'var(--theme-accent)' }}>
                x ∈ [{merged.plot.xMin}, {merged.plot.xMax}]
              </span>
            </div>

            {props.variationTable ? (
              <div className="w-full">
                <SlideVariationTable theme={activeId} {...props.variationTable} />
              </div>
            ) : props.fastCalcExpression ? (
              <div className="w-full h-[320px]">
                <FastSceneView
                  ariaLabel={merged.title}
                  render={() =>
                    computeFastCalcPlot({
                      expression: props.fastCalcExpression!,
                      width: PLOT_BOX.width,
                      height: PLOT_BOX.height,
                      bounds: {
                        xMin: merged.plot.xMin,
                        xMax: merged.plot.xMax,
                        yMin: merged.plot.yMin,
                        yMax: merged.plot.yMax,
                      },
                      integralRange: merged.plot.integralRange,
                      theme: activeId,
                    }).svg
                  }
                />
              </div>
            ) : (
              <svg viewBox={`0 0 ${PLOT_BOX.width} ${PLOT_BOX.height}`} className="w-full h-auto overflow-visible" role="img" aria-label={merged.title}>
                {geom.xTicks.map((t) => (
                  <line
                    key={`gx-${t.value}`}
                    x1={t.pos}
                    y1={PLOT_BOX.padTop}
                    x2={t.pos}
                    y2={PLOT_BOX.height - PLOT_BOX.padBottom}
                    stroke="var(--theme-border)"
                    strokeWidth="1"
                    opacity={0.45}
                  />
                ))}
                {geom.yTicks.map((t) => (
                  <line
                    key={`gy-${t.value}`}
                    x1={PLOT_BOX.padLeft}
                    y1={t.pos}
                    x2={PLOT_BOX.width - PLOT_BOX.padRight}
                    y2={t.pos}
                    stroke="var(--theme-border)"
                    strokeWidth="1"
                    opacity={0.45}
                  />
                ))}
                {geom.integralAreaPath && <path d={geom.integralAreaPath} fill="var(--theme-accent)" opacity={0.14} stroke="none" />}
                {geom.asymptoteX !== null && (
                  <line
                    x1={geom.asymptoteX}
                    y1={PLOT_BOX.padTop}
                    x2={geom.asymptoteX}
                    y2={PLOT_BOX.height - PLOT_BOX.padBottom}
                    stroke="#9F1239"
                    strokeWidth="1.5"
                    strokeDasharray="6 4"
                  />
                )}
                <path d={geom.axisXPath} stroke="var(--theme-text-secondary)" strokeWidth="1.4" />
                <path d={geom.axisYPath} stroke="var(--theme-text-secondary)" strokeWidth="1.4" />
                {geom.xTicks.map((t) => (
                  <text
                    key={`tx-${t.value}`}
                    x={t.pos}
                    y={PLOT_BOX.height - 12}
                    textAnchor="middle"
                    fill="var(--theme-text-secondary)"
                    fontSize="11"
                    fontFamily="var(--theme-font-mono)"
                  >
                    {t.value}
                  </text>
                ))}
                {geom.yTicks.map((t) => (
                  <text
                    key={`ty-${t.value}`}
                    x={PLOT_BOX.padLeft - 10}
                    y={t.pos + 4}
                    textAnchor="end"
                    fill="var(--theme-text-secondary)"
                    fontSize="11"
                    fontFamily="var(--theme-font-mono)"
                  >
                    {t.value}
                  </text>
                ))}
                <text
                  x={PLOT_BOX.width - 10}
                  y={geom.origin.y - 8}
                  textAnchor="end"
                  fill="var(--theme-text-primary)"
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="var(--theme-font-mono)"
                >
                  {merged.plot.xLabel ?? 'x'}
                </text>
                <text
                  x={geom.origin.x + 10}
                  y={PLOT_BOX.padTop + 10}
                  textAnchor="start"
                  fill="var(--theme-text-primary)"
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="var(--theme-font-mono)"
                >
                  {merged.plot.yLabel ?? 'f(x)'}
                </text>
                <motion.path
                  d={geom.curvePath}
                  fill="none"
                  stroke="var(--theme-accent)"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  initial={instant ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: instant ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
                />
                {geom.keyPoints.map((kp) => {
                  const color = kp.kind === 'extremum' ? '#9F1239' : '#0F766E';
                  const labelOffsetY = kp.y < 140 ? -12 : 18;
                  return (
                    <g key={kp.id}>
                      <circle cx={kp.x} cy={kp.y} r="5" fill="var(--theme-background)" stroke={color} strokeWidth="2.5" />
                      <text x={kp.x} y={kp.y + labelOffsetY} textAnchor="middle" fill={color} fontSize="11" fontWeight="600">
                        {kp.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            )}

            <p
              className="font-sans text-[12.5px] leading-[1.5] border-t pt-2.5"
              style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-text-secondary)' }}
            >
              {merged.subtitle}
            </p>
          </motion.div>

          <motion.div
            initial={instant ? false : { opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: instant ? 0 : 0.52, delay: instant ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-6"
          >
            <SlideLiveFormulaInspector
              title={merged.formulaTitle}
              equationTag={merged.equationTag}
              parts={merged.formulaParts}
              terms={merged.formulaTerms}
              stepSync
              printMode={printMode}
            />
          </motion.div>
        </div>

        <SlideFootnoteReferenceBar
          sectionTag={merged.sectionTag}
          references={[{ id: 'ref-1', marker: '[1]', text: merged.sourceCitation }]}
        />
      </section>
    </SlideThemeProvider>
  );
}
