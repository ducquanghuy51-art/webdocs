import '@webdocs/studio-shell/styles.css';
import { useMemo, useState } from 'react';
import { DOMAIN_CATALOG_METADATA } from '@webdocs/domain-visuals/catalog';
import { CANONICAL_TEMPLATE_GROUP_TAGS } from '@webdocs/domain-visuals/templates';
import { COMPUTE_VISUAL_CONTRACT } from '@webdocs/domain-visuals/schemas';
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
import {
  ComparisonSlideLayout,
  FastSceneView,
  FastTableView,
  FocusSlideLayout,
  GridSlideLayout,
  PRIMITIVE_REGISTRY,
  SLIDE_PURPOSES,
  SLIDE_REGISTRY,
  SlideCoreRendererShell,
  SlideDeck,
  SlideLayoutShell,
  SlideThemeProvider,
  SplitSlideLayout,
  buildPrintUrl,
  getSlideById,
  getTransitionGroups,
  parsePrintParam,
  type TransitionName,
} from '../lib';
import { LiveDeckWorkspace, type DeckViewMode } from './components/LiveDeckWorkspace';
import { MdxCompilerLab } from './components/MdxCompilerLab';
import { PrimitiveRenderer } from './components/PrimitivesLab/PrimitiveRenderer';
import { renderDiagramPreview } from './components/DomainCatalog/DomainCatalogStudio';
import {
  SLIDE_DIAGRAM_ITEMS,
  buildDomainSlideSnippets,
  filterDomainCatalog,
  type DomainSubjectFilter,
} from './components/DomainCatalog/domainCatalogUtils';
import { PropsEditor } from './components/PropsEditor';
import { StagePreview } from './components/StagePreview';
import { AnimationGalleryStudio } from './components/AnimationGallery/AnimationGalleryStudio';
import { TransitionGalleryStudio } from './components/TransitionGallery/TransitionGalleryStudio';
import { getFlowStageLabel } from './components/SlideCatalog/catalogFilters';
import { getLiveDeckMdxData } from './data/live-decks';
import {
  LIVE_DECK_REGISTRY,
  getRegisteredLiveDeckById,
} from './data/live-deck-registry';

const SYNCED_SLIDE_PRIMITIVE_IDS = new Set([
  'equation-derivation',
  'code-block',
  'callout-box',
  'before-after-compare',
  'footnote-reference-bar',
  'quote-pull-block',
]);

function getSlidePrimitiveSyncTier(category: string, id: string): StudioSyncTier {
  if (category === 'diagrams' || SYNCED_SLIDE_PRIMITIVE_IDS.has(id)) {
    return 'synced-100';
  }
  return 'studio-native';
}

function buildInitialPropsMap(): Record<string, Record<string, any>> {
  const map: Record<string, Record<string, any>> = {};
  for (const entry of SLIDE_REGISTRY) {
    map[entry.id] = structuredClone(entry.defaultProps);
  }
  return map;
}

const SLIDE_LAYOUT_SPECS = [
  { id: 'SplitSlideLayout', titleVi: 'Bố cục chia đôi 2 cột', desc: 'Chia 2 vùng tỷ lệ (60/40, 70/30, golden) cho nội dung thuyết trình và hình minh họa.' },
  { id: 'GridSlideLayout', titleVi: 'Bố cục lưới đa ô', desc: 'Lưới Bento nhiều ô cân đối cho tổng hợp khái niệm hoặc số liệu.' },
  { id: 'FocusSlideLayout', titleVi: 'Bố cục trọng tâm & lề ghi chú', desc: 'Vùng trọng tâm lớn kèm ghi chú lề (marginalia) cho định lý trọng điểm.' },
  { id: 'ComparisonSlideLayout', titleVi: 'Bố cục so sánh đối chiếu', desc: 'So sánh 2–3 cột song song trên cùng một slide.' },
  { id: 'SlideLayoutShell', titleVi: 'Vỏ khung Slide chuẩn', desc: 'Vỏ khung slide chuẩn 16:9 dùng chung cho 28 Slide*Template.' },
];

const SLIDE_CORE_SPECS = [
  { id: 'SlideCoreRendererShell', desc: `Cổng nối ${DOMAIN_CATALOG_METADATA.length} Core Renderers của @webdocs/domain-visuals vào hệ SlideKit.` },
  { id: 'core/tokens', desc: 'Hệ thống design tokens v2.0 đồng bộ 4 CanonicalThemeId (editorial, modern, blueprint, chalkboard).' },
  { id: 'core/runtime', desc: 'Quản lý trình tự bước bấm (step), chuyển cảnh và URL/Print state.' },
  { id: 'SlideDeck', desc: 'Engine trình chiếu hỗ trợ Magic Move, điều hướng bàn phím và xuất PDF (?print=1).' },
];

function inferCanonicalThemeFromSlideId(slideId: string): CanonicalShellThemeId {
  if (slideId.includes('blueprint')) return 'blueprint';
  if (slideId.includes('chalkboard')) return 'chalkboard';
  if (slideId.includes('modern')) return 'modern';
  return 'editorial';
}

export function CatalogApp() {
  const [pillar, setPillar] = useState<StudioPillarId>('templates');
  const [slideId, setSlideId] = useState<string>(SLIDE_REGISTRY[0].id);
  const [activeThemeId, setActiveThemeId] = useState<CanonicalShellThemeId>('editorial');
  const [componentSlot, setComponentSlot] = useState<ComponentSlotId>('domains');
  const [labId, setLabId] = useState<'transitions' | 'animations' | 'mdx-compiler'>('transitions');

  const [propsBySlideId, setPropsBySlideId] = useState<Record<string, Record<string, any>>>(
    buildInitialPropsMap,
  );
  const [transition, setTransition] = useState<TransitionName>('directional-slide');
  const [inspectorOpen, setInspectorOpen] = useState<boolean>(false);
  const [inspectorTab, setInspectorTab] = useState<StudioInspectorTab>('props');
  const [slideAspect, setSlideAspect] = useState<'16:9' | '4:3'>('16:9');
  const [examplesViewMode, setExamplesViewMode] = useState<'gallery' | 'detail'>('gallery');
  const [shellDark, setShellDark] = useState<boolean>(false);
  const [devMode, setDevMode] = useState<boolean>(false);

  // Unified Component Workbench state (5 ngăn)
  const [wbViewMode, setWbViewMode] = useState<StudioViewMode>('grid');
  const [wbDomainFilter, setWbDomainFilter] = useState<DomainSubjectFilter | 'diagrams'>('all');
  const [wbPrimitiveFilter, setWbPrimitiveFilter] = useState<string>('all');
  const [wbComputeFilter, setWbComputeFilter] = useState<string>('all');
  const [wbQuery, setWbQuery] = useState<string>('');
  const [wbSelectedId, setWbSelectedId] = useState<string>(DOMAIN_CATALOG_METADATA[0]?.id ?? 'VariationTableView');
  const [wbAnimateOnStep, setWbAnimateOnStep] = useState<boolean>(false);
  const [wbStep, setWbStep] = useState<number>(2);
  const [wbJsonOverride, setWbJsonOverride] = useState<string | null>(null);
  const [wbCopied, setWbCopied] = useState<boolean>(false);

  // Multi-Deck Live Demo + Code & Runtime Inspector + Print/PDF state (?print=1)
  const [activeDeckId, setActiveDeckId] = useState<string>(
    () => LIVE_DECK_REGISTRY[0]?.id ?? '',
  );
  const [deckActiveSlide, setDeckActiveSlide] = useState<number>(0);
  const [deckViewMode, setDeckViewMode] = useState<DeckViewMode>('split');
  const [compilerInitialMdx, setCompilerInitialMdx] = useState<string | undefined>(undefined);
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

  const activeDeck = useMemo(() => getRegisteredLiveDeckById(activeDeckId), [activeDeckId]);
  const demoDeckSlides = useMemo(
    () => (activeDeck ? activeDeck.createSlides() : []),
    [activeDeck],
  );
  const activeDeckMdx = useMemo(
    () => (activeDeck ? getLiveDeckMdxData(activeDeck, transition) : undefined),
    [activeDeck, transition],
  );
  const transitionGroups = useMemo(() => getTransitionGroups(), []);

  const handleOpenDeckInCompiler = (mdxSource: string) => {
    setCompilerInitialMdx(mdxSource);
    setPillar('lab');
    setLabId('mdx-compiler');
  };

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

  const activeSlideEntry = getSlideById(slideId) ?? SLIDE_REGISTRY[0];
  const activeSlideProps = useMemo(
    () => ({
      ...(propsBySlideId[activeSlideEntry.id] ?? activeSlideEntry.defaultProps),
      theme: activeThemeId,
    }),
    [propsBySlideId, activeSlideEntry, activeThemeId],
  );

  const handleUpdateSlideProps = (nextValues: Record<string, any>) => {
    setPropsBySlideId((prev) => ({
      ...prev,
      [activeSlideEntry.id]: nextValues,
    }));
  };

  const handleResetSlideProps = () => {
    setPropsBySlideId((prev) => ({
      ...prev,
      [activeSlideEntry.id]: structuredClone(activeSlideEntry.defaultProps),
    }));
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
      g.styles.some((s) => s.id === activeSlideEntry.id),
    );
    const matchingStyle =
      currentPurposeGroup?.styles.find(
        (s) => inferCanonicalThemeFromSlideId(s.id) === nextTheme,
      ) ?? currentPurposeGroup?.styles[0];
    if (matchingStyle) {
      setSlideId(matchingStyle.id);
    }
  };

  const wbDomainItems = useMemo(
    () =>
      wbDomainFilter === 'diagrams'
        ? []
        : filterDomainCatalog(DOMAIN_CATALOG_METADATA, {
            domain: wbDomainFilter,
            computePackage: wbComputeFilter,
            query: wbQuery,
          }),
    [wbDomainFilter, wbComputeFilter, wbQuery],
  );

  const wbItems: StudioWorkbenchItem[] = useMemo(() => {
    if (componentSlot === 'domains') {
      return wbDomainItems.map((d) => ({
        id: d.id,
        name: `Slide${d.baseName}`,
        title: d.titleVi,
        description: d.descriptionVi,
        categoryLabel: d.domainLabelVi,
        badges: d.computePackages,
        syncTier: 'synced-100',
        syncNote: `Đồng bộ 1-1 với Video${d.baseName} & Book${d.baseName} qua @webdocs/domain-visuals.`,
      }));
    }
    if (componentSlot === 'primitives') {
      const formatCat = (cat: string) => cat.charAt(0).toUpperCase() + cat.slice(1);
      const q = wbQuery.trim().toLowerCase();
      return PRIMITIVE_REGISTRY.filter((p) => {
        if (wbPrimitiveFilter !== 'all' && p.category !== wbPrimitiveFilter) return false;
        if (!q) return true;
        return (
          p.componentName.toLowerCase().includes(q) ||
          p.title.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q)
        );
      }).map((p) => {
        const syncTier = getSlidePrimitiveSyncTier(p.category, p.id);
        const isChoreo = /step|magic|signature|motion|transition/i.test(`${p.category} ${p.id} ${p.componentName}`);
        const isLayoutVariant =
          p.componentName === 'BentoShowcaseGrid' || p.componentName === 'MarginaliaLayout';
        const isCompound =
          p.componentName === 'ArchitectureNodeCanvas' || p.componentName === 'LiveFormulaInspector';
        const isChartCompat = p.category === 'data';
        const isCodeCompat =
          p.componentName === 'DiffCodeBlock' || p.componentName === 'TerminalBlock';
        const categoryLabel = isLayoutVariant
          ? 'Layout Variant'
          : isCompound
            ? 'Compound'
            : formatCat(p.category);
        const syncNote = isLayoutVariant
          ? `Biến thể trình chiếu mở rộng — ưu tiên dùng ${p.componentName === 'BentoShowcaseGrid' ? 'GridSlideLayout' : 'FocusSlideLayout'} ở ngăn Layouts cho bố cục chuẩn.`
          : isCompound
            ? 'Thành phần tổ hợp đặc thù trình chiếu SlideKit (Compound Signature).'
            : isChartCompat
              ? 'Bản biểu đồ trình chiếu đặc thù SlideKit — với dữ liệu thống kê chuẩn đa studio, ưu tiên dùng Slide*Chart ở ngăn Domains → Charts.'
              : isCodeCompat
                ? 'Khối mã nguồn mở rộng của SlideKit — bản đồng bộ đa studio là SlideCodeWindow / SlideCodeDiff ở ngăn Domains → Code.'
                : p.componentName === 'MathBlock'
                  ? 'Bản công thức trình chiếu SlideKit (có đánh số phương trình) — bản chuẩn đa studio là SlideRichMathText.'
                  : p.componentName === 'EquationDerivation'
                    ? 'Chuỗi biến đổi bước SlideKit (đồng bộ StepContext) — bản chuẩn đa studio là SlideEquationDerivation.'
                    : syncTier === 'synced-100'
                      ? 'Thành phần học thuật lõi đồng bộ trên cả 3 studio.'
                      : isChoreo
                        ? 'Thành phần đặc thù trình chiếu SlideKit (Step / Magic Move / Signature).'
                        : 'Thành phần nguyên tử mở rộng đặc thù của SlideKit.';
        return {
          id: p.id,
          name: p.componentName,
          title: p.title,
          description: p.summary,
          categoryLabel,
          syncTier,
          syncNote,
        };
      });
    }
    if (componentSlot === 'layouts') {
      return SLIDE_LAYOUT_SPECS.map((l) => ({
        id: l.id,
        name: l.id,
        title: l.titleVi,
        description: l.desc,
        categoryLabel: 'Layouts',
        syncTier: 'synced-100',
        syncNote: '5 khung bố cục chuẩn đồng bộ trên cả 3 studio.',
      }));
    }
    if (componentSlot === 'compute') {
      return [
        {
          id: 'FastSceneView',
          name: 'FastSceneView',
          title: 'FastSceneView (js-compute)',
          description: `Render SceneIR từ 12 gói js-compute (Hợp đồng v${COMPUTE_VISUAL_CONTRACT.version}).`,
          categoryLabel: 'Compute',
          syncTier: 'synced-100',
          syncNote: 'Cầu nối chuẩn @webdocs/scene-renderer trên cả 3 studio.',
        },
        {
          id: 'FastTableView',
          name: 'FastTableView',
          title: 'FastTableView (faststats)',
          description: 'Render bảng số liệu từ faststats / js-compute theo chuẩn slide.',
          categoryLabel: 'Compute',
          syncTier: 'synced-100',
          syncNote: 'Cầu nối bảng số liệu chuẩn trên cả 3 studio.',
        },
      ];
    }
    return SLIDE_CORE_SPECS.map((c) => ({
      id: c.id,
      name: c.id,
      title: c.id,
      description: c.desc,
      categoryLabel: 'Core',
      syncTier: 'core-infra',
      syncNote: 'Hạ tầng runtime & tokens nội bộ SlideKit.',
    }));
  }, [componentSlot, wbDomainItems, wbDomainFilter, wbPrimitiveFilter, wbComputeFilter, wbQuery]);

  const activeWbItem = useMemo(
    () => wbItems.find((i) => i.id === wbSelectedId) ?? wbItems[0],
    [wbItems, wbSelectedId],
  );

  const activeDomainMeta = useMemo(
    () => DOMAIN_CATALOG_METADATA.find((d) => d.id === activeWbItem?.id),
    [activeWbItem],
  );

  const wbLiveDomainProps = useMemo(() => {
    if (!activeDomainMeta) return {};
    if (!wbJsonOverride) return activeDomainMeta.defaultProps;
    try {
      return JSON.parse(wbJsonOverride) as Record<string, unknown>;
    } catch {
      return activeDomainMeta.defaultProps;
    }
  }, [activeDomainMeta, wbJsonOverride]);

  const activeWbCode = useMemo(() => {
    if (activeDomainMeta) {
      return buildDomainSlideSnippets(activeDomainMeta, {
        theme: activeThemeId,
        animateOnStep: wbAnimateOnStep,
        step: wbStep,
      }).jsx;
    }
    if (componentSlot === 'primitives') {
      const prim = PRIMITIVE_REGISTRY.find((p) => p.id === activeWbItem?.id);
      if (prim) return prim.buildJsxSnippet(prim.defaultProps);
    }
    return `<${activeWbItem?.name ?? 'SlideComponent'} />`;
  }, [activeDomainMeta, activeThemeId, wbAnimateOnStep, wbStep, componentSlot, activeWbItem]);

  const searchItems: StudioSearchItem[] = useMemo(
    () => [
      ...LIVE_DECK_REGISTRY.map((d) => ({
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
    if (pillar === 'templates') return [...base, 'Templates', activeSlideEntry.purposeLabel];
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
    const labLabelMap: Record<'transitions' | 'animations' | 'mdx-compiler', string> = {
      transitions: 'Transitions Gallery',
      animations: 'Animation Gallery',
      'mdx-compiler': 'SlideKit Compiler',
    };
    return [...base, 'Studio Lab', labLabelMap[labId]];
  }, [pillar, examplesViewMode, activeDeck, activeSlideEntry, componentSlot, wbViewMode, activeWbItem, labId]);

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

  // Direct full-page Print / PDF mode when `?print=1` is active
  if (deckPrintMode && activeDeck) {
    return (
      <div className="min-h-screen w-full bg-zinc-200/80">
        <SlideDeck
          key={`print-${activeDeck.id}`}
          slides={demoDeckSlides}
          transition={transition}
          syncUrl={true}
          printMode={true}
          onPrintModeChange={toggleDeckPrintMode}
        />
      </div>
    );
  }

  return (
    <StudioShellLayout
      activeStudio="slidekit"
      activePillar={pillar}
      onSelectPillar={setPillar}
      examplesCount={LIVE_DECK_REGISTRY.length}
      templatesCount={SLIDE_PURPOSES.length}
      templateGroups={templateGroups}
      activeTemplateId={`${activeSlideEntry.id}::${activeThemeId}`}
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
      onSelectLab={(id) => setLabId(id as 'transitions' | 'animations' | 'mdx-compiler')}
      devMode={devMode}
      onToggleDevMode={setDevMode}
      shellDark={shellDark}
      onToggleShellDark={() => setShellDark((v) => !v)}
      activeThemeId={activeThemeId}
      onSelectTheme={handleSelectTheme}
      breadcrumb={breadcrumb}
      viewportControls={viewportControls}
      inspectorOpen={inspectorOpen}
      onToggleInspector={() => setInspectorOpen((v) => !v)}
      inspectorProps={{
        open: (pillar === 'templates' || pillar === 'components') && inspectorOpen,
        activeTab: inspectorTab,
        onTabChange: setInspectorTab,
        codeTitle:
          pillar === 'templates'
            ? `Template ${activeSlideEntry.componentName}`
            : `Sử dụng ${activeWbItem?.name ?? ''}`,
        codeText:
          pillar === 'templates'
            ? `<${activeSlideEntry.componentName} theme="${activeThemeId}" />`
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
            <PropsEditor
              entry={activeSlideEntry}
              values={activeSlideProps}
              onChange={handleUpdateSlideProps}
              onReset={handleResetSlideProps}
            />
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
      statusLeft={`SlideKit Studio · ${LIVE_DECK_REGISTRY.length} Live Decks · ${SLIDE_PURPOSES.length} Templates · Theme: ${activeThemeId}`}
    >
      {pillar === 'overview' && (
        <div className="max-w-5xl mx-auto">
          <h1 className="text-2xl font-bold tracking-tight mb-1">SlideKit Studio — Vỏ Đồng bộ Chuẩn JSAtlas</h1>
          <p className="text-sm text-zinc-500 mb-5">
            Bài trình chiếu STEM tương tác, đồng bộ cấu trúc 4 trụ cột &amp; 4 phong cách với Remotion và MDX-Book.
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
            {[
              ['Live Decks', String(LIVE_DECK_REGISTRY.length), 'Bộ deck hoàn chỉnh'],
              ['Templates Mục đích', String(SLIDE_PURPOSES.length), '× 4 Phong cách chuẩn'],
              ['Domain Visuals', `${DOMAIN_CATALOG_METADATA.length} + 7`, `${DOMAIN_CATALOG_METADATA.length} Slide* + 7 Diagrams`],
              ['Primitives & Layouts', `${PRIMITIVE_REGISTRY.length} + 5`, 'Đủ 5 ngăn chuẩn src/lib/'],
            ].map(([label, val, sub]) => (
              <div key={label} className="rounded-xl border border-zinc-200 bg-white p-4">
                <div className="text-xs font-semibold text-zinc-500">{label}</div>
                <div className="text-2xl font-extrabold mt-1">{val}</div>
                <div className="text-xs text-zinc-400 mt-0.5">{sub}</div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <button type="button" onClick={() => setPillar('examples')} className="text-left rounded-xl border border-zinc-200 bg-white p-4 hover:border-zinc-400 transition-colors">
              <div className="font-bold mb-1">1. Examples ({LIVE_DECK_REGISTRY.length} Live Decks)</div>
              <div className="text-xs text-zinc-500">Trình chiếu tương tác, chế độ Split &amp; xuất Print PDF.</div>
            </button>
            <button type="button" onClick={() => setPillar('templates')} className="text-left rounded-xl border border-zinc-200 bg-white p-4 hover:border-zinc-400 transition-colors">
              <div className="font-bold mb-1">2. Templates ({SLIDE_PURPOSES.length} Mục đích)</div>
              <div className="text-xs text-zinc-500">Xem trước sân khấu 16:9 và chỉnh Props trực tiếp.</div>
            </button>
            <button type="button" onClick={() => setPillar('components')} className="text-left rounded-xl border border-zinc-200 bg-white p-4 hover:border-zinc-400 transition-colors">
              <div className="font-bold mb-1">3. Components (5 Ngăn Chuẩn)</div>
              <div className="text-xs text-zinc-500">Duyệt Domains ({DOMAIN_CATALOG_METADATA.length}+7), Primitives, Layouts, Compute và Core.</div>
            </button>
          </div>
          <StudioSyncSummaryCard
            studioLabel="SlideKit"
            syncedGroups={[
              { label: 'Canonical Templates', count: SLIDE_PURPOSES.length, detail: '28 Mục đích × 4 Canonical Themes' },
              { label: 'Canonical Domain Visuals', count: DOMAIN_CATALOG_METADATA.length, detail: 'Slide* dùng chung @webdocs/domain-visuals' },
              { label: 'Diagrams & Typography', count: '7 + 4', detail: '7 sơ đồ tư duy + 4 Scientific Typography' },
              { label: 'Core Layouts & Compute', count: '5 + 2', detail: '5 Layouts + FastSceneView / FastTableView' },
            ]}
            nativeGroups={[
              { label: 'SlideKit Signatures & Animation', count: 18, detail: 'signatures/, animation/ theo StepContext & Magic Move' },
              { label: 'Live Decks (Examples)', count: LIVE_DECK_REGISTRY.length, detail: 'Bộ slide bài giảng tương tác + Print PDF' },
            ]}
            infraGroups={[
              { label: 'Core Runtime & SlideDeck Engine', count: SLIDE_CORE_SPECS.length },
            ]}
            onSelectSynced={() => {
              setPillar('components');
              setComponentSlot('domains');
            }}
            onSelectNative={() => {
              setPillar('components');
              setComponentSlot('primitives');
            }}
          />
        </div>
      )}

      {pillar === 'examples' && examplesViewMode === 'gallery' && (
        <StudioExamplesGallery
          title="Examples"
          subtitle="Bộ slide bài giảng tương tác kèm mã nguồn js-compute, js-interface và MDX."
          items={LIVE_DECK_REGISTRY.map((deck) => ({
            id: deck.id,
            title: deck.title,
            description: deck.summary,
            mediumLabel: 'Live Deck',
            themeBadge: activeThemeId.toUpperCase(),
            metaLabel: `${deck.slideCount} slide`,
            category: deck.subjectLabel.split('·')[0]?.trim() || 'Khác',
            tags: deck.packagesUsed,
            actionLabel: 'Mở Deck →',
            onSelect: () => {
              handleSelectDeck(deck.id);
              setExamplesViewMode('detail');
            },
          }))}
        />
      )}

      {pillar === 'examples' && examplesViewMode === 'detail' && activeDeck && activeDeckMdx && (() => {
        const deckIdx = LIVE_DECK_REGISTRY.findIndex((d) => d.id === activeDeck.id);
        const hasPrevDeck = deckIdx > 0;
        const hasNextDeck = deckIdx >= 0 && deckIdx < LIVE_DECK_REGISTRY.length - 1;
        const runtimeJson = (() => {
          try {
            return JSON.stringify(activeDeck.getRuntimeOutput(deckActiveSlide), null, 2);
          } catch (err) {
            return JSON.stringify({ error: String(err) }, null, 2);
          }
        })();
        return (
          <div style={{ height: 'calc(100vh - 114px)', minHeight: 460 }}>
            <StudioExampleDetailView
              title={activeDeck.title}
              backLabel="← Quay lại Gallery"
              onBack={() => setExamplesViewMode('gallery')}
              badges={activeDeck.packagesUsed}
              metaText={`${activeDeck.slideCount} slide`}
              hasPrev={hasPrevDeck}
              hasNext={hasNextDeck}
              onPrev={() => {
                if (hasPrevDeck) handleSelectDeck(LIVE_DECK_REGISTRY[deckIdx - 1].id);
              }}
              onNext={() => {
                if (hasNextDeck) handleSelectDeck(LIVE_DECK_REGISTRY[deckIdx + 1].id);
              }}
              codeSources={{
                compute: activeDeck.sources.computeTs,
                interface: activeDeck.sources.interfaceTsx,
                mdx: activeDeckMdx.fullDocument,
                runtime: runtimeJson,
              }}
              codeFilenameMap={{
                compute: `${activeDeck.id}.compute.ts`,
                interface: `${activeDeck.id}.interface.tsx`,
                mdx: `${activeDeck.id}.deck.mdx`,
                runtime: `${activeDeck.id}.output.json`,
              }}
              stageFooter={
                <>
                  <span className="ws-mono">
                    {activeDeck.subjectLabel} · Slide {deckActiveSlide + 1}/{activeDeck.slideCount}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleDeckPrintMode(true)}
                    className="ws-btn ws-btn-outline"
                    style={{ height: 26, padding: '0 10px', fontSize: 11.5 }}
                  >
                    In / Xuất PDF
                  </button>
                </>
              }
            >
              <div className="w-full h-full min-h-[380px] rounded-lg overflow-hidden bg-zinc-950">
                <SlideDeck
                  key={activeDeck.id}
                  slides={demoDeckSlides}
                  transition={transition}
                  syncUrl={true}
                  onSlideChange={setDeckActiveSlide}
                  onPrintModeChange={toggleDeckPrintMode}
                />
              </div>
            </StudioExampleDetailView>
          </div>
        );
      })()}

      {pillar === 'templates' && (
        <StudioTemplateWorkbench
          purpose={activeSlideEntry.purpose}
          title={activeSlideEntry.purposeLabel}
          themeId={activeThemeId}
          componentName={activeSlideEntry.componentName}
          groupTag={CANONICAL_TEMPLATE_GROUP_TAGS[activeSlideEntry.purpose] ?? 'TEMPLATE'}
          mdxSnippet={`import { ${activeSlideEntry.componentName} } from '@webdocs/slidekit-studio/slide';\n\n<${activeSlideEntry.componentName} theme="${activeThemeId}" />`}
          jsxSnippet={`<${activeSlideEntry.componentName} theme="${activeThemeId}" />`}
          inspectorOpen={inspectorOpen}
          onToggleInspector={() => setInspectorOpen((prev) => !prev)}
        >
          <div
            className="h-[calc(100vh-176px)] min-h-[420px] max-h-[560px] flex rounded-xl border border-zinc-200 overflow-hidden bg-white mx-auto w-full"
            style={{ maxWidth: slideAspect === '4:3' ? 880 : undefined }}
          >
            <StagePreview
              embedded
              entry={activeSlideEntry}
              liveProps={activeSlideProps}
              allPropsBySlideId={propsBySlideId}
              onSelectSlideId={(nextId) => setSlideId(nextId)}
              transition={transition}
              onTransitionChange={setTransition}
              inspectorOpen={inspectorOpen}
              onToggleInspector={() => setInspectorOpen((prev) => !prev)}
            />
          </div>
        </StudioTemplateWorkbench>
      )}

      {pillar === 'components' && (
        <StudioComponentWorkbench
          items={wbItems}
          activeItemId={activeWbItem?.id ?? ''}
          onSelectItem={(id) => {
            setWbSelectedId(id);
            setWbJsonOverride(null);
          }}
          viewMode={wbViewMode}
          onViewModeChange={setWbViewMode}
          filterBar={
            componentSlot === 'domains' ? (
              <StudioFilterRibbon
                chips={[
                  { id: 'all', label: 'Tất cả', count: DOMAIN_CATALOG_METADATA.length },
                  { id: 'math', label: 'Toán', count: 12 },
                  { id: 'charts', label: 'Thống kê', count: 13 },
                  { id: 'physics', label: 'Vật lý', count: 10 },
                  { id: 'chemistry', label: 'Hóa học', count: 10 },
                  { id: 'code', label: 'Mã nguồn', count: 3 },
                ]}
                activeChipId={wbDomainFilter}
                onSelectChip={(id) => setWbDomainFilter(id as DomainSubjectFilter | 'diagrams')}
                packageOptions={[
                  { id: 'all', label: 'Mọi gói js-compute' },
                  ...COMPUTE_VISUAL_CONTRACT.computePackages.map((pkg) => ({ id: pkg, label: pkg })),
                ]}
                activePackageId={wbComputeFilter}
                onSelectPackage={(pkg) => setWbComputeFilter(pkg)}
                viewMode={wbViewMode}
                onViewModeChange={setWbViewMode}
                rightExtra={
                  <input
                    type="search"
                    value={wbQuery}
                    onChange={(e) => setWbQuery(e.target.value)}
                    placeholder="Tìm tên Slide*..."
                    className="px-2.5 py-1 rounded border border-zinc-200 text-xs bg-white"
                  />
                }
              />
            ) : componentSlot === 'primitives' ? (
              (() => {
                const counts = new Map<string, number>();
                for (const p of PRIMITIVE_REGISTRY) {
                  counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
                }
                const chips = [
                  { id: 'all', label: 'Tất cả', count: PRIMITIVE_REGISTRY.length },
                  ...Array.from(counts.entries()).map(([cat, count]) => ({
                    id: cat,
                    label: cat.charAt(0).toUpperCase() + cat.slice(1),
                    count,
                  })),
                ];
                return (
                  <StudioFilterRibbon
                    chips={chips}
                    activeChipId={wbPrimitiveFilter}
                    onSelectChip={setWbPrimitiveFilter}
                    viewMode={wbViewMode}
                    onViewModeChange={setWbViewMode}
                    rightExtra={
                      <input
                        type="search"
                        value={wbQuery}
                        onChange={(e) => setWbQuery(e.target.value)}
                        placeholder="Tìm tên Primitive..."
                        className="px-2.5 py-1 rounded border border-zinc-200 text-xs bg-white"
                      />
                    }
                  />
                );
              })()
            ) : undefined
          }
          mediaControls={
            componentSlot === 'domains' ? (
              <div className="flex items-center gap-2 text-xs shrink-0 whitespace-nowrap">
                <label className="flex items-center gap-1 cursor-pointer whitespace-nowrap">
                  <input
                    type="checkbox"
                    checked={wbAnimateOnStep}
                    onChange={(e) => setWbAnimateOnStep(e.target.checked)}
                  />
                  <span>Step</span>
                </label>
                {wbAnimateOnStep ? (
                  <label className="flex items-center gap-1">
                    <span>Step:</span>
                    <input
                      type="number"
                      min={1}
                      max={6}
                      value={wbStep}
                      onChange={(e) => setWbStep(Math.max(1, Number(e.target.value) || 1))}
                      className="w-12 px-1.5 py-0.5 rounded border border-zinc-200"
                    />
                  </label>
                ) : null}
              </div>
            ) : undefined
          }
          onCopySnippet={() => {
            if (typeof navigator !== 'undefined' && navigator.clipboard) {
              void navigator.clipboard.writeText(activeWbCode);
            }
            setWbCopied(true);
            setTimeout(() => setWbCopied(false), 1400);
          }}
          copied={wbCopied}
          inspectorOpen={inspectorOpen}
          onToggleInspector={() => setInspectorOpen((v) => !v)}
          renderStage={(wbItem) => {
            if (componentSlot === 'domains') {
              const dom = DOMAIN_CATALOG_METADATA.find((d) => d.id === wbItem.id);
              if (dom) {
                return (
                  <SlideThemeProvider theme={activeThemeId}>
                    <div className="flex justify-center p-4">
                      <SlideCoreRendererShell
                        component={dom.id}
                        data={wbLiveDomainProps}
                        theme={activeThemeId}
                        animateOnStep={wbAnimateOnStep}
                        step={wbStep}
                      />
                    </div>
                  </SlideThemeProvider>
                );
              }
              return (
                <SlideThemeProvider theme={activeThemeId}>
                  <div className="flex justify-center p-4">{renderDiagramPreview(wbItem.id)}</div>
                </SlideThemeProvider>
              );
            }
            if (componentSlot === 'primitives') {
              const prim = PRIMITIVE_REGISTRY.find((p) => p.id === wbItem.id);
              if (prim) {
                return (
                  <SlideThemeProvider theme={activeThemeId}>
                    <div className="p-4">
                      <PrimitiveRenderer
                        entry={prim}
                        surface={
                          activeThemeId === 'modern'
                            ? 'kinetic'
                            : activeThemeId === 'chalkboard' || activeThemeId === 'blueprint'
                              ? 'blueprint'
                              : 'editorial'
                        }
                        datasetPreset="ml-eval"
                        propOverrides={{}}
                        stepSync={false}
                        printMode={false}
                      />
                    </div>
                  </SlideThemeProvider>
                );
              }
            }
            if (componentSlot === 'layouts') {
              const slotBox = (label: string, sub: string, accent = false) => (
                <div
                  className={`rounded-lg border-2 border-dashed p-5 flex flex-col items-center justify-center text-center min-h-[140px] ${
                    accent
                      ? 'border-blue-400 bg-blue-50/70 text-blue-900'
                      : 'border-zinc-300 bg-zinc-50 text-zinc-700'
                  }`}
                >
                  <div className="font-mono text-xs font-bold">{label}</div>
                  <div className="text-xs opacity-75 mt-1">{sub}</div>
                </div>
              );
              return (
                <SlideThemeProvider theme={activeThemeId}>
                  <div className="p-4 max-w-4xl mx-auto">
                    {wbItem.id === 'SplitSlideLayout' ? (
                      <SplitSlideLayout
                        ratio="60-40"
                        gap={16}
                        left={slotBox('left (60%)', 'Hình minh họa / Biểu đồ / Code', true)}
                        right={slotBox('right (40%)', 'Nội dung thuyết trình / Giải thích')}
                      />
                    ) : wbItem.id === 'GridSlideLayout' ? (
                      <GridSlideLayout columns={3} gap={14}>
                        {slotBox('Ô 1', 'Khái niệm chính', true)}
                        {slotBox('Ô 2', 'Công thức / Dẫn chứng')}
                        {slotBox('Ô 3', 'Ứng dụng thực tế')}
                        {slotBox('Ô 4', 'Lưu ý quan trọng')}
                        {slotBox('Ô 5', 'Ví dụ minh họa')}
                        {slotBox('Ô 6', 'Tổng kết')}
                      </GridSlideLayout>
                    ) : wbItem.id === 'FocusSlideLayout' ? (
                      <FocusSlideLayout
                        ratio="70-30"
                        gap={16}
                        primary={slotBox('primary (70%)', 'Nội dung trọng tâm / Định lý / Biểu đồ lớn', true)}
                        secondary={slotBox('secondary (30%)', 'Ghi chú lề (Marginalia)')}
                      />
                    ) : wbItem.id === 'ComparisonSlideLayout' ? (
                      <ComparisonSlideLayout
                        gap={16}
                        columns={[
                          { key: 'a', title: 'Phương án A', content: slotBox('Cột A', 'Ưu điểm / Giả thiết A', true) },
                          { key: 'b', title: 'Phương án B', content: slotBox('Cột B', 'Ưu điểm / Giả thiết B') },
                        ]}
                      />
                    ) : (
                      <SlideLayoutShell
                        padding={24}
                        gap={14}
                        className="rounded-xl border-2 border-dashed border-zinc-300 bg-zinc-50/60"
                        kicker={<span className="font-mono text-[11px] uppercase tracking-wider text-blue-600">kicker · Chương 01</span>}
                        title={<span className="text-lg font-bold text-zinc-900">title · Tiêu đề Slide chuẩn 16:9</span>}
                        subtitle={<span className="text-xs text-zinc-500">subtitle · Vỏ khung chuẩn dùng chung cho 28 Slide*Template</span>}
                        footer={<div className="border-t border-dashed border-zinc-300 pt-2 text-[11px] font-mono text-zinc-500">footer · Nguồn / Số trang / Tiến trình</div>}
                      >
                        {slotBox('children', 'Nội dung chính của Slide (Split / Grid / Focus / Domain)', true)}
                      </SlideLayoutShell>
                    )}
                  </div>
                </SlideThemeProvider>
              );
            }
            if (componentSlot === 'compute') {
              const sampleStyle =
                activeThemeId === 'blueprint'
                  ? 'blueprint-studio'
                  : activeThemeId === 'modern' || activeThemeId === 'chalkboard'
                    ? 'obsidian-kinetic'
                    : 'academic-editorial';
              return (
                <SlideThemeProvider theme={activeThemeId}>
                  <div className="p-4 max-w-3xl mx-auto">
                    {wbItem.id === 'FastSceneView' ? (
                      <FastSceneView
                        style={sampleStyle}
                        ariaLabel="Minh họa FastSceneView"
                        svg={`<svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sample SceneIR">
                          <rect x="0" y="0" width="640" height="280" rx="12" fill="none" />
                          <g stroke="currentColor" stroke-opacity="0.12" stroke-width="1">
                            <line x1="60" y1="60" x2="600" y2="60" /><line x1="60" y1="120" x2="600" y2="120" />
                            <line x1="60" y1="180" x2="600" y2="180" /><line x1="60" y1="240" x2="600" y2="240" />
                            <line x1="160" y1="30" x2="160" y2="250" /><line x1="280" y1="30" x2="280" y2="250" />
                            <line x1="400" y1="30" x2="400" y2="250" /><line x1="520" y1="30" x2="520" y2="250" />
                          </g>
                          <line x1="60" y1="200" x2="600" y2="200" stroke="#64748b" stroke-width="1.5" />
                          <line x1="280" y1="30" x2="280" y2="250" stroke="#64748b" stroke-width="1.5" />
                          <path d="M 80 230 Q 180 60 280 140 T 480 60 T 590 120" fill="none" stroke="#2563eb" stroke-width="3" />
                          <circle cx="280" cy="140" r="5" fill="#dc2626" />
                          <circle cx="480" cy="60" r="5" fill="#059669" />
                          <text x="80" y="34" fill="#334155" font-family="ui-monospace, monospace" font-size="13" font-weight="600">SceneIR · f(x) = x³ − 3x (fastcalc → UnifiedSceneView)</text>
                          <text x="488" y="54" fill="#059669" font-family="ui-sans-serif, sans-serif" font-size="12" font-weight="600">Cực trị</text>
                        </svg>`}
                      />
                    ) : (
                      <FastTableView
                        style={sampleStyle}
                        data={{
                          headers: ['Chỉ số', 'Trung bình', 'Độ lệch chuẩn', 'Ghi chú'],
                          alignments: ['left', 'right', 'right', 'left'],
                          rows: [
                            ['X (Điểm Toán)', '7.45', '1.12', 'Phân phối gần chuẩn'],
                            ['Y (Điểm Lý)', '7.10', '1.35', 'Độ phân tán cao hơn'],
                            ['Z (Điểm Hóa)', '7.62', '0.98', 'Tập trung quanh trung vị'],
                          ],
                          caption: 'Bảng thống kê mẫu từ faststats → FastTableView',
                        }}
                      />
                    )}
                  </div>
                </SlideThemeProvider>
              );
            }
            return (
              <div className="p-4 space-y-2">
                <div className="font-mono text-sm font-bold text-blue-600">{wbItem.name}</div>
                <p className="text-sm text-zinc-600">{wbItem.description}</p>
              </div>
            );
          }}
        />
      )}

      {pillar === 'lab' && (
        <>
          {labId === 'transitions' && <TransitionGalleryStudio />}
          {labId === 'animations' && <AnimationGalleryStudio />}
          {labId === 'mdx-compiler' && <MdxCompilerLab initialSource={compilerInitialMdx} />}
        </>
      )}
    </StudioShellLayout>
  );
}
