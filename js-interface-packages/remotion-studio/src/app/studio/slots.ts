import {CORE_PRIMITIVES, LAYOUT_COMPONENTS, LAYOUT_GROUPS, LAYOUT_GROUP_IDS, type LayoutGroupId} from '@webdocs/domain-visuals/contracts';
import {matchesQuery, type ComponentSlotId} from '@webdocs/studio-shell';
import {SHOWCASE_ITEMS, type ShowcaseItem} from '../showcase/registry';

/** Các mục của từng ngăn; số đếm và danh sách đều đọc từ đây. */
const COMPUTE_NAMES = new Set(['FastSceneView', 'FastTableView']);
const DOMAIN_LIBRARIES = new Set(['math', 'physics', 'chemistry', 'charts', 'code']);
const CORE_ORDER = Object.keys(CORE_PRIMITIVES);

function coreRank(name: string): number {
  const at = CORE_ORDER.indexOf(name.replace(/^Video/, ''));
  return at < 0 ? CORE_ORDER.length : at;
}

/** Năm khung bố cục của hợp đồng chung, theo thứ tự nhóm. */
const LAYOUT_NAMES: readonly string[] = LAYOUT_GROUP_IDS.map((group) => LAYOUT_COMPONENTS.video[group]);
const isGeneral = (item: ShowcaseItem): boolean => item.libraryId === 'general' && !COMPUTE_NAMES.has(item.name);

export const SLOT_ITEMS: Readonly<Record<ComponentSlotId, readonly ShowcaseItem[]>> = {
  domains: SHOWCASE_ITEMS.filter((item) => DOMAIN_LIBRARIES.has(item.libraryId)),
  // Khối lõi đứng trước theo thứ tự của hợp đồng, khối đặc thù giữ thứ tự danh mục.
  // Sân khấu, khung chữ dưới và nhãn bước là phần đặc thù video: nằm cùng khối đặc thù, không tính là bố cục.
  primitives: SHOWCASE_ITEMS.filter(
    (item) => item.libraryId === 'primitives' || (isGeneral(item) && !LAYOUT_NAMES.includes(item.name)),
  ).sort(
    (a, b) => coreRank(a.name) - coreRank(b.name),
  ),
  layouts: LAYOUT_NAMES.map((name) => SHOWCASE_ITEMS.find((item) => item.name === name)!),
  compute: SHOWCASE_ITEMS.filter((item) => COMPUTE_NAMES.has(item.name)),
  core: SHOWCASE_ITEMS.filter((item) => item.libraryId === 'core'),
};

export function slotOf(item: ShowcaseItem): ComponentSlotId | undefined {
  return (Object.keys(SLOT_ITEMS) as ComponentSlotId[]).find((slot) => SLOT_ITEMS[slot].includes(item));
}

/** Khối lõi của hợp đồng chung; khối không có trong hợp đồng là khối đặc thù video. */
export function coreSpec(name: string): {group: string; labelVi: string} | undefined {
  return (CORE_PRIMITIVES as Readonly<Record<string, {group: string; labelVi: string}>>)[name.replace(/^Video/, '')];
}

export const primitiveGroup = (name: string): string => coreSpec(name)?.group ?? 'native';

export function layoutSpec(name: string): {group: LayoutGroupId; labelVi: string} {
  const group = LAYOUT_GROUP_IDS[LAYOUT_NAMES.indexOf(name)];
  return {group, labelVi: LAYOUT_GROUPS[group].labelVi};
}

export const matchesItem = (query: string, item: ShowcaseItem): boolean =>
  matchesQuery(query, [item.name, item.summary, item.subgroupLabel, coreSpec(item.name)?.labelVi]);
