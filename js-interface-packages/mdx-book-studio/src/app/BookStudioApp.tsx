import "@webdocs/studio-shell/styles.css";
import { DOMAIN_CATALOG_METADATA } from "@webdocs/domain-visuals/catalog";
import { StudioFilterRibbon, StudioShellLayout, StudioViewportControls } from "@webdocs/studio-shell";
import { COMPUTE_CATALOG } from "./catalog/compute";
import { CORE_CATALOG } from "./catalog/core";
import { LAYOUT_CATALOG } from "./catalog/layouts";
import { PRIMITIVE_CATALOG } from "./catalog/primitives";
import { TEMPLATE_CATALOG, TEMPLATE_TREE_GROUPS, templateComponentName } from "./catalog/templates";
import { DomainPropsPanel } from "./components/DomainPropsPanel";
import { buildDomainFigureMdxSnippet } from "./lib/domain-snippet";
import { StudioScreen } from "./screens/StudioScreen";
import { useStudioSearchItems } from "./state/studio-search";
import { useStudioState, type LabId } from "./state/use-studio-state";

/** Khung ứng dụng: thanh bên, thanh trên, Inspector. Nội dung từng màn hình nằm ở screens/. */
export function BookStudioApp() {
  const studio = useStudioState();
  const {
    route,
    pillar,
    setPillar,
    entries,
    exampleCount,
    activeBook,
    activeLesson,
    componentSlot,
    labId,
    setLabId,
    designChoice,
    setDesignChoice,
    resolvedCanonicalTheme,
    shellDark,
    setShellDark,
    devMode,
    setDevMode,
    viewport,
    setViewport,
    inspectorOpen,
    setInspectorOpen,
    inspectorTab,
    setInspectorTab,
    viewMode,
    templateLayout,
    setTemplateLayout,
    domainJsonOverride,
    setDomainJsonOverride,
    selectedPurpose,
    activeDomainItem,
    activeWbId,
    wbItems,
    openSlot,
    openTemplate,
    handleSelectPillar,
  } = studio;
  const searchItems = useStudioSearchItems(studio);

  const itemTitle =
    pillar === "examples" && route.kind === "book"
      ? (activeBook?.title ?? route.book)
      : pillar === "examples" && route.kind === "lesson"
        ? (activeLesson?.title ?? route.lesson)
        : pillar === "components" && viewMode === "stage"
          ? wbItems.find((item) => item.id === activeWbId)?.title
          : undefined;

  const domainOpen = pillar === "components" && componentSlot === "domains";
  const templateTag = templateComponentName(selectedPurpose);

  return (
    <StudioShellLayout
      activeStudio="mdxbook"
      activePillar={pillar}
      onSelectPillar={handleSelectPillar}
      examplesCount={exampleCount}
      templatesCount={TEMPLATE_CATALOG.length}
      templateGroups={TEMPLATE_TREE_GROUPS}
      activeTemplateId={`${selectedPurpose}:${resolvedCanonicalTheme}`}
      onSelectTemplate={(templateId) => openTemplate(templateId.split(":")[0])}
      componentSlots={[
        { id: "domains", count: DOMAIN_CATALOG_METADATA.length },
        { id: "primitives", count: PRIMITIVE_CATALOG.length },
        { id: "layouts", count: LAYOUT_CATALOG.length },
        { id: "compute", count: COMPUTE_CATALOG.length },
        { id: "core", count: CORE_CATALOG.length },
      ]}
      activeComponentSlot={componentSlot}
      onSelectComponentSlot={openSlot}
      labItems={[
        { id: "page-flow", label: "Lật trang" },
        { id: "reader-a4", label: "Đọc và in A4" },
        { id: "toc-compiler", label: "Biên dịch MDX" },
      ]}
      activeLabId={labId}
      onSelectLab={(id) => {
        setPillar("lab");
        setLabId(id as LabId);
      }}
      devMode={devMode}
      onToggleDevMode={setDevMode}
      shellDark={shellDark}
      onToggleShellDark={() => setShellDark((v) => !v)}
      activeThemeId={designChoice}
      onSelectTheme={setDesignChoice}
      itemTitle={itemTitle}
      viewportControls={<StudioViewportControls studio="mdxbook" activeId={viewport} onSelect={setViewport} />}
      filterRibbon={
        pillar === "templates" && templateLayout === "all" ? (
          <StudioFilterRibbon
            chips={[
              { id: "stage", label: "Xem một mẫu" },
              { id: "all", label: "Tất cả mẫu", count: TEMPLATE_CATALOG.length },
            ]}
            activeChipId="all"
            onSelectChip={(id) => setTemplateLayout(id === "stage" ? "stage" : "all")}
          />
        ) : null
      }
      inspectorOpen={inspectorOpen}
      onToggleInspector={() => setInspectorOpen((v) => !v)}
      inspectorProps={{
        open: (pillar === "templates" || pillar === "components") && inspectorOpen,
        activeTab: inspectorTab,
        onTabChange: setInspectorTab,
        codeTitle:
          pillar === "templates"
            ? `Template ${templateTag}`
            : domainOpen
              ? `Snippet MDX cho Book${activeDomainItem.baseName}`
              : `Sử dụng ${activeWbId}`,
        codeText:
          pillar === "templates"
            ? `<${templateTag} />`
            : domainOpen
              ? buildDomainFigureMdxSnippet(activeDomainItem)
              : `<${activeWbId} />`,
        schemaRows: domainOpen
          ? activeDomainItem.props.map((p) => ({
              name: p.name,
              type: p.type,
              required: p.required,
              description: p.description,
            }))
          : undefined,
        propsPanel: domainOpen ? (
          <DomainPropsPanel item={activeDomainItem} jsonOverride={domainJsonOverride} onChangeJson={setDomainJsonOverride} />
        ) : undefined,
      }}
      searchItems={searchItems}
    >
      <StudioScreen studio={studio} />
    </StudioShellLayout>
  );
}
