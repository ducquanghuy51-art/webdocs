'use client';

import type { CSSProperties } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { CanonicalThemeId } from '@webdocs/scene-renderer';
import { useSlideTheme } from '../../../themes';
import { buildSlideThemeCssVars } from '../../../../core/tokens';
import { useSlideStep } from '../../../../core/state/StepContext';
import { ArchitectureNodeCanvas, BlueprintSpecSheet, FootnoteReferenceBar, type ArchEdgeItem, type ArchNodeItem, type SpecSheetRow, type TerminalLine } from '../../../../primitives';
import { TerminalBlock } from '../../../../domains';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';

export interface SlideSystemArchitectureTemplateProps {
  readonly eyebrow?: string;
  readonly sectionCode?: string;
  readonly title?: string;
  readonly canvasTitle?: string;
  readonly layerLabels?: string[];
  readonly nodes?: ArchNodeItem[];
  readonly edges?: ArchEdgeItem[];
  readonly specTitle?: string;
  readonly specRows?: SpecSheetRow[];
  readonly terminalTitle?: string;
  readonly terminalEntries?: TerminalLine[];
  readonly sourceCitation?: string;
  readonly sectionTag?: string;
  readonly theme?: CanonicalThemeId;
}

export const slideSystemArchitectureSampleProps: Required<Omit<SlideSystemArchitectureTemplateProps, 'theme'>> = {
  eyebrow: 'Hệ thống Máy tính · Kiến trúc Trình biên dịch (Compiler Pipeline)',
  sectionCode: 'ARCH · COMPILER DAG',
  title: 'Luồng Biên dịch Đa tầng từ Mã nguồn đến Mã Máy Tối ưu',
  canvasTitle: 'Sơ đồ Luồng Dữ liệu Biến đổi Biểu diễn Trung gian (IR)',
  layerLabels: ['Front-End', 'Analysis', 'Optimizer', 'Back-End'],
  nodes: [
    { id: 'lex', label: 'Lexer & Parser', subtitle: 'Token → AST', layer: 0 },
    { id: 'sem', label: 'Type Checker', subtitle: 'Static Inference', layer: 1, accent: true },
    { id: 'ir', label: 'SSA IR Gen', subtitle: '3-Address Code', layer: 1 },
    { id: 'opt', label: 'Loop & DCE Pass', subtitle: 'LLVM Passes', layer: 2, accent: true },
    { id: 'asm', label: 'Register Alloc', subtitle: 'x86-64 / ARM64', layer: 3 },
  ],
  edges: [
    { id: 'e1', from: 'lex', to: 'sem', label: 'AST' },
    { id: 'e2', from: 'sem', to: 'ir', label: 'Typed AST' },
    { id: 'e3', from: 'ir', to: 'opt', label: 'SSA Form' },
    { id: 'e4', from: 'opt', to: 'asm', label: 'Opt IR' },
  ],
  specTitle: 'Thông số Hiệu năng Biên dịch',
  specRows: [
    { id: 's1', code: 'AST', parameter: 'Phân tích cú pháp', value: 'O(n)', unit: 'LL(k)' },
    { id: 's2', code: 'SSA', parameter: 'Giảm lệnh dư (DCE)', value: '−34%', unit: 'instr', highlight: true },
    { id: 's3', code: 'REG', parameter: 'Tô màu đồ thị thanh ghi', value: '98.4%', unit: 'hit' },
  ],
  terminalTitle: 'clang-ir-verify',
  terminalEntries: [
    { kind: 'command', text: 'clang -O2 -emit-llvm -S kernel.c -o kernel.ll' },
    { kind: 'stdout', text: 'Passes: mem2reg -> instcombine -> loop-vectorize' },
    { kind: 'success', text: '✓ Verified SSA invariants · 0 register spills in hot loop' },
  ],
  sourceCitation: 'Aho, A. V. et al. Compilers: Principles, Techniques, and Tools (Dragon Book).',
  sectionTag: 'Khoa học Máy tính · Architecture Plate',
};

export function buildSlideSystemArchitectureMdx(props: SlideSystemArchitectureTemplateProps): string {
  const merged = { ...slideSystemArchitectureSampleProps, ...props };
  return buildStandardMdxSnippet('SlideSystemArchitectureTemplate', merged.title, merged as Record<string, unknown>);
}

export function buildSlideSystemArchitectureJsx(props: SlideSystemArchitectureTemplateProps): string {
  const merged = { ...slideSystemArchitectureSampleProps, ...props };
  return buildStandardJsxSnippet(
    'SlideSystemArchitectureTemplate',
    'SystemArchitectureSlide',
    merged as Record<string, unknown>,
  );
}

export function SlideSystemArchitectureTemplate(props: SlideSystemArchitectureTemplateProps) {
  const ctxTheme = useSlideTheme();
  const activeId = props.theme ?? ctxTheme.id;
  const prefersReduced = Boolean(useReducedMotion());
  const { printMode } = useSlideStep();
  const instant = prefersReduced || printMode;

  const merged = { ...slideSystemArchitectureSampleProps, ...props };
  const isEditorial = activeId === 'editorial';
  const isBlueprint = activeId === 'blueprint';
  const surfaceKind = activeId === 'editorial' ? 'editorial' : activeId === 'blueprint' ? 'blueprint' : 'kinetic';
  const cssVars = buildSlideThemeCssVars(activeId) as CSSProperties;

  return (
    <section
      data-slide-theme={activeId}
      aria-label={merged.title}
      style={{ ...cssVars, backgroundColor: 'var(--slide-bg)', color: 'var(--slide-text)' }}
      className={`w-full h-full relative overflow-hidden flex flex-col justify-between px-[64px] pt-[28px] pb-[24px] ${
        isBlueprint ? 'blueprint-grid' : ''
      }`}
    >
      <header className="flex flex-col gap-0.5 border-b pb-2.5 shrink-0" style={{ borderColor: 'var(--slide-border)' }}>
        <div className="flex items-baseline justify-between">
          <span
            className="font-sans text-[11.5px] font-semibold uppercase tracking-[0.18em]"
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
          className={`${isEditorial ? 'font-serif' : 'font-sans'} text-[27px] leading-[1.15] tracking-[-0.02em] font-semibold`}
          style={{ color: 'var(--slide-text)', textWrap: 'balance' }}
        >
          {merged.title}
        </h1>
      </header>

      <div className="flex flex-col gap-3 flex-1 justify-center py-2 min-h-0">
        <motion.div
          initial={instant ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: instant ? 0 : 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-[780px] mx-auto"
        >
          <ArchitectureNodeCanvas
            title={merged.canvasTitle}
            layerLabels={merged.layerLabels}
            nodes={merged.nodes}
            edges={merged.edges}
            stepSync
            surface={surfaceKind}
            printMode={printMode}
          />
        </motion.div>

        <div className="grid grid-cols-12 gap-5 items-stretch">
          <div className="col-span-6">
            <BlueprintSpecSheet
              title={merged.specTitle}
              drawingCode={merged.sectionCode}
              revision="IR-V2"
              dimensionLabel="4 STAGES"
              rows={merged.specRows}
              surface={surfaceKind}
              printMode={printMode}
            />
          </div>
          <div className="col-span-6">
            <TerminalBlock
              title={merged.terminalTitle}
              entries={merged.terminalEntries}
              surface={surfaceKind}
              printMode={printMode}
            />
          </div>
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
