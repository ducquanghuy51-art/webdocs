import '@webdocs/studio-shell/styles.css';
import {DOMAIN_CATALOG_METADATA} from '@webdocs/domain-visuals/catalog';
import {StudioShellLayout} from '@webdocs/studio-shell';
import {Suspense, lazy} from 'react';
import {
  CANONICAL_DOMAIN_META_BY_ID,
  buildVideoDomainSnippet,
} from './app/domains/canonical-domains';
import {ExamplesGalleryScreen} from './app/screens/ExamplesGalleryScreen';
import {SHOWCASE_ITEMS} from './app/showcase/registry';
import {ErrorBoundary, LoadingNotice} from './app/studio/LoadBoundary';
import {ShowcaseFilters} from './app/studio/ShowcaseFilters';
import {buildBreadcrumb} from './app/studio/breadcrumb';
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
    selectedCanonicalDomainId,
    showNativeDomains,
    setAudienceView,
    setAspectFilter,
    shellDark,
    setShellDark,
    devMode,
    setDevMode,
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
    modeCounts,
    handleSelectItem,
    handleSelectPillar,
    handleSelectComponentSlot,
    handleSelectTheme,
    searchItems,
    isCodeOpen,
  } = app;
  const breadcrumb = buildBreadcrumb(app);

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
        breadcrumb={breadcrumb}
        viewportControls={viewportControls}
        filterRibbon={
          pillar !== 'overview' &&
          pillar !== 'examples' &&
          pillar !== 'components' &&
          pillar !== 'lab' &&
          screen === 'gallery' ? (
            <ShowcaseFilters app={app} />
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
        statusLeft={`Remotion Studio · ${modeCounts.examples} Examples · ${modeCounts.components} Components · Aspect: ${previewAspect}`}
      >
        <ErrorBoundary
          resetKey={[pillar, screen, componentSlot, labId, activeItem.id].join('|')}
          text="Không mở được màn hình này. Hãy tải lại trang rồi thử lại."
        >
          <Suspense fallback={<LoadingNotice />}>{screenView}</Suspense>
        </ErrorBoundary>
      </StudioShellLayout>

      {isCodeOpen && (
        <ErrorBoundary
          resetKey={activeItem.id}
          text="Không mở được mã nguồn. Hãy tải lại trang rồi thử lại."
        >
          <Suspense fallback={null}>
            <SourceCodePanel item={activeItem} onClose={() => setIsCodeOpen(false)} />
          </Suspense>
        </ErrorBoundary>
      )}
    </>
  );
}
