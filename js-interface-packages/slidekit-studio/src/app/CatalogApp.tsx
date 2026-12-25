import '@webdocs/studio-shell/styles.css';
import { lazy, useMemo, useState } from 'react';
import { DOMAIN_CATALOG_METADATA } from '@webdocs/domain-visuals/catalog';
import {
  CANONICAL_THEME_SWATCHES,
  StudioShellLayout,
  type CanonicalShellThemeId,
  type ComponentSlotId,
  type StudioInspectorTab,
  type StudioPillarId,
  type StudioSearchItem,
  type TemplateTreeGroup,
} from '@webdocs/studio-shell';
import { buildPrintUrl, parsePrintParam } from '../lib/core/state';
import type { TransitionName } from '../lib/core/transitions';
import { PRIMITIVE_REGISTRY } from '../lib/primitives/shared/registry';
import { SLIDE_PURPOSES } from '../lib/slide/templates/purposes';
import { getFlowStageLabel } from './components/SlideCatalog/catalogFilters';
import { LIVE_DECK_INDEX } from './data/live-deck-index';
import { ComponentsScreen } from './screens/components/ComponentsScreen';
import { useComponentWorkbench } from './screens/components/useComponentWorkbench';
import { ExamplesGalleryScreen } from './screens/examples/ExamplesGalleryScreen';
import { LabScreen, type LabId } from './screens/lab/LabScreen';
import { OverviewScreen } from './screens/overview/OverviewScreen';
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

function inferCanonicalThemeFromSlideId(slideId: string): CanonicalShellThemeId {
  if (slideId.includes('blueprint')) return 'blueprint';
  if (slideId.includes('chalkboard')) return 'chalkboard';
  if (slideId.includes('modern')) return 'modern';
  return 'editorial';
}

export function CatalogApp() {
  const [pillar, setPillar] = useState<StudioPillarId>('templates');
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

  const templateGroups: TemplateTreeGroup[] = useMemo(
    () =>
      SLIDE_PURPOSES.map((purposeGroup) => ({
        purpose: purposeGroup.purpose,
        label: purposeGroup.label,
        badge: getFlowStageLabel(purposeGroup.flowStage),
        styles: CANONICAL_THEME_SWATCHES.map((sw) => {
          const matchedStyle =
            purposeGroup.styles.find((s) => inferCanonicalThemeFromSlideId(s.id) === sw.id) ??
            purposeGroup.styles[purposeGroup.styles.length - 1] ??
            purposeGroup.styles[0];
          return {
            id: `${matchedStyle?.id ?? purposeGroup.purpose}::${sw.id}`,
            themeId: sw.id,
            label: sw.label,
            swatchHex: sw.swatchHex,
            tone: sw.tone,
          };
        }),
      })),
    [],
  );

  const handleSelectTheme = (nextTheme: CanonicalShellThemeId | 'book') => {
    if (nextTheme === 'book') return;
    setActiveThemeId(nextTheme);
    const currentPurposeGroup = SLIDE_PURPOSES.find((g) =>
      g.styles.some((s) => s.id === activeSlide.id),
    );
    const matchingStyle =
      currentPurposeGroup?.styles.find(
        (s) => inferCanonicalThemeFromSlideId(s.id) === nextTheme,
      ) ?? currentPurposeGroup?.styles[0];
    if (matchingStyle) {
      setSlideId(matchingStyle.id);
    }
  };

  const searchItems: StudioSearchItem[] = useMemo(
    () => [
      ...LIVE_DECK_INDEX.map((d) => ({
        id: `deck:${d.id}`,
        title: d.title,
        category: 'Examples (Live Deck)',
        onSelect: () => {
          setActiveDeckId(d.id);
          setDeckActiveSlide(0);
          setPillar('examples');
        },
      })),
      ...SLIDE_PURPOSES.map((p) => ({
        id: `tpl:${p.purpose}`,
        title: `${p.label} — ${p.viLabel}`,
        category: 'Template',
        onSelect: () => {
          if (p.styles[0]) setSlideId(p.styles[0].id);
          setPillar('templates');
        },
      })),
      ...DOMAIN_CATALOG_METADATA.map((item) => ({
        id: `dom:${item.id}`,
        title: `Slide${item.baseName} — ${item.titleVi}`,
        category: `Components (${item.domain})`,
        onSelect: () => {
          setPillar('components');
          setComponentSlot('domains');
          setWbSelectedId(item.id);
          setWbViewMode('stage');
        },
      })),
    ],
    [],
  );

  const breadcrumb = useMemo(() => {
    const base = ['SlideKit Studio'];
    if (pillar === 'overview') return [...base, 'Tổng quan Studio'];
    if (pillar === 'examples') {
      return examplesViewMode === 'gallery'
        ? [...base, 'Examples']
        : [...base, 'Examples', activeDeck?.title ?? ''];
    }
    if (pillar === 'templates') return [...base, 'Templates', activeSlide.purposeLabel];
    if (pillar === 'components') {
      const slotMap: Record<ComponentSlotId, string> = {
        domains: 'Domains',
        primitives: 'Primitives',
        layouts: 'Layouts',
        compute: 'Compute',
        core: 'Core',
      };
      const slotLabel = slotMap[componentSlot] ?? componentSlot;
      return wbViewMode === 'stage' && activeWbItem
        ? [...base, 'Components', slotLabel, activeWbItem.name]
        : [...base, 'Components', slotLabel];
    }
    const labLabelMap: Record<LabId, string> = {
      transitions: 'Transitions Gallery',
      animations: 'Animation Gallery',
      'mdx-compiler': 'SlideKit Compiler',
    };
    return [...base, 'Studio Lab', labLabelMap[labId]];
  }, [pillar, examplesViewMode, activeDeck, activeSlide, componentSlot, wbViewMode, activeWbItem, labId]);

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
      templateGroups={templateGroups}
      activeTemplateId={`${activeSlide.id}::${activeThemeId}`}
      onSelectTemplate={(idWithTheme, thId) => {
        const [rawId] = idWithTheme.split('::');
        setSlideId(rawId);
        if (
          thId === 'editorial' ||
          thId === 'modern' ||
          thId === 'blueprint' ||
          thId === 'chalkboard'
        ) {
          setActiveThemeId(thId);
        }
        setPillar('templates');
      }}
      componentSlots={[
        { id: 'domains', label: 'Domains (Chuyên ngành)', count: DOMAIN_CATALOG_METADATA.length },
        { id: 'primitives', label: 'Primitives (Nguyên tử)', count: PRIMITIVE_REGISTRY.length },
        { id: 'layouts', label: 'Layouts (Khung bố cục)', count: 5 },
        { id: 'compute', label: 'Compute (js-compute)', count: 2 },
        { id: 'core', label: 'Core (Dev Runtime)', count: 4 },
      ]}
      activeComponentSlot={componentSlot}
      onSelectComponentSlot={setComponentSlot}
      labItems={[
        { id: 'transitions', label: 'Transitions Gallery' },
        { id: 'animations', label: 'Animation Gallery' },
        { id: 'mdx-compiler', label: 'SlideKit Compiler' },
      ]}
      activeLabId={labId}
      onSelectLab={(id) => setLabId(id as LabId)}
      devMode={devMode}
      onToggleDevMode={setDevMode}
      shellDark={shellDark}
      onToggleShellDark={() => setShellDark((v) => !v)}
      activeThemeId={activeThemeId}
      onSelectTheme={handleSelectTheme}
      breadcrumb={breadcrumb}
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
      statusLeft={`SlideKit Studio · ${LIVE_DECK_INDEX.length} Live Decks · ${SLIDE_PURPOSES.length} Templates · Theme: ${activeThemeId}`}
    >
      {pillar === 'overview' && (
        <OverviewScreen
          onOpenPillar={setPillar}
          onOpenComponentSlot={(slot: ComponentSlotId) => {
            setPillar('components');
            setComponentSlot(slot);
          }}
        />
      )}

      {pillar === 'examples' && examplesViewMode === 'gallery' && (
        <ExamplesGalleryScreen
          activeThemeId={activeThemeId}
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
        <ComponentsScreen
          workbench={workbench}
          activeThemeId={activeThemeId}
          inspectorOpen={inspectorOpen}
          onToggleInspector={toggleInspector}
        />
      )}

      {pillar === 'lab' && <LabScreen labId={labId} />}
    </StudioShellLayout>
  );
}
