import '@webdocs/studio-shell/styles.css';
import {DOMAIN_CATALOG_METADATA} from '@webdocs/domain-visuals/catalog';
import {
  StudioCatalogFilter,
  StudioLazyBoundary,
  StudioShellLayout,
  templateEntry,
} from '@webdocs/studio-shell';
import {lazy} from 'react';
import {buildVideoDomainSnippet} from './app/domains/canonical-domains';
import {ExamplesGalleryScreen} from './app/screens/ExamplesGalleryScreen';
import {describeLocation} from './app/studio/location';
import {SLOT_ITEMS} from './app/studio/slots';
import {useStudioApp, type LabId} from './app/studio/useStudioApp';

// Màn hình mở đầu (Examples) nằm trong gói đầu tiên; các màn hình khác tải khi mở.
const OverviewScreen = lazy(() => import('./app/screens/OverviewScreen'));
const ComponentsScreen = lazy(() => import('./app/screens/ComponentsScreen'));
const TemplateDetailScreen = lazy(() => import('./app/screens/TemplateDetailScreen'));
const ExampleDetailScreen = lazy(() => import('./app/screens/ExampleDetailScreen'));
const CatalogGalleryScreen = lazy(() => import('./app/screens/CatalogGalleryScreen'));
const LabScreen = lazy(() => import('./app/screens/LabScreen'));
const SourceCodePanel = lazy(() => import('./app/studio/SourceCodePanel'));

export default function App() {
  const app = useStudioApp();
  const {
    pillar,
    setPillar,
    labId,
    setLabId,
    componentSlot,
    screen,
    activeDomain,
    showNativeDomains,
    setAspectFilter,
    shellDark,
    setShellDark,
    devMode,
    setDevMode,
    setAudienceView,
    canonicalTheme,
    inspectorOpen,
    setInspectorOpen,
    inspectorTab,
    setInspectorTab,
    previewAspect,
    setPreviewAspect,
    setIsCodeOpen,
    activeItem,
    templateItems,
    templateGroups,
    examplesCount,
    handleSelectItem,
    handleSelectPillar,
    handleSelectComponentSlot,
    handleSelectTheme,
    searchItems,
    isCodeOpen,
  } = app;
  const {activeTemplateId, itemTitle} = describeLocation(app);
  const templateCounts: Record<string, number> = {};
  for (const item of templateItems) {
    const group = templateEntry(item.templatePurpose!)!.group.id;
    templateCounts[group] = (templateCounts[group] ?? 0) + 1;
  }
  const isCanonicalDomain = pillar === 'components' && componentSlot === 'domains' && !showNativeDomains;
  const activeDomainMeta = isCanonicalDomain ? activeDomain : null;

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

  const screenView =
    pillar === 'lab' ? (
      <LabScreen app={app} />
    ) : pillar === 'overview' ? (
      <OverviewScreen app={app} />
    ) : pillar === 'components' ? (
      <ComponentsScreen app={app} />
    ) : screen === 'detail' ? (
      pillar === 'templates' ? (
        <TemplateDetailScreen app={app} />
      ) : (
        <ExampleDetailScreen app={app} />
      )
    ) : pillar === 'examples' ? (
      <ExamplesGalleryScreen app={app} />
    ) : (
      <CatalogGalleryScreen app={app} />
    );

  return (
    <>
      <StudioShellLayout
        activeStudio="remotion"
        activePillar={pillar}
        onSelectPillar={handleSelectPillar}
        examplesCount={examplesCount}
        templatesCount={templateItems.length}
        templateGroups={templateGroups}
        activeTemplateId={activeTemplateId}
        onSelectTemplate={(idWithTheme, themeId) => {
          const [purpose] = idWithTheme.split('::');
          const found = templateItems.find((item) => item.templatePurpose === purpose);
          if (!found) return;
          handleSelectTheme(themeId as Parameters<typeof handleSelectTheme>[0]);
          setPillar('templates');
          handleSelectItem(found);
        }}
        componentSlots={[
          {id: 'domains', count: DOMAIN_CATALOG_METADATA.length},
          {id: 'primitives', count: SLOT_ITEMS.primitives.length},
          {id: 'layouts', count: SLOT_ITEMS.layouts.length},
          {id: 'compute', count: SLOT_ITEMS.compute.length},
          {id: 'core', count: SLOT_ITEMS.core.length},
        ]}
        activeComponentSlot={componentSlot}
        onSelectComponentSlot={handleSelectComponentSlot}
        labItems={[
          {id: 'transitions', label: 'Chuyển cảnh'},
          {id: 'animations', label: 'Chuyển động'},
          {id: 'player-timeline', label: 'Biên dịch MDX'},
        ]}
        activeLabId={labId}
        onSelectLab={(id) => {
          setPillar('lab');
          setLabId(id as LabId);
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
        itemTitle={itemTitle}
        viewportControls={viewportControls}
        filterRibbon={
          pillar === 'templates' && screen === 'gallery' ? (
            <StudioCatalogFilter
              catalog="templates"
              counts={templateCounts}
              activeChipId={app.templateGroupFilter}
              onSelectChip={app.setTemplateGroupFilter}
              query={app.templateQuery}
              onQueryChange={app.setTemplateQuery}
              queryPlaceholder="Tìm mẫu"
            />
          ) : null
        }
        inspectorOpen={inspectorOpen}
        onToggleInspector={() => setInspectorOpen((v) => !v)}
        inspectorProps={(() => {
          return {
            open: (pillar === 'components' || ((pillar === 'templates' || pillar === 'examples') && screen === 'detail')) && inspectorOpen,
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
                <div className="font-semibold text-sm">Video{activeDomainMeta.baseName}</div>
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
                <div className="font-semibold text-sm">{activeItem.name}</div>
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
      >
        <StudioLazyBoundary label="màn hình" resetKey={[pillar, screen, componentSlot, labId, activeItem.id].join('|')}>
          {screenView}
        </StudioLazyBoundary>
      </StudioShellLayout>

      {isCodeOpen && (
        <StudioLazyBoundary label="mã nguồn" resetKey={activeItem.id}>
          <SourceCodePanel item={activeItem} onClose={() => setIsCodeOpen(false)} />
        </StudioLazyBoundary>
      )}
    </>
  );
}
