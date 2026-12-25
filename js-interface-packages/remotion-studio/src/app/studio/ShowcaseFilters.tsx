import {FilterRibbon} from '../showcase/components/FilterRibbon';
import type {LibraryFilter} from '../showcase/catalogFilters';
import {SLOT_ITEMS} from './slots';
import type {StudioApp} from './useStudioApp';

/** Bộ lọc của ngăn Core và phần hình đặc thù, chỉ đưa ra các thư viện có trong ngăn. */
export function ShowcaseFilters({app}: {app: StudioApp}) {
  const libraries =
    app.componentSlot === 'domains'
      ? ([...new Set(SLOT_ITEMS.domains.map((item) => item.libraryId))] as Exclude<LibraryFilter, 'all'>[])
      : [];
  return (
    <FilterRibbon
      libraries={libraries}
      audienceView={app.audienceView}
      onAudienceViewChange={app.setAudienceView}
      roleFilter={app.roleFilter}
      onRoleFilterChange={app.setRoleFilter}
      packageFilter={app.packageFilter}
      onPackageFilterChange={app.setPackageFilter}
      libraryFilter={app.libraryFilter}
      onLibraryFilterChange={(library) => {
        if (library !== app.libraryFilter) app.setMathSubgroupFilter('all');
        app.setLibraryFilter(library);
      }}
      mathSubgroupFilter={app.mathSubgroupFilter}
      onMathSubgroupFilterChange={app.setMathSubgroupFilter}
      aspectFilter={app.aspectFilter}
      onAspectFilterChange={app.setAspectFilter}
      hasActiveFilters={app.hasActiveFilters}
      onResetFilters={app.handleResetFilters}
    />
  );
}
