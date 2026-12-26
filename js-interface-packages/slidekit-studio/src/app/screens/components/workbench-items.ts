import type { DomainCatalogItem } from '@webdocs/domain-visuals/catalog';
import { CORE_PRIMITIVES, CORE_PRIMITIVE_NAMES, LAYOUT_GROUPS, LAYOUT_GROUP_IDS } from '@webdocs/domain-visuals/contracts';
import { FILTER_CATALOGS, matchesQuery, type ComponentSlotId, type StudioWorkbenchItem } from '@webdocs/studio-shell';
import { PRIMITIVE_REGISTRY } from '../../../lib/primitives/shared/registry';
import type { PrimitiveRegistryEntry } from '../../../lib/primitives/shared/types';
import { SLIDE_COMPUTE_SPECS, SLIDE_CORE_SPECS, SLIDE_LAYOUT_SPECS } from './workbench-specs';

type CoreSpec = (typeof CORE_PRIMITIVES)[keyof typeof CORE_PRIMITIVES];

function coreRank(componentName: string): number {
  const at = (CORE_PRIMITIVE_NAMES as readonly string[]).indexOf(componentName.replace(/^Slide/, ''));
  return at < 0 ? CORE_PRIMITIVE_NAMES.length : at;
}

/** Khối trùng tên gốc với hợp đồng là khối lõi; còn lại là đặc thù của SlideKit. */
function coreSpec(componentName: string): CoreSpec | undefined {
  return (CORE_PRIMITIVES as Readonly<Record<string, CoreSpec>>)[componentName.replace(/^Slide/, '')];
}

export function primitiveGroup(componentName: string): string {
  return coreSpec(componentName)?.group ?? 'native';
}

/** Gợi ý khối nên dùng thay, cho những khối trùng việc với hình chuyên ngành hoặc bố cục. */
function primitiveNote({ componentName, category }: PrimitiveRegistryEntry<any>): string | undefined {
  if (category === 'data') return 'Với dữ liệu thống kê, ưu tiên các hình Slide*Chart ở Hình chuyên ngành, nhóm Thống kê.';
  if (componentName === 'DiffCodeBlock' || componentName === 'TerminalBlock')
    return 'Xem thêm SlideCodeWindow và SlideCodeDiff ở Hình chuyên ngành, nhóm Lập trình.';
  if (componentName === 'SlideBentoShowcaseGrid') return 'Cho bố cục chuẩn, ưu tiên GridSlideLayout ở Bố cục.';
  if (componentName === 'SlideMarginaliaLayout') return 'Cho bố cục chuẩn, ưu tiên FocusSlideLayout ở Bố cục.';
  return undefined;
}

export interface WorkbenchItemFilters {
  readonly componentSlot: ComponentSlotId;
  readonly domainItems: readonly DomainCatalogItem[];
  readonly primitiveFilter: string;
  readonly query: string;
}

/** Danh sách thẻ của một ngăn thành phần, chỉ dùng metadata. */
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
      group: d.domain,
      categoryLabel: d.domainLabelVi,
      badges: d.computePackages,
    }));
  }
  if (componentSlot === 'primitives') {
    // Khối lõi đứng trước theo thứ tự của hợp đồng, khối đặc thù giữ thứ tự danh mục.
    return [...PRIMITIVE_REGISTRY].sort((a, b) => coreRank(a.componentName) - coreRank(b.componentName)).map((entry) => {
      const group = primitiveGroup(entry.componentName);
      return {
        id: entry.id,
        name: entry.componentName,
        title: coreSpec(entry.componentName)?.labelVi ?? entry.title,
        description: entry.summary,
        group,
        categoryLabel: FILTER_CATALOGS.primitives.find((item) => item.id === group)!.labelVi,
        syncNote: primitiveNote(entry),
      };
    }).filter(
      (item) =>
        (primitiveFilter === 'all' || item.group === primitiveFilter) &&
        matchesQuery(query, [item.name, item.title, item.description]),
    );
  }
  if (componentSlot === 'layouts') {
    return LAYOUT_GROUP_IDS.map((group) => ({
      id: SLIDE_LAYOUT_SPECS[group].id,
      name: SLIDE_LAYOUT_SPECS[group].id,
      title: LAYOUT_GROUPS[group].labelVi,
      description: SLIDE_LAYOUT_SPECS[group].desc,
      group,
      categoryLabel: 'Bố cục',
    }));
  }
  if (componentSlot === 'compute') {
    return SLIDE_COMPUTE_SPECS.map((spec) => ({
      id: spec.id,
      name: spec.id,
      title: spec.title,
      description: spec.desc,
      categoryLabel: 'Tính toán',
    }));
  }
  return SLIDE_CORE_SPECS.map((spec) => ({
    id: spec.id,
    name: spec.id,
    title: spec.id,
    description: spec.desc,
    categoryLabel: 'Lõi vận hành',
  }));
}
