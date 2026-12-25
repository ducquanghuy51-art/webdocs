import {
  DOMAIN_CATALOG_METADATA,
  type DomainCatalogItem,
} from '@webdocs/domain-visuals/catalog';
import type { CoreRendererDomain } from '@webdocs/domain-visuals/renderers';
import { normalizeViSearch } from '../SlideCatalog/catalogFilters';

export type DomainSubjectFilter = 'all' | CoreRendererDomain;

export interface SlideDiagramCatalogItem {
  readonly id: string;
  readonly titleVi: string;
  readonly descriptionVi: string;
  readonly snippetJsx: string;
}

export const SLIDE_DIAGRAM_ITEMS: readonly SlideDiagramCatalogItem[] = [
  {
    id: 'TimelineRail',
    titleVi: 'Trục thời gian (Timeline Rail)',
    descriptionVi: 'Trình bày các mốc lịch sử hoặc tiến trình dự án theo trục ngang/dọc.',
    snippetJsx: `<TimelineRail milestones={[{ id: 'm1', date: '2024', title: 'Mốc 1', highlight: true }]} />`,
  },
  {
    id: 'ProcessChevronFlow',
    titleVi: 'Quy trình mũi tên (Process Chevron Flow)',
    descriptionVi: 'Chuỗi các bước quy trình tuần tự có trạng thái hoàn thành/đang chạy.',
    snippetJsx: `<ProcessChevronFlow steps={[{ id: 's1', label: 'Bước 1' }, { id: 's2', label: 'Bước 2' }]} />`,
  },
  {
    id: 'CycleRadialDiagram',
    titleVi: 'Sơ đồ chu trình (Cycle Radial)',
    descriptionVi: 'Sơ đồ vòng tròn 3–6 giai đoạn khép kín xoay quanh tâm tổng hợp.',
    snippetJsx: `<CycleRadialDiagram centerLabel="Chu trình" stages={[{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }, { id: 'c', label: 'C' }]} />`,
  },
  {
    id: 'HierarchyTreeGraph',
    titleVi: 'Cây phân cấp (Hierarchy Tree)',
    descriptionVi: 'Cấu trúc cây phân nhánh cho sơ đồ tổ chức, AST hoặc phân loại học.',
    snippetJsx: `<HierarchyTreeGraph root={{ id: 'r', label: 'Gốc', children: [{ id: 'c1', label: 'Nhánh 1' }] }} />`,
  },
  {
    id: 'MatrixQuadrant2x2',
    titleVi: 'Ma trận 2×2 (Quadrant Matrix)',
    descriptionVi: 'Phân loại đối tượng trên 4 góc phần tư theo 2 trục tiêu chí.',
    snippetJsx: `<MatrixQuadrant2x2 xAxis="Độ khó" yAxis="Tác động" quadrants={['Q1', 'Q2', 'Q3', 'Q4']} items={[{ id: '1', label: 'Mục tiêu', x: 75, y: 80 }]} />`,
  },
  {
    id: 'VennOverlapDiagram',
    titleVi: 'Biểu đồ Venn giao thoa',
    descriptionVi: 'Minh họa phần giao và khác biệt giữa 2–3 tập hợp khái niệm.',
    snippetJsx: `<VennOverlapDiagram sets={[{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }]} intersectionLabel="A ∩ B" />`,
  },
  {
    id: 'ConnectorAnnotation',
    titleVi: 'Chú thích mũi tên (Connector Annotation)',
    descriptionVi: 'Lớp chú thích vector/ngoặc nhọn chồng lên công thức hoặc sơ đồ.',
    snippetJsx: `<ConnectorAnnotation annotations={[{ id: 'a1', from: { x: 40, y: 40 }, to: { x: 200, y: 120 }, label: 'Điểm cực trị' }]} />`,
  },
];

export function filterDomainCatalog(
  items: readonly DomainCatalogItem[] = DOMAIN_CATALOG_METADATA,
  filters: {
    readonly domain?: DomainSubjectFilter;
    readonly computePackage?: string;
    readonly query?: string;
  } = {},
): readonly DomainCatalogItem[] {
  const domain = filters.domain ?? 'all';
  const pkg = filters.computePackage ?? 'all';
  const q = normalizeViSearch(filters.query ?? '');

  return items.filter((item) => {
    if (domain !== 'all' && item.domain !== domain) return false;
    if (pkg !== 'all' && !item.computePackages.includes(pkg)) return false;
    if (q) {
      const hay = normalizeViSearch(
        `${item.id} ${item.baseName} ${item.titleVi} ${item.descriptionVi} ${item.computePackages.join(' ')}`,
      );
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function buildDomainSlideSnippets(
  item: DomainCatalogItem,
  options: {
    readonly theme: string;
    readonly animateOnStep: boolean;
    readonly step: number;
  },
): { readonly jsx: string; readonly shell: string; readonly mdx: string } {
  const stepAttrs = options.animateOnStep ? ` animateOnStep step={${options.step}}` : '';
  const jsx = `<Slide${item.baseName}${stepAttrs} {...props} />`;
  const shell = `<SlideCoreRendererShell\n  component="${item.id}"\n  theme="${options.theme}"${stepAttrs ? `\n ${stepAttrs}` : ''}\n  data={props}\n/>`;
  const mdx = `<Slide${item.baseName}${stepAttrs} />`;
  return { jsx, shell, mdx };
}
