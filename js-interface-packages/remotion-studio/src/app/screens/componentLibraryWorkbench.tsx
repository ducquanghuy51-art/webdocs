import {
  StudioComponentWorkbench,
  StudioFilterRibbon,
  type StudioSyncTier,
  type StudioWorkbenchItem,
} from '@webdocs/studio-shell';
import {SHOWCASE_ITEMS, type ShowcaseItem} from '../showcase/registry';
import {ItemStage} from '../studio/ItemStage';
import {ShowcaseFilters} from '../studio/ShowcaseFilters';
import type {StudioApp} from '../studio/useStudioApp';

const COMPUTE_NAMES = new Set(['FastSceneView', 'FastTableView']);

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
  'VideoCallout',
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

function mapCompatibilityToSyncTier(tier: ShowcaseItem['compatibilityTier']): StudioSyncTier {
  if (tier === 'canonical-cross-studio') return 'synced-100';
  if (tier === 'backend-infra') return 'core-infra';
  return 'studio-native';
}

/** Các ngăn Primitives, Layouts, Compute, Core và phần Domains riêng của Remotion. */
export function renderComponentLibraryWorkbench(app: StudioApp) {
  const {
    componentSlot,
    screen,
    setScreen,
    primSubgroupFilter,
    setPrimSubgroupFilter,
    primQuery,
    setPrimQuery,
    layoutGroupFilter,
    setLayoutGroupFilter,
    layoutQuery,
    setLayoutQuery,
    setShowNativeDomains,
    wbViewMode,
    setWbViewMode,
    inspectorOpen,
    setInspectorOpen,
    copiedId,
    renderMode,
    setRenderMode,
    activeItem,
    filteredItems,
    handleSelectItem,
    handleCopyUsage,
  } = app;
  const isPrimSlot = componentSlot === 'primitives';
  const isLayoutSlot = componentSlot === 'layouts';
  const isComputeSlot = componentSlot === 'compute';
  const isDomainSlot = componentSlot === 'domains';
  const allPrims = SHOWCASE_ITEMS.filter((it) => it.libraryId === 'primitives');
  const allLayouts = SHOWCASE_ITEMS.filter(
    (it) => it.libraryId === 'general' && !COMPUTE_NAMES.has(it.name),
  );
  const allCompute = SHOWCASE_ITEMS.filter((it) => COMPUTE_NAMES.has(it.name));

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
          title: isPrimSlot || isLayoutSlot || isComputeSlot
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
        ) : isComputeSlot ? undefined : (
          <div>
            {isDomainSlot ? (
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 8 }}>
                <button
                  type="button"
                  onClick={() => setShowNativeDomains(false)}
                  className="ws-btn ws-btn-outline"
                  style={{ height: 26, fontSize: 11 }}
                >
                  ← Chỉ hiện Canonical (0)
                </button>
              </div>
            ) : null}
            <ShowcaseFilters app={app} />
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
        return <ItemStage app={app} item={found} />;
      }}
    />
  );
}
