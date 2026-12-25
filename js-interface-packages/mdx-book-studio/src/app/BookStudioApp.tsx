import "@webdocs/studio-shell/styles.css";
import { useEffect, useMemo, useState, type ReactElement } from "react";
import { PageTurnFlowLab } from "./lab/PageTurnFlowLab";
import { ReaderPrintA4Lab } from "./lab/ReaderPrintA4Lab";
import { BookTocCompilerLab } from "./lab/BookTocCompilerLab";
import { DOMAIN_CATALOG_METADATA, type DomainCatalogItem } from "@webdocs/domain-visuals/catalog";
import { CANONICAL_TEMPLATE_GROUP_TAGS } from "@webdocs/domain-visuals/templates";
import type { CoreRendererDomain } from "@webdocs/domain-visuals/renderers";
import { COMPUTE_VISUAL_CONTRACT } from "@webdocs/domain-visuals/schemas";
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
} from "@webdocs/studio-shell";
import type { BookDocument, LessonDocument } from "../schema/document";
import { BookPage } from "../lib/book/stage/shell/book-page";
import { BookToc } from "../lib/book/stage/shell/book-toc";
import { BookLessonNav } from "../lib/book/stage/view/book-lesson-nav";
import { BookLessonView } from "../lib/book/stage/view/book-lesson-view";
import { BookPreviewProvider, type PreviewLoader } from "../lib/book/navigation/overlays/book-preview";
import { BookReaderOptions } from "../lib/book/navigation/controls/book-reader-options";
import { resolveBookTheme } from "../lib/book/themes/book-theme";
import { BookReaderToolbar } from "../lib/book/navigation/controls/book-reader-toolbar";
import { ProgressProvider } from "../lib/core/progress/progress-context";
import { BookLessonDone } from "../lib/book/navigation/progress/book-progress-widgets";
import { browserProgressStore } from "../lib/core/progress/progress-store";
import { BOOK_TEMPLATE_REGISTRY } from "../lib/book/templates/registry";
import { BookThemeProvider, type CanonicalThemeId } from "../lib/book/themes/book-theme";
import { BookStyleProvider } from "../lib/core/runtime/book-style-context";
import {
  BookAnnotatedEquation,
  BookBeforeAfterCompare,
  BookCallout,
  BookConnectorAnnotation,
  BookCoreRendererShell,
  BookCycleRadialDiagram,
  BookEquationDerivation,
  BookFootnoteBar,
  BookHierarchyTreeGraph,
  BookMatrixQuadrant2x2,
  BookProcessChevronFlow,
  BookQuotePullBlock,
  BookRichMathText,
  BookScientificNumber,
  BookSectionHeader,
  BookSectionShell,
  BookSurfaceCard,
  BookTimelineRail,
  BookTopicPillBar,
  BookVennOverlapDiagram,
  ComparisonBlockLayout,
  FastSceneView,
  FastTableView,
  FocusBlockLayout,
  GridBlockLayout,
  SplitBlockLayout,
} from "../lib/index";
import { CodeView } from "../lib/primitives/code/code-view";
import { VideoPlayer } from "../lib/primitives/media/video-player";
import { buildDomainFigureMdxSnippet } from "./components/book-component-showcase";
import { DesignButtons, ThemeButtons, TrialArea, useDesignChoice, useThemeChoice } from "./components/theme-choice";

interface LibrarySummaryItem {
  folder: string;
  ok: boolean;
  book?: BookDocument;
  warnings?: string[];
  problem?: { message: string; file?: string };
}

type RouteState =
  | { kind: "home" }
  | { kind: "templates" }
  | { kind: "catalog" }
  | { kind: "book"; book: string }
  | { kind: "lesson"; book: string; lesson: string };

type ViewportPreset = "web" | "tablet" | "mobile" | "a4";

const VIEWPORT_WIDTHS: Record<ViewportPreset, string> = {
  web: "100%",
  tablet: "768px",
  mobile: "390px",
  a4: "794px",
};

const SUBJECT_CHIPS: ReadonlyArray<{ readonly id: "all" | CoreRendererDomain; readonly label: string; readonly count: number }> = [
  { id: "all", label: "Tất cả", count: DOMAIN_CATALOG_METADATA.length },
  { id: "math", label: "Toán", count: DOMAIN_CATALOG_METADATA.filter((d) => d.domain === "math").length },
  { id: "charts", label: "Thống kê", count: DOMAIN_CATALOG_METADATA.filter((d) => d.domain === "charts").length },
  { id: "physics", label: "Vật lý", count: DOMAIN_CATALOG_METADATA.filter((d) => d.domain === "physics").length },
  { id: "chemistry", label: "Hóa học", count: DOMAIN_CATALOG_METADATA.filter((d) => d.domain === "chemistry").length },
  { id: "code", label: "Mã nguồn", count: DOMAIN_CATALOG_METADATA.filter((d) => d.domain === "code").length },
];

const PRIMITIVE_ITEMS: ReadonlyArray<{
  readonly id: string;
  readonly category: string;
  readonly titleVi: string;
  readonly descriptionVi: string;
  readonly render: () => ReactElement;
}> = [
  { id: "BookRichMathText", category: "Typography", titleVi: "Văn bản Toán học kết hợp", descriptionVi: "Hiển thị đoạn văn xen kẽ công thức LaTeX inline/display, chữ đậm và ký hiệu khoa học.", render: () => <BookRichMathText content="Định lý **Pythagore**: $a^2 + b^2 = c^2$." /> },
  { id: "BookScientificNumber", category: "Typography", titleVi: "Số khoa học & Đơn vị", descriptionVi: "Định dạng số theo chuẩn khoa học (a × 10ⁿ), sai số ± và đơn vị SI gọn gàng.", render: () => <BookScientificNumber label="Số Avogadro" value="6.022" exponent={23} unit="mol⁻¹" /> },
  { id: "BookAnnotatedEquation", category: "Typography", titleVi: "Phương trình có chú thích", descriptionVi: "Trình bày công thức trọng tâm kèm danh sách chú giải từng ký hiệu đại lượng.", render: () => <BookAnnotatedEquation title="Hệ thức Einstein" latex="E = mc^2" annotations={[{ symbol: "E", meaning: "Năng lượng" }, { symbol: "m", meaning: "Khối lượng" }]} /> },
  { id: "BookEquationDerivation", category: "Typography", titleVi: "Chuỗi biến đổi công thức", descriptionVi: "Xếp dọc từng bước biến đổi toán học kèm lý do ngắn và làm nổi bật kết quả.", render: () => <BookEquationDerivation title="Giải phương trình" steps={[{ latex: "2x + 4 = 10", reason: "Đề bài" }, { latex: "x = 3", reason: "Kết quả", highlight: true }]} /> },
  { id: "BookSectionHeader", category: "Overlays", titleVi: "Tiêu đề mục sách", descriptionVi: "Cụm mở đầu chương/mục gồm số thứ tự, kicker, tiêu đề chính và phụ đề.", render: () => <BookSectionHeader stepBadge="01" kicker="Chương 1" title="Định luật bảo toàn" subtitle="Nền tảng cơ học cổ điển" /> },
  { id: "BookFootnoteBar", category: "Overlays", titleVi: "Thanh chú thích cuối mục", descriptionVi: "Ghi nguồn tham khảo, lưu ý biên tập hoặc chú thích chân trang dạng đánh số.", render: () => <BookFootnoteBar items={[{ marker: "1", text: "Nguồn: SGK Vật lý 10." }]} /> },
  { id: "BookQuotePullBlock", category: "Overlays", titleVi: "Trích dẫn nổi bật", descriptionVi: "Khối trích dẫn nhận định học thuật hoặc câu nói kinh điển kèm tên tác giả.", render: () => <BookQuotePullBlock quote="Toán học là ngôn ngữ của tự nhiên." author="Galileo Galilei" /> },
  { id: "BookTopicPillBar", category: "Overlays", titleVi: "Thanh nhãn chủ đề", descriptionVi: "Dải tag phân loại nhánh kiến thức, bài học hoặc từ khóa cần nhấn mạnh.", render: () => <BookTopicPillBar items={[{ label: "Giải tích", highlighted: true }, { label: "Hình học" }]} /> },
  { id: "BookBeforeAfterCompare", category: "Media", titleVi: "Đối chiếu Trước / Sau", descriptionVi: "So sánh trực quan trạng thái trước và sau khi biến đổi hoặc chuẩn hóa.", render: () => <BookBeforeAfterCompare before="Chưa chuẩn hóa" after="Đã chuẩn hóa NFC" caption="So sánh" /> },
  { id: "BookCallout", category: "Overlays", titleVi: "Hộp lưu ý / Định lý", descriptionVi: "Khung nhấn mạnh định lý, mẹo nhớ, cảnh báo lỗi sai thường gặp trong sách.", render: () => <BookCallout tone="important" title="Định lý">Mọi hàm khả vi đều liên tục.</BookCallout> },
  { id: "BookSurfaceCard", category: "Surfaces", titleVi: "Thẻ bề mặt sách", descriptionVi: "Khung thẻ chuẩn theo bảng màu giấy/chủ đề sách để bọc nội dung học thuật.", render: () => <BookSurfaceCard>Nội dung thẻ bề mặt sách.</BookSurfaceCard> },
  { id: "BookTimelineRail", category: "Diagrams", titleVi: "Trục thời gian", descriptionVi: "Sơ đồ các mốc sự kiện, lịch sử phát triển hoặc tiến trình theo thời gian.", render: () => <BookTimelineRail items={[{ time: "2024", title: "Mốc 1", highlighted: true }]} /> },
  { id: "BookProcessChevronFlow", category: "Diagrams", titleVi: "Sơ đồ quy trình bước", descriptionVi: "Chuỗi bước dạng mũi tên nối tiếp minh họa thuật toán hoặc quy trình thực hành.", render: () => <BookProcessChevronFlow steps={[{ label: "Bước 1", active: true }, { label: "Bước 2" }]} /> },
  { id: "BookCycleRadialDiagram", category: "Diagrams", titleVi: "Sơ đồ chu trình tròn", descriptionVi: "Trực quan hóa vòng lặp, chu trình phản ứng hoặc phản hồi khép kín.", render: () => <BookCycleRadialDiagram centerLabel="Chu trình" nodes={[{ label: "A" }, { label: "B" }]} /> },
  { id: "BookHierarchyTreeGraph", category: "Diagrams", titleVi: "Sơ đồ cây phân cấp", descriptionVi: "Biểu diễn cấu trúc thư mục, phân loại khái niệm hoặc cây quyết định.", render: () => <BookHierarchyTreeGraph root={{ id: "r", label: "Gốc", children: [{ id: "c1", label: "Nhánh 1" }] }} /> },
  { id: "BookMatrixQuadrant2x2", category: "Diagrams", titleVi: "Ma trận 4 góc phần tư", descriptionVi: "So sánh phân nhóm theo hai trục tiêu chí dạng bảng 2×2 có điểm nhấn.", render: () => <BookMatrixQuadrant2x2 quadrants={[{ title: "Q1", highlighted: true }, { title: "Q2" }, { title: "Q3" }, { title: "Q4" }]} /> },
  { id: "BookVennOverlapDiagram", category: "Diagrams", titleVi: "Biểu đồ Venn giao thoa", descriptionVi: "Minh họa quan hệ giao, hợp giữa hai tập hợp hoặc miền khái niệm.", render: () => <BookVennOverlapDiagram sets={[{ label: "Tập A" }, { label: "Tập B" }]} intersectionLabel="A ∩ B" /> },
  { id: "BookConnectorAnnotation", category: "Diagrams", titleVi: "Chú thích mũi tên nối", descriptionVi: "Đường nối SVG gắn nhãn trỏ tới điểm cực trị hoặc vị trí cần chú ý.", render: () => <BookConnectorAnnotation from={{ x: 40, y: 40 }} to={{ x: 200, y: 120 }} label="Điểm cực trị" /> },
  {
    id: "CodeView",
    category: "Code",
    titleVi: "Khối mã nguồn có tô màu cú pháp",
    descriptionVi: "Hiển thị đoạn mã trong sách theo từng dòng token hóa, hỗ trợ cuộn bàn phím.",
    render: () => (
      <CodeView
        node={{
          type: "code",
          language: "typescript",
          lines: [
            [
              { text: "export function " },
              { kind: "function", text: "derivative" },
              { text: "(x: number): number {" },
            ],
            [
              { text: "  return " },
              { kind: "number", text: "3" },
              { text: " * x * x - " },
              { kind: "number", text: "3" },
              { text: ";" },
            ],
            [{ text: "}" }],
          ],
        }}
      />
    ),
  },
  {
    id: "BookImage",
    category: "Media",
    titleVi: "Ảnh minh họa sách (Lazy & Alt)",
    descriptionVi: "Thẻ ảnh chuẩn sách có sẵn width/height chống giật layout và cảnh báo khi thiếu assetUrl.",
    render: () => (
      <div style={{ padding: 14, borderRadius: 10, border: "1px dashed var(--ws-border)", background: "var(--ws-bg-muted)" }}>
        <div className="ws-mono" style={{ fontSize: 12, fontWeight: 700, color: "var(--ws-brand)" }}>{"<BookImage />"}</div>
        <p style={{ margin: "6px 0 0", fontSize: 12.5, color: "var(--ws-ink-2)" }}>
          Ảnh minh họa kích thước gốc 800×450 (lazy loading, decoding=async, bắt buộc qua <code>assetUrl</code>).
        </p>
      </div>
    ),
  },
  {
    id: "AudioView",
    category: "Media",
    titleVi: "Trình phát âm thanh kèm bản ghi lời",
    descriptionVi: "Phát tệp âm thanh qua cổng đọc (preload=\"none\") kèm mục gập bản ghi lời (transcript).",
    render: () => (
      <div style={{ padding: 14, borderRadius: 10, border: "1px dashed var(--ws-border)", background: "var(--ws-bg-muted)" }}>
        <div className="ws-mono" style={{ fontSize: 12, fontWeight: 700, color: "var(--ws-brand)" }}>{"<AudioView />"}</div>
        <p style={{ margin: "6px 0 0", fontSize: 12.5, color: "var(--ws-ink-2)" }}>
          Hỗ trợ controls chuẩn trình duyệt, chỉ tải khi bấm phát, kèm <code>&lt;details&gt; Bản ghi lời</code>.
        </p>
      </div>
    ),
  },
  {
    id: "SimulationView",
    category: "Media",
    titleVi: "Khung mô phỏng tương tác cách ly",
    descriptionVi: "Nhúng mô phỏng HTML trong iframe sandbox=\"allow-scripts\" (không allow-same-origin) đảm bảo an toàn.",
    render: () => (
      <div style={{ padding: 14, borderRadius: 10, border: "1px dashed var(--ws-border)", background: "var(--ws-bg-muted)" }}>
        <div className="ws-mono" style={{ fontSize: 12, fontWeight: 700, color: "var(--ws-brand)" }}>{"<SimulationView />"}</div>
        <p style={{ margin: "6px 0 0", fontSize: 12.5, color: "var(--ws-ink-2)" }}>
          Iframe cách ly an toàn qua <code>sandbox=&quot;allow-scripts&quot;</code>, phục vụ bài thí nghiệm tương tác.
        </p>
      </div>
    ),
  },
  {
    id: "VideoPlayer",
    category: "Media",
    titleVi: "Khung video tải theo yêu cầu",
    descriptionVi: "Chỉ dựng iframe YouTube/Vimeo khi người đọc bấm \"Xem video\", giảm request thừa khi mở trang.",
    render: () => (
      <VideoPlayer
        embedUrl="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ"
        name="Bài giảng minh họa"
        summary={<span><strong>Video minh họa:</strong> Bấm để mở khung phát</span>}
      />
    ),
  },
  {
    id: "VideoView",
    category: "Media",
    titleVi: "Khối video nhúng kèm chú thích",
    descriptionVi: "Bọc VideoPlayer cùng mô tả, liên kết xem trên YouTube/Vimeo và chú thích figcaption.",
    render: () => (
      <div style={{ padding: 14, borderRadius: 10, border: "1px dashed var(--ws-border)", background: "var(--ws-bg-muted)" }}>
        <div className="ws-mono" style={{ fontSize: 12, fontWeight: 700, color: "var(--ws-brand)" }}>{"<VideoView />"}</div>
        <p style={{ margin: "6px 0 0", fontSize: 12.5, color: "var(--ws-ink-2)" }}>
          Tự dựng URL nhúng an toàn (youtube-nocookie / player.vimeo) và liên kết mở ngoài.
        </p>
      </div>
    ),
  },
];

const SYNCED_BOOK_PRIMITIVE_IDS = new Set([
  "BookCallout",
  "BookQuotePullBlock",
  "BookBeforeAfterCompare",
  "BookSurfaceCard",
]);

function getBookPrimitiveSyncTier(category: string, id: string): StudioSyncTier {
  if (category === "Diagrams" || category === "Typography" || SYNCED_BOOK_PRIMITIVE_IDS.has(id)) {
    return "synced-100";
  }
  return "studio-native";
}

const LAYOUT_SPECS: ReadonlyArray<{ readonly id: string; readonly titleVi: string; readonly desc: string }> = [
  { id: "SplitBlockLayout", titleVi: "Bố cục chia đôi 2 cột", desc: "Chia 2 cột cân đối (60/40, 70/30, golden) giữa hình minh họa và văn bản giải thích." },
  { id: "GridBlockLayout", titleVi: "Bố cục lưới đa ô", desc: "Lưới thẻ đa ô cho bảng tóm tắt, công thức hoặc so sánh song song." },
  { id: "FocusBlockLayout", titleVi: "Bố cục trọng tâm & lề ghi chú", desc: "Khung trọng tâm kèm ghi chú lề (marginalia) cho định lý quan trọng." },
  { id: "ComparisonBlockLayout", titleVi: "Bố cục so sánh đối chiếu", desc: "Đối chiếu 2–3 phương án hoặc trường hợp song song trên cùng hàng." },
  { id: "BookSectionShell", titleVi: "Vỏ khung Section sách chuẩn", desc: "Vỏ khung section chuẩn cho toàn bộ 28 Book*Section Templates." },
];

const CORE_SPECS = [
  { id: "BookStyleProvider", desc: "Cung cấp ngữ cảnh phong cách sách (editorial / modern / blueprint / chalkboard)." },
  { id: "BookTheme", desc: "Áp biến màu giấy (paper / sepia / dark) và CSS theme sách vào vùng đọc." },
  { id: "ProgressProvider", desc: "Theo dõi tiến độ hoàn thành bài học của người đọc." },
  { id: "BookCoreRendererShell", desc: `Cổng kết nối ${DOMAIN_CATALOG_METADATA.length} Core Renderers của @webdocs/domain-visuals vào trang sách.` },
];

function parseHashRoute(): RouteState {
  if (typeof window === "undefined") return { kind: "home" };
  const raw = window.location.hash.replace(/^#/, "") || "/";
  const parts = raw.split("/").filter(Boolean).map(decodeURIComponent);
  if (parts[0] === "templates") return { kind: "templates" };
  if (parts[0] === "catalog") return { kind: "catalog" };
  if (parts[0] === "books" && parts[1] && parts[2]) return { kind: "lesson", book: parts[1], lesson: parts[2] };
  if (parts[0] === "books" && parts[1]) return { kind: "book", book: parts[1] };
  return { kind: "home" };
}

function navigateHash(hash: string) {
  if (typeof window !== "undefined") {
    window.location.hash = hash;
  }
}

export function BookStudioApp() {
  const [route, setRoute] = useState<RouteState>(() => parseHashRoute());
  const [pillar, setPillar] = useState<StudioPillarId>(() => {
    const r = parseHashRoute();
    if (r.kind === "templates") return "templates";
    if (r.kind === "catalog") return "components";
    return "examples";
  });
  const [componentSlot, setComponentSlot] = useState<ComponentSlotId>("domains");
  const [labId, setLabId] = useState<"page-flow" | "reader-a4" | "toc-compiler">("reader-a4");
  const [entries, setEntries] = useState<LibrarySummaryItem[]>([]);
  const [activeBook, setActiveBook] = useState<BookDocument | undefined>(undefined);
  const [activeLesson, setActiveLesson] = useState<LessonDocument | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);

  const [paperTheme, setPaperTheme] = useThemeChoice();
  const [designChoice, setDesignChoice] = useDesignChoice("editorial");
  const [shellDark, setShellDark] = useState(false);
  const [devMode, setDevMode] = useState(false);
  const [viewport, setViewport] = useState<ViewportPreset>("web");
  const [inspectorOpen, setInspectorOpen] = useState(false);
  const [inspectorTab, setInspectorTab] = useState<StudioInspectorTab>("usage");
  const [viewMode, setViewMode] = useState<StudioViewMode>("grid");
  const [wbCopied, setWbCopied] = useState(false);
  const [domainJsonOverride, setDomainJsonOverride] = useState<string | null>(null);
  const [selectedPrimId, setSelectedPrimId] = useState<string>(PRIMITIVE_ITEMS[0].id);
  const [selectedSpecId, setSelectedSpecId] = useState<string>(LAYOUT_SPECS[0].id);

  const [selectedPurpose, setSelectedPurpose] = useState<string>(BOOK_TEMPLATE_REGISTRY[0]?.purpose ?? "lesson-intro");
  const [selectedTplStyleId, setSelectedTplStyleId] = useState<string>(`${BOOK_TEMPLATE_REGISTRY[0]?.purpose ?? "lesson-intro"}:editorial`);

  const [subjectFilter, setSubjectFilter] = useState<"all" | CoreRendererDomain>("all");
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

  useEffect(() => {
    if (typeof fetch !== "function") return;
    fetch("/api/library")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((data: { entries: LibrarySummaryItem[] }) => {
        setEntries(data.entries ?? []);
        setError(null);
      })
      .catch((err) => setError(err instanceof Error ? err.message : "Không tải được thư viện sách"));
  }, []);

  useEffect(() => {
    if (route.kind === "home" || route.kind === "templates" || route.kind === "catalog") {
      setActiveBook(undefined);
      setActiveLesson(undefined);
      return;
    }
    if (route.kind === "book") {
      const found = entries.find((e) => e.folder === route.book);
      setActiveBook(found?.book);
      setActiveLesson(undefined);
      return;
    }
    if (typeof fetch !== "function") return;
    fetch(`/api/lesson?book=${encodeURIComponent(route.book)}&lesson=${encodeURIComponent(route.lesson)}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((data: { book?: BookDocument; lesson?: LessonDocument }) => {
        setActiveBook(data.book);
        setActiveLesson(data.lesson);
      })
      .catch((err) => setError(err instanceof Error ? err.message : "Không tải được bài học"));
  }, [route, entries]);

  const resolvedCanonicalTheme: CanonicalThemeId =
    designChoice === "book" ? "editorial" : designChoice;

  const formatHumanLabel = (raw: string) =>
    raw.replace(/([a-z0-9])([A-Z])/g, "$1 $2").trim();

  const templateGroups: TemplateTreeGroup[] = useMemo(
    () =>
      BOOK_TEMPLATE_REGISTRY.map((entry) => ({
        purpose: entry.purpose,
        label: formatHumanLabel(entry.label),
        badge: entry.group,
        styles: CANONICAL_THEME_SWATCHES.map((sw) => ({
          id: `${entry.purpose}:${sw.id}`,
          themeId: sw.id,
          label: sw.label,
          swatchHex: sw.swatchHex,
          tone: sw.tone,
        })),
      })),
    [],
  );

  const filteredDomains = useMemo(
    () =>
      DOMAIN_CATALOG_METADATA.filter((item) => {
        if (subjectFilter !== "all" && item.domain !== subjectFilter) return false;
        if (computePkg !== "all" && !item.computePackages.includes(computePkg)) return false;
        const q = domainQuery.trim().toLowerCase();
        if (q) {
          const hay = `book${item.baseName} ${item.id} ${item.titleVi} ${item.descriptionVi}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      }),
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

  const wbItems: StudioWorkbenchItem[] = useMemo(() => {
    if (componentSlot === "domains") {
      return filteredDomains.map((item) => ({
        id: item.id,
        name: `Book${item.baseName}`,
        title: item.titleVi,
        description: item.descriptionVi,
        categoryLabel: item.domainLabelVi,
        badges: item.computePackages,
        syncTier: "synced-100",
        syncNote: `Đồng bộ 1-1 với Slide${item.baseName} & Video${item.baseName} qua @webdocs/domain-visuals.`,
      }));
    }
    if (componentSlot === "primitives") {
      const q = primQuery.trim().toLowerCase();
      return PRIMITIVE_ITEMS.filter((item) => {
        if (primFilter !== "all" && item.category !== primFilter) return false;
        if (!q) return true;
        return (
          item.id.toLowerCase().includes(q) ||
          item.titleVi.toLowerCase().includes(q) ||
          item.descriptionVi.toLowerCase().includes(q)
        );
      }).map((item) => {
        const syncTier = getBookPrimitiveSyncTier(item.category, item.id);
        return {
          id: item.id,
          name: item.id,
          title: item.titleVi,
          description: item.descriptionVi,
          categoryLabel: item.category,
          syncTier,
          syncNote:
            syncTier === "synced-100"
              ? "Thành phần học thuật lõi đồng bộ trên cả 3 studio."
              : "Thành phần đặc thù trình bày đọc sách & in A4 của MDX-Book.",
        };
      });
    }
    const isCore = componentSlot === "core";
    const specList: ReadonlyArray<{ readonly id: string; readonly titleVi?: string; readonly desc: string }> =
      componentSlot === "layouts"
        ? LAYOUT_SPECS
        : componentSlot === "compute"
          ? [
              { id: "FastSceneView", titleVi: "FastSceneView (js-compute)", desc: `Render trực tiếp SceneIR từ 12 gói js-compute (Hợp đồng v${COMPUTE_VISUAL_CONTRACT.version}).` },
              { id: "FastTableView", titleVi: "FastTableView (faststats)", desc: "Render bảng số liệu từ faststats / js-compute theo chuẩn typography sách." },
            ]
          : CORE_SPECS;
    const slotLabel =
      componentSlot === "layouts" ? "Layouts" : componentSlot === "compute" ? "Compute" : "Core";
    return specList.map((s) => ({
      id: s.id,
      name: s.id,
      title: s.titleVi ?? s.id,
      description: s.desc,
      categoryLabel: slotLabel,
      syncTier: isCore ? "core-infra" : "synced-100",
      syncNote: isCore
        ? "Hạ tầng runtime, theme & vỏ điều phối nội bộ MDX-Book."
        : "Đồng bộ chuẩn cấu trúc trên cả 3 studio.",
    }));
  }, [componentSlot, filteredDomains, primFilter, primQuery]);

  const activeWbId =
    componentSlot === "domains"
      ? activeDomainItem.id
      : componentSlot === "primitives"
        ? selectedPrimId
        : wbItems.find((i) => i.id === selectedSpecId)?.id ?? wbItems[0]?.id ?? "";

  const searchItems: StudioSearchItem[] = useMemo(
    () => [
      ...entries.map((e) => ({
        id: `book:${e.folder}`,
        title: e.book?.title ?? e.folder,
        category: "Sách mẫu",
        onSelect: () => {
          setPillar("examples");
          navigateHash(`#/books/${encodeURIComponent(e.folder)}`);
        },
      })),
      ...BOOK_TEMPLATE_REGISTRY.map((t) => ({
        id: `tpl:${t.purpose}`,
        title: `${t.label} (${t.purpose})`,
        category: "Template",
        onSelect: () => {
          setPillar("templates");
          setSelectedPurpose(t.purpose);
          setSelectedTplStyleId(`${t.purpose}:${resolvedCanonicalTheme}`);
          navigateHash("#/templates");
        },
      })),
      ...DOMAIN_CATALOG_METADATA.map((d) => ({
        id: `dom:${d.id}`,
        title: `Book${d.baseName} — ${d.titleVi}`,
        category: d.domain,
        onSelect: () => {
          setPillar("components");
          setComponentSlot("domains");
          setSelectedDomainId(d.id);
          setInspectorOpen(true);
          navigateHash("#/catalog");
        },
      })),
    ],
    [entries, resolvedCanonicalTheme],
  );

  const handleSelectPillar = (next: StudioPillarId) => {
    setPillar(next);
    if (next === "templates") navigateHash("#/templates");
    else if (next === "components") navigateHash("#/catalog");
    else if (next === "examples" && (route.kind === "templates" || route.kind === "catalog")) navigateHash("#/");
  };

  const breadcrumb = useMemo(() => {
    const base = ["MDX-Book Studio"];
    if (pillar === "overview") return [...base, "Tổng quan Studio"];
    if (pillar === "examples") {
      if (route.kind === "book") return [...base, "Examples", activeBook?.title ?? route.book];
      if (route.kind === "lesson") return [...base, "Examples", activeBook?.title ?? route.book, activeLesson?.title ?? route.lesson];
      return [...base, "Examples"];
    }
    if (pillar === "templates") {
      const activeEntry = BOOK_TEMPLATE_REGISTRY.find((e) => e.purpose === selectedPurpose);
      const humanLabel = formatHumanLabel(activeEntry?.label ?? selectedPurpose);
      return [...base, "Templates", humanLabel];
    }
    if (pillar === "components") {
      const slotMap: Record<ComponentSlotId, string> = {
        domains: "Domains",
        primitives: "Primitives",
        layouts: "Layouts",
        compute: "Compute",
        core: "Core",
      };
      const slotLabel = slotMap[componentSlot] ?? componentSlot;
      if (viewMode === "stage") {
        const activeName =
          componentSlot === "domains"
            ? `Book${activeDomainItem.baseName}`
            : componentSlot === "primitives"
              ? selectedPrimId
              : selectedSpecId;
        return [...base, "Components", slotLabel, activeName];
      }
      return [...base, "Components", slotLabel];
    }
    const labLabelMap: Record<"page-flow" | "reader-a4" | "toc-compiler", string> = {
      "page-flow": "Page Turn & Flow Lab",
      "reader-a4": "Reader & Print A4 Lab",
      "toc-compiler": "MDX-Book Compiler",
    };
    return [...base, "Studio Lab", labLabelMap[labId]];
  }, [pillar, route, activeBook, activeLesson, selectedPurpose, componentSlot, viewMode, activeDomainItem, selectedPrimId, selectedSpecId, labId]);

  const viewportControls = (
    <div className="ws-seg-group" role="group" aria-label="Khung đọc sách">
      {(
        [
          ["web", "Web"],
          ["tablet", "Tab"],
          ["mobile", "Mob"],
          ["a4", "A4"],
        ] as const
      ).map(([id, label]) => (
        <button
          key={id}
          type="button"
          onClick={() => setViewport(id)}
          className={`ws-btn ws-seg-btn ${viewport === id ? "ws-active" : ""}`}
        >
          {label}
        </button>
      ))}
    </div>
  );

  const bookPath = route.kind === "book" || route.kind === "lesson" ? encodeURIComponent(route.book) : "";
  const lessonHref = (id: string) => `#/books/${bookPath}/${encodeURIComponent(id)}`;
  const assetUrl = (asset: { lessonId: string | null; file: string }) =>
    `/api/asset?book=${bookPath}&lesson=${encodeURIComponent(asset.lessonId ?? "")}&file=${encodeURIComponent(asset.file)}`;
  const mediaUrl = (media: { lessonId: string; file: string }) =>
    `/api/media?book=${bookPath}&lesson=${encodeURIComponent(media.lessonId)}&file=${encodeURIComponent(media.file)}`;
  const simulationUrl = (sim: { lessonId: string; file: string }) =>
    `/api/simulation?book=${bookPath}&lesson=${encodeURIComponent(sim.lessonId)}&file=${encodeURIComponent(sim.file)}`;
  const previewLoader: PreviewLoader = async (target) => {
    const res = await fetch(`/api/preview?book=${bookPath}&target=${encodeURIComponent(target)}`);
    if (!res.ok) return null;
    return res.json();
  };

  const renderMainContent = () => {
    if (pillar === "overview") {
      return (
        <div style={{ maxWidth: 980, margin: "0 auto" }}>
          <h1 style={{ margin: "0 0 6px", fontSize: 22 }}>MDX-Book Studio — Vỏ Đồng bộ Chuẩn JSAtlas</h1>
          <p style={{ margin: "0 0 18px", color: "var(--ws-ink-3)" }}>
            Giữ nguyên 100% ruột sách học thuật &amp; 7 bộ sách mẫu gốc; đồng bộ khung điều hướng 5 trụ cột với Remotion và SlideKit.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 12, marginBottom: 20 }}>
            {[
              ["Bộ Sách Mẫu", String(entries.length || 7), "examples/books/ gốc"],
              ["Domain Visuals", `${DOMAIN_CATALOG_METADATA.length} Book*`, "Dùng chung @webdocs/domain-visuals"],
              ["Templates Mục đích", String(BOOK_TEMPLATE_REGISTRY.length), "28 mục đích × 4 phong cách"],
              ["Primitives & Layouts", `${PRIMITIVE_ITEMS.length} + ${LAYOUT_SPECS.length}`, "Đủ 5 ngăn chuẩn src/lib/"],
            ].map(([label, val, sub]) => (
              <div key={label} style={{ background: "var(--ws-bg-surface)", border: "1px solid var(--ws-border)", borderRadius: 12, padding: "14px 16px" }}>
                <div style={{ fontSize: 11.5, fontWeight: 600, color: "var(--ws-ink-3)" }}>{label}</div>
                <div style={{ fontSize: 26, fontWeight: 800, marginTop: 4 }}>{val}</div>
                <div style={{ fontSize: 11.5, color: "var(--ws-ink-3)", marginTop: 2 }}>{sub}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12 }}>
            <button type="button" className="ws-btn" onClick={() => handleSelectPillar("examples")} style={{ textAlign: "left", background: "var(--ws-bg-surface)", border: "1px solid var(--ws-border)", borderRadius: 12, padding: 16 }}>
              <div style={{ fontWeight: 700, marginBottom: 4 }}>1. Examples ({entries.length || 7} Bộ Sách Mẫu)</div>
              <div style={{ fontSize: 12.5, color: "var(--ws-ink-3)" }}>Mở đọc trực tiếp 7 bộ sách mẫu với giao diện ruột nguyên bản.</div>
            </button>
            <button type="button" className="ws-btn" onClick={() => handleSelectPillar("templates")} style={{ textAlign: "left", background: "var(--ws-bg-surface)", border: "1px solid var(--ws-border)", borderRadius: 12, padding: 16 }}>
              <div style={{ fontWeight: 700, marginBottom: 4 }}>2. Templates ({BOOK_TEMPLATE_REGISTRY.length} Book*Section)</div>
              <div style={{ fontSize: 12.5, color: "var(--ws-ink-3)" }}>Duyệt 28 mẫu section theo cây mục đích × 4 phong cách.</div>
            </button>
            <button type="button" className="ws-btn" onClick={() => handleSelectPillar("components")} style={{ textAlign: "left", background: "var(--ws-bg-surface)", border: "1px solid var(--ws-border)", borderRadius: 12, padding: 16 }}>
              <div style={{ fontWeight: 700, marginBottom: 4 }}>3. Components (5 Ngăn Chuẩn)</div>
              <div style={{ fontSize: 12.5, color: "var(--ws-ink-3)" }}>Xem {DOMAIN_CATALOG_METADATA.length} Book*, {PRIMITIVE_ITEMS.length} Primitives, {LAYOUT_SPECS.length} Layouts, 2 Compute và copy MDX.</div>
            </button>
          </div>
          <StudioSyncSummaryCard
            studioLabel="MDX-Book"
            syncedGroups={[
              { label: "Canonical Templates", count: BOOK_TEMPLATE_REGISTRY.length, detail: "28 Book*Section × 4 Canonical Themes" },
              { label: "Canonical Domain Visuals", count: DOMAIN_CATALOG_METADATA.length, detail: "Book* dùng chung @webdocs/domain-visuals" },
              { label: "Diagrams & Typography", count: "7 + 4", detail: "7 sơ đồ tư duy + 4 Scientific Typography" },
              { label: "Core Layouts & Compute", count: "5 + 2", detail: "5 Layouts + FastSceneView / FastTableView" },
            ]}
            nativeGroups={[
              { label: "Book Media & Reading Overlays", count: 9, detail: "media/ (6) + BookFootnoteBar / BookTopicPillBar / BookSectionHeader" },
              { label: "Bộ Sách Mẫu (Examples)", count: entries.length || 7, detail: "Giữ nguyên 100% ruột sách học thuật gốc" },
            ]}
            infraGroups={[
              { label: "Core Runtime, Theme & Dispatcher", count: CORE_SPECS.length },
            ]}
            onSelectSynced={() => {
              setPillar("components");
              setComponentSlot("domains");
              navigateHash("#/catalog");
            }}
            onSelectNative={() => {
              setPillar("components");
              setComponentSlot("primitives");
              navigateHash("#/catalog");
            }}
          />
        </div>
      );
    }

    if (pillar === "examples") {
      if (route.kind === "book" || route.kind === "lesson") {
        const displayTitle =
          route.kind === "lesson"
            ? (activeLesson?.title ?? route.lesson)
            : (activeBook?.title ?? route.book);
        const chapterCount = activeBook?.chapters?.length ?? 0;
        const lessonCount = activeBook?.chapters?.reduce((acc, ch) => acc + ch.lessons.length, 0) ?? 0;
        return (
          <div style={{ height: "calc(100vh - 114px)", minHeight: 460 }}>
            <StudioExampleDetailView
              title={displayTitle}
              backLabel="← Quay lại Gallery"
              onBack={() => navigateHash("#/")}
              secondaryBackLabel={route.kind === "lesson" ? "← Mục lục sách" : undefined}
              onSecondaryBack={
                route.kind === "lesson" ? () => navigateHash(`#/books/${bookPath}`) : undefined
              }
              badges={[
                "Book",
                (designChoice === "book" ? (activeBook?.theme ?? "editorial") : designChoice).toUpperCase(),
              ]}
              metaText={
                route.kind === "lesson"
                  ? `Bài học · ${activeBook?.title ?? route.book}`
                  : `${chapterCount} chương · ${lessonCount} bài`
              }
              codeSources={{
                compute: `// Dữ liệu tính toán từ js-compute-packages nhúng trong sách "${activeBook?.title ?? route.book}"\n// Các khối Book*Scene / FastSceneView tự động đọc SceneIR.`,
                interface:
                  route.kind === "lesson"
                    ? `<BookLessonView bookId="${activeBook?.id ?? route.book}" lessonId="${activeLesson?.id ?? route.lesson}" />`
                    : `<BookPage bookId="${activeBook?.id ?? route.book}" />`,
                mdx: `// Nguồn sách mẫu: examples/books/${route.book}${route.kind === "lesson" ? `/${route.lesson}.mdx` : "/book.yaml"}`,
                runtime: JSON.stringify(
                  {
                    bookId: activeBook?.id ?? route.book,
                    title: activeBook?.title ?? route.book,
                    theme: activeBook?.theme ?? "editorial",
                    route: route.kind,
                    lessonId: route.kind === "lesson" ? route.lesson : null,
                    paperTheme,
                  },
                  null,
                  2,
                ),
              }}
              codeFilenameMap={{
                compute: `${route.book}.compute.ts`,
                interface: `${route.book}.reader.tsx`,
                mdx: route.kind === "lesson" ? `${route.lesson}.mdx` : "book.yaml",
                runtime: `${route.book}.meta.json`,
              }}
              stageFooter={
                <>
                  <span className="ws-mono">
                    Khung: {viewport.toUpperCase()} · Ruột:{" "}
                    {designChoice === "book" ? "Theo sách gốc" : designChoice} · Giấy: {paperTheme}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setDesignChoice(designChoice === "book" ? resolvedCanonicalTheme : "book")
                    }
                    className="ws-btn ws-btn-outline"
                    style={{ height: 26, padding: "0 10px", fontSize: 11.5 }}
                  >
                    {designChoice === "book" ? "Đang dùng: Theo sách gốc" : "Theo sách gốc"}
                  </button>
                </>
              }
            >
              <ProgressProvider store={browserProgressStore}>
                <TrialArea book={activeBook}>
                  <main style={{ minHeight: 240, padding: "4px 6px" }}>
                    {route.kind === "book" && !activeBook ? (
                      <div style={{ padding: 24, color: "var(--ws-ink-3)", fontSize: 13 }}>
                        Đang tải mục lục sách <strong>{route.book}</strong>...
                      </div>
                    ) : null}
                    {route.kind === "book" && activeBook ? (
                      <>
                        <BookReaderToolbar>
                          <BookReaderOptions />
                        </BookReaderToolbar>
                        <BookPage book={activeBook} lessonHref={lessonHref} assetUrl={assetUrl} />
                      </>
                    ) : null}
                    {route.kind === "lesson" && (!activeBook || !activeLesson) ? (
                      <div style={{ padding: 24, color: "var(--ws-ink-3)", fontSize: 13 }}>
                        Đang tải bài học <strong>{route.lesson}</strong>...
                      </div>
                    ) : null}
                    {route.kind === "lesson" && activeBook && activeLesson ? (
                      <BookPreviewProvider load={previewLoader}>
                        <BookReaderToolbar>
                          <BookToc
                            book={activeBook}
                            lesson={activeLesson}
                            lessonHref={lessonHref}
                            bookHref={`#/books/${bookPath}`}
                          />
                          <BookReaderOptions />
                        </BookReaderToolbar>
                        <BookLessonView
                          lesson={activeLesson}
                          lessonHref={lessonHref}
                          assetUrl={assetUrl}
                          simulationUrl={simulationUrl}
                          mediaUrl={mediaUrl}
                        />
                        {activeLesson.part ? null : (
                          <BookLessonDone bookId={activeBook.id} lessonId={activeLesson.id} />
                        )}
                        <BookLessonNav
                          book={activeBook}
                          lessonId={activeLesson.id}
                          lessonHref={lessonHref}
                          bookHref={`#/books/${bookPath}`}
                        />
                      </BookPreviewProvider>
                    ) : null}
                  </main>
                </TrialArea>
              </ProgressProvider>
            </StudioExampleDetailView>
          </div>
        );
      }

      return (
        <>
          {error ? <p data-part="error">{error}</p> : null}
          <StudioExamplesGallery
            title="Examples"
            subtitle="Thư viện sách mẫu gốc — nhấn vào thẻ để mở đọc trọn vẹn nội dung và giao diện ruột."
            items={entries.map((item) => {
              const b = item.book;
              const rawTheme = (b?.theme ?? "editorial") as string;
              const canonicalThemeBadge = (rawTheme === "classic" ? "editorial" : rawTheme === "notebook" ? "blueprint" : rawTheme).toUpperCase();
              const chapterCount = b?.chapters?.length ?? 0;
              const lessonCount = b?.chapters?.reduce((acc, ch) => acc + ch.lessons.length, 0) ?? 0;
              return {
                id: item.folder,
                title: b?.title ?? item.folder,
                description: b?.subtitle ?? `Thư mục: ${item.folder}`,
                mediumLabel: "Book",
                themeBadge: canonicalThemeBadge,
                metaLabel: `${chapterCount} chương · ${lessonCount} bài`,
                category: canonicalThemeBadge,
                tags: [item.folder],
                actionLabel: item.ok ? "Mở đọc →" : item.problem?.message ?? "Lỗi",
                onSelect: () => navigateHash(`#/books/${encodeURIComponent(item.folder)}`),
              };
            })}
          />
        </>
      );
    }

    if (pillar === "templates") {
      const selectedEntry = BOOK_TEMPLATE_REGISTRY.find((e) => e.purpose === selectedPurpose) ?? BOOK_TEMPLATE_REGISTRY[0];
      if (viewMode === "stage" && selectedEntry) {
        const SectionComponent = selectedEntry.component;
        return (
          <div style={{ width: VIEWPORT_WIDTHS[viewport], maxWidth: "100%", margin: "0 auto" }}>
            <BookThemeProvider theme={resolvedCanonicalTheme}>
              <BookStyleProvider style={resolvedCanonicalTheme}>
                <StudioTemplateWorkbench
                  purpose={selectedEntry.purpose}
                  title={formatHumanLabel(selectedEntry.label)}
                  themeId={resolvedCanonicalTheme}
                  componentName={selectedEntry.componentName}
                  groupTag={CANONICAL_TEMPLATE_GROUP_TAGS[selectedEntry.purpose] ?? "TEMPLATE"}
                  mdxSnippet={`import { ${selectedEntry.componentName} } from "mdx-books/book";\n\n<${selectedEntry.componentName} />`}
                  jsxSnippet={`<${selectedEntry.componentName} />`}
                  stageFooter={
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", fontSize: 12, color: "var(--ws-ink-3)", gap: 8 }}>
                      <span>Khung đọc: <strong className="ws-mono">{viewport.toUpperCase()}</strong> · Theme: <strong>{resolvedCanonicalTheme}</strong></span>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <button
                          type="button"
                          onClick={() => setViewMode("grid")}
                          className="ws-btn ws-btn-outline"
                          style={{ padding: "4px 10px", fontSize: 12 }}
                        >
                          Hiện cả {BOOK_TEMPLATE_REGISTRY.length} templates
                        </button>
                        <button
                          type="button"
                          onClick={() => setDesignChoice(designChoice === "book" ? resolvedCanonicalTheme : "book")}
                          className="ws-btn ws-btn-outline"
                          style={{ padding: "4px 10px", fontSize: 12 }}
                        >
                          {designChoice === "book" ? "Đang dùng: Theo sách gốc" : "Theo sách gốc"}
                        </button>
                      </div>
                    </div>
                  }
                  inspectorOpen={inspectorOpen}
                  onToggleInspector={() => setInspectorOpen((v) => !v)}
                >
                  <SectionComponent />
                </StudioTemplateWorkbench>
              </BookStyleProvider>
            </BookThemeProvider>
          </div>
        );
      }
      return (
        <div style={{ width: VIEWPORT_WIDTHS[viewport], maxWidth: "100%", margin: "0 auto" }}>
          <BookThemeProvider theme={resolvedCanonicalTheme}>
            <BookStyleProvider style={resolvedCanonicalTheme}>
              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                {BOOK_TEMPLATE_REGISTRY.map((entry) => {
                  const SectionComponent = entry.component;
                  return (
                    <div key={entry.purpose} style={{ border: "1px solid var(--ws-border)", borderRadius: 12, overflow: "hidden", background: "var(--ws-bg-surface)" }}>
                      <div style={{ padding: "8px 14px", borderBottom: "1px solid var(--ws-border)", display: "flex", justifyContent: "space-between", fontSize: 12 }}>
                        <strong>{entry.label}</strong>
                        <span className="ws-mono" style={{ color: "var(--ws-ink-3)" }}>{entry.purpose} · {resolvedCanonicalTheme}</span>
                      </div>
                      <SectionComponent />
                    </div>
                  );
                })}
              </div>
            </BookStyleProvider>
          </BookThemeProvider>
        </div>
      );
    }

    if (pillar === "components") {
      return (
        <BookThemeProvider theme={resolvedCanonicalTheme}>
          <BookStyleProvider style={resolvedCanonicalTheme}>
            <div style={{ width: VIEWPORT_WIDTHS[viewport], maxWidth: "100%", margin: "0 auto" }}>
              <StudioComponentWorkbench
                items={wbItems}
                activeItemId={activeWbId}
                onSelectItem={(id) => {
                  if (componentSlot === "domains") {
                    setSelectedDomainId(id);
                    setDomainJsonOverride(null);
                  } else if (componentSlot === "primitives") {
                    setSelectedPrimId(id);
                  } else {
                    setSelectedSpecId(id);
                  }
                }}
                viewMode={viewMode}
                onViewModeChange={(m) => setViewMode(m)}
                filterBar={
                  componentSlot === "domains" ? (
                    <StudioFilterRibbon
                      chips={SUBJECT_CHIPS}
                      activeChipId={subjectFilter}
                      onSelectChip={(id) => setSubjectFilter(id as "all" | CoreRendererDomain)}
                      packageOptions={[
                        { id: "all", label: "Mọi gói js-compute" },
                        ...COMPUTE_VISUAL_CONTRACT.computePackages.map((pkg) => ({ id: pkg, label: pkg })),
                      ]}
                      activePackageId={computePkg}
                      onSelectPackage={setComputePkg}
                      viewMode={viewMode}
                      onViewModeChange={setViewMode}
                      rightExtra={
                        <input
                          type="search"
                          value={domainQuery}
                          onChange={(e) => setDomainQuery(e.target.value)}
                          placeholder="Tìm tên Book*..."
                          style={{
                            height: 27,
                            padding: "0 8px",
                            borderRadius: 6,
                            border: "1px solid var(--ws-border)",
                            background: "var(--ws-bg-surface)",
                            color: "var(--ws-ink)",
                            fontSize: 11.5,
                            width: 150,
                          }}
                        />
                      }
                    />
                  ) : componentSlot === "primitives" ? (
                    (() => {
                      const counts = new Map<string, number>();
                      for (const p of PRIMITIVE_ITEMS) {
                        counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
                      }
                      return (
                        <StudioFilterRibbon
                          chips={[
                            { id: "all", label: "Tất cả", count: PRIMITIVE_ITEMS.length },
                            ...Array.from(counts.entries()).map(([cat, count]) => ({
                              id: cat,
                              label: cat,
                              count,
                            })),
                          ]}
                          activeChipId={primFilter}
                          onSelectChip={setPrimFilter}
                          viewMode={viewMode}
                          onViewModeChange={setViewMode}
                          rightExtra={
                            <input
                              type="search"
                              value={primQuery}
                              onChange={(e) => setPrimQuery(e.target.value)}
                              placeholder="Tìm tên Primitive..."
                              style={{
                                height: 27,
                                padding: "0 8px",
                                borderRadius: 6,
                                border: "1px solid var(--ws-border)",
                                background: "var(--ws-bg-surface)",
                                color: "var(--ws-ink)",
                                fontSize: 11.5,
                                width: 150,
                              }}
                            />
                          }
                        />
                      );
                    })()
                  ) : undefined
                }
                onCopySnippet={() => {
                  const txt =
                    componentSlot === "domains"
                      ? buildDomainFigureMdxSnippet(activeDomainItem)
                      : `<${activeWbId} />`;
                  if (typeof navigator !== "undefined" && navigator.clipboard) {
                    void navigator.clipboard.writeText(txt);
                  }
                  setWbCopied(true);
                  setTimeout(() => setWbCopied(false), 1400);
                }}
                copied={wbCopied}
                inspectorOpen={inspectorOpen}
                onToggleInspector={() => setInspectorOpen((v) => !v)}
                renderStage={(wbItem) => {
                  if (componentSlot === "domains") {
                    const dom = DOMAIN_CATALOG_METADATA.find((d) => d.id === wbItem.id) ?? activeDomainItem;
                    return (
                      <BookCoreRendererShell
                        component={dom.id}
                        data={dom.id === activeDomainItem.id ? liveDomainProps : dom.defaultProps}
                        bookTheme={resolvedCanonicalTheme}
                        alt={dom.titleVi}
                        domain={dom.domain}
                      />
                    );
                  }
                  if (componentSlot === "primitives") {
                    const prim = PRIMITIVE_ITEMS.find((p) => p.id === wbItem.id) ?? PRIMITIVE_ITEMS[0];
                    return <div style={{ padding: 8 }}>{prim.render()}</div>;
                  }
                  if (componentSlot === "compute") {
                    return (
                      <div style={{ padding: 12, maxWidth: 720, margin: "0 auto" }}>
                        {wbItem.id === "FastSceneView" ? (
                          <FastSceneView
                            bookTheme={resolvedCanonicalTheme}
                            fastScene={{
                              type: "fastScene",
                              id: "demo-fast-scene",
                              engine: "fastcalc",
                              width: 480,
                              height: 220,
                              scene: {
                                kind: "scene-ir",
                                schemaVersion: 1,
                                packageId: "fastcalc",
                                width: 480,
                                height: 220,
                                themeId: "sgk-vietnam",
                                viewport: { x: [-3, 3], y: [-3, 3], padding: [20, 20, 20, 20] },
                                layers: [
                                  {
                                    kind: "layer",
                                    id: "curve",
                                    visible: true,
                                    primitives: [
                                      { kind: "polyline", id: "f", points: Array.from({ length: 41 }, (_, i) => { const x = -2.2 + i * 0.11; return [x, (x * x * x - 3 * x) / 2]; }), stroke: resolveBookTheme(resolvedCanonicalTheme).accent, width: 3 },
                                    ],
                                  },
                                ],
                                title: null,
                                metadata: {},
                              },
                              alt: "Minh họa SceneIR trong sách",
                              steps: ["Vẽ đường cong hàm số f(x) từ fastcalc"],
                            } as any}
                          />
                        ) : (
                          <FastTableView
                            bookTheme={resolvedCanonicalTheme}
                            data={{
                              headers: ["Chỉ số", "Trung bình", "Độ lệch chuẩn", "Ghi chú"],
                              alignments: ["left", "right", "right", "left"],
                              rows: [
                                ["X (Điểm Toán)", "7.45", "1.12", "Phân phối gần chuẩn"],
                                ["Y (Điểm Lý)", "7.10", "1.35", "Độ phân tán cao hơn"],
                                ["Z (Điểm Hóa)", "7.62", "0.98", "Tập trung quanh trung vị"],
                              ],
                              caption: "Bảng thống kê mẫu từ faststats → FastTableView",
                            }}
                          />
                        )}
                      </div>
                    );
                  }
                  if (componentSlot === "layouts") {
                    const slotBox = (label: string, sub: string, accent = false) => (
                      <div
                        style={{
                          borderRadius: 10,
                          border: accent ? "2px dashed #3b82f6" : "2px dashed #cbd5e1",
                          background: accent ? "rgba(59, 130, 246, 0.08)" : "rgba(148, 163, 184, 0.08)",
                          color: accent ? "#1e3a8a" : "#334155",
                          padding: "22px 16px",
                          minHeight: 120,
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          textAlign: "center",
                        }}
                      >
                        <div className="ws-mono" style={{ fontSize: 12, fontWeight: 700 }}>{label}</div>
                        <div style={{ fontSize: 11.5, opacity: 0.78, marginTop: 4 }}>{sub}</div>
                      </div>
                    );
                    return (
                      <div style={{ padding: 12 }}>
                        {wbItem.id === "SplitBlockLayout" ? (
                          <SplitBlockLayout
                            ratio="60-40"
                            gap={16}
                            align="stretch"
                            left={slotBox("left (60%)", "Hình minh họa / Đồ thị / Công thức", true)}
                            right={slotBox("right (40%)", "Đoạn văn giải thích trong sách")}
                          />
                        ) : wbItem.id === "GridBlockLayout" ? (
                          <GridBlockLayout columns={3} gap={14}>
                            {slotBox("Ô 1", "Khái niệm chính", true)}
                            {slotBox("Ô 2", "Định lý / Hệ quả")}
                            {slotBox("Ô 3", "Ứng dụng")}
                            {slotBox("Ô 4", "Ví dụ mẫu")}
                            {slotBox("Ô 5", "Lưu ý sai lầm")}
                            {slotBox("Ô 6", "Tóm tắt")}
                          </GridBlockLayout>
                        ) : wbItem.id === "FocusBlockLayout" ? (
                          <FocusBlockLayout
                            ratio="70-30"
                            gap={16}
                            primary={slotBox("primary (70%)", "Khối nội dung / Định lý trọng tâm", true)}
                            secondary={slotBox("secondary (30%)", "Ghi chú lề (Marginalia)")}
                          />
                        ) : wbItem.id === "ComparisonBlockLayout" ? (
                          <ComparisonBlockLayout
                            gap={16}
                            columns={[
                              { key: "a", title: "Trường hợp A", content: slotBox("Cột A", "Đặc điểm / Chứng minh A", true) },
                              { key: "b", title: "Trường hợp B", content: slotBox("Cột B", "Đặc điểm / Chứng minh B") },
                            ]}
                          />
                        ) : (
                          <BookSectionShell
                            gap={14}
                            style={{ borderRadius: 12, border: "2px dashed #cbd5e1", padding: 20, background: "rgba(148, 163, 184, 0.04)" }}
                            kicker={<span className="ws-mono" style={{ fontSize: 11, color: "#2563eb", textTransform: "uppercase" }}>kicker · Mục 01</span>}
                            title={<div style={{ fontSize: 18, fontWeight: 700, color: "var(--ws-ink)" }}>title · Tiêu đề Section sách chuẩn</div>}
                            subtitle={<div style={{ fontSize: 12.5, color: "var(--ws-ink-3)" }}>subtitle · Vỏ khung chuẩn cho 28 Book*Section Templates</div>}
                            footer={<div className="ws-mono" style={{ borderTop: "1px dashed #cbd5e1", paddingTop: 8, fontSize: 11, color: "var(--ws-ink-3)" }}>footer · Nguồn trích dẫn / Số trang / Tiến độ đọc</div>}
                          >
                            {slotBox("children", "Nội dung chính của Section (Split / Grid / Focus / Domain)", true)}
                          </BookSectionShell>
                        )}
                      </div>
                    );
                  }
                  return (
                    <div style={{ padding: 8 }}>
                      <div className="ws-mono" style={{ fontSize: 14, fontWeight: 700, color: "var(--ws-brand)" }}>{wbItem.name}</div>
                      <p style={{ fontSize: 13, color: "var(--ws-ink-2)", marginTop: 6 }}>{wbItem.description}</p>
                    </div>
                  );
                }}
              />
            </div>
          </BookStyleProvider>
        </BookThemeProvider>
      );
    }

    if (labId === "page-flow") {
      return <PageTurnFlowLab />;
    }
    if (labId === "toc-compiler") {
      return <BookTocCompilerLab entries={entries} />;
    }
    return (
      <ReaderPrintA4Lab
        paperTheme={paperTheme}
        onChoosePaperTheme={setPaperTheme}
      />
    );
  };

  return (
    <StudioShellLayout
      activeStudio="mdxbook"
      activePillar={pillar}
      onSelectPillar={handleSelectPillar}
      examplesCount={entries.length || 7}
      templatesCount={BOOK_TEMPLATE_REGISTRY.length}
      templateGroups={templateGroups}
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
        { id: "primitives", label: "Primitives (Nguyên tử)", count: PRIMITIVE_ITEMS.length },
        { id: "layouts", label: "Layouts (Khung bố cục)", count: LAYOUT_SPECS.length },
        { id: "compute", label: "Compute (js-compute)", count: 2 },
        { id: "core", label: "Core (Dev Runtime)", count: CORE_SPECS.length },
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
        setLabId(id as "page-flow" | "reader-a4" | "toc-compiler");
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
      viewportControls={viewportControls}
      filterRibbon={
        pillar === "templates" && viewMode === "grid" ? (
          <StudioFilterRibbon
            chips={[
              { id: "stage", label: "Xem theo mục chọn" },
              { id: "grid", label: `Hiện cả ${BOOK_TEMPLATE_REGISTRY.length} templates` },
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
            <div style={{ fontSize: 12.5 }}>
              <div style={{ fontWeight: 700, marginBottom: 6 }}>Book{activeDomainItem.baseName}</div>
              <div style={{ color: "var(--ws-ink-3)", marginBottom: 8 }}>{activeDomainItem.descriptionVi}</div>
              <textarea
                rows={10}
                value={domainJsonOverride ?? JSON.stringify(activeDomainItem.defaultProps, null, 2)}
                onChange={(e) => setDomainJsonOverride(e.target.value)}
                style={{
                  width: "100%",
                  fontFamily: "var(--ws-mono, monospace)",
                  fontSize: 11,
                  padding: 8,
                  borderRadius: 8,
                  border: "1px solid var(--ws-border)",
                }}
              />
              {domainJsonOverride ? (
                <button
                  type="button"
                  onClick={() => setDomainJsonOverride(null)}
                  className="ws-btn ws-btn-outline"
                  style={{ width: "100%", marginTop: 6 }}
                >
                  Khôi phục mặc định
                </button>
              ) : null}
            </div>
          ) : (
            <div style={{ fontSize: 12.5, color: "var(--ws-ink-3)" }}>
              Đang xem: <strong>{activeWbId}</strong>
            </div>
          ),
      }}
      searchItems={searchItems}
      statusLeft={`MDX-Book Studio · ${entries.length || 7} sách mẫu · Giao diện: ${designChoice} · Khung: ${viewport}`}
    >
      {renderMainContent()}
    </StudioShellLayout>
  );
}
