import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  ConnectorAnnotation,
  CycleRadialDiagram,
  HierarchyTreeGraph,
  MatrixQuadrant2x2,
  ProcessChevronFlow,
  TimelineRail,
  VennOverlapDiagram,
} from '../src/lib/primitives';
import { CanonicalVideoThemeProvider } from '../src/lib/video';

describe('plan-052 7 primitives/diagrams in remotion-studio', () => {
  it('renders all 7 diagram primitives cleanly via SSR', () => {
    const html = renderToStaticMarkup(
      <CanonicalVideoThemeProvider theme="modern">
        <TimelineRail items={[{ time: '2024', title: 'Mốc 1', highlighted: true }]} />
        <ProcessChevronFlow steps={[{ label: 'Bước 1', active: true }, { label: 'Bước 2' }]} />
        <CycleRadialDiagram centerLabel="Chu trình" nodes={[{ label: 'A' }, { label: 'B' }, { label: 'C' }]} />
        <HierarchyTreeGraph root={{ id: 'r', label: 'Gốc', children: [{ id: 'c1', label: 'Nhánh 1' }] }} />
        <MatrixQuadrant2x2
          quadrants={[
            { title: 'Q1', highlighted: true },
            { title: 'Q2' },
            { title: 'Q3' },
            { title: 'Q4' },
          ]}
        />
        <VennOverlapDiagram sets={[{ label: 'Tập A' }, { label: 'Tập B' }]} intersectionLabel="A ∩ B" />
        <ConnectorAnnotation from={{ x: 40, y: 40 }} to={{ x: 200, y: 120 }} label="Điểm cực trị" />
      </CanonicalVideoThemeProvider>,
    );
    expect(html).toContain('Mốc 1');
    expect(html).toContain('Bước 1');
    expect(html).toContain('Chu trình');
    expect(html).toContain('Gốc');
    expect(html).toContain('Q1');
    expect(html).toContain('Tập A');
    expect(html).toContain('Điểm cực trị');
  });
});
