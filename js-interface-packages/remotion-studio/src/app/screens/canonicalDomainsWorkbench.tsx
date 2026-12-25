import {DOMAIN_CATALOG_METADATA} from '@webdocs/domain-visuals/catalog';
import type {CoreRendererDomain} from '@webdocs/domain-visuals/renderers';
import {StudioCatalogFilter, StudioComponentWorkbench} from '@webdocs/studio-shell';
import {CanonicalVideoDomainPreview} from '../domains/CanonicalVideoDomainPreview';
import {
  CANONICAL_DOMAIN_META_BY_ID,
  CANONICAL_DOMAIN_PACKAGE_OPTIONS,
  buildVideoDomainSnippet,
  toVideoDomainWorkbenchItem,
} from '../domains/canonical-domains';
import type {StudioApp} from '../studio/useStudioApp';

/** Ngăn Domains: hình chuyên ngành đọc thẳng từ danh mục chung. */
export function renderCanonicalDomainsWorkbench(app: StudioApp) {
  const {
    screen,
    setScreen,
    domainSubjectFilter,
    setDomainSubjectFilter,
    domainComputePkg,
    setDomainComputePkg,
    domainQuery,
    setDomainQuery,
    filteredDomains,
    activeDomain,
    nativeDomainItems,
    setSelectedCanonicalDomainId,
    setShowNativeDomains,
    wbViewMode,
    setWbViewMode,
    canonicalTheme,
    copiedId,
    setCopiedId,
    previewAspect,
    staticFrame,
  } = app;

  const subjectCounts: Record<string, number> = {};
  for (const item of DOMAIN_CATALOG_METADATA) subjectCounts[item.domain] = (subjectCounts[item.domain] ?? 0) + 1;
  const canonicalWbItems = filteredDomains.map(toVideoDomainWorkbenchItem);

  return (
    <StudioComponentWorkbench
      items={canonicalWbItems}
      activeItemId={activeDomain.id}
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
        <StudioCatalogFilter
          catalog="domains"
          counts={subjectCounts}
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
          query={domainQuery}
          onQueryChange={setDomainQuery}
          queryPlaceholder="Tìm hình"
          rightExtra={
            <button type="button" onClick={() => setShowNativeDomains(true)} className="ws-btn ws-btn-outline">
              + Hình đặc thù ({nativeDomainItems.length})
            </button>
          }
        />
      }
      onCopySnippet={() => {
        const snippet = buildVideoDomainSnippet(activeDomain);
        void navigator.clipboard?.writeText(snippet).then(() => {
          setCopiedId(activeDomain.id);
          window.setTimeout(() => setCopiedId(null), 1500);
        });
      }}
      copied={copiedId === activeDomain.id}
      renderStage={(wbItem) => {
        const meta =
          CANONICAL_DOMAIN_META_BY_ID.get(wbItem.id) ?? activeDomain;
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
