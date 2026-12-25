import {DOMAIN_CATALOG_METADATA} from '@webdocs/domain-visuals/catalog';
import type {CoreRendererDomain} from '@webdocs/domain-visuals/renderers';
import {StudioComponentWorkbench, StudioFilterRibbon} from '@webdocs/studio-shell';
import {CanonicalVideoDomainPreview} from '../domains/CanonicalVideoDomainPreview';
import {
  CANONICAL_DOMAIN_META_BY_ID,
  CANONICAL_DOMAIN_PACKAGE_OPTIONS,
  CANONICAL_DOMAIN_SUBJECT_CHIPS,
  buildVideoDomainSnippet,
  filterCanonicalDomains,
  toVideoDomainWorkbenchItem,
} from '../domains/canonical-domains';
import {SHOWCASE_ITEMS} from '../showcase/registry';
import type {StudioApp} from '../studio/useStudioApp';

/** Ngăn Domains: 48 hình chuyên ngành đọc thẳng từ danh mục chung. */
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
    selectedCanonicalDomainId,
    setSelectedCanonicalDomainId,
    setShowNativeDomains,
    wbViewMode,
    setWbViewMode,
    canonicalTheme,
    inspectorOpen,
    setInspectorOpen,
    copiedId,
    setCopiedId,
    previewAspect,
    staticFrame,
  } = app;

  const allDomainItems = SHOWCASE_ITEMS.filter((it) =>
    ['math', 'physics', 'chemistry', 'charts', 'code'].includes(it.libraryId),
  );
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
