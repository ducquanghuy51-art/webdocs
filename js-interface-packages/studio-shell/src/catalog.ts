/** Tên, nhóm và thứ tự hiển thị của khung. Mọi nhãn lấy từ danh mục chung, app không tự viết. */
import {
  DOMAIN_SUBJECT_CATALOG,
  LAYOUT_GROUP_CATALOG,
  NAV_CATALOG,
  PRIMITIVE_GROUP_CATALOG,
  STUDIO_NAMES,
  TEMPLATE_CATALOG,
} from './generated/catalog.js';
import type { ComponentSlotId, StudioId, StudioLabNavItem, StudioPillarId } from './types.js';

export interface CatalogEntry {
  readonly id: string;
  readonly labelVi: string;
  readonly technicalName: string;
}

export type NavId = (typeof NAV_CATALOG)[number]['id'];
export type TemplateGroupId = (typeof TEMPLATE_CATALOG)[number]['id'];

const NAV_BY_ID = new Map<string, CatalogEntry>(NAV_CATALOG.map((entry) => [entry.id, entry]));

/** Ngăn Core chỉ hiện ở chế độ phát triển và chưa có trong danh mục chung, nên tên đặt tại đây. */
const CORE_ENTRY: CatalogEntry = { id: 'core', labelVi: 'Lõi vận hành', technicalName: 'Core' };

export function navEntry(id: NavId | 'core'): CatalogEntry {
  return id === 'core' ? CORE_ENTRY : NAV_BY_ID.get(id)!;
}

/** Các ngăn thành phần, đúng thứ tự thanh bên. */
export const COMPONENT_SLOT_IDS: readonly ComponentSlotId[] = [
  ...NAV_CATALOG.map((entry) => entry.id).filter(
    (id): id is Exclude<ComponentSlotId, 'core'> =>
      id === 'domains' || id === 'primitives' || id === 'layouts' || id === 'compute',
  ),
  'core',
];

export interface TemplateCatalogEntry extends CatalogEntry {
  readonly group: CatalogEntry;
}

const TEMPLATE_BY_ID = new Map<string, TemplateCatalogEntry>(
  TEMPLATE_CATALOG.flatMap((group) => group.templates.map((entry) => [entry.id, { ...entry, group }] as const)),
);

export function templateEntry(id: string): TemplateCatalogEntry | undefined {
  return TEMPLATE_BY_ID.get(id);
}

/** Bộ lọc có nhãn và thứ tự cố định, dùng ở `StudioCatalogFilter`. */
export const FILTER_CATALOGS = {
  templates: TEMPLATE_CATALOG,
  domains: DOMAIN_SUBJECT_CATALOG,
  primitives: PRIMITIVE_GROUP_CATALOG,
  layouts: LAYOUT_GROUP_CATALOG,
} as const satisfies Record<string, readonly CatalogEntry[]>;
export type FilterCatalogId = keyof typeof FILTER_CATALOGS;

export interface TrailInput {
  readonly activeStudio: StudioId;
  readonly activePillar: StudioPillarId;
  readonly activeTemplate?: string;
  readonly activeComponentSlot?: ComponentSlotId;
  readonly labItems?: readonly StudioLabNavItem[];
  readonly activeLabId?: string;
  readonly itemTitle?: string;
}

/** Đường dẫn trên thanh trên: studio, phần đang mở, rồi tới mục đang mở. */
export function buildTrail({
  activeStudio,
  activePillar,
  activeTemplate,
  activeComponentSlot = 'domains',
  labItems = [],
  activeLabId,
  itemTitle,
}: TrailInput): readonly string[] {
  const section = navEntry(activePillar === 'components' ? activeComponentSlot : activePillar).labelVi;
  const leaf =
    itemTitle ??
    (activePillar === 'templates' && activeTemplate
      ? templateEntry(activeTemplate)?.labelVi
      : activePillar === 'lab'
        ? labItems.find((item) => item.id === activeLabId)?.label
        : undefined);
  return [STUDIO_NAMES[activeStudio].name, section, ...(leaf ? [leaf] : [])];
}
