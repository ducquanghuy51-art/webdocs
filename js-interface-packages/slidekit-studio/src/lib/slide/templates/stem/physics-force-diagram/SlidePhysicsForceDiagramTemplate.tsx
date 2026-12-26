'use client';

import { useMemo, type CSSProperties } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { CanonicalThemeId } from '@webdocs/scene-renderer';
import { themeCssVars } from '@webdocs/scene-renderer/theme';
import { SlideThemeProvider, useSlideTheme } from '../../../../core/tokens';
import { useSlideStep } from '../../../../core/state/StepContext';
import type { PhysicsForceVector, PhysicsQuantityItem } from '../../../../core/types';
import { SlideEquationDerivation, SlideFootnoteReferenceBar } from '../../../../primitives';
import type { EquationStepItem } from '@webdocs/domain-visuals/contracts';
import { computeForceVectorGeometry } from '../../shared/stem-geometry';
import { SlideForceVector } from '../../../../domains/physics';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';

export interface SlidePhysicsForceDiagramTemplateProps {
  readonly eyebrow?: string;
  readonly sectionCode?: string;
  readonly title?: string;
  readonly diagramLabel?: string;
  readonly inclineAngleDeg?: number;
  readonly useDomainVisual?: boolean;
  readonly bodyLabel?: string;
  readonly vectors?: PhysicsForceVector[];
  readonly equationTitle?: string;
  readonly equations?: EquationStepItem[];
  readonly quantities?: PhysicsQuantityItem[];
  readonly sourceCitation?: string;
  readonly sectionTag?: string;
  readonly theme?: CanonicalThemeId;
}

export const slidePhysicsForceDiagramSampleProps: Required<
  Omit<SlidePhysicsForceDiagramTemplateProps, 'theme' | 'useDomainVisual'>
> = {
  eyebrow: 'Cơ học Cổ điển · Sơ đồ Lực Tự do (Free-Body Diagram)',
  sectionCode: 'MECH · NEWTON II',
  title: 'Phân tích Hệ lực trên Mặt phẳng Nghiêng góc α = 30° có Ma sát',
  diagramLabel: 'Hệ quy chiếu gắn với mặt phẳng nghiêng (Ox ∥ mặt nghiêng, Oy ⊥ mặt nghiêng)',
  inclineAngleDeg: 30,
  bodyLabel: 'm = 5.0 kg',
  vectors: [
    { id: 'n', symbol: 'N', label: 'Phản lực', angleDeg: 120, magnitude: 0.97, valueLabel: '42.4', unit: 'N', colorRole: 'accent' },
    { id: 'p', symbol: 'P', label: 'Trọng lực', angleDeg: 270, magnitude: 1.12, valueLabel: '49.0', unit: 'N', colorRole: 'negative' },
    { id: 'fms', symbol: 'F_ms', label: 'Ma sát trượt', angleDeg: 30, magnitude: 0.194, valueLabel: '8.5', unit: 'N', colorRole: 'warning' },
    { id: 'a', symbol: 'a', label: 'Gia tốc', angleDeg: 210, magnitude: 0.72, valueLabel: '3.20', unit: 'm/s²', colorRole: 'positive' },
  ],
  equationTitle: 'Phương trình Định luật II Newton theo hai trục',
  equations: [
    { latex: '\\sum F_y &= N - P\\cos\\alpha = 0', detail: 'Cân bằng theo Oy' },
    { latex: 'F_{\\text{ms}} &= \\mu_k N = \\mu_k mg\\cos\\alpha', detail: 'Ma sát trượt' },
    { latex: 'm a_x &= mg\\sin\\alpha - \\mu_k mg\\cos\\alpha', detail: 'Chiếu lên trục Ox' },
    { latex: 'a_x &= g(\\sin 30^\\circ - 0.20\\cos 30^\\circ) \\approx 3.20\\;\\text{m/s}^2', detail: 'Kết quả SI', emphasis: true },
  ],
  quantities: [
    { id: 'q1', symbol: 'm', name: 'Khối lượng vật', value: '5.0', unit: 'kg' },
    { id: 'q2', symbol: 'α', name: 'Góc nghiêng', value: '30', unit: '°' },
    { id: 'q3', symbol: 'μ_k', name: 'Hệ số ma sát', value: '0.20', unit: '—' },
    { id: 'q4', symbol: 'g', name: 'Gia tốc trọng trường', value: '9.80', unit: 'm/s²' },
  ],
  sourceCitation: 'Halliday, D., Resnick, R. & Walker, J. Fundamentals of Physics, Ch. 6.',
  sectionTag: 'Vật lý Cơ học · FBD Plate',
};

export function buildSlidePhysicsForceDiagramMdx(props: SlidePhysicsForceDiagramTemplateProps): string {
  const merged = { ...slidePhysicsForceDiagramSampleProps, ...props };
  return buildStandardMdxSnippet('SlidePhysicsForceDiagramTemplate', merged.title, merged as Record<string, unknown>);
}

export function buildSlidePhysicsForceDiagramJsx(props: SlidePhysicsForceDiagramTemplateProps): string {
  const merged = { ...slidePhysicsForceDiagramSampleProps, ...props };
  return buildStandardJsxSnippet(
    'SlidePhysicsForceDiagramTemplate',
    'PhysicsForceDiagramSlide',
    merged as Record<string, unknown>,
  );
}

const ROLE_COLORS: Record<string, string> = {
  accent: '#1E40AF',
  positive: '#0F766E',
  negative: '#9F1239',
  warning: '#B45309',
  neutral: '#334155',
};

const ROLE_TONES = {
  accent: 'info',
  positive: 'success',
  negative: 'danger',
  warning: 'warning',
  neutral: 'neutral',
} as const;

/** `F_ms` là F chỉ số dưới "ms". */
const toSymbolLatex = (symbol: string) => symbol.replace(/_([A-Za-z]{2,})$/, '_{\\text{$1}}');

export function SlidePhysicsForceDiagramTemplate(props: SlidePhysicsForceDiagramTemplateProps) {
  const theme = useSlideTheme(props.theme);
  const activeId = theme.id;
  const prefersReduced = Boolean(useReducedMotion());
  const { printMode } = useSlideStep();
  const instant = prefersReduced || printMode;

  const merged = { ...slidePhysicsForceDiagramSampleProps, ...props };
  const originX = 250;
  const originY = 178;
  const arrows = useMemo(
    () => computeForceVectorGeometry(merged.vectors, originX, originY, 102),
    [merged.vectors],
  );
  const incline = merged.inclineAngleDeg ?? 30;
  const isBlueprint = activeId === 'blueprint';
  const cssVars = themeCssVars(theme) as CSSProperties;

  return (
    <SlideThemeProvider theme={activeId}>
      <section
        data-slide-theme={activeId}
        aria-label={merged.title}
        style={{ ...cssVars, backgroundColor: 'var(--theme-background)', color: 'var(--theme-text-primary)', fontFamily: 'var(--theme-font-body)' }}
        className={`w-full h-full relative overflow-hidden flex flex-col justify-between px-[64px] pt-[40px] pb-[34px] ${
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
            className="font-display text-[32px] leading-[1.16] tracking-[-0.02em] font-semibold"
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
              <span>FREE-BODY DIAGRAM</span>
              <span className="font-semibold" style={{ color: 'var(--theme-accent)' }}>
                SI UNITS
              </span>
            </div>

            {props.useDomainVisual ? (
              <SlideForceVector
                theme={activeId}
                bodyLabel={merged.bodyLabel}
                inclineAngleDeg={incline}
                vectors={merged.vectors.map((v) => ({
                  label: v.label,
                  symbolLatex: toSymbolLatex(v.symbol),
                  angleDeg: v.angleDeg,
                  magnitude: v.magnitude,
                  valueLabel: v.valueLabel,
                  unit: v.unit,
                  tone: ROLE_TONES[v.colorRole ?? 'accent'],
                }))}
              />
            ) : (
              <svg viewBox="0 0 500 340" className="w-full h-auto overflow-visible" role="img" aria-label={merged.diagramLabel}>
                <polygon points="55,295 445,295 445,70" fill="var(--theme-background)" stroke="var(--theme-border)" strokeWidth="1.5" />
                <line x1="55" y1="295" x2="445" y2="70" stroke="var(--theme-text-secondary)" strokeWidth="2.2" />
                <text x="122" y="283" fill="var(--theme-text-secondary)" fontSize="12" fontFamily="var(--theme-font-mono)" fontWeight="600">
                  α = {incline}°
                </text>
                <g transform={`translate(${originX}, ${originY}) rotate(${-incline})`}>
                  <rect x="-36" y="-24" width="72" height="48" fill="var(--theme-surface)" stroke="var(--theme-text-primary)" strokeWidth="2" />
                  <text x="0" y="4" textAnchor="middle" fill="var(--theme-text-primary)" fontSize="11.5" fontFamily="var(--theme-font-mono)" fontWeight="700">
                    {merged.bodyLabel}
                  </text>
                </g>
                <circle cx={originX} cy={originY} r="4" fill="var(--theme-text-primary)" />
                {arrows.map((arrow) => {
                  const stroke = ROLE_COLORS[arrow.colorRole] ?? '#1E40AF';
                  return (
                    <g key={arrow.id}>
                      <line x1={arrow.x1} y1={arrow.y1} x2={arrow.x2} y2={arrow.y2} stroke={stroke} strokeWidth="2.8" strokeLinecap="round" />
                      <polygon points={arrow.arrowHeadPoints} fill={stroke} />
                      <text
                        x={arrow.labelX}
                        y={arrow.labelY}
                        textAnchor={arrow.textAnchor}
                        fill={stroke}
                        fontSize="12.5"
                        fontWeight="700"
                        fontFamily="var(--theme-font-mono)"
                      >
                        {arrow.symbol}
                        <tspan fill="var(--theme-text-secondary)" fontWeight="500" fontSize="11">
                          {' '}
                          = {arrow.valueLabel} {arrow.unit}
                        </tspan>
                      </text>
                    </g>
                  );
                })}
              </svg>
            )}

            <p
              className="font-sans text-[12px] border-t pt-2"
              style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-text-secondary)' }}
            >
              {merged.diagramLabel}
            </p>
          </motion.div>

          <motion.div
            initial={instant ? false : { opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: instant ? 0 : 0.52, delay: instant ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-6 flex flex-col gap-4"
          >
            <SlideEquationDerivation
              style={{ fontSize: 'calc(var(--theme-size-code) - 4px)' }}
              title={merged.equationTitle}
              steps={merged.equations}
              stepSync
              printMode={printMode}
            />

            <div className="grid grid-cols-4 gap-2.5">
              {merged.quantities.map((q) => (
                <div
                  key={q.id}
                  className="border px-3 py-2.5 flex flex-col gap-0.5"
                  style={{ backgroundColor: 'var(--theme-surface)', borderColor: 'var(--theme-border)' }}
                >
                  <div className="font-mono text-[11px] font-semibold" style={{ color: 'var(--theme-accent)' }}>
                    {q.symbol}
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="font-mono text-[18px] font-bold tabular-nums" style={{ color: 'var(--theme-text-primary)' }}>
                      {q.value}
                    </span>
                    <span className="font-mono text-[11px]" style={{ color: 'var(--theme-text-secondary)' }}>
                      {q.unit}
                    </span>
                  </div>
                  <div className="font-sans text-[11px] truncate" style={{ color: 'var(--theme-text-secondary)' }}>
                    {q.name}
                  </div>
                </div>
              ))}
            </div>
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
