import '@webdocs/studio-shell/styles.css';
import { CANONICAL_TEMPLATE_GROUP_TAGS } from '@webdocs/domain-visuals/templates';
import {
  CANONICAL_THEME_SWATCHES,
  StudioComponentWorkbench,
  StudioExampleDetailView,
  StudioExamplesGallery,
  StudioFilterRibbon,
  StudioShellLayout,
  StudioSyncSummaryCard,
  StudioTemplateWorkbench,
  type CanonicalShellThemeId,
  type ComponentSlotId,
  type StudioInspectorTab,
  type StudioPillarId,
  type StudioSearchItem,
  type StudioSyncTier,
  type StudioViewMode,
  type StudioWorkbenchItem,
  type TemplateTreeGroup,
} from '@webdocs/studio-shell';
import {DOMAIN_CATALOG_METADATA} from '@webdocs/domain-visuals/catalog';
import type {CoreRendererDomain} from '@webdocs/domain-visuals/renderers';
import {
  CANONICAL_DOMAIN_META_BY_ID,
  CANONICAL_DOMAIN_PACKAGE_OPTIONS,
  CANONICAL_DOMAIN_SUBJECT_CHIPS,
  CanonicalVideoDomainPreview,
  buildVideoDomainSnippet,
  filterCanonicalDomains,
  toVideoDomainWorkbenchItem,
} from './app/domains/canonical-domains';
import {CANONICAL_TEMPLATE_PURPOSES} from '@webdocs/domain-visuals/schemas';
import {Layers, LayoutGrid, List} from 'lucide-react';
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
} from './app/showcase/catalogFilters';
import {FilterRibbon} from './app/showcase/components/FilterRibbon';
import {
  FocusStageView,
  type ShowcaseAspectId,
} from './app/showcase/components/FocusStageView';
import {ShowcaseCard} from './app/showcase/components/ShowcaseCard';
import {VideoTransitionsLab} from './app/lab/VideoTransitionsLab';
import {VideoAnimationsLab} from './app/lab/VideoAnimationsLab';
import {PlayerTimelineLab} from './app/lab/PlayerTimelineLab';
import {ShowcaseListView} from './app/showcase/components/ShowcaseListView';
import {SourceCodeDialog} from './app/showcase/components/SourceCodeDialog';
import {SHOWCASE_ITEMS, type ShowcaseItem} from './app/showcase/registry';
import {analyzeComponentUsage} from './app/showcase/sourceAnalysis';

const SOURCE_MODULES = import.meta.glob<string>(
  ['../examples/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  {query: '?raw', import: 'default'},
);

const PAGE_SIZE = 24;

function mapCompatibilityToSyncTier(tier: ShowcaseItem['compatibilityTier']): StudioSyncTier {
  if (tier === 'canonical-cross-studio') return 'synced-100';
  if (tier === 'backend-infra') return 'core-infra';
  return 'studio-native';
}

export default function App() {
  const [pillar, setPillar] = useState<StudioPillarId>('examples');
  const [labId, setLabId] = useState<'transitions' | 'animations' | 'player-timeline'>('transitions');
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
  const [sourceCode, setSourceCode] = useState<string | null>(null);
  const [sourceError, setSourceError] = useState<string | null>(null);
  const [sourceCopied, setSourceCopied] = useState<boolean>(false);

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

  useEffect(() => {
    if (!isCodeOpen) return;
    let cancelled = false;
    setSourceCode(null);
    setSourceError(null);
    const sourceKey = activeItem.filePath.startsWith('src/')
      ? `./${activeItem.filePath.replace(/^src\//, '')}`
      : `../${activeItem.filePath}`;
    const loadSource = SOURCE_MODULES[sourceKey];
    if (!loadSource) {
      setSourceError(`Không tìm thấy mã nguồn: ${activeItem.filePath}`);
      return () => {
        cancelled = true;
      };
    }
    void loadSource()
      .then((code) => {
        if (!cancelled) setSourceCode(code);
      })
      .catch(() => {
        if (!cancelled) {
          setSourceError(`Không tải được mã nguồn: ${activeItem.filePath}`);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [activeItem.filePath, isCodeOpen]);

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

  const handleCopySource = async () => {
    if (!sourceCode) return;
    try {
      await navigator.clipboard.writeText(sourceCode);
      setSourceCopied(true);
      window.setTimeout(() => setSourceCopied(false), 1800);
    } catch {
      setSourceCopied(false);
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

  const componentUsages = sourceCode
    ? activeItem.libraryId === 'examples'
      ? analyzeComponentUsage(sourceCode)
      : [
          {
            name: activeItem.name,
            props: activeItem.props.map((prop) => prop.name),
          },
        ]
    : [];

  const visibleFlatItems = filteredItems.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredItems.length - visibleCount);

  const breadcrumb = useMemo(() => {
    const base = ['Remotion Studio'];
    if (pillar === 'overview') return [...base, 'Tổng quan Studio'];
    if (pillar === 'templates' && screen === 'detail') {
      const humanLabel = activeItem.name
        .replace(/^Video/, '')
        .replace(/Scene$/, '')
        .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
        .trim();
      return [...base, 'Templates', humanLabel || activeItem.name];
    }
    if (screen === 'detail') {
      if (pillar === 'components') {
        const slotMap: Record<ComponentSlotId, string> = {
          domains: 'Domains',
          primitives: 'Primitives',
          layouts: 'Layouts',
          compute: 'Compute',
          core: 'Core',
        };
        return [...base, 'Components', slotMap[componentSlot] ?? componentSlot, activeItem.name];
      }
      return [...base, 'Examples', activeItem.name];
    }
    if (pillar === 'examples') return [...base, 'Examples'];
    if (pillar === 'templates') return [...base, 'Templates'];
    if (pillar === 'components') {
      const slotMap: Record<ComponentSlotId, string> = {
        domains: 'Domains',
        primitives: 'Primitives',
        layouts: 'Layouts',
        compute: 'Compute',
        core: 'Core',
      };
      return [...base, 'Components', slotMap[componentSlot] ?? componentSlot];
    }
    const labLabelMap: Record<'transitions' | 'animations' | 'player-timeline', string> = {
      transitions: 'Video Transitions Lab',
      animations: 'Video Motion Lab',
      'player-timeline': 'Remotion Compiler',
    };
    return [...base, 'Studio Lab', labLabelMap[labId]];
  }, [pillar, screen, activeItem, componentSlot, labId]);

  const viewportControls = (
    <div className="ws-seg-group" role="group" aria-label="Tỷ lệ khung hình Video">
      {(['16:9', '9:16', '4:5', '1:1'] as const).map((aspect) => (
        <button
          key={aspect}
          type="button"
          onClick={() => {
            setPreviewAspect(aspect);
            setAspectFilter(aspect);
          }}
          className={`ws-btn ws-seg-btn ${previewAspect === aspect ? 'ws-active' : ''}`}
        >
          {aspect}
        </button>
      ))}
    </div>
  );

  return (
    <>
      <StudioShellLayout
        activeStudio="remotion"
        activePillar={pillar}
        onSelectPillar={handleSelectPillar}
        examplesCount={modeCounts.examples}
        templatesCount={templateItems.length}
        templateGroups={templateGroups}
        activeTemplateId={`${activeItem.id}:${canonicalTheme}`}
        onSelectTemplate={(tplWithTheme, thId) => {
          const [tplId] = tplWithTheme.split(':');
          const found = SHOWCASE_ITEMS.find((it) => it.id === tplId);
          if (found) {
            if (
              thId === 'editorial' ||
              thId === 'modern' ||
              thId === 'blueprint' ||
              thId === 'chalkboard'
            ) {
              handleSelectTheme(thId);
            }
            setPillar('templates');
            handleSelectItem(found);
          }
        }}
        componentSlots={[
          {
            id: 'domains',
            label: 'Domains (Chuyên ngành)',
            count: DOMAIN_CATALOG_METADATA.length,
          },
          {
            id: 'primitives',
            label: 'Primitives (Nguyên tử)',
            count: SHOWCASE_ITEMS.filter((it) => it.libraryId === 'primitives').length,
          },
          {
            id: 'layouts',
            label: 'Layouts (Khung bố cục)',
            count: SHOWCASE_ITEMS.filter(
              (it) => it.libraryId === 'general' && it.name !== 'FastSceneView' && it.name !== 'FastTableView',
            ).length,
          },
          {id: 'compute', label: 'Compute (js-compute)', count: 2},
          {
            id: 'core',
            label: 'Core (Dev Runtime)',
            count: SHOWCASE_ITEMS.filter((it) => it.libraryId === 'core').length,
          },
        ]}
        activeComponentSlot={componentSlot}
        onSelectComponentSlot={handleSelectComponentSlot}
        labItems={[
          {id: 'transitions', label: 'Video Transitions Lab'},
          {id: 'animations', label: 'Video Motion Lab'},
          {id: 'player-timeline', label: 'Remotion Compiler'},
        ]}
        activeLabId={labId}
        onSelectLab={(id) => {
          setPillar('lab');
          setLabId(id as 'transitions' | 'animations' | 'player-timeline');
        }}
        devMode={devMode}
        onToggleDevMode={(enabled) => {
          setDevMode(enabled);
          setAudienceView(enabled ? 'developer' : 'end-user');
        }}
        shellDark={shellDark}
        onToggleShellDark={() => setShellDark((v) => !v)}
        activeThemeId={canonicalTheme}
        onSelectTheme={handleSelectTheme}
        breadcrumb={breadcrumb}
        viewportControls={viewportControls}
        filterRibbon={
          pillar !== 'overview' &&
          pillar !== 'examples' &&
          pillar !== 'components' &&
          pillar !== 'lab' &&
          screen === 'gallery' ? (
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
          ) : null
        }
        inspectorOpen={inspectorOpen}
        onToggleInspector={() => setInspectorOpen((v) => !v)}
        inspectorProps={(() => {
          const isCanonicalDomain = pillar === 'components' && componentSlot === 'domains' && !showNativeDomains;
          const activeDomainMeta = isCanonicalDomain
            ? (CANONICAL_DOMAIN_META_BY_ID.get(selectedCanonicalDomainId) ?? DOMAIN_CATALOG_METADATA[0])
            : null;
          return {
            open: (pillar === 'templates' || pillar === 'components' || pillar === 'examples') && inspectorOpen,
            activeTab: inspectorTab,
            onTabChange: setInspectorTab,
            codeTitle: activeDomainMeta ? `Sử dụng Video${activeDomainMeta.baseName}` : `Sử dụng ${activeItem.name}`,
            codeText: activeDomainMeta ? buildVideoDomainSnippet(activeDomainMeta) : activeItem.usageCode,
            schemaRows: activeDomainMeta
              ? activeDomainMeta.props.map((p) => ({
                  name: p.name,
                  type: p.type,
                  required: p.required,
                  description: p.description,
                }))
              : activeItem.props.map((p) => ({
                  name: p.name,
                  type: p.type,
                  description: p.description,
                })),
            propsPanel: activeDomainMeta ? (
              <div className="space-y-3 text-xs">
                <div className="font-bold text-sm">Video{activeDomainMeta.baseName}</div>
                <div className="text-slate-500">
                  {activeDomainMeta.domainLabelVi} · {activeDomainMeta.computePackages.join(', ')}
                </div>
                <p className="text-slate-600 leading-relaxed">{activeDomainMeta.descriptionVi}</p>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 font-mono text-[11px] text-slate-700 whitespace-pre-wrap break-words">
                  {JSON.stringify(activeDomainMeta.defaultProps, null, 2)}
                </div>
              </div>
            ) : (
              <div className="space-y-3 text-xs">
                <div className="font-bold text-sm">{activeItem.name}</div>
                <div className="text-slate-500">{activeItem.subgroupLabel} · {activeItem.packageName}</div>
                <div className="font-mono text-[11px] text-slate-600">
                  {activeItem.filePath}
                </div>
                <button
                  type="button"
                  onClick={() => setIsCodeOpen(true)}
                  className="ws-btn ws-btn-outline w-full"
                >
                  Mở SourceCodeDialog đầy đủ
                </button>
              </div>
            ),
          };
        })()}
        searchItems={searchItems}
        statusLeft={`Remotion Studio · ${modeCounts.examples} Examples · ${modeCounts.components} Components · Aspect: ${previewAspect}`}
      >
        {pillar === 'lab' ? (
          labId === 'transitions' ? (
            <VideoTransitionsLab />
          ) : labId === 'animations' ? (
            <VideoAnimationsLab />
          ) : (
            <PlayerTimelineLab
              previewAspect={previewAspect}
              onPreviewAspectChange={setPreviewAspect}
              renderMode={renderMode}
              onToggleRenderMode={() =>
                setRenderMode((m) => (m === 'player' ? 'static' : 'player'))
              }
              staticFrame={staticFrame}
              onStaticFrameChange={setStaticFrame}
            />
          )
        ) : pillar === 'overview' ? (
          <div className="max-w-5xl mx-auto">
            <h1 className="text-2xl font-bold tracking-tight mb-1">
              Remotion Studio — Vỏ Đồng bộ Chuẩn JSAtlas
            </h1>
            <p className="text-sm text-slate-500 mb-5">
              Thư viện mô phỏng video Toán · Khoa học, đồng bộ cấu trúc 4 trụ cột &amp; 4 phong cách với SlideKit và MDX-Book.
            </p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
              {[
                ['Examples & Bài giảng', String(modeCounts.examples), 'THCS · THPT · HSG · Olympiad'],
                ['Templates Mục đích', String(templateItems.length), '28 Video*Scene × 4 Themes'],
                ['Components (@lib/*)', String(modeCounts.components), 'Domains, Primitives, Layouts, Core'],
                ['Canonical Domain Core', `${DOMAIN_CATALOG_METADATA.length} / ${DOMAIN_CATALOG_METADATA.length}`, 'Dùng chung @webdocs/domain-visuals'],
              ].map(([label, val, sub]) => (
                <div key={label} className="rounded-xl border border-slate-200 bg-white p-4">
                  <div className="text-xs font-semibold text-slate-500">{label}</div>
                  <div className="text-2xl font-extrabold mt-1">{val}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{sub}</div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => handleSelectPillar('examples')}
                className="text-left rounded-xl border border-slate-200 bg-white p-4 hover:border-slate-400 transition-colors"
              >
                <div className="font-bold mb-1">1. Examples ({modeCounts.examples} Bài giảng)</div>
                <div className="text-xs text-slate-500">Mở Player xem video bài giảng và đọc mã nguồn gốc.</div>
              </button>
              <button
                type="button"
                onClick={() => handleSelectPillar('templates')}
                className="text-left rounded-xl border border-slate-200 bg-white p-4 hover:border-slate-400 transition-colors"
              >
                <div className="font-bold mb-1">2. Templates ({templateItems.length} Video*Scene)</div>
                <div className="text-xs text-slate-500">Duyệt 28 mẫu scene trên cây mục đích × 4 phong cách.</div>
              </button>
              <button
                type="button"
                onClick={() => handleSelectPillar('components')}
                className="text-left rounded-xl border border-slate-200 bg-white p-4 hover:border-slate-400 transition-colors"
              >
                <div className="font-bold mb-1">3. Components (5 Ngăn Chuẩn)</div>
                <div className="text-xs text-slate-500">Lọc theo gói js-compute, Audience, Role và tỷ lệ khung hình.</div>
              </button>
            </div>
            <StudioSyncSummaryCard
              studioLabel="Remotion"
              syncedGroups={[
                {label: 'Canonical Templates', count: templateItems.length, detail: '28 Video*Scene × 4 Canonical Themes'},
                {label: 'Canonical Domain Visuals', count: DOMAIN_CATALOG_METADATA.length, detail: 'Video* dùng chung @webdocs/domain-visuals'},
                {label: 'Diagrams & Typography', count: '7 + 4', detail: '7 sơ đồ tư duy + 4 Scientific Typography'},
                {label: 'Core Layouts & Compute', count: '5 + 2', detail: '5 Layouts + FastSceneView / FastTableView'},
              ]}
              nativeGroups={[
                {label: 'Native Remotion (30-60fps)', count: modeCounts.native, detail: 'effects/, motion typography, mô phỏng theo frame'},
                {label: 'Examples & Bài giảng', count: modeCounts.examples, detail: 'Video bài giảng hoàn chỉnh'},
              ]}
              infraGroups={[
                {label: 'Core Runtime & Backend Infra', count: modeCounts.infra},
              ]}
              onSelectSynced={() => {
                handleSelectPillar('components');
                handleSelectComponentSlot('domains');
              }}
              onSelectNative={() => {
                handleSelectPillar('components');
                handleSelectComponentSlot('primitives');
              }}
            />
          </div>
        ) : pillar === 'components' ? (
          (() => {
            const isPrimSlot = componentSlot === 'primitives';
            const isLayoutSlot = componentSlot === 'layouts';
            const isComputeSlot = componentSlot === 'compute';
            const isDomainSlot = componentSlot === 'domains';
            const COMPUTE_NAMES = new Set(['FastSceneView', 'FastTableView']);
            const allPrims = SHOWCASE_ITEMS.filter((it) => it.libraryId === 'primitives');
            const allLayouts = SHOWCASE_ITEMS.filter(
              (it) => it.libraryId === 'general' && !COMPUTE_NAMES.has(it.name),
            );
            const allCompute = SHOWCASE_ITEMS.filter((it) => COMPUTE_NAMES.has(it.name));
            const allDomainItems = SHOWCASE_ITEMS.filter((it) =>
              ['math', 'physics', 'chemistry', 'charts', 'code'].includes(it.libraryId),
            );

            if (isDomainSlot && !showNativeDomains) {
              const filteredCanonical = filterCanonicalDomains(
                domainSubjectFilter,
                domainComputePkg,
                domainQuery,
              );
              const canonicalWbItems = filteredCanonical.map(toVideoDomainWorkbenchItem);
              const activeDomainMeta =
                CANONICAL_DOMAIN_META_BY_ID.get(selectedCanonicalDomainId) ??
                filteredCanonical[0] ??
                DOMAIN_CATALOG_METADATA[0];

              return (
                <StudioComponentWorkbench
                  items={canonicalWbItems}
                  activeItemId={activeDomainMeta.id}
                  onSelectItem={(id) => {
                    setSelectedCanonicalDomainId(id);
                    setWbViewMode('stage');
                    setScreen('detail');
                  }}
                  viewMode={screen === 'detail' ? 'stage' : wbViewMode}
                  onViewModeChange={(mode) => {
                    setWbViewMode(mode);
                    setScreen(mode === 'stage' ? 'detail' : 'gallery');
                  }}
                  filterBar={
                    <StudioFilterRibbon
                      chips={[...CANONICAL_DOMAIN_SUBJECT_CHIPS]}
                      activeChipId={domainSubjectFilter}
                      onSelectChip={(id) => setDomainSubjectFilter(id as 'all' | CoreRendererDomain)}
                      packageOptions={[...CANONICAL_DOMAIN_PACKAGE_OPTIONS]}
                      activePackageId={domainComputePkg}
                      onSelectPackage={setDomainComputePkg}
                      viewMode={screen === 'detail' ? 'stage' : wbViewMode}
                      onViewModeChange={(mode) => {
                        setWbViewMode(mode);
                        setScreen(mode === 'stage' ? 'detail' : 'gallery');
                      }}
                      rightExtra={
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <input
                            type="search"
                            value={domainQuery}
                            onChange={(e) => setDomainQuery(e.target.value)}
                            placeholder="Tìm Video*..."
                            style={{
                              height: 27,
                              padding: '0 8px',
                              borderRadius: 6,
                              border: '1px solid var(--ws-border)',
                              background: 'var(--ws-bg-surface)',
                              color: 'var(--ws-ink)',
                              fontSize: 11.5,
                              width: 130,
                            }}
                          />
                          <button
                            type="button"
                            onClick={() => setShowNativeDomains(true)}
                            className="ws-btn ws-btn-outline"
                            style={{ height: 27, fontSize: 11, whiteSpace: 'nowrap' }}
                          >
                            + Xem Native ({allDomainItems.length})
                          </button>
                        </div>
                      }
                    />
                  }
                  onCopySnippet={() => {
                    const snippet = buildVideoDomainSnippet(activeDomainMeta);
                    void navigator.clipboard?.writeText(snippet).then(() => {
                      setCopiedId(activeDomainMeta.id);
                      window.setTimeout(() => setCopiedId(null), 1500);
                    });
                  }}
                  copied={copiedId === activeDomainMeta.id}
                  inspectorOpen={inspectorOpen}
                  onToggleInspector={() => setInspectorOpen((v) => !v)}
                  renderStage={(wbItem) => {
                    const meta =
                      CANONICAL_DOMAIN_META_BY_ID.get(wbItem.id) ?? activeDomainMeta;
                    return (
                      <div className="p-4 max-w-4xl mx-auto">
                        <CanonicalVideoDomainPreview
                          item={meta}
                          themeId={canonicalTheme}
                          aspect={previewAspect}
                          frame={staticFrame}
                        />
                      </div>
                    );
                  }}
                />
              );
            }

            const allDomainCanonical = [] as typeof SHOWCASE_ITEMS;
            const nativeDomainExtraCount = allDomainItems.length;
            const CORE_REMOTION_LAYOUT_NAMES = new Set([
              'VideoStageLayout',
              'SplitFrame',
              'BentoGridFrame',
              'ComparisonFrame',
              'FocusInsetFrame',
              'VideoFrame',
            ]);
            const SYNCED_REMOTION_PRIMITIVE_NAMES = new Set([
              'RichMathText',
              'ScientificNumber',
              'AnnotatedEquation',
              'CalloutBox',
              'SectionHeader',
            ]);
            const layoutCat = (name: string) =>
              CORE_REMOTION_LAYOUT_NAMES.has(name) ? 'Core Layouts' : 'Frames & HUD';
            const primShortCat = (name: string, label: string) => {
              if (/Backdrop|ParticleField|FilmGrainOverlay|AtmosphericVignette/i.test(name)) return 'Backdrops';
              if (/GlassSurface|ShimmerSheen|TiltCard3D|DepthParallaxStack|FocusInsetFrame/i.test(name)) return 'Surfaces';
              if (/StrokeDraw|MotionChoreography|MotionBlurTrail|PulseWave|PrismSplitReveal|SpotlightMask|HighlighterSweep/i.test(name)) return 'Motion';
              if (/Callout|SectionHeader|FloatingNotice|SpeechBubble/i.test(name)) return 'Overlays';
              const lower = label.toLowerCase();
              if (lower.includes('văn bản') || lower.includes('chữ') || lower.includes('số liệu') || /Equation|Latex|Text|Number|Caption|List/i.test(name)) return 'Typography';
              if (lower.includes('hộp') || lower.includes('ghi chú')) return 'Overlays';
              return 'Motion';
            };
            const sourceList = isPrimSlot
              ? allPrims.filter((it) => {
                  const cat = primShortCat(it.name, it.subgroupLabel);
                  if (primSubgroupFilter !== 'all' && cat !== primSubgroupFilter) return false;
                  const q = primQuery.trim().toLowerCase();
                  if (!q) return true;
                  return (
                    it.name.toLowerCase().includes(q) ||
                    it.summary.toLowerCase().includes(q) ||
                    it.subgroupLabel.toLowerCase().includes(q)
                  );
                })
              : isLayoutSlot
                ? allLayouts.filter((it) => {
                    const cat = layoutCat(it.name);
                    if (layoutGroupFilter !== 'all' && cat !== layoutGroupFilter) return false;
                    const q = layoutQuery.trim().toLowerCase();
                    if (!q) return true;
                    return (
                      it.name.toLowerCase().includes(q) ||
                      it.summary.toLowerCase().includes(q) ||
                      it.subgroupLabel.toLowerCase().includes(q)
                    );
                  })
                : isComputeSlot
                  ? allCompute
                  : isDomainSlot && !showNativeDomains
                    ? allDomainCanonical.filter((it) => {
                        if (domainSubjectFilter !== 'all' && it.libraryId !== domainSubjectFilter) return false;
                        const q = domainQuery.trim().toLowerCase();
                        if (!q) return true;
                        return (
                          it.name.toLowerCase().includes(q) ||
                          it.summary.toLowerCase().includes(q) ||
                          it.subgroupLabel.toLowerCase().includes(q)
                        );
                      })
                    : filteredItems;

            const primCounts = new Map<string, number>();
            if (isPrimSlot) {
              for (const it of allPrims) {
                const c = primShortCat(it.name, it.subgroupLabel);
                primCounts.set(c, (primCounts.get(c) ?? 0) + 1);
              }
            }
            const layoutCoreCount = isLayoutSlot
              ? allLayouts.filter((it) => CORE_REMOTION_LAYOUT_NAMES.has(it.name)).length
              : 0;
            const layoutHudCount = isLayoutSlot ? allLayouts.length - layoutCoreCount : 0;

            return (
              <StudioComponentWorkbench
                items={sourceList.map(
                  (it): StudioWorkbenchItem => ({
                    id: it.id,
                    name: it.name,
                    title: isPrimSlot || isLayoutSlot || isComputeSlot || (isDomainSlot && !showNativeDomains)
                      ? it.name
                      : it.subgroupLabel,
                    description: it.summary,
                    categoryLabel: isPrimSlot
                      ? primShortCat(it.name, it.subgroupLabel)
                      : isLayoutSlot
                        ? layoutCat(it.name)
                        : isComputeSlot
                          ? 'Compute'
                          : it.libraryLabel,
                    badges: [it.packageName, `${it.width}×${it.height}`],
                    syncTier: isPrimSlot && SYNCED_REMOTION_PRIMITIVE_NAMES.has(it.name)
                      ? 'synced-100'
                      : isLayoutSlot
                        ? CORE_REMOTION_LAYOUT_NAMES.has(it.name)
                          ? 'synced-100'
                          : 'studio-native'
                        : isComputeSlot
                          ? 'synced-100'
                          : isDomainSlot && !showNativeDomains
                            ? 'synced-100'
                            : mapCompatibilityToSyncTier(it.compatibilityTier),
                    syncNote: isPrimSlot && SYNCED_REMOTION_PRIMITIVE_NAMES.has(it.name)
                      ? `Thành phần học thuật lõi đồng bộ 3 studio (canonical tương ứng: ${
                          it.name === 'RichMathText'
                            ? 'VideoRichMathText'
                            : it.name === 'ScientificNumber'
                              ? 'VideoScientificNumber'
                              : it.name === 'AnnotatedEquation'
                                ? 'VideoAnnotatedEquation'
                                : it.name
                        }).`
                      : isPrimSlot && it.name === 'EquationSweep'
                        ? 'Biến thể quét hiệu ứng video — bản chuẩn đa studio là VideoEquationDerivation.'
                        : isPrimSlot && it.name === 'TitleCard'
                          ? 'Thẻ mở đầu video — xem mẫu đầy đủ trong Templates → Lesson Intro.'
                          : isLayoutSlot
                            ? CORE_REMOTION_LAYOUT_NAMES.has(it.name)
                              ? 'Khung bố cục lõi đồng bộ chuẩn trên cả 3 studio.'
                              : 'Thành phần HUD / khung hình đặc thù video của Remotion.'
                            : isComputeSlot
                              ? 'Cầu nối chuẩn @webdocs/scene-renderer cho 12 gói js-compute trên cả 3 studio.'
                              : it.selectionHint,
                  }),
                )}
                activeItemId={activeItem.id}
                onSelectItem={(id) => {
                  const found = SHOWCASE_ITEMS.find((it) => it.id === id);
                  if (found) handleSelectItem(found);
                }}
                viewMode={screen === 'detail' ? 'stage' : wbViewMode}
                onViewModeChange={(mode) => {
                  setWbViewMode(mode);
                  setScreen(mode === 'stage' ? 'detail' : 'gallery');
                }}
                filterBar={
                  isPrimSlot ? (
                    <StudioFilterRibbon
                      chips={[
                        { id: 'all', label: 'Tất cả', count: allPrims.length },
                        ...Array.from(primCounts.entries()).map(([cat, count]) => ({
                          id: cat,
                          label: cat,
                          count,
                        })),
                      ]}
                      activeChipId={primSubgroupFilter}
                      onSelectChip={setPrimSubgroupFilter}
                      viewMode={screen === 'detail' ? 'stage' : wbViewMode}
                      onViewModeChange={(mode) => {
                        setWbViewMode(mode);
                        setScreen(mode === 'stage' ? 'detail' : 'gallery');
                      }}
                      rightExtra={
                        <input
                          type="search"
                          value={primQuery}
                          onChange={(e) => setPrimQuery(e.target.value)}
                          placeholder="Tìm tên Primitive..."
                          style={{
                            height: 27,
                            padding: '0 8px',
                            borderRadius: 6,
                            border: '1px solid var(--ws-border)',
                            background: 'var(--ws-bg-surface)',
                            color: 'var(--ws-ink)',
                            fontSize: 11.5,
                            width: 150,
                          }}
                        />
                      }
                    />
                  ) : isLayoutSlot ? (
                    <StudioFilterRibbon
                      chips={[
                        { id: 'all', label: 'Tất cả', count: allLayouts.length },
                        { id: 'Core Layouts', label: 'Core Layouts', count: layoutCoreCount },
                        { id: 'Frames & HUD', label: 'Frames & HUD', count: layoutHudCount },
                      ]}
                      activeChipId={layoutGroupFilter}
                      onSelectChip={setLayoutGroupFilter}
                      viewMode={screen === 'detail' ? 'stage' : wbViewMode}
                      onViewModeChange={(mode) => {
                        setWbViewMode(mode);
                        setScreen(mode === 'stage' ? 'detail' : 'gallery');
                      }}
                      rightExtra={
                        <input
                          type="search"
                          value={layoutQuery}
                          onChange={(e) => setLayoutQuery(e.target.value)}
                          placeholder="Tìm tên Layout..."
                          style={{
                            height: 27,
                            padding: '0 8px',
                            borderRadius: 6,
                            border: '1px solid var(--ws-border)',
                            background: 'var(--ws-bg-surface)',
                            color: 'var(--ws-ink)',
                            fontSize: 11.5,
                            width: 150,
                          }}
                        />
                      }
                    />
                  ) : isComputeSlot ? undefined : isDomainSlot && !showNativeDomains ? (
                    <StudioFilterRibbon
                      chips={[
                        { id: 'all', label: 'Tất cả', count: allDomainCanonical.length },
                        { id: 'math', label: 'Toán', count: allDomainCanonical.filter((x) => x.libraryId === 'math').length },
                        { id: 'charts', label: 'Thống kê', count: allDomainCanonical.filter((x) => x.libraryId === 'charts').length },
                        { id: 'physics', label: 'Vật lý', count: allDomainCanonical.filter((x) => x.libraryId === 'physics').length },
                        { id: 'chemistry', label: 'Hóa học', count: allDomainCanonical.filter((x) => x.libraryId === 'chemistry').length },
                        { id: 'code', label: 'Mã nguồn', count: allDomainCanonical.filter((x) => x.libraryId === 'code').length },
                      ]}
                      activeChipId={domainSubjectFilter}
                      onSelectChip={(id) => setDomainSubjectFilter(id as 'all' | CoreRendererDomain)}
                      viewMode={screen === 'detail' ? 'stage' : wbViewMode}
                      onViewModeChange={(mode) => {
                        setWbViewMode(mode);
                        setScreen(mode === 'stage' ? 'detail' : 'gallery');
                      }}
                      rightExtra={
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <input
                            type="search"
                            value={domainQuery}
                            onChange={(e) => setDomainQuery(e.target.value)}
                            placeholder="Tìm Video*..."
                            style={{
                              height: 27,
                              padding: '0 8px',
                              borderRadius: 6,
                              border: '1px solid var(--ws-border)',
                              background: 'var(--ws-bg-surface)',
                              color: 'var(--ws-ink)',
                              fontSize: 11.5,
                              width: 130,
                            }}
                          />
                          <button
                            type="button"
                            onClick={() => setShowNativeDomains(true)}
                            className="ws-btn ws-btn-outline"
                            style={{ height: 27, fontSize: 11, whiteSpace: 'nowrap' }}
                          >
                            + Xem Native ({nativeDomainExtraCount})
                          </button>
                        </div>
                      }
                    />
                  ) : (
                    <div>
                      {isDomainSlot && showNativeDomains ? (
                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 8 }}>
                          <button
                            type="button"
                            onClick={() => setShowNativeDomains(false)}
                            className="ws-btn ws-btn-outline"
                            style={{ height: 26, fontSize: 11 }}
                          >
                            ← Chỉ hiện Canonical ({allDomainCanonical.length})
                          </button>
                        </div>
                      ) : null}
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
                    </div>
                  )
                }
            mediaControls={
              <button
                type="button"
                onClick={() =>
                  setRenderMode((m) => (m === 'player' ? 'static' : 'player'))
                }
                className="ws-btn ws-btn-outline"
              >
                {renderMode === 'player' ? 'Player' : 'Static'}
              </button>
            }
            onCopySnippet={() => void handleCopyUsage()}
            copied={copiedId === activeItem.id}
            inspectorOpen={inspectorOpen}
            onToggleInspector={() => setInspectorOpen((v) => !v)}
            renderStage={(wbItem) => {
              const found =
                SHOWCASE_ITEMS.find((it) => it.id === wbItem.id) ?? activeItem;
              return (
                <FocusStageView
                  embedded
                  item={found}
                  hasPrev={hasPrev}
                  hasNext={hasNext}
                  onPrev={() => {
                    if (hasPrev) handleSelectItem(filteredItems[activeIndex - 1]);
                  }}
                  onNext={() => {
                    if (hasNext) handleSelectItem(filteredItems[activeIndex + 1]);
                  }}
                  onBackToGallery={() => setScreen('gallery')}
                  previewTheme={canonicalTheme}
                  previewAspect={previewAspect}
                  onPreviewAspectChange={setPreviewAspect}
                  showHudOverlay={showHudOverlay}
                  onToggleHudOverlay={() => setShowHudOverlay((prev) => !prev)}
                  renderMode={renderMode}
                  onToggleRenderMode={() =>
                    setRenderMode((m) => (m === 'player' ? 'static' : 'player'))
                  }
                  staticFrame={staticFrame}
                  onStaticFrameChange={setStaticFrame}
                  isCopied={copiedId === found.id}
                  onCopyUsage={handleCopyUsage}
                  onOpenCodeDialog={() => setIsCodeOpen(true)}
                />
              );
            }}
          />
            );
          })()
        ) : screen === 'detail' ? (
          pillar === 'templates' ? (() => {
            const rawPurposeKey = activeItem.name
              .replace(/^Video/, '')
              .replace(/Scene$/, '')
              .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
              .toLowerCase();
            const purposeKey = rawPurposeKey === 'theorem-corollary' ? 'theorem-corollary-edge' : rawPurposeKey;
            const groupTag = CANONICAL_TEMPLATE_GROUP_TAGS[purposeKey] ?? 'TEMPLATE';
            const jsxSnippet = activeItem.usageCode || `<${activeItem.name} />`;
            const mdxSnippet = `import { ${activeItem.name} } from '@webdocs/remotion-studio/video';\n\n<${activeItem.name} />`;
            return (
            <StudioTemplateWorkbench
              purpose={activeItem.id}
              title={activeItem.name}
              description={activeItem.summary}
              themeId={canonicalTheme}
              componentName={activeItem.name}
              groupTag={groupTag}
              mdxSnippet={mdxSnippet}
              jsxSnippet={jsxSnippet}
              inspectorOpen={inspectorOpen}
              onToggleInspector={() => setInspectorOpen((v) => !v)}
            >
              <FocusStageView
                embedded
                item={activeItem}
                hasPrev={hasPrev}
                hasNext={hasNext}
                onPrev={() => {
                  if (hasPrev) handleSelectItem(filteredItems[activeIndex - 1]);
                }}
                onNext={() => {
                  if (hasNext) handleSelectItem(filteredItems[activeIndex + 1]);
                }}
                onBackToGallery={() => setScreen('gallery')}
                previewTheme={canonicalTheme}
                previewAspect={previewAspect}
                onPreviewAspectChange={setPreviewAspect}
                showHudOverlay={showHudOverlay}
                onToggleHudOverlay={() => setShowHudOverlay((prev) => !prev)}
                renderMode={renderMode}
                onToggleRenderMode={() =>
                  setRenderMode((m) => (m === 'player' ? 'static' : 'player'))
                }
                staticFrame={staticFrame}
                onStaticFrameChange={setStaticFrame}
                isCopied={copiedId === activeItem.id}
                onCopyUsage={handleCopyUsage}
                onOpenCodeDialog={() => setIsCodeOpen(true)}
              />
            </StudioTemplateWorkbench>
            );
          })() : (
            <div style={{ height: 'calc(100vh - 114px)', minHeight: 460 }}>
              <StudioExampleDetailView
                title={activeItem.name}
                backLabel="← Quay lại Gallery"
                onBack={() => setScreen('gallery')}
                badges={[activeItem.subgroupLabel, `${activeItem.width}×${activeItem.height}`]}
                metaText={`${activeItem.fps} fps · ${activeItem.durationInFrames}f`}
                hasPrev={hasPrev}
                hasNext={hasNext}
                onPrev={() => {
                  if (hasPrev) handleSelectItem(filteredItems[activeIndex - 1]);
                }}
                onNext={() => {
                  if (hasNext) handleSelectItem(filteredItems[activeIndex + 1]);
                }}
                codeSources={{
                  compute: activeItem.compatibleCommands.length > 0
                    ? `// Các lệnh js-compute tương thích:\n${activeItem.compatibleCommands.map((c) => `import { ${c} } from '...';`).join('\n')}`
                    : '// Ví dụ trình diễn thuần UI hoặc dùng @lib/core.',
                  interface: activeItem.usageCode || `<${activeItem.name} />`,
                  mdx: `import { ${activeItem.name} } from '@webdocs/remotion-studio/examples';\n\n<${activeItem.name} />`,
                  runtime: JSON.stringify(
                    {
                      id: activeItem.id,
                      filePath: activeItem.filePath,
                      width: activeItem.width,
                      height: activeItem.height,
                      fps: activeItem.fps,
                      durationInFrames: activeItem.durationInFrames,
                    },
                    null,
                    2,
                  ),
                }}
                codeFilenameMap={{
                  compute: `${activeItem.id}.compute.ts`,
                  interface: `${activeItem.id}.tsx`,
                  mdx: `${activeItem.id}.mdx`,
                  runtime: `${activeItem.id}.meta.json`,
                }}
              >
                <FocusStageView
                  embedded
                  item={activeItem}
                  hasPrev={hasPrev}
                  hasNext={hasNext}
                  onPrev={() => {
                    if (hasPrev) handleSelectItem(filteredItems[activeIndex - 1]);
                  }}
                  onNext={() => {
                    if (hasNext) handleSelectItem(filteredItems[activeIndex + 1]);
                  }}
                  onBackToGallery={() => setScreen('gallery')}
                  previewTheme={canonicalTheme}
                  previewAspect={previewAspect}
                  onPreviewAspectChange={setPreviewAspect}
                  showHudOverlay={showHudOverlay}
                  onToggleHudOverlay={() => setShowHudOverlay((prev) => !prev)}
                  renderMode={renderMode}
                  onToggleRenderMode={() =>
                    setRenderMode((m) => (m === 'player' ? 'static' : 'player'))
                  }
                  staticFrame={staticFrame}
                  onStaticFrameChange={setStaticFrame}
                  isCopied={copiedId === activeItem.id}
                  onCopyUsage={handleCopyUsage}
                  onOpenCodeDialog={() => setIsCodeOpen(true)}
                />
              </StudioExampleDetailView>
            </div>
          )
        ) : pillar === 'examples' && screen === 'gallery' ? (
          <StudioExamplesGallery
            title="Examples"
            subtitle="Video bài giảng và minh họa hoàn chỉnh — nhấn vào thẻ để mở Live Preview."
            maxVisible={visibleCount}
            onLoadMore={() => setVisibleCount((prev) => prev + 24)}
            items={filteredItems.map((it) => ({
              id: it.id,
              title: it.name,
              description: it.summary,
              mediumLabel: 'Video',
              themeBadge: canonicalTheme.toUpperCase(),
              metaLabel: `${Math.round(it.durationInFrames / it.fps)}s · ${it.fps}fps`,
              category: it.subgroupLabel,
              tags: it.compatibleCommands.slice(0, 3),
              actionLabel: 'Mở xem →',
              onSelect: () => handleSelectItem(it),
            }))}
          />
        ) : (
          <div className="max-w-7xl w-full mx-auto space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                  {showcaseMode === 'examples'
                    ? 'Danh mục Examples & Bài giảng'
                    : 'Danh mục Components (@lib/*)'}
                </h1>
                <p className="mt-1 text-xs sm:text-sm text-slate-500">
                  Hiển thị{' '}
                  <span className="font-mono font-semibold text-slate-800">
                    {filteredItems.length}
                  </span>{' '}
                  mục phù hợp · Nhấn vào thẻ để mở Live Preview
                </p>
              </div>

              <div
                role="group"
                aria-label="Gallery layout"
                className="inline-flex items-center p-1 rounded-lg bg-white border border-slate-200"
              >
                <button
                  type="button"
                  onClick={() => setGalleryGrouping('flat')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    galleryGrouping === 'flat'
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <LayoutGrid size={13} />
                  <span>Lưới phẳng</span>
                </button>
                <button
                  type="button"
                  onClick={() => setGalleryGrouping('grouped')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    galleryGrouping === 'grouped'
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Layers size={13} />
                  <span>Theo nhóm</span>
                </button>
                <button
                  type="button"
                  onClick={() => setGalleryGrouping('list')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    galleryGrouping === 'list'
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <List size={13} />
                  <span>Danh sách</span>
                </button>
              </div>
            </div>

            {filteredItems.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center space-y-3">
                <p className="text-sm font-medium text-slate-700">
                  Không tìm thấy mục nào khớp với bộ lọc hiện tại.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 transition-colors"
                >
                  Xóa toàn bộ bộ lọc
                </button>
              </div>
            ) : galleryGrouping === 'flat' ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {visibleFlatItems.map((item) => (
                    <ShowcaseCard
                      key={item.id}
                      item={item}
                      isSelected={item.id === activeItem.id}
                      onSelect={handleSelectItem}
                    />
                  ))}
                </div>
                {remainingCount > 0 && (
                  <div className="flex justify-center pt-2">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
                      className="px-5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm font-semibold text-slate-700 hover:border-indigo-300 hover:text-indigo-700 shadow-xs transition-all"
                    >
                      Xem thêm {Math.min(PAGE_SIZE, remainingCount)} mục (còn{' '}
                      {remainingCount})
                    </button>
                  </div>
                )}
              </>
            ) : galleryGrouping === 'list' ? (
              <ShowcaseListView
                items={filteredItems}
                selectedId={activeItem.id}
                onSelect={handleSelectItem}
              />
            ) : (
              <div className="space-y-10">
                {groupedSections.map((section) => (
                  <section key={section.id} className="space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                      <h2 className="text-base font-bold text-slate-900">
                        {section.label}
                      </h2>
                      <span className="font-mono text-xs text-slate-500">
                        {section.items.length} mục
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                      {section.items.map((item) => (
                        <ShowcaseCard
                          key={item.id}
                          item={item}
                          isSelected={item.id === activeItem.id}
                          onSelect={handleSelectItem}
                        />
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            )}
          </div>
        )}
      </StudioShellLayout>

      {isCodeOpen && (
        <SourceCodeDialog
          item={activeItem}
          sourceCode={sourceCode}
          sourceError={sourceError}
          sourceCopied={sourceCopied}
          componentUsages={componentUsages}
          onCopySource={handleCopySource}
          onClose={() => setIsCodeOpen(false)}
        />
      )}
    </>
  );
}
