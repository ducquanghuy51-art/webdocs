'use client';

import { useMemo, type CSSProperties } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { CanonicalThemeId } from '@webdocs/scene-renderer';
import { useSlideTheme } from '../../../themes';
import { buildSlideThemeCssVars } from '../../../../core/tokens';
import { Step, useSlideStep } from '../../../../core/state/StepContext';
import type { ChemEnergyState } from '../../../../core/types';
import { FootnoteReferenceBar, MathBlock } from '../../../../primitives';
import { buildReactionEnergyPath } from '../../shared/stem-geometry';
import { SlideEnergyProfile, type SlideEnergyProfileProps } from '../../../../domains/chemistry';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';

export interface ChemMechanismStep {
  id: string;
  stage: string;
  title: string;
  detail: string;
}

export interface SlideChemistryReactionTemplateProps {
  readonly eyebrow?: string;
  readonly sectionCode?: string;
  readonly title?: string;
  readonly equationLatex?: string;
  readonly conditionsLabel?: string;
  readonly energy?: ChemEnergyState;
  readonly energyProfile?: Omit<SlideEnergyProfileProps, 'slideStyle'>;
  readonly mechanismHeading?: string;
  readonly mechanismSteps?: ChemMechanismStep[];
  readonly sourceCitation?: string;
  readonly sectionTag?: string;
  readonly theme?: CanonicalThemeId;
}

export const slideChemistryReactionSampleProps: Required<
  Omit<SlideChemistryReactionTemplateProps, 'theme' | 'energyProfile'>
> = {
  eyebrow: 'Hóa học Hữu cơ · Động hóa học & Cơ chế Phản ứng',
  sectionCode: 'CHEM · SN2 MECHANISM',
  title: 'Cơ chế Thế Nucleophile Lưỡng phân tử S_N2 & Trạng thái Chuyển tiếp',
  equationLatex:
    '\\mathrm{HO}^- + \\mathrm{CH_3Br} \\xrightarrow{\\;\\text{DMSO, } 25^\\circ\\text{C}\\;} \\mathrm{CH_3OH} + \\mathrm{Br}^- \\quad (\\Delta H^\\circ = -75\\;\\text{kJ/mol})',
  conditionsLabel: 'Dung môi phân cực không proton · Phản ứng 1 giai đoạn · Đảo cấu hình Walden',
  energy: {
    reactantsLabel: 'HO⁻ + CH₃Br',
    reactantsEnergy: 75,
    transitionLabel: '[HO···CH₃···Br]‡',
    activationEnergy: 158,
    catalyzedActivationEnergy: 122,
    productsLabel: 'CH₃OH + Br⁻',
    productsEnergy: 22,
    deltaHLabel: 'ΔH = −75 kJ/mol',
    eaLabel: 'Ea = 83 kJ/mol',
    unit: 'kJ/mol',
  },
  mechanismHeading: 'Diễn biến Cơ chế & Quy luật Tốc độ',
  mechanismSteps: [
    {
      id: 'm1',
      stage: '01 · Tấn công phía sau',
      title: 'Nucleophile HO⁻ tiến vào góc 180° đối diện nhóm xuất Br⁻',
      detail: 'Cặp electron tự do tương tác trực tiếp với obitan phản liên kết σ*(C–Br) làm yếu liên kết cũ.',
    },
    {
      id: 'm2',
      stage: '02 · Trạng thái chuyển tiếp ‡',
      title: 'Carbon trung tâm lai hóa sp² phẳng, liên kết năm phần tử',
      detail: 'Liên kết O···C hình thành đồng thời khi liên kết C···Br đứt gãy; đây là đỉnh năng lượng hoạt hóa Ea.',
    },
    {
      id: 'm3',
      stage: '03 · Đảo cấu hình Walden',
      title: 'Giải phóng nhóm xuất Br⁻ và hình thành liên kết C–OH bền',
      detail: 'Tốc độ tuân theo bậc hai v = k[CH₃Br][HO⁻]; dung môi DMSO làm giảm Ea tạo đường nét đứt.',
    },
  ],
  sourceCitation: 'Clayden, J., Greeves, N. & Warren, S. Organic Chemistry, Ch. 15 Nucleophilic Substitution.',
  sectionTag: 'Hóa Hữu cơ · Reaction Energy Plate',
};

export function buildSlideChemistryReactionMdx(props: SlideChemistryReactionTemplateProps): string {
  const merged = { ...slideChemistryReactionSampleProps, ...props };
  return buildStandardMdxSnippet('SlideChemistryReactionTemplate', merged.title, merged as Record<string, unknown>);
}

export function buildSlideChemistryReactionJsx(props: SlideChemistryReactionTemplateProps): string {
  const merged = { ...slideChemistryReactionSampleProps, ...props };
  return buildStandardJsxSnippet(
    'SlideChemistryReactionTemplate',
    'ChemistryReactionSlide',
    merged as Record<string, unknown>,
  );
}

export function SlideChemistryReactionTemplate(props: SlideChemistryReactionTemplateProps) {
  const ctxTheme = useSlideTheme();
  const activeId = props.theme ?? ctxTheme.id;
  const prefersReduced = Boolean(useReducedMotion());
  const { printMode } = useSlideStep();
  const instant = prefersReduced || printMode;

  const merged = { ...slideChemistryReactionSampleProps, ...props };
  const geom = useMemo(() => buildReactionEnergyPath(merged.energy, 470, 260), [merged.energy]);
  const isEditorial = activeId === 'editorial';
  const isBlueprint = activeId === 'blueprint';
  const surfaceKind = activeId === 'editorial' ? 'editorial' : activeId === 'blueprint' ? 'blueprint' : 'kinetic';
  const cssVars = buildSlideThemeCssVars(activeId) as CSSProperties;

  return (
    <section
      data-slide-theme={activeId}
      aria-label={merged.title}
      style={{ ...cssVars, backgroundColor: 'var(--slide-bg)', color: 'var(--slide-text)' }}
      className={`w-full h-full relative overflow-hidden flex flex-col justify-between px-[64px] pt-[38px] pb-[32px] ${
        isBlueprint ? 'blueprint-grid' : ''
      }`}
    >
      <header className="flex flex-col gap-1.5 border-b pb-3" style={{ borderColor: 'var(--slide-border)' }}>
        <div className="flex items-baseline justify-between">
          <span
            className="font-sans text-[12px] font-semibold uppercase tracking-[0.18em]"
            style={{ color: 'var(--slide-accent)' }}
          >
            {merged.eyebrow}
          </span>
          <span
            className="font-mono text-[11px] uppercase tracking-[0.14em] tabular-nums"
            style={{ color: 'var(--slide-muted)' }}
          >
            {merged.sectionCode}
          </span>
        </div>
        <h1
          className={`${isEditorial ? 'font-serif' : 'font-sans'} text-[30px] leading-[1.16] tracking-[-0.02em] font-semibold`}
          style={{ color: 'var(--slide-text)', textWrap: 'balance' }}
        >
          {merged.title}
        </h1>
      </header>

      <div
        className="border px-6 py-3 mt-3 flex items-center justify-between gap-4"
        style={{ backgroundColor: 'var(--slide-surface)', borderColor: 'var(--slide-border)' }}
      >
        <MathBlock formula={merged.equationLatex} displayMode={false} surface={surfaceKind} className="text-[16px]" />
        <span
          className="font-mono text-[11px] text-right max-w-[300px] leading-snug"
          style={{ color: 'var(--slide-muted)' }}
        >
          {merged.conditionsLabel}
        </span>
      </div>

      <div className="grid grid-cols-12 gap-7 items-center flex-1 py-3">
        <motion.div
          initial={instant ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: instant ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="col-span-6 border p-5 flex flex-col gap-2"
          style={{ backgroundColor: 'var(--slide-surface)', borderColor: 'var(--slide-border)' }}
        >
          <div
            className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.14em]"
            style={{ color: 'var(--slide-muted)' }}
          >
            <span>GIẢN ĐỒ THẾ NĂNG PHẢN ỨNG</span>
            <span className="font-semibold" style={{ color: 'var(--slide-accent)' }}>
              {geom.isExothermic ? 'TỎA NHIỆT (ΔH < 0)' : 'THU NHIỆT (ΔH > 0)'}
            </span>
          </div>

          {props.energyProfile ? (
            <SlideEnergyProfile slideStyle={ctxTheme.legacyStyle} {...props.energyProfile} />
          ) : (
            <svg viewBox="0 0 470 260" className="w-full h-auto overflow-visible" role="img" aria-label="Giản đồ năng lượng hoạt hóa phản ứng">
              <line x1="42" y1="18" x2="42" y2="232" stroke="var(--slide-muted)" strokeWidth="1.5" />
              <line x1="42" y1="232" x2="452" y2="232" stroke="var(--slide-muted)" strokeWidth="1.5" />
              <text x="16" y="130" transform="rotate(-90 16 130)" textAnchor="middle" fill="var(--slide-muted)" fontSize="11" fontFamily="JetBrains Mono, monospace">
                Năng lượng ({merged.energy.unit})
              </text>
              <text x="247" y="252" textAnchor="middle" fill="var(--slide-muted)" fontSize="11" fontFamily="JetBrains Mono, monospace">
                Tiến trình phản ứng (Reaction Coordinate) →
              </text>
              <line x1="42" y1={geom.reactantsY} x2="438" y2={geom.reactantsY} stroke="var(--slide-border)" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="235" y1={geom.productsY} x2="438" y2={geom.productsY} stroke="var(--slide-border)" strokeWidth="1" strokeDasharray="4 4" />
              <motion.path
                d={geom.uncatalyzedPath}
                fill="none"
                stroke="var(--slide-accent)"
                strokeWidth="2.8"
                strokeLinecap="round"
                initial={instant ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: instant ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}
              />
              {geom.catalyzedPath && (
                <path d={geom.catalyzedPath} fill="none" stroke="#0F766E" strokeWidth="2" strokeDasharray="6 4" />
              )}
              <line x1={geom.eaArrowX} y1={geom.reactantsY} x2={geom.eaArrowX} y2={geom.peakY} stroke="#9F1239" strokeWidth="1.6" />
              <text x={geom.eaArrowX - 8} y={(geom.reactantsY + geom.peakY) / 2 + 4} textAnchor="end" fill="#9F1239" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                {merged.energy.eaLabel}
              </text>
              <line x1={geom.deltaHArrowX} y1={geom.reactantsY} x2={geom.deltaHArrowX} y2={geom.productsY} stroke="#0F766E" strokeWidth="1.8" />
              <text x={geom.deltaHArrowX - 8} y={(geom.reactantsY + geom.productsY) / 2 + 4} textAnchor="end" fill="#0F766E" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                {merged.energy.deltaHLabel}
              </text>
              <text x="54" y={geom.reactantsY - 9} fill="var(--slide-text)" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                {merged.energy.reactantsLabel}
              </text>
              <text x={geom.peakX} y={geom.peakY - 10} textAnchor="middle" fill="var(--slide-accent)" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                {merged.energy.transitionLabel}
              </text>
              <text x="436" y={geom.productsY - 9} textAnchor="end" fill="var(--slide-text)" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                {merged.energy.productsLabel}
              </text>
            </svg>
          )}
        </motion.div>

        <div className="col-span-6 flex flex-col gap-3">
          <div
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em]"
            style={{ color: 'var(--slide-accent)' }}
          >
            {merged.mechanismHeading}
          </div>
          <ol className="flex flex-col divide-y border-y" style={{ borderColor: 'var(--slide-border)' }}>
            {merged.mechanismSteps.map((step, idx) => (
              <Step key={step.id} order={idx + 1}>
                <li className="py-3.5 flex flex-col gap-1" style={{ borderColor: 'var(--slide-border)' }}>
                  <span
                    className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em]"
                    style={{ color: 'var(--slide-accent)' }}
                  >
                    {step.stage}
                  </span>
                  <h3
                    className={`${isEditorial ? 'font-serif' : 'font-sans'} text-[17px] font-semibold leading-snug`}
                    style={{ color: 'var(--slide-text)' }}
                  >
                    {step.title}
                  </h3>
                  <p className="font-sans text-[13.5px] leading-[1.52]" style={{ color: 'var(--slide-muted)' }}>
                    {step.detail}
                  </p>
                </li>
              </Step>
            ))}
          </ol>
        </div>
      </div>

      <FootnoteReferenceBar
        surface={surfaceKind}
        sectionTag={merged.sectionTag}
        references={[{ id: 'ref-1', marker: '[1]', text: merged.sourceCitation }]}
      />
    </section>
  );
}
