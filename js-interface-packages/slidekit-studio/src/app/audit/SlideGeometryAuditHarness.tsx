import type { ComponentType, ReactElement } from 'react';
import { CORE_RENDERER_REGISTRY } from '@webdocs/domain-visuals/renderers';
import {
  SlideThemeProvider,
  SlideCoreRendererShell,
  SLIDE_TEMPLATE_REGISTRY,
  SLIDE_REGISTRY,
  SlideTimelineRail,
  SlideProcessChevronFlow,
  SlideCycleRadialDiagram,
  SlideHierarchyTreeGraph,
  SlideMatrixQuadrant2x2,
  SlideVennOverlapDiagram,
  SlideConnectorAnnotation,
  type CanonicalThemeId,
} from '../../lib';
import { DOMAIN_AUDIT_SAMPLES } from './domain-audit-samples';

export type SlideAuditScope = 'templates' | 'domains' | 'diagrams' | 'all';

export interface SlideGeometryAuditHarnessProps {
  readonly scope?: SlideAuditScope;
  readonly theme?: CanonicalThemeId;
  readonly width?: number;
  readonly height?: number;
  readonly target?: string;
}

const VALID_THEMES: ReadonlyArray<CanonicalThemeId> = ['editorial', 'modern', 'blueprint', 'chalkboard'];
const VALID_SCOPES: ReadonlyArray<SlideAuditScope> = ['templates', 'domains', 'diagrams', 'all'];

function readQueryParam(name: string): string | null {
  if (typeof window === 'undefined') return null;
  return new URLSearchParams(window.location.search).get(name);
}

const DEFAULT_TEMPLATE_PROPS_BY_PURPOSE = new Map<string, Record<string, unknown>>(
  SLIDE_REGISTRY.map((entry) => [entry.purpose, (entry.defaultProps ?? {}) as Record<string, unknown>]),
);

const DIAGRAM_ITEMS: ReadonlyArray<{ readonly id: string; readonly render: () => ReactElement }> = [
  { id: 'SlideTimelineRail', render: () => <SlideTimelineRail items={[{ id: 'm1', time: '2024', title: 'Mốc 1', emphasis: true }, { id: 'm2', time: '2025', title: 'Mốc 2' }]} /> },
  { id: 'SlideProcessChevronFlow', render: () => <SlideProcessChevronFlow steps={[{ id: 'a', title: 'A' }, { id: 'b', title: 'B' }, { id: 'c', title: 'C' }]} /> },
  { id: 'SlideCycleRadialDiagram', render: () => <SlideCycleRadialDiagram centerLabel="Chu trình" nodes={[{ id: 'a', title: 'A' }, { id: 'b', title: 'B' }, { id: 'c', title: 'C' }]} /> },
  { id: 'SlideHierarchyTreeGraph', render: () => <SlideHierarchyTreeGraph root={{ id: 'r', title: 'Gốc', children: [{ id: 'c1', title: 'Nhánh 1' }] }} /> },
  { id: 'SlideMatrixQuadrant2x2', render: () => <SlideMatrixQuadrant2x2 xAxisLabel="Độ khó" yAxisLabel="Tác động" quadrants={[{ title: 'Q1' }, { title: 'Q2' }, { title: 'Q3' }, { title: 'Q4' }]} points={[{ title: 'Mục tiêu', x: 75, y: 80, emphasis: true }]} /> },
  { id: 'SlideVennOverlapDiagram', render: () => <SlideVennOverlapDiagram sets={[{ title: 'Tập A' }, { title: 'Tập B' }]} intersectionLabel="A ∩ B" /> },
  { id: 'SlideConnectorAnnotation', render: () => <SlideConnectorAnnotation from={{ x: 40, y: 40 }} to={{ x: 200, y: 120 }} title="Điểm cực trị" /> },
];

export function SlideGeometryAuditHarness({
  scope: propScope,
  theme: propTheme,
  width: propWidth,
  height: propHeight,
  target: propTarget,
}: SlideGeometryAuditHarnessProps = {}) {
  const rawScope = (propScope ?? readQueryParam('scope') ?? 'templates') as SlideAuditScope;
  const scope: SlideAuditScope = VALID_SCOPES.includes(rawScope) ? rawScope : 'templates';
  const rawTheme = (propTheme ?? readQueryParam('theme') ?? 'editorial') as CanonicalThemeId;
  const themeId: CanonicalThemeId = VALID_THEMES.includes(rawTheme) ? rawTheme : 'editorial';
  const w = Math.max(320, propWidth ?? (Number(readQueryParam('w')) || 1280));
  const h = Math.max(320, propHeight ?? (Number(readQueryParam('h')) || 720));
  const target = propTarget ?? readQueryParam('target') ?? 'all';

  const templates =
    scope === 'templates' || scope === 'all'
      ? target === 'all'
        ? SLIDE_TEMPLATE_REGISTRY
        : SLIDE_TEMPLATE_REGISTRY.filter((t) => t.id === target)
      : [];

  const domains =
    scope === 'domains' || scope === 'all'
      ? target === 'all'
        ? CORE_RENDERER_REGISTRY
        : CORE_RENDERER_REGISTRY.filter((d) => d.id === target)
      : [];

  const diagrams =
    scope === 'diagrams' || scope === 'all'
      ? target === 'all'
        ? DIAGRAM_ITEMS
        : DIAGRAM_ITEMS.filter((d) => d.id === target)
      : [];

  return (
    <SlideThemeProvider theme={themeId}>
      <div
        data-audit-root="true"
        data-audit-studio="slidekit"
        data-audit-scope={scope}
        data-audit-theme={themeId}
        data-audit-width={w}
        data-audit-height={h}
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
          padding: 16,
          minHeight: '100vh',
          boxSizing: 'border-box',
        }}
      >
        {templates.map((entry) => {
          const SlideTemplate = entry.component as ComponentType<Record<string, unknown>>;
          const sampleProps = DEFAULT_TEMPLATE_PROPS_BY_PURPOSE.get(entry.id) ?? {};
          return (
            <div
              key={`tpl-${entry.id}`}
              data-audit-item={entry.id}
              data-audit-group="templates"
              style={{ width: w, height: h, position: 'relative', overflow: 'hidden', flexShrink: 0 }}
            >
              <SlideTemplate title={entry.componentName} {...sampleProps} />
            </div>
          );
        })}

        {domains.map((entry) => (
          <div
            key={`dom-${entry.id}`}
            data-audit-item={entry.id}
            data-audit-group="domains"
            style={{ width: w, height: h, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 32, boxSizing: 'border-box', overflow: 'hidden', flexShrink: 0 }}
          >
            <SlideCoreRendererShell
              component={entry.id}
              data={DOMAIN_AUDIT_SAMPLES[entry.id] ?? {}}
              theme={themeId}
            />
          </div>
        ))}

        {diagrams.map((entry) => (
          <div
            key={`diag-${entry.id}`}
            data-audit-item={entry.id}
            data-audit-group="diagrams"
            style={{ width: w, height: h, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 32, boxSizing: 'border-box', overflow: 'hidden', flexShrink: 0 }}
          >
            {entry.render()}
          </div>
        ))}
      </div>
    </SlideThemeProvider>
  );
}
