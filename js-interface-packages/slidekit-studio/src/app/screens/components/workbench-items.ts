import type { DomainCatalogItem } from '@webdocs/domain-visuals/catalog';
import { COMPUTE_VISUAL_CONTRACT } from '@webdocs/domain-visuals/schemas';
import type { ComponentSlotId, StudioSyncTier, StudioWorkbenchItem } from '@webdocs/studio-shell';
import { PRIMITIVE_REGISTRY } from '../../../lib/primitives/shared/registry';
import { SLIDE_CORE_SPECS, SLIDE_LAYOUT_SPECS } from './workbench-specs';

const SYNCED_SLIDE_PRIMITIVE_IDS = new Set([
  'equation-derivation',
  'code-block',
  'callout-box',
  'before-after-compare',
  'footnote-reference-bar',
  'quote-pull-block',
]);

function getSlidePrimitiveSyncTier(category: string, id: string): StudioSyncTier {
  if (category === 'diagrams' || SYNCED_SLIDE_PRIMITIVE_IDS.has(id)) {
    return 'synced-100';
  }
  return 'studio-native';
}

export interface WorkbenchItemFilters {
  readonly componentSlot: ComponentSlotId;
  readonly domainItems: readonly DomainCatalogItem[];
  readonly primitiveFilter: string;
  readonly query: string;
}

/** Danh sách thẻ của một ngăn Components, chỉ dùng metadata. */
export function buildWorkbenchItems({
  componentSlot,
  domainItems,
  primitiveFilter,
  query,
}: WorkbenchItemFilters): StudioWorkbenchItem[] {
  if (componentSlot === 'domains') {
    return domainItems.map((d) => ({
      id: d.id,
      name: `Slide${d.baseName}`,
      title: d.titleVi,
      description: d.descriptionVi,
      categoryLabel: d.domainLabelVi,
      badges: d.computePackages,
      syncTier: 'synced-100',
      syncNote: `Đồng bộ 1-1 với Video${d.baseName} & Book${d.baseName} qua @webdocs/domain-visuals.`,
    }));
  }
  if (componentSlot === 'primitives') {
    const formatCat = (cat: string) => cat.charAt(0).toUpperCase() + cat.slice(1);
    const q = query.trim().toLowerCase();
    return PRIMITIVE_REGISTRY.filter((p) => {
      if (primitiveFilter !== 'all' && p.category !== primitiveFilter) return false;
      if (!q) return true;
      return (
        p.componentName.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q)
      );
    }).map((p) => {
      const syncTier = getSlidePrimitiveSyncTier(p.category, p.id);
      const isChoreo = /step|magic|signature|motion|transition/i.test(`${p.category} ${p.id} ${p.componentName}`);
      const isLayoutVariant =
        p.componentName === 'BentoShowcaseGrid' || p.componentName === 'MarginaliaLayout';
      const isCompound =
        p.componentName === 'ArchitectureNodeCanvas' || p.componentName === 'LiveFormulaInspector';
      const isChartCompat = p.category === 'data';
      const isCodeCompat =
        p.componentName === 'DiffCodeBlock' || p.componentName === 'TerminalBlock';
      const categoryLabel = isLayoutVariant
        ? 'Layout Variant'
        : isCompound
          ? 'Compound'
          : formatCat(p.category);
      const syncNote = isLayoutVariant
        ? `Biến thể trình chiếu mở rộng — ưu tiên dùng ${p.componentName === 'BentoShowcaseGrid' ? 'GridSlideLayout' : 'FocusSlideLayout'} ở ngăn Layouts cho bố cục chuẩn.`
        : isCompound
          ? 'Thành phần tổ hợp đặc thù trình chiếu SlideKit (Compound Signature).'
          : isChartCompat
            ? 'Bản biểu đồ trình chiếu đặc thù SlideKit — với dữ liệu thống kê chuẩn đa studio, ưu tiên dùng Slide*Chart ở ngăn Domains → Charts.'
            : isCodeCompat
              ? 'Khối mã nguồn mở rộng của SlideKit — bản đồng bộ đa studio là SlideCodeWindow / SlideCodeDiff ở ngăn Domains → Code.'
              : p.componentName === 'MathBlock'
                ? 'Bản công thức trình chiếu SlideKit (có đánh số phương trình) — bản chuẩn đa studio là SlideRichMathText.'
                : p.componentName === 'EquationDerivation'
                  ? 'Chuỗi biến đổi bước SlideKit (đồng bộ StepContext) — bản chuẩn đa studio là SlideEquationDerivation.'
                  : syncTier === 'synced-100'
                    ? 'Thành phần học thuật lõi đồng bộ trên cả 3 studio.'
                    : isChoreo
                      ? 'Thành phần đặc thù trình chiếu SlideKit (Step / Magic Move / Signature).'
                      : 'Thành phần nguyên tử mở rộng đặc thù của SlideKit.';
      return {
        id: p.id,
        name: p.componentName,
        title: p.title,
        description: p.summary,
        categoryLabel,
        syncTier,
        syncNote,
      };
    });
  }
  if (componentSlot === 'layouts') {
    return SLIDE_LAYOUT_SPECS.map((l) => ({
      id: l.id,
      name: l.id,
      title: l.titleVi,
      description: l.desc,
      categoryLabel: 'Layouts',
      syncTier: 'synced-100',
      syncNote: '5 khung bố cục chuẩn đồng bộ trên cả 3 studio.',
    }));
  }
  if (componentSlot === 'compute') {
    return [
      {
        id: 'FastSceneView',
        name: 'FastSceneView',
        title: 'FastSceneView (js-compute)',
        description: `Render SceneIR từ 12 gói js-compute (Hợp đồng v${COMPUTE_VISUAL_CONTRACT.version}).`,
        categoryLabel: 'Compute',
        syncTier: 'synced-100',
        syncNote: 'Cầu nối chuẩn @webdocs/scene-renderer trên cả 3 studio.',
      },
      {
        id: 'FastTableView',
        name: 'FastTableView',
        title: 'FastTableView (faststats)',
        description: 'Render bảng số liệu từ faststats / js-compute theo chuẩn slide.',
        categoryLabel: 'Compute',
        syncTier: 'synced-100',
        syncNote: 'Cầu nối bảng số liệu chuẩn trên cả 3 studio.',
      },
    ];
  }
  return SLIDE_CORE_SPECS.map((c) => ({
    id: c.id,
    name: c.id,
    title: c.id,
    description: c.desc,
    categoryLabel: 'Core',
    syncTier: 'core-infra',
    syncNote: 'Hạ tầng runtime & tokens nội bộ SlideKit.',
  }));
}
