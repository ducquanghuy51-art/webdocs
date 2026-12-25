import type {CoreRendererDomain} from '@webdocs/domain-visuals/renderers';
import {DOMAIN_CATALOG_METADATA} from '@webdocs/domain-visuals/catalog';
import {CANONICAL_TEMPLATE_PURPOSES} from '@webdocs/domain-visuals/schemas';
import {
  CANONICAL_THEME_SWATCHES,
  type CanonicalShellThemeId,
  type ComponentSlotId,
  type StudioInspectorTab,
  type StudioPillarId,
  type StudioSearchItem,
  type StudioViewMode,
  type TemplateTreeGroup,
} from '@webdocs/studio-shell';
import {useEffect, useMemo, useState} from 'react';
import {
  filterShowcaseItems,
  groupComponentsByLibrary,
  groupExamplesByTrack,
  type AspectFilter,
  type AudienceViewMode,
  type BackendFilter,
  type ExampleTrackId,
  type LibraryFilter,
  type PackageFilter,
  type RoleFilter,
  type ShowcaseMode,
} from '../showcase/catalogFilters';
import type {ShowcaseAspectId} from '../showcase/components/FocusStageView';
import {SHOWCASE_ITEMS, type ShowcaseItem} from '../showcase/registry';

export type LabId = 'transitions' | 'animations' | 'player-timeline';

export const PAGE_SIZE = 24;

/** Trạng thái dùng chung của khung Studio và mọi màn hình trong `src/app/screens/`. */
export function useStudioApp() {
  const [pillar, setPillar] = useState<StudioPillarId>('examples');
  const [labId, setLabId] = useState<LabId>('transitions');
  const [componentSlot, setComponentSlot] = useState<ComponentSlotId>('domains');
  const [screen, setScreen] = useState<'gallery' | 'detail'>('gallery');
  const [showcaseMode, setShowcaseMode] = useState<ShowcaseMode>('examples');
  const [selectedId, setSelectedId] = useState<string>(
    'example-probability-statistics',
  );
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [exampleTrack, setExampleTrack] = useState<ExampleTrackId>('all');
  const [libraryFilter, setLibraryFilter] = useState<LibraryFilter>('all');
  const [primSubgroupFilter, setPrimSubgroupFilter] = useState<string>('all');
  const [primQuery, setPrimQuery] = useState<string>('');
  const [layoutGroupFilter, setLayoutGroupFilter] = useState<string>('all');
  const [layoutQuery, setLayoutQuery] = useState<string>('');
  const [domainSubjectFilter, setDomainSubjectFilter] = useState<'all' | CoreRendererDomain>('all');
  const [domainComputePkg, setDomainComputePkg] = useState<string>('all');
  const [domainQuery, setDomainQuery] = useState<string>('');
  const [selectedCanonicalDomainId, setSelectedCanonicalDomainId] = useState<string>(DOMAIN_CATALOG_METADATA[0].id);
  const [showNativeDomains, setShowNativeDomains] = useState<boolean>(false);
  const [wbViewMode, setWbViewMode] = useState<StudioViewMode>('grid');
  const [audienceView, setAudienceView] = useState<AudienceViewMode>('end-user');
  const [roleFilter, setRoleFilter] = useState<RoleFilter>('all');
  const [packageFilter, setPackageFilter] = useState<PackageFilter>('all');
  const [mathSubgroupFilter, setMathSubgroupFilter] = useState<string>('all');
  const [aspectFilter, setAspectFilter] = useState<AspectFilter>('all');
  const [backendFilter, setBackendFilter] = useState<BackendFilter>('all');
  const [galleryGrouping, setGalleryGrouping] = useState<
    'flat' | 'grouped' | 'list'
  >('flat');
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);

  const [shellDark, setShellDark] = useState<boolean>(false);
  const [devMode, setDevMode] = useState<boolean>(false);
  const [canonicalTheme, setCanonicalTheme] =
    useState<CanonicalShellThemeId>('blueprint');
  const [inspectorOpen, setInspectorOpen] = useState<boolean>(false);
  const [inspectorTab, setInspectorTab] = useState<StudioInspectorTab>('usage');

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [previewAspect, setPreviewAspect] = useState<ShowcaseAspectId>('16:9');
  const [showHudOverlay, setShowHudOverlay] = useState<boolean>(false);
  const [renderMode, setRenderMode] = useState<'player' | 'static'>('player');
  const [staticFrame, setStaticFrame] = useState<number>(120);

  const [isCodeOpen, setIsCodeOpen] = useState<boolean>(false);

  const activeItem: ShowcaseItem = useMemo(
    () =>
      SHOWCASE_ITEMS.find((item) => item.id === selectedId) ?? SHOWCASE_ITEMS[0],
    [selectedId],
  );

  const templateItems = useMemo(
    () => SHOWCASE_ITEMS.filter((item) => item.libraryId === 'templates'),
    [],
  );

  const templateGroups: TemplateTreeGroup[] = useMemo(
    () =>
      CANONICAL_TEMPLATE_PURPOSES.map((p) => {
        const matched =
          templateItems.find(
            (it) =>
              it.id.toLowerCase().includes(p.id) ||
              it.name.toLowerCase().includes(p.pascalName.toLowerCase()),
          ) ?? templateItems[0];
        const targetId = matched?.id ?? p.id;
        return {
          purpose: targetId,
          label: `${p.labelVi} (${p.pascalName})`,
          badge: p.group,
          styles: CANONICAL_THEME_SWATCHES.map((sw) => ({
            id: `${targetId}:${sw.id}`,
            themeId: sw.id,
            label: sw.label,
            swatchHex: sw.swatchHex,
            tone: sw.tone,
          })),
        };
      }),
    [templateItems],
  );

  const modeCounts = useMemo(() => {
    const examples = SHOWCASE_ITEMS.filter(
      (item) => item.libraryId === 'examples',
    ).length;
    const componentItems = SHOWCASE_ITEMS.filter(
      (item) => item.libraryId !== 'examples',
    );
    return {
      examples,
      components: componentItems.length,
      synced: componentItems.filter(
        (item) => item.compatibilityTier === 'canonical-cross-studio',
      ).length,
      native: componentItems.filter(
        (item) => item.compatibilityTier === 'native-remotion',
      ).length,
      infra: componentItems.filter(
        (item) => item.compatibilityTier === 'backend-infra',
      ).length,
    };
  }, []);

  const filteredItems = useMemo(
    () =>
      filterShowcaseItems(SHOWCASE_ITEMS, {
        mode: showcaseMode,
        audienceView: showcaseMode === 'components' ? audienceView : undefined,
        role: showcaseMode === 'components' ? roleFilter : undefined,
        compatiblePackage:
          showcaseMode === 'components' ? packageFilter : undefined,
        query: searchQuery,
        exampleTrack: showcaseMode === 'examples' ? exampleTrack : undefined,
        libraryId: showcaseMode === 'components' ? libraryFilter : undefined,
        subgroupId:
          showcaseMode === 'components' &&
          (libraryFilter === 'math' || libraryFilter === 'charts')
            ? mathSubgroupFilter
            : undefined,
        aspect: aspectFilter,
        backend: showcaseMode === 'examples' ? backendFilter : undefined,
      }),
    [
      showcaseMode,
      audienceView,
      roleFilter,
      packageFilter,
      searchQuery,
      exampleTrack,
      libraryFilter,
      mathSubgroupFilter,
      aspectFilter,
      backendFilter,
    ],
  );

  const groupedSections = useMemo(() => {
    if (showcaseMode === 'examples') {
      return groupExamplesByTrack(filteredItems).map((g) => ({
        id: g.track,
        label: g.label,
        items: g.items,
      }));
    }
    return groupComponentsByLibrary(filteredItems).map((g) => ({
      id: g.libraryId,
      label: g.label,
      items: g.items,
    }));
  }, [filteredItems, showcaseMode]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    aspectFilter !== 'all' ||
    (showcaseMode === 'examples'
      ? exampleTrack !== 'all' || backendFilter !== 'all'
      : libraryFilter !== 'all' ||
        mathSubgroupFilter !== 'all' ||
        roleFilter !== 'all' ||
        packageFilter !== 'all');

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [
    showcaseMode,
    audienceView,
    roleFilter,
    packageFilter,
    searchQuery,
    exampleTrack,
    libraryFilter,
    mathSubgroupFilter,
    aspectFilter,
    backendFilter,
  ]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setExampleTrack('all');
    setLibraryFilter('all');
    setRoleFilter('all');
    setPackageFilter('all');
    setMathSubgroupFilter('all');
    setAspectFilter('all');
    setBackendFilter('all');
  };

  const handleSelectItem = (item: ShowcaseItem) => {
    setSelectedId(item.id);
    setScreen('detail');
    if (typeof window !== 'undefined') {
      window.scrollTo({top: 0, behavior: 'instant'});
    }
  };

  const handleSelectPillar = (nextPillar: StudioPillarId) => {
    setPillar(nextPillar);
    if (nextPillar === 'examples') {
      setShowcaseMode('examples');
      setScreen('gallery');
    } else if (nextPillar === 'templates') {
      setShowcaseMode('components');
      setAudienceView('end-user');
      setLibraryFilter('templates');
      setScreen('gallery');
    } else if (nextPillar === 'components') {
      setShowcaseMode('components');
      setScreen('gallery');
    } else if (nextPillar === 'lab') {
      setScreen('gallery');
    }
  };

  const handleSelectComponentSlot = (slot: ComponentSlotId) => {
    setPillar('components');
    setComponentSlot(slot);
    setShowcaseMode('components');
    setScreen('gallery');
    setWbViewMode('grid');
    if (slot === 'domains') {
      setDomainSubjectFilter('all');
      setDomainQuery('');
      setShowNativeDomains(false);
      setAudienceView('end-user');
      setLibraryFilter('all');
      setSearchQuery('');
    } else if (slot === 'primitives') {
      setPrimSubgroupFilter('all');
      setPrimQuery('');
      setAudienceView('developer');
      setLibraryFilter('primitives');
      setSearchQuery('');
    } else if (slot === 'layouts') {
      setLayoutGroupFilter('all');
      setLayoutQuery('');
      setAudienceView('end-user');
      setLibraryFilter('general');
      setSearchQuery('');
    } else if (slot === 'compute') {
      setAudienceView('end-user');
      setLibraryFilter('all');
      setSearchQuery('');
    } else if (slot === 'core') {
      setAudienceView('developer');
      setLibraryFilter('core');
      setSearchQuery('');
    }
  };

  useEffect(() => {
    if (screen !== 'detail') return;
    const scroller = document.querySelector('.ws-stage-scroll');
    if (scroller) scroller.scrollTop = 0;
  }, [screen, pillar, activeItem.id]);

  const handleSelectTheme = (nextTheme: CanonicalShellThemeId | 'book') => {
    if (nextTheme === 'book') return;
    setCanonicalTheme(nextTheme);
  };

  const handleCopyUsage = async () => {
    try {
      await navigator.clipboard.writeText(activeItem.usageCode);
      setCopiedId(activeItem.id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === activeItem.id ? null : prev));
      }, 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const searchItems: StudioSearchItem[] = useMemo(
    () => [
      ...DOMAIN_CATALOG_METADATA.map((item) => ({
        id: `canonical-${item.id}`,
        title: `Video${item.baseName} — ${item.titleVi}`,
        category: `Components (${item.domainLabelVi})`,
        onSelect: () => {
          setPillar('components');
          setComponentSlot('domains');
          setShowNativeDomains(false);
          setSelectedCanonicalDomainId(item.id);
          setWbViewMode('stage');
          setScreen('detail');
        },
      })),
      ...SHOWCASE_ITEMS.map((item) => ({
        id: item.id,
        title: item.name,
        category:
          item.libraryId === 'examples'
            ? 'Example'
            : item.libraryId === 'templates'
              ? 'Template'
              : item.libraryLabel,
        onSelect: () => {
          setPillar(
            item.libraryId === 'examples'
              ? 'examples'
              : item.libraryId === 'templates'
                ? 'templates'
                : 'components',
          );
          handleSelectItem(item);
        },
      })),
    ],
    [],
  );

  const activeIndex = filteredItems.findIndex(
    (item) => item.id === activeItem.id,
  );
  const hasPrev = activeIndex > 0;
  const hasNext = activeIndex >= 0 && activeIndex < filteredItems.length - 1;

  const visibleFlatItems = filteredItems.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredItems.length - visibleCount);

  return {
    pillar,
    setPillar,
    labId,
    setLabId,
    componentSlot,
    setComponentSlot,
    screen,
    setScreen,
    showcaseMode,
    setShowcaseMode,
    selectedId,
    searchQuery,
    exampleTrack,
    setExampleTrack,
    libraryFilter,
    setLibraryFilter,
    primSubgroupFilter,
    setPrimSubgroupFilter,
    primQuery,
    setPrimQuery,
    layoutGroupFilter,
    setLayoutGroupFilter,
    layoutQuery,
    setLayoutQuery,
    domainSubjectFilter,
    setDomainSubjectFilter,
    domainComputePkg,
    setDomainComputePkg,
    domainQuery,
    setDomainQuery,
    selectedCanonicalDomainId,
    setSelectedCanonicalDomainId,
    showNativeDomains,
    setShowNativeDomains,
    wbViewMode,
    setWbViewMode,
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
    galleryGrouping,
    setGalleryGrouping,
    visibleCount,
    setVisibleCount,
    shellDark,
    setShellDark,
    devMode,
    setDevMode,
    canonicalTheme,
    setCanonicalTheme,
    inspectorOpen,
    setInspectorOpen,
    inspectorTab,
    setInspectorTab,
    copiedId,
    setCopiedId,
    previewAspect,
    setPreviewAspect,
    showHudOverlay,
    setShowHudOverlay,
    renderMode,
    setRenderMode,
    staticFrame,
    setStaticFrame,
    isCodeOpen,
    setIsCodeOpen,
    activeItem,
    templateItems,
    templateGroups,
    modeCounts,
    filteredItems,
    groupedSections,
    hasActiveFilters,
    handleResetFilters,
    handleSelectItem,
    handleSelectPillar,
    handleSelectComponentSlot,
    handleSelectTheme,
    handleCopyUsage,
    searchItems,
    activeIndex,
    hasPrev,
    hasNext,
    visibleFlatItems,
    remainingCount,
  };
}

export type StudioApp = ReturnType<typeof useStudioApp>;
