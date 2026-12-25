import '@webdocs/studio-shell/styles.css';
import { lazy, useState } from 'react';
import { DOMAIN_CATALOG_METADATA } from '@webdocs/domain-visuals/catalog';
import {
  CANONICAL_THEME_SWATCHES,
  StudioOverview,
  StudioShellLayout,
  navEntry,
  templateEntry,
  type CanonicalShellThemeId,
  type StudioInspectorTab,
  type StudioPillarId,
  type StudioSearchItem,
  type TemplateTreeGroup,
} from '@webdocs/studio-shell';
import { buildPrintUrl, parsePrintParam } from '../lib/core/state';
import type { TransitionName } from '../lib/core/transitions';
import { PRIMITIVE_REGISTRY } from '../lib/primitives/shared/registry';
import { SLIDE_PURPOSES } from '../lib/slide/templates/purposes';
import { LIVE_DECK_INDEX } from './data/live-deck-index';
import { ComponentsScreen } from './screens/components/ComponentsScreen';
import { useComponentWorkbench } from './screens/components/useComponentWorkbench';
import { buildWorkbenchItems } from './screens/components/workbench-items';
import { SLIDE_CORE_SPECS } from './screens/components/workbench-specs';
import { ExamplesGalleryScreen } from './screens/examples/ExamplesGalleryScreen';
import { LabScreen, type LabId } from './screens/lab/LabScreen';
import { TemplatesScreen } from './screens/templates/TemplatesScreen';
import { SLIDE_INDEX, getSlideIndexItem } from './screens/templates/slide-index';
import type { SlidePropsById } from './screens/templates/slide-props';
import { LazyScreen } from './shell/LazyScreen';

const TemplatePropsPanel = lazy(() =>
  import('./screens/templates/TemplatePropsPanel').then((m) => ({ default: m.TemplatePropsPanel })),
);
const ExampleDetailScreen = lazy(() =>
  import('./screens/examples/ExampleDetailScreen').then((m) => ({ default: m.ExampleDetailScreen })),
);
const PrintDeckScreen = lazy(() =>
  import('./screens/examples/PrintDeckScreen').then((m) => ({ default: m.PrintDeckScreen })),
);

/** Số mục của một ngăn, đếm từ chính danh sách mà ngăn đó hiển thị. */
const countSlot = (componentSlot: 'primitives' | 'layouts' | 'compute') =>
  buildWorkbenchItems({ componentSlot, domainItems: [], primitiveFilter: 'all', query: '' }).length;

const SECTION_COUNTS = {
  examples: LIVE_DECK_INDEX.length,
  domains: DOMAIN_CATALOG_METADATA.length,
  primitives: countSlot('primitives'),
  layouts: countSlot('layouts'),
  compute: countSlot('compute'),
};

/** Bản dựng của một mục đích ở một theme: blueprint có bản riêng, các theme còn lại dùng bản đầu. */
function slideIdFor(purpose: string, themeId: CanonicalShellThemeId): string | undefined {
  const styles = SLIDE_PURPOSES.find((group) => group.purpose === purpose)?.styles;
  return (themeId === 'blueprint' ? styles?.find((style) => style.id.includes(themeId)) : undefined)?.id ?? styles?.[0]?.id;
}

const TEMPLATE_GROUPS: readonly TemplateTreeGroup[] = SLIDE_PURPOSES.map(({ purpose }) => ({
  purpose,
  styles: CANONICAL_THEME_SWATCHES.map(({ id }) => ({ id: `${purpose}::${id}`, themeId: id })),
}));

export function CatalogApp() {
  const [pillar, setPillar] = useState<StudioPillarId>('examples');
  const [slideId, setSlideId] = useState<string>(SLIDE_INDEX[0].id);
  const [activeThemeId, setActiveThemeId] = useState<CanonicalShellThemeId>('editorial');
  const [labId, setLabId] = useState<LabId>('transitions');

  const [propsBySlideId, setPropsBySlideId] = useState<SlidePropsById>({});
  const [transition, setTransition] = useState<TransitionName>('directional-slide');
  const [inspectorOpen, setInspectorOpen] = useState<boolean>(false);
  const [inspectorTab, setInspectorTab] = useState<StudioInspectorTab>('props');
  const [slideAspect, setSlideAspect] = useState<'16:9' | '4:3'>('16:9');
  const [examplesViewMode, setExamplesViewMode] = useState<'gallery' | 'detail'>('gallery');
  const [shellDark, setShellDark] = useState<boolean>(false);
  const [devMode, setDevMode] = useState<boolean>(false);

  // Ngăn Components (5 ngăn)
  const workbench = useComponentWorkbench(activeThemeId);
  const {
    componentSlot,
    setComponentSlot,
    wbViewMode,
    setWbViewMode,
    setWbSelectedId,
    wbJsonOverride,
    setWbJsonOverride,
    activeWbItem,
    activeDomainMeta,
    activeWbCode,
  } = workbench;

  // Multi-Deck Live Demo + Code & Runtime Inspector + Print/PDF state (?print=1)
  const [activeDeckId, setActiveDeckId] = useState<string>(
    () => LIVE_DECK_INDEX[0]?.id ?? '',
  );
  const [deckActiveSlide, setDeckActiveSlide] = useState<number>(0);
  const [deckPrintMode, setDeckPrintMode] = useState<boolean>(() =>
    typeof window !== 'undefined' ? parsePrintParam(window.location.search) : false,
  );

  const toggleDeckPrintMode = (enabled: boolean) => {
    setDeckPrintMode(enabled);
    if (enabled) {
      setPillar('examples');
    }
    if (typeof window !== 'undefined') {
      const nextUrl = buildPrintUrl(
        window.location.pathname,
        window.location.search,
        window.location.hash,
        enabled,
      );
      window.history.replaceState(window.history.state, '', nextUrl);
    }
  };

  const activeDeck = LIVE_DECK_INDEX.find((deck) => deck.id === activeDeckId) ?? LIVE_DECK_INDEX[0];

  const handleSelectDeck = (nextDeckId: string) => {
    if (nextDeckId === activeDeckId) return;
    setActiveDeckId(nextDeckId);
    setDeckActiveSlide(0);
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      params.delete('s');
      const query = params.toString();
      const nextUrl = `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`;
      window.history.replaceState(window.history.state, '', nextUrl);
    }
  };

  const activeSlide = getSlideIndexItem(slideId);

  const handleUpdateSlideProps = (editedSlideId: string, nextValues: Record<string, any>) => {
    setPropsBySlideId((prev) => ({ ...prev, [editedSlideId]: nextValues }));
  };

  const handleResetSlideProps = (editedSlideId: string) => {
    setPropsBySlideId(({ [editedSlideId]: _removed, ...rest }) => rest);
  };

  const openTemplate = (purpose: string, themeId: CanonicalShellThemeId) => {
    const nextSlideId = slideIdFor(purpose, themeId);
    if (nextSlideId) setSlideId(nextSlideId);
    setActiveThemeId(themeId);
  };

  const openComponent = (slot: 'domains' | 'primitives' | 'layouts', itemId: string) => {
    setPillar('components');
    setComponentSlot(slot);
    setWbSelectedId(itemId);
    setWbViewMode('stage');
  };

  const searchItems: StudioSearchItem[] = [
    ...LIVE_DECK_INDEX.map((d) => ({
      id: `deck:${d.id}`,
      title: d.title,
      category: navEntry('examples').labelVi,
      onSelect: () => {
        handleSelectDeck(d.id);
        setExamplesViewMode('detail');
        setPillar('examples');
      },
    })),
    ...SLIDE_PURPOSES.map(({ purpose, label }) => ({
      id: `tpl:${purpose}`,
      title: templateEntry(purpose)?.labelVi ?? label,
      category: navEntry('templates').labelVi,
      onSelect: () => {
        openTemplate(purpose, activeThemeId);
        setPillar('templates');
      },
    })),
    ...(['domains', 'primitives', 'layouts'] as const).flatMap((slot) =>
      buildWorkbenchItems({
        componentSlot: slot,
        domainItems: DOMAIN_CATALOG_METADATA,
        primitiveFilter: 'all',
        query: '',
      }).map((item) => ({
        id: `${slot}:${item.id}`,
        title: `${item.title} — ${item.name}`,
        category: navEntry(slot).labelVi,
        onSelect: () => openComponent(slot, item.id),
      })),
    ),
  ];

  const itemTitle =
    pillar === 'examples' && examplesViewMode === 'detail'
      ? activeDeck?.title
      : pillar === 'components' && wbViewMode === 'stage'
        ? activeWbItem?.title
        : undefined;

  const viewportControls = (
    <div className="ws-seg-group" role="group" aria-label="Tỷ lệ khung Slide">
      {(['16:9', '4:3'] as const).map((aspect) => (
        <button
          key={aspect}
          type="button"
          onClick={() => setSlideAspect(aspect)}
          className={`ws-btn ws-seg-btn ${slideAspect === aspect ? 'ws-active' : ''}`}
        >
          {aspect}
        </button>
      ))}
    </div>
  );

  // Trang in / PDF toàn màn hình khi có `?print=1`
  if (deckPrintMode && activeDeck) {
    return (
      <LazyScreen label="bản in">
        <PrintDeckScreen
          deckId={activeDeck.id}
          transition={transition}
          onPrintModeChange={toggleDeckPrintMode}
        />
      </LazyScreen>
    );
  }

  const toggleInspector = () => setInspectorOpen((prev) => !prev);

  return (
    <StudioShellLayout
      activeStudio="slidekit"
      activePillar={pillar}
      onSelectPillar={setPillar}
      examplesCount={LIVE_DECK_INDEX.length}
      templatesCount={SLIDE_PURPOSES.length}
      templateGroups={TEMPLATE_GROUPS}
      activeTemplateId={`${activeSlide.purpose}::${activeThemeId}`}
      onSelectTemplate={(idWithTheme, themeId) => {
        openTemplate(idWithTheme.split('::')[0], themeId as CanonicalShellThemeId);
        setPillar('templates');
      }}
      componentSlots={[
        { id: 'domains', count: SECTION_COUNTS.domains },
        { id: 'primitives', count: SECTION_COUNTS.primitives },
        { id: 'layouts', count: SECTION_COUNTS.layouts },
        { id: 'compute', count: SECTION_COUNTS.compute },
        { id: 'core', count: SLIDE_CORE_SPECS.length },
      ]}
      activeComponentSlot={componentSlot}
      onSelectComponentSlot={setComponentSlot}
      labItems={[
        { id: 'transitions', label: 'Chuyển trang' },
        { id: 'animations', label: 'Hiệu ứng' },
        { id: 'mdx-compiler', label: 'Biên dịch MDX' },
      ]}
      activeLabId={labId}
      onSelectLab={(id) => setLabId(id as LabId)}
      devMode={devMode}
      onToggleDevMode={setDevMode}
      shellDark={shellDark}
      onToggleShellDark={() => setShellDark((v) => !v)}
      activeThemeId={activeThemeId}
      onSelectTheme={(themeId) => {
        if (themeId !== 'book') openTemplate(activeSlide.purpose, themeId);
      }}
      itemTitle={itemTitle}
      viewportControls={viewportControls}
      inspectorOpen={inspectorOpen}
      onToggleInspector={toggleInspector}
      inspectorProps={{
        open: (pillar === 'templates' || pillar === 'components') && inspectorOpen,
        activeTab: inspectorTab,
        onTabChange: setInspectorTab,
        codeTitle:
          pillar === 'templates'
            ? `Template ${activeSlide.componentName}`
            : `Sử dụng ${activeWbItem?.name ?? ''}`,
        codeText:
          pillar === 'templates'
            ? `<${activeSlide.componentName} theme="${activeThemeId}" />`
            : activeWbCode,
        schemaRows:
          pillar === 'components' && activeDomainMeta
            ? activeDomainMeta.props.map((p) => ({
                name: p.name,
                type: p.type,
                required: p.required,
                description: p.description,
              }))
            : undefined,
        propsPanel:
          pillar === 'templates' ? (
            <LazyScreen label="bảng chỉnh props" resetKey={activeSlide.id}>
              <TemplatePropsPanel
                slideId={activeSlide.id}
                purpose={activeSlide.purpose}
                themeId={activeThemeId}
                propsBySlideId={propsBySlideId}
                onChange={handleUpdateSlideProps}
                onReset={handleResetSlideProps}
              />
            </LazyScreen>
          ) : activeDomainMeta ? (
            <div className="space-y-2 text-xs">
              <div className="font-semibold text-zinc-700">Chỉnh Props JSON ({activeDomainMeta.id})</div>
              <textarea
                rows={12}
                value={wbJsonOverride ?? JSON.stringify(activeDomainMeta.defaultProps, null, 2)}
                onChange={(e) => setWbJsonOverride(e.target.value)}
                className="w-full rounded-lg border border-zinc-200 p-2 font-mono text-[11px]"
              />
              {wbJsonOverride ? (
                <button
                  type="button"
                  onClick={() => setWbJsonOverride(null)}
                  className="ws-btn ws-btn-outline w-full"
                >
                  Khôi phục mặc định
                </button>
              ) : null}
            </div>
          ) : (
            <div className="text-xs text-zinc-500">{activeWbItem?.description}</div>
          ),
      }}
      searchItems={searchItems}
    >
      {pillar === 'overview' && (
        <StudioOverview
          studio="slidekit"
          counts={SECTION_COUNTS}
          templateIds={SLIDE_PURPOSES.map((group) => group.purpose)}
          onOpenSection={(id) => {
            if (id === 'examples') {
              setExamplesViewMode('gallery');
              setPillar('examples');
              return;
            }
            setPillar('components');
            setComponentSlot(id);
            setWbViewMode('grid');
          }}
          onOpenTemplate={(purpose) => {
            openTemplate(purpose, activeThemeId);
            setPillar('templates');
          }}
        />
      )}

      {pillar === 'examples' && examplesViewMode === 'gallery' && (
        <ExamplesGalleryScreen
          onOpenDeck={(deckId) => {
            handleSelectDeck(deckId);
            setExamplesViewMode('detail');
          }}
        />
      )}

      {pillar === 'examples' && examplesViewMode === 'detail' && activeDeck && (
        <LazyScreen label="bài trình chiếu" resetKey={activeDeck.id}>
          <ExampleDetailScreen
            deckId={activeDeck.id}
            activeSlide={deckActiveSlide}
            transition={transition}
            onBack={() => setExamplesViewMode('gallery')}
            onSelectDeck={handleSelectDeck}
            onSlideChange={setDeckActiveSlide}
            onPrintModeChange={toggleDeckPrintMode}
          />
        </LazyScreen>
      )}

      {pillar === 'templates' && (
        <TemplatesScreen
          slide={activeSlide}
          activeThemeId={activeThemeId}
          slideAspect={slideAspect}
          propsBySlideId={propsBySlideId}
          onSelectSlideId={setSlideId}
          transition={transition}
          onTransitionChange={setTransition}
          inspectorOpen={inspectorOpen}
          onToggleInspector={toggleInspector}
        />
      )}

      {pillar === 'components' && (
        <ComponentsScreen workbench={workbench} activeThemeId={activeThemeId} />
      )}

      {pillar === 'lab' && <LabScreen labId={labId} />}
    </StudioShellLayout>
  );
}
