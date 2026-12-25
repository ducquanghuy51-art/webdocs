import {FilterRibbon} from '../showcase/components/FilterRibbon';
import type {StudioApp} from './useStudioApp';

/** Bộ lọc Showcase, nối sẵn với trạng thái Studio. */
export function ShowcaseFilters({app}: {app: StudioApp}) {
  const {
    showcaseMode,
    exampleTrack,
    setExampleTrack,
    libraryFilter,
    setLibraryFilter,
    audienceView,
    setAudienceView,
    roleFilter,
    setRoleFilter,
    packageFilter,
    setPackageFilter,
    mathSubgroupFilter,
    setMathSubgroupFilter,
    aspectFilter,
    setAspectFilter,
    backendFilter,
    setBackendFilter,
    hasActiveFilters,
    handleResetFilters,
  } = app;

  return (
    <FilterRibbon
      showcaseMode={showcaseMode}
      audienceView={audienceView}
      onAudienceViewChange={setAudienceView}
      roleFilter={roleFilter}
      onRoleFilterChange={setRoleFilter}
      packageFilter={packageFilter}
      onPackageFilterChange={setPackageFilter}
      exampleTrack={exampleTrack}
      onExampleTrackChange={setExampleTrack}
      libraryFilter={libraryFilter}
      onLibraryFilterChange={(lib) => {
        setLibraryFilter(lib);
        if (lib !== 'math' && lib !== 'charts') {
          setMathSubgroupFilter('all');
        } else if (lib !== libraryFilter) {
          setMathSubgroupFilter('all');
        }
      }}
      mathSubgroupFilter={mathSubgroupFilter}
      onMathSubgroupFilterChange={setMathSubgroupFilter}
      aspectFilter={aspectFilter}
      onAspectFilterChange={setAspectFilter}
      backendFilter={backendFilter}
      onBackendFilterChange={setBackendFilter}
      hasActiveFilters={hasActiveFilters}
      onResetFilters={handleResetFilters}
    />
  );
}
