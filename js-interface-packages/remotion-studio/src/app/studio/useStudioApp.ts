import type {CoreRendererDomain} from '@webdocs/domain-visuals/renderers';
import {DOMAIN_CATALOG_METADATA} from '@webdocs/domain-visuals/catalog';
import {CANONICAL_TEMPLATE_PURPOSES} from '@webdocs/domain-visuals/schemas';
import {
  CANONICAL_THEME_SWATCHES,
  matchesQuery,
  navEntry,
  templateEntry,
  type CanonicalShellThemeId,
  type ComponentSlotId,
  type StudioInspectorTab,
  type StudioPillarId,
  type StudioSearchItem,
  type StudioViewMode,
  type TemplateTreeGroup,
} from '@webdocs/studio-shell';
import {useEffect, useMemo, useState} from 'react';
import {filterCanonicalDomains} from '../domains/canonical-domains';
import {
  filterShowcaseItems,
  type AspectFilter,
  type AudienceViewMode,
  type LibraryFilter,
  type PackageFilter,
  type RoleFilter,
} from '../showcase/catalogFilters';
import type {ShowcaseAspectId} from '../showcase/components/FocusStageView';
import {SHOWCASE_ITEMS, type ShowcaseItem} from '../showcase/registry';
import {layoutGroup, matchesItem, primitiveGroup, SLOT_ITEMS, slotOf} from './slots';

export type LabId = 'transitions' | 'animations' | 'player-timeline';

export const PAGE_SIZE = 24;

const EXAMPLE_ITEMS = SHOWCASE_ITEMS.filter((item) => item.libraryId === 'examples');
const TEMPLATE_ITEMS = SHOWCASE_ITEMS.filter((item) => item.libraryId === 'templates');

/** Cây Templates: mỗi mục đích của danh mục chung có một template dựng được. */
const TEMPLATE_GROUPS: readonly TemplateTreeGroup[] = CANONICAL_TEMPLATE_PURPOSES.filter(({id}) =>
  TEMPLATE_ITEMS.some((item) => item.templatePurpose === id),
).map(({id}) => ({
  purpose: id,
  styles: CANONICAL_THEME_SWATCHES.map((theme) => ({id: `${id}::${theme.id}`, themeId: theme.id})),
}));

/** Trạng thái dùng chung của khung Studio và mọi màn hình trong `src/app/screens/`. */
export function useStudioApp() {
  const [pillar, setPillar] = useState<StudioPillarId>('examples');
  const [labId, setLabId] = useState<LabId>('transitions');
  const [componentSlot, setComponentSlot] = useState<ComponentSlotId>('domains');
  const [screen, setScreen] = useState<'gallery' | 'detail'>('gallery');
  const [selectedId, setSelectedId] = useState<string>(EXAMPLE_ITEMS[0].id);
  const [libraryFilter, setLibraryFilter] = useState<LibraryFilter>('all');
  const [templateGroupFilter, setTemplateGroupFilter] = useState<string>('all');
  const [templateQuery, setTemplateQuery] = useState<string>('');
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
  const [galleryGrouping, setGalleryGrouping] = useState<
    'flat' | 'grouped' | 'list'
  >('flat');
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);

  const [shellDark, setShellDark] = useState<boolean>(false);
  const [devMode, setDevMode] = useState<boolean>(false);
  const [canonicalTheme, setCanonicalTheme] =
    useState<CanonicalShellThemeId>('editorial');
  const [inspectorOpen, setInspectorOpen] = useState<boolean>(false);
  const [inspectorTab, setInspectorTab] = useState<StudioInspectorTab>('usage');

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [previewAspect, setPreviewAspect] = useState<ShowcaseAspectId>('16:9');
  const [showHudOverlay, setShowHudOverlay] = useState<boolean>(false);
  const [renderMode, setRenderMode] = useState<'player' | 'static'>('player');
  const [staticFrame, setStaticFrame] = useState<number>(120);

  const [isCodeOpen, setIsCodeOpen] = useState<boolean>(false);

  const templateResults = useMemo(
    () =>
      filterShowcaseItems(TEMPLATE_ITEMS, {aspect: aspectFilter}).filter(
        (item) =>
          (templateGroupFilter === 'all' || templateEntry(item.templatePurpose!)?.group.id === templateGroupFilter) &&
          matchesQuery(templateQuery, [item.name, templateEntry(item.templatePurpose!)?.labelVi]),
      ),
    [aspectFilter, templateGroupFilter, templateQuery],
  );

  /** Bộ lọc thư viện, vai trò, gói và khổ của ngăn Core và phần hình đặc thù. */
  const libraryResults = useMemo(
    () =>
      filterShowcaseItems(SHOWCASE_ITEMS, {
        mode: 'components',
        audienceView,
        role: roleFilter,
        compatiblePackage: packageFilter,
        libraryId: libraryFilter,
        subgroupId: libraryFilter === 'math' || libraryFilter === 'charts' ? mathSubgroupFilter : undefined,
        aspect: aspectFilter,
      }),
    [audienceView, roleFilter, packageFilter, libraryFilter, mathSubgroupFilter, aspectFilter],
  );
  const nativeDomainItems = SLOT_ITEMS.domains;

  const slotItems: readonly ShowcaseItem[] = useMemo(() => {
    if (componentSlot === 'primitives') {
      return SLOT_ITEMS.primitives.filter(
        (item) =>
          (primSubgroupFilter === 'all' || primitiveGroup(item.name) === primSubgroupFilter) &&
          matchesItem(primQuery, item),
      );
    }
    if (componentSlot === 'layouts') {
      return SLOT_ITEMS.layouts.filter(
        (item) =>
          (layoutGroupFilter === 'all' || layoutGroup(item.name) === layoutGroupFilter) &&
          matchesItem(layoutQuery, item),
      );
    }
    if (componentSlot === 'compute') return SLOT_ITEMS.compute;
    return libraryResults.filter((item) => SLOT_ITEMS[componentSlot].includes(item));
  }, [componentSlot, primSubgroupFilter, primQuery, layoutGroupFilter, layoutQuery, libraryResults]);

  const filteredItems: readonly ShowcaseItem[] = useMemo(() => {
    if (pillar === 'templates') return templateResults;
    if (pillar === 'components') return slotItems;
    return filterShowcaseItems(EXAMPLE_ITEMS, {aspect: aspectFilter});
  }, [pillar, templateResults, slotItems, aspectFilter]);

  // Trong ngăn Components, mục đang mở luôn thuộc ngăn đang xem.
  const activeItem: ShowcaseItem =
    pillar === 'components'
      ? (slotItems.find((item) => item.id === selectedId) ?? slotItems[0] ?? SLOT_ITEMS[componentSlot][0])
      : (SHOWCASE_ITEMS.find((item) => item.id === selectedId) ?? EXAMPLE_ITEMS[0]);

  const filteredDomains = useMemo(
    () => filterCanonicalDomains(domainSubjectFilter, domainComputePkg, domainQuery),
    [domainSubjectFilter, domainComputePkg, domainQuery],
  );
  const activeDomain =
    filteredDomains.find((item) => item.id === selectedCanonicalDomainId) ?? filteredDomains[0] ?? DOMAIN_CATALOG_METADATA[0];

  const hasActiveFilters =
    aspectFilter !== 'all' ||
    mathSubgroupFilter !== 'all' ||
    roleFilter !== 'all' ||
    packageFilter !== 'all' ||
    (componentSlot === 'domains' && libraryFilter !== 'all');

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [pillar, templateGroupFilter, templateQuery, aspectFilter]);

  const handleResetFilters = () => {
    if (componentSlot !== 'core') setLibraryFilter('all');
    setTemplateGroupFilter('all');
    setTemplateQuery('');
    setRoleFilter('all');
    setPackageFilter('all');
    setMathSubgroupFilter('all');
    setAspectFilter('all');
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
    setScreen('gallery');
  };

  const handleSelectComponentSlot = (slot: ComponentSlotId) => {
    setPillar('components');
    setComponentSlot(slot);
    setScreen('gallery');
    setWbViewMode('grid');
    setShowNativeDomains(false);
    setDomainSubjectFilter('all');
    setDomainQuery('');
    setPrimSubgroupFilter('all');
    setPrimQuery('');
    setLayoutGroupFilter('all');
    setLayoutQuery('');
    setRoleFilter('all');
    setPackageFilter('all');
    setMathSubgroupFilter('all');
    setAudienceView(slot === 'primitives' || slot === 'core' ? 'developer' : 'end-user');
    setLibraryFilter(slot === 'core' ? 'core' : 'all');
  };

  /** Mở một mục thư viện từ tìm nhanh: vào đúng ngăn chứa nó. */
  const openComponent = (item: ShowcaseItem) => {
    const slot = slotOf(item);
    if (!slot) return;
    handleSelectComponentSlot(slot);
    setShowNativeDomains(slot === 'domains');
    setWbViewMode('stage');
    handleSelectItem(item);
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

  const searchItems: StudioSearchItem[] = [
    ...DOMAIN_CATALOG_METADATA.map((item) => ({
      id: `canonical-${item.id}`,
      title: `Video${item.baseName} — ${item.titleVi}`,
      category: navEntry('domains').labelVi,
      onSelect: () => {
        handleSelectComponentSlot('domains');
        setSelectedCanonicalDomainId(item.id);
        setWbViewMode('stage');
        setScreen('detail');
      },
    })),
    ...EXAMPLE_ITEMS.map((item) => ({
      id: item.id,
      title: item.name,
      category: navEntry('examples').labelVi,
      onSelect: () => {
        setPillar('examples');
        handleSelectItem(item);
      },
    })),
    ...TEMPLATE_ITEMS.map((item) => ({
      id: item.id,
      title: `${templateEntry(item.templatePurpose!)?.labelVi} — ${item.name}`,
      category: navEntry('templates').labelVi,
      onSelect: () => {
        setPillar('templates');
        handleSelectItem(item);
      },
    })),
    ...SHOWCASE_ITEMS.flatMap((item) => {
      const slot = slotOf(item);
      return slot
        ? [{id: item.id, title: item.name, category: navEntry(slot).labelVi, onSelect: () => openComponent(item)}]
        : [];
    }),
  ];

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
    libraryFilter,
    setLibraryFilter,
    templateGroupFilter,
    setTemplateGroupFilter,
    templateQuery,
    setTemplateQuery,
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
    filteredDomains,
    activeDomain,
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
    galleryGrouping,
    setGalleryGrouping,
    visibleCount,
    setVisibleCount,
    shellDark,
    setShellDark,
    devMode,
    setDevMode,
    canonicalTheme,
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
    slotItems,
    nativeDomainItems,
    filteredItems,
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
    templateItems: TEMPLATE_ITEMS,
    templateGroups: TEMPLATE_GROUPS,
    examplesCount: EXAMPLE_ITEMS.length,
  };
}

export type StudioApp = ReturnType<typeof useStudioApp>;
