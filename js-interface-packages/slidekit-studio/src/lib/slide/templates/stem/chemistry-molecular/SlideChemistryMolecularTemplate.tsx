'use client';

import { useMemo, type CSSProperties } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { CanonicalThemeId } from '@webdocs/scene-renderer';
import { themeCssVars } from '@webdocs/scene-renderer/theme';
import { SlideThemeProvider, useSlideTheme } from '../../../../core/tokens';
import { useSlideStep } from '../../../../core/state/StepContext';
import type { ChemAtomNode, ChemBondEdge } from '../../../../core/types';
import { BlueprintSpecSheet, FootnoteReferenceBar, type SpecSheetRow } from '../../../../primitives';
import { computeMoleculeBondLines } from '../../shared/stem-geometry';
import { SlideBohrAtom, type SlideBohrAtomProps } from '../../../../domains/chemistry';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';

export interface SlideChemistryMolecularTemplateProps {
  readonly eyebrow?: string;
  readonly sectionCode?: string;
  readonly title?: string;
  readonly moleculeName?: string;
  readonly iupacFormula?: string;
  readonly geometryNote?: string;
  readonly bohrAtom?: Omit<SlideBohrAtomProps, 'theme'>;
  readonly atoms?: ChemAtomNode[];
  readonly bonds?: ChemBondEdge[];
  readonly specTitle?: string;
  readonly specRows?: SpecSheetRow[];
  readonly polaritySummary?: string;
  readonly sourceCitation?: string;
  readonly sectionTag?: string;
  readonly theme?: CanonicalThemeId;
}

export const slideChemistryMolecularSampleProps: Required<
  Omit<SlideChemistryMolecularTemplateProps, 'theme' | 'bohrAtom'>
> = {
  eyebrow: 'Cấu trúc Phân tử & Liên kết Cộng hóa trị',
  sectionCode: 'CHEM-MOL · ETHANOL',
  title: 'Cấu trúc Phân tử Ethanol & Liên kết Hydro Phân cực',
  moleculeName: 'Ethanol (Rượu Etylic)',
  iupacFormula: 'C₂H₅OH · M = 46.07 g/mol',
  geometryNote: 'Góc liên kết C–O–H ≈ 104.5° (lai hóa sp³) · Nhóm –OH tạo momen lưỡng cực mạnh',
  atoms: [
    { id: 'c1', element: 'CH₃', x: 110, y: 155 },
    { id: 'c2', element: 'CH₂', x: 215, y: 120 },
    { id: 'o1', element: 'O', x: 315, y: 158, polarity: 'delta-', highlight: true },
    { id: 'h1', element: 'H', x: 385, y: 108, polarity: 'delta+', highlight: true },
  ],
  bonds: [
    { id: 'b1', from: 'c1', to: 'c2', order: 1, label: '154 pm' },
    { id: 'b2', from: 'c2', to: 'o1', order: 1, label: '143 pm' },
    { id: 'b3', from: 'o1', to: 'h1', order: 1, label: '96 pm' },
  ],
  specTitle: 'Thông số Hóa lý & Độ phân cực',
  specRows: [
    { id: 's1', code: 'M', parameter: 'Khối lượng mol', value: '46.07', unit: 'g/mol' },
    { id: 's2', code: 'Δχ', parameter: 'Hiệu độ âm điện O–H', value: '1.24', tolerance: 'Phân cực', unit: 'Pauling', highlight: true },
    { id: 's3', code: 'μ', parameter: 'Momen lưỡng cực', value: '1.69', unit: 'Debye' },
    { id: 's4', code: 'Tb', parameter: 'Nhiệt độ sôi (1 atm)', value: '78.37', unit: '°C', highlight: true },
    { id: 's5', code: 'SOL', parameter: 'Độ tan trong nước', value: '∞', tolerance: 'Mọi tỷ lệ', unit: 'miscible' },
  ],
  polaritySummary:
    'Nhờ độ âm điện lớn của nguyên tử Oxy (χ = 3.44 so với H = 2.20), nhóm –OH tạo mạng liên kết hydro liên phân tử, đẩy nhiệt độ sôi lên 78.4 °C (cao hơn 102 °C so với đồng phân dimethyl ether).',
  sourceCitation: 'IUPAC Compendium of Chemical Terminology · CRC Handbook of Chemistry and Physics.',
  sectionTag: 'Hóa học Hữu cơ · Molecular Plate',
};

export function buildSlideChemistryMolecularMdx(props: SlideChemistryMolecularTemplateProps): string {
  const merged = { ...slideChemistryMolecularSampleProps, ...props };
  return buildStandardMdxSnippet('SlideChemistryMolecularTemplate', merged.title, merged as Record<string, unknown>);
}

export function buildSlideChemistryMolecularJsx(props: SlideChemistryMolecularTemplateProps): string {
  const merged = { ...slideChemistryMolecularSampleProps, ...props };
  return buildStandardJsxSnippet(
    'SlideChemistryMolecularTemplate',
    'ChemistryMolecularSlide',
    merged as Record<string, unknown>,
  );
}

export function SlideChemistryMolecularTemplate(props: SlideChemistryMolecularTemplateProps) {
  const theme = useSlideTheme(props.theme);
  const activeId = theme.id;
  const prefersReduced = Boolean(useReducedMotion());
  const { printMode } = useSlideStep();
  const instant = prefersReduced || printMode;

  const merged = { ...slideChemistryMolecularSampleProps, ...props };
  const bondLines = useMemo(
    () => computeMoleculeBondLines(merged.atoms, merged.bonds, 24),
    [merged.atoms, merged.bonds],
  );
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
              className="flex items-baseline justify-between border-b pb-2.5"
              style={{ borderColor: 'var(--theme-border)' }}
            >
              <span
                className="font-display text-[18px] font-semibold"
                style={{ color: 'var(--theme-text-primary)' }}
              >
                {merged.moleculeName}
              </span>
              <span className="font-mono text-[12px] font-semibold" style={{ color: 'var(--theme-accent)' }}>
                {merged.iupacFormula}
              </span>
            </div>

            {props.bohrAtom ? (
              <SlideBohrAtom theme={activeId} {...props.bohrAtom} />
            ) : (
              <svg viewBox="0 0 460 270" className="w-full h-auto overflow-visible" role="img" aria-label={`Cấu trúc phân tử ${merged.moleculeName}`}>
                {bondLines.map((bond) => (
                  <g key={bond.id}>
                    {bond.segments.map((seg, sIdx) => (
                      <line
                        key={`${bond.id}-${sIdx}`}
                        x1={seg.x1}
                        y1={seg.y1}
                        x2={seg.x2}
                        y2={seg.y2}
                        stroke="var(--theme-text-secondary)"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        strokeDasharray={bond.dashed ? '5 4' : undefined}
                      />
                    ))}
                    {bond.label && (
                      <text x={bond.labelX} y={bond.labelY} textAnchor="middle" fill="var(--theme-text-secondary)" fontSize="10.5" fontFamily="var(--theme-font-mono)">
                        {bond.label}
                      </text>
                    )}
                  </g>
                ))}
                {merged.atoms.map((atom) => {
                  const stroke = atom.highlight ? '#9F1239' : 'var(--theme-accent)';
                  const fill = 'var(--theme-background)';
                  return (
                    <g key={atom.id}>
                      <circle cx={atom.x} cy={atom.y} r="23" fill={fill} stroke={stroke} strokeWidth="2.2" />
                      <text x={atom.x} y={atom.y + 5} textAnchor="middle" fill="var(--theme-text-primary)" fontSize="13.5" fontWeight="700" fontFamily="var(--theme-font-mono)">
                        {atom.element}
                      </text>
                      {atom.polarity && (
                        <text
                          x={atom.x + 22}
                          y={atom.y - 18}
                          fill={atom.polarity === 'delta-' ? '#9F1239' : 'var(--theme-accent)'}
                          fontSize="12"
                          fontWeight="700"
                          fontFamily="var(--theme-font-mono)"
                        >
                          {atom.polarity === 'delta-' ? 'δ−' : 'δ+'}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>
            )}

            <p
              className="font-mono text-[11.5px] border-t pt-2.5"
              style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-text-secondary)' }}
            >
              {merged.geometryNote}
            </p>
          </motion.div>

          <motion.div
            initial={instant ? false : { opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: instant ? 0 : 0.52, delay: instant ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-6 flex flex-col gap-4"
          >
            <BlueprintSpecSheet
              title={merged.specTitle}
              drawingCode={merged.sectionCode}
              revision="IUPAC"
              dimensionLabel={merged.iupacFormula}
              rows={merged.specRows}
              printMode={printMode}
            />

            <div className="border-t pt-3" style={{ borderColor: 'var(--theme-border)' }}>
              <p className="font-sans text-[13.5px] leading-[1.6]" style={{ color: 'var(--theme-text-secondary)' }}>
                {merged.polaritySummary}
              </p>
            </div>
          </motion.div>
        </div>

        <FootnoteReferenceBar
          sectionTag={merged.sectionTag}
          references={[{ id: 'ref-1', marker: '[1]', text: merged.sourceCitation }]}
        />
      </section>
    </SlideThemeProvider>
  );
}
