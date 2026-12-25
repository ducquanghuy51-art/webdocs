import {CORE_PRIMITIVES} from '@webdocs/domain-visuals/contracts';
import {matchesQuery, type ComponentSlotId} from '@webdocs/studio-shell';
import {SHOWCASE_ITEMS, type ShowcaseItem} from '../showcase/registry';

/** Các mục của từng ngăn; số đếm và danh sách đều đọc từ đây. */
const COMPUTE_NAMES = new Set(['FastSceneView', 'FastTableView']);
const DOMAIN_LIBRARIES = new Set(['math', 'physics', 'chemistry', 'charts', 'code']);

export const SLOT_ITEMS: Readonly<Record<ComponentSlotId, readonly ShowcaseItem[]>> = {
  domains: SHOWCASE_ITEMS.filter((item) => DOMAIN_LIBRARIES.has(item.libraryId)),
  primitives: SHOWCASE_ITEMS.filter((item) => item.libraryId === 'primitives'),
  layouts: SHOWCASE_ITEMS.filter((item) => item.libraryId === 'general' && !COMPUTE_NAMES.has(item.name)),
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

const CORE_LAYOUT_NAMES = new Set([
  'VideoStageLayout',
  'SplitFrame',
  'BentoGridFrame',
  'ComparisonFrame',
  'FocusInsetFrame',
  'VideoFrame',
]);

export const layoutGroup = (name: string): 'core' | 'frame' => (CORE_LAYOUT_NAMES.has(name) ? 'core' : 'frame');

export const matchesItem = (query: string, item: ShowcaseItem): boolean =>
  matchesQuery(query, [item.name, item.summary, item.subgroupLabel, coreSpec(item.name)?.labelVi]);
