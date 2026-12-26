import { useEffect, useMemo, useState } from "react";
import { DOMAIN_CATALOG_METADATA, type DomainCatalogItem } from "@webdocs/domain-visuals/catalog";
import { useStudioShellDark } from "@webdocs/studio-shell";
import type {
  ComponentSlotId,
  StudioInspectorTab,
  StudioPillarId,
  StudioViewMode,
  StudioWorkbenchItem,
} from "@webdocs/studio-shell";
import type { CanonicalThemeId } from "../../lib/book/themes/book-theme";
import { filterDomains, type SubjectFilterId } from "../catalog/domains";
import { LAYOUT_CATALOG } from "../catalog/layouts";
import { PRIMITIVE_CATALOG } from "../catalog/primitives";
import { TEMPLATE_CATALOG } from "../catalog/templates";
import { buildWorkbenchItems } from "../catalog/workbench-items";
import { useDesignChoice, useThemeChoice } from "../components/theme-choice";
import type { ViewportPreset } from "../lib/viewport";
import { initialPillar, navigateHash, parseHashRoute, type RouteState } from "./studio-route";
import { useLibrary } from "./use-library";

export type LabId = "page-flow" | "reader-a4" | "toc-compiler";

/** Toàn bộ trạng thái của ứng dụng. Giữ ở khung ngoài để lựa chọn còn nguyên khi chuyển màn hình. */
export function useStudioState() {
  const [route, setRoute] = useState<RouteState>(() => parseHashRoute());
  const [pillar, setPillar] = useState<StudioPillarId>(initialPillar);
  const [componentSlot, setComponentSlot] = useState<ComponentSlotId>("domains");
  const [labId, setLabId] = useState<LabId>("reader-a4");

  const [paperTheme, setPaperTheme] = useThemeChoice();
  const [designChoice, setDesignChoice] = useDesignChoice("editorial");
  const [shellDark, toggleShellDark] = useStudioShellDark();
  const [devMode, setDevMode] = useState(false);
  const [viewport, setViewport] = useState<ViewportPreset>("web");
  const [inspectorOpen, setInspectorOpen] = useState(false);
  const [inspectorTab, setInspectorTab] = useState<StudioInspectorTab>("usage");
  const [viewMode, setViewMode] = useState<StudioViewMode>("grid");
  const [wbCopied, setWbCopied] = useState(false);
  const [domainJsonOverride, setDomainJsonOverride] = useState<string | null>(null);
  const [selectedPrimId, setSelectedPrimId] = useState<string>(PRIMITIVE_CATALOG[0].id);
  const [selectedSpecId, setSelectedSpecId] = useState<string>(LAYOUT_CATALOG[0].id);

  const [selectedPurpose, setSelectedPurpose] = useState<string>(TEMPLATE_CATALOG[0].purpose);
  /** Xem một mẫu như hai studio kia, hoặc xếp cả 28 mẫu trên một trang. */
  const [templateLayout, setTemplateLayout] = useState<"stage" | "all">("stage");
  /** Tăng mỗi lần người dùng chọn mẫu, để chọn lại đúng mẫu đang chọn vẫn cuộn tới nó. */
  const [templateFocus, setTemplateFocus] = useState(0);

  const [subjectFilter, setSubjectFilter] = useState<SubjectFilterId>("all");
  const [computePkg, setComputePkg] = useState<string>("all");
  const [domainQuery, setDomainQuery] = useState<string>("");
  const [primFilter, setPrimFilter] = useState<string>("all");
  const [primQuery, setPrimQuery] = useState<string>("");
  const [selectedDomainId, setSelectedDomainId] = useState<string>(DOMAIN_CATALOG_METADATA[0].id);

  useEffect(() => {
    const onHash = () => {
      const next = parseHashRoute();
      setRoute(next);
      if (next.kind === "templates") setPillar("templates");
      else if (next.kind === "catalog") setPillar("components");
      else if (next.kind === "book" || next.kind === "lesson") setPillar("examples");
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const { entries, exampleCount, activeBook, activeLesson, lockedPage, error, loading } = useLibrary(route);

  const resolvedCanonicalTheme: CanonicalThemeId =
    designChoice === "book" ? "editorial" : designChoice;

  const filteredDomains = useMemo(
    () => filterDomains(subjectFilter, computePkg, domainQuery),
    [subjectFilter, computePkg, domainQuery],
  );

  const activeDomainItem: DomainCatalogItem = useMemo(
    () => filteredDomains.find((i) => i.id === selectedDomainId) ?? filteredDomains[0] ?? DOMAIN_CATALOG_METADATA[0],
    [filteredDomains, selectedDomainId],
  );

  const liveDomainProps = useMemo(() => {
    if (!domainJsonOverride) return activeDomainItem.defaultProps;
    try {
      const parsed = JSON.parse(domainJsonOverride);
      return parsed && typeof parsed === "object" && !Array.isArray(parsed)
        ? { ...activeDomainItem.defaultProps, ...parsed }
        : activeDomainItem.defaultProps;
    } catch {
      return activeDomainItem.defaultProps;
    }
  }, [activeDomainItem, domainJsonOverride]);

  const wbItems: StudioWorkbenchItem[] = useMemo(
    () => buildWorkbenchItems({ componentSlot, filteredDomains, primFilter, primQuery }),
    [componentSlot, filteredDomains, primFilter, primQuery],
  );

  const activeWbId =
    componentSlot === "domains"
      ? activeDomainItem.id
      : componentSlot === "primitives"
        ? selectedPrimId
        : wbItems.find((i) => i.id === selectedSpecId)?.id ?? wbItems[0]?.id ?? "";

  const handleSelectPillar = (next: StudioPillarId) => {
    setPillar(next);
    if (next === "templates") navigateHash("#/templates");
    else if (next === "components") navigateHash("#/catalog");
    else if (next === "examples" && (route.kind === "templates" || route.kind === "catalog")) navigateHash("#/");
  };

  const openTemplate = (purpose: string) => {
    setSelectedPurpose(purpose);
    setTemplateFocus((n) => n + 1);
    setPillar("templates");
    navigateHash("#/templates");
  };

  const openExamples = () => {
    setPillar("examples");
    navigateHash("#/");
  };

  const openSlot = (slot: ComponentSlotId) => {
    setPillar("components");
    setComponentSlot(slot);
    setViewMode("grid");
    navigateHash("#/catalog");
  };

  return {
    route,
    pillar,
    setPillar,
    entries,
    exampleCount,
    activeBook,
    activeLesson,
    lockedPage,
    error,
    loading,
    componentSlot,
    setComponentSlot,
    labId,
    setLabId,
    paperTheme,
    setPaperTheme,
    designChoice,
    setDesignChoice,
    shellDark,
    toggleShellDark,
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
    wbCopied,
    setWbCopied,
    domainJsonOverride,
    setDomainJsonOverride,
    selectedPrimId,
    setSelectedPrimId,
    selectedSpecId,
    setSelectedSpecId,
    selectedPurpose,
    setSelectedPurpose,
    templateLayout,
    setTemplateLayout,
    templateFocus,
    openTemplate,
    openExamples,
    openSlot,
    subjectFilter,
    setSubjectFilter,
    computePkg,
    setComputePkg,
    domainQuery,
    setDomainQuery,
    primFilter,
    setPrimFilter,
    primQuery,
    setPrimQuery,
    selectedDomainId,
    setSelectedDomainId,
    resolvedCanonicalTheme,
    activeDomainItem,
    liveDomainProps,
    wbItems,
    activeWbId,
    handleSelectPillar,
  };
}

export type StudioState = ReturnType<typeof useStudioState>;
