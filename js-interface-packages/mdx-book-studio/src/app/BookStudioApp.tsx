import "@webdocs/studio-shell/styles.css";
import { DOMAIN_CATALOG_METADATA } from "@webdocs/domain-visuals/catalog";
import { StudioFilterRibbon, StudioShellLayout } from "@webdocs/studio-shell";
import { COMPUTE_CATALOG } from "./catalog/compute";
import { CORE_CATALOG } from "./catalog/core";
import { LAYOUT_CATALOG } from "./catalog/layouts";
import { PRIMITIVE_CATALOG } from "./catalog/primitives";
import { TEMPLATE_CATALOG, TEMPLATE_TREE_GROUPS } from "./catalog/templates";
import { DomainPropsPanel } from "./components/DomainPropsPanel";
import { ViewportControls } from "./components/ViewportControls";
import { buildDomainFigureMdxSnippet } from "./lib/domain-snippet";
import { StudioScreen } from "./screens/StudioScreen";
import { useStudioBreadcrumb } from "./state/studio-breadcrumb";
import { navigateHash } from "./state/studio-route";
import { useStudioSearchItems } from "./state/studio-search";
import { useStudioState, type LabId } from "./state/use-studio-state";

/** Khung ứng dụng: thanh bên, thanh trên, Inspector. Nội dung từng màn hình nằm ở screens/. */
export function BookStudioApp() {
  const studio = useStudioState();
  const {
    pillar,
    setPillar,
    entries,
    componentSlot,
    setComponentSlot,
    labId,
    setLabId,
    designChoice,
    setDesignChoice,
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
    setViewMode,
    domainJsonOverride,
    setDomainJsonOverride,
    selectedPurpose,
    setSelectedPurpose,
    selectedTplStyleId,
    setSelectedTplStyleId,
    activeDomainItem,
    activeWbId,
    handleSelectPillar,
  } = studio;
  const breadcrumb = useStudioBreadcrumb(studio);
  const searchItems = useStudioSearchItems(studio);

  return (
    <StudioShellLayout
      activeStudio="mdxbook"
      activePillar={pillar}
      onSelectPillar={handleSelectPillar}
      examplesCount={entries.length || 7}
      templatesCount={TEMPLATE_CATALOG.length}
      templateGroups={TEMPLATE_TREE_GROUPS}
      activeTemplateId={selectedTplStyleId}
      onSelectTemplate={(tplId, thId) => {
        const [purpose] = tplId.split(":");
        setSelectedPurpose(purpose);
        setSelectedTplStyleId(tplId);
        if (thId === "editorial" || thId === "modern" || thId === "blueprint" || thId === "chalkboard") {
          setDesignChoice(thId);
        }
        navigateHash("#/templates");
      }}
      componentSlots={[
        { id: "domains", label: "Domains (Chuyên ngành)", count: DOMAIN_CATALOG_METADATA.length },
        { id: "primitives", label: "Primitives (Nguyên tử)", count: PRIMITIVE_CATALOG.length },
        { id: "layouts", label: "Layouts (Khung bố cục)", count: LAYOUT_CATALOG.length },
        { id: "compute", label: "Compute (js-compute)", count: COMPUTE_CATALOG.length },
        { id: "core", label: "Core (Dev Runtime)", count: CORE_CATALOG.length },
      ]}
      activeComponentSlot={componentSlot}
      onSelectComponentSlot={(slot) => {
        setComponentSlot(slot);
        setViewMode("grid");
        navigateHash("#/catalog");
      }}
      labItems={[
        { id: "page-flow", label: "Page Turn & Flow Lab" },
        { id: "reader-a4", label: "Reader & Print A4 Lab" },
        { id: "toc-compiler", label: "MDX-Book Compiler" },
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
      onSelectTheme={(th) => {
        setDesignChoice(th);
        if (th !== "book") {
          setSelectedTplStyleId(`${selectedPurpose}:${th}`);
        }
      }}
      breadcrumb={breadcrumb}
      viewportControls={<ViewportControls viewport={viewport} onChoose={setViewport} />}
      filterRibbon={
        pillar === "templates" && viewMode === "grid" ? (
          <StudioFilterRibbon
            chips={[
              { id: "stage", label: "Xem theo mục chọn" },
              { id: "grid", label: `Hiện cả ${TEMPLATE_CATALOG.length} templates` },
            ]}
            activeChipId="grid"
            onSelectChip={(id) => setViewMode(id === "stage" ? "stage" : "grid")}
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
          componentSlot === "domains"
            ? `Snippet MDX cho Book${activeDomainItem.baseName}`
            : `Sử dụng ${activeWbId}`,
        codeText:
          componentSlot === "domains"
            ? buildDomainFigureMdxSnippet(activeDomainItem)
            : `<${activeWbId} />`,
        schemaRows:
          componentSlot === "domains"
            ? activeDomainItem.props.map((p) => ({
                name: p.name,
                type: p.type,
                required: p.required,
                description: p.description,
              }))
            : undefined,
        propsPanel:
          componentSlot === "domains" ? (
            <DomainPropsPanel
              item={activeDomainItem}
              jsonOverride={domainJsonOverride}
              onChangeJson={setDomainJsonOverride}
            />
          ) : (
            <div style={{ fontSize: 12.5, color: "var(--ws-ink-3)" }}>
              Đang xem: <strong>{activeWbId}</strong>
            </div>
          ),
      }}
      searchItems={searchItems}
      statusLeft={`MDX-Book Studio · ${entries.length || 7} sách mẫu · Giao diện: ${designChoice} · Khung: ${viewport}`}
    >
      <StudioScreen studio={studio} />
    </StudioShellLayout>
  );
}
