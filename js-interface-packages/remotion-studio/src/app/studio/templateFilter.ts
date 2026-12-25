import {matchesQuery, templateEntry} from '@webdocs/studio-shell';
import {
  filterShowcaseItems,
  type AspectFilter,
  type AudienceViewMode,
  type PackageFilter,
  type RoleFilter,
} from '../showcase/catalogFilters';
import {SHOWCASE_ITEMS, type ShowcaseItem} from '../showcase/registry';

export const TEMPLATE_ITEMS: readonly ShowcaseItem[] = SHOWCASE_ITEMS.filter((item) => item.libraryId === 'templates');

export interface TemplateCriteria {
  group: string;
  query: string;
  aspect: AspectFilter;
  role: RoleFilter;
  packageFilter: PackageFilter;
  audienceView: AudienceViewMode;
}

/** Danh sách mẫu sau mọi bộ lọc của dải lọc trên danh mục mẫu. */
export function filterTemplates({group, query, aspect, role, packageFilter, audienceView}: TemplateCriteria): ShowcaseItem[] {
  return filterShowcaseItems(TEMPLATE_ITEMS, {aspect, role, compatiblePackage: packageFilter, audienceView}).filter((item) => {
    const entry = templateEntry(item.templatePurpose!);
    return (group === 'all' || entry?.group.id === group) && matchesQuery(query, [item.name, entry?.labelVi]);
  });
}
