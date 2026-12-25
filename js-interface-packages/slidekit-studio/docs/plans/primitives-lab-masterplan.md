# Kế hoạch Phát triển Cao cấp: Primitives System v2 & Primitives Lab Studio

> **Phạm vi:** Xây dựng thư viện **36 Presentation Primitives** đẳng cấp thiết kế biên tập & kỹ thuật trong `src/slide-kit/primitives/` và nâng cấp toàn diện không gian **Primitives Lab Studio** trong `src/catalog/` — hội tụ trọn vẹn những khối dựng hình mạnh nhất của **Microsoft PowerPoint** (*SmartArt*, *Charts*, *Tables*, *Shapes & Callouts*, *Connectors*, *Equations*, *Comparison*) và **Apple Keynote** (*Interactive Charts*, *Magic Tables*, *Image Masks*, *Device Mockups*, *Line Draw Graphs*, *Bento Showcase*, *Callouts*), kết hợp **9 Signature Primitives thẩm mỹ vượt trội** chế tác riêng cho 3 ngôn ngữ thị giác của SlideKit (`Academic Editorial`, `Obsidian Kinetic`, `Blueprint Studio`).
>
> **Tính đồng bộ hệ sinh thái:** Hoàn thiện mảnh ghép thứ 3 trong bộ ba lõi trình chiếu của SlideKit Studio — vận hành liền mạch cùng **Transition Engine v2 (32 hiệu ứng chuyển trang)** ở `docs/plans/transition-gallery-masterplan.md` và **Animation Engine v2 (42 hiệu ứng vật thể)** ở `docs/plans/animation-gallery-masterplan.md`. Mọi primitive đều cắm trực tiếp vào `StepContext`, `<MotionBlock />`, `<SvgPathDraw />`, `<MorphElement />` và `slideMdxComponents`.

---

## 1. Phân tích Hiện trạng & Nút thắt Kiến trúc Cần Gỡ bỏ

Hiện tại, lớp primitives của SlideKit mới có **4 khối nền tảng** trong `src/slide-kit/primitives/` (`MathBlock`, `CodeBlock`, `StepItem`, `DiagramFrame`) cùng một màn hình kiểm thử tĩnh `src/catalog/components/PrimitivesLab.tsx` hiển thị cố định 4 khối trong lưới 2×2. Mô hình hiện tại còn tồn tại **5 giới hạn lớn**:

1. **Thiếu hệ sinh thái khối trực quan hóa dữ liệu & sơ đồ cấu trúc:** Tác giả bài giảng và thuyết trình kỹ thuật vẫn phải vẽ tay từng biểu đồ SVG, bảng số liệu, sơ đồ quy trình (*SmartArt Process/Hierarchy/Cycle*), ma trận 2×2 hay mũi tên chú thích ngay trong từng slide — vừa tốn thời gian vừa dễ lệch chuẩn typography và padding trên khổ `1280×720`.
2. **Thiếu các khối khung hình & biên tập chuẩn Apple Keynote:** Chưa có khung cắt ảnh theo tỷ lệ vàng/hình học (*Keynote Image Mask*), khung thiết bị tối giản (*Device Mockup*), thanh kéo so sánh trước/sau (*Before/After Lens*), hộp định lý/chứng minh chuẩn học thuật (*CalloutBox / EditorialTheoremCard*) hay thanh chú thích cuối trang (*FootnoteReferenceBar*).
3. **Thiếu các Signature Primitives tạo bản sắc thẩm mỹ vượt trội:** Chưa có các thành phần mang tính biểu tượng như *Tufte Marginalia Layout*, *Apple Liquid Glass Panel*, *Asymmetric Bento Showcase*, *Interactive Focus Spotlight Lens*, *CAD Blueprint Spec Sheet*, *Architecture Node Canvas* hay *Live KaTeX Formula Inspector* (di chuột / bấm bước để giải nghĩa từng ký hiệu toán học).
4. **Chưa có hợp đồng Surface Tokens & Registry tập trung:** Các primitive hiện tại còn dựa nhiều vào class truyền tay từ bên ngoài (`className`), chưa có cơ chế tự động thích ứng bảng màu/tương phản giữa 3 bề mặt (`editorial`, `kinetic`, `blueprint`) và chưa có `registry` mô tả schema props để Catalog tự động sinh trình chỉnh sửa trực quan.
5. **Giao diện `PrimitivesLab.tsx` còn tĩnh & thiếu công cụ sáng tác:** Chưa hỗ trợ duyệt danh mục theo nhóm, đổi nền 3 phong cách trực tiếp, so sánh cùng 1 primitive trên cả 3 phong cách (*Trio Matrix*), chỉnh sửa dữ liệu/props trực tiếp, thử ghép cặp với 42 hiệu ứng của *Animation Engine v2*, thử lắp ráp nhiều primitive trên cùng 1 khung `1280×720` (*Composition Sandbox*) và xuất mã 1 chạm JSX/MDX.

### Nguyên tắc Bất biến (Tuân thủ `AGENTS.md` & Kỷ luật Thẩm mỹ)
* **Độc lập tuyệt đối & Tương thích Next.js App Router:** 100% primitives, thuật toán dựng đồ thị/bố cục thuần túy và bộ token bề mặt nằm gọn trong `src/slide-kit/primitives/`, **zero import** từ `src/catalog/`. Mọi file sử dụng React hooks hoặc `motion/react` bắt buộc khai báo `'use client';` ở dòng đầu tiên; tuyệt đối không dùng API phía Node.js (`fs`, `path`).
* **Không tạo "God Component" đa phong cách phình to:** Tuân thủ triết lý *Opinionated Specialization* của `AGENTS.md`:
  * Các primitive nền tảng (Nhóm 1–4) giữ thiết kế **sạch, trung tính về hình học**, thích ứng màu sắc qua một bộ **Surface Tokens siêu gọn** (`surface?: 'editorial' | 'kinetic' | 'blueprint' | 'inherit'`) thay vì hàng chục props tùy biến rời rạc.
  * Các primitive mang bản sắc nghệ thuật sâu (Nhóm 5 — **Signature**) được tách thành **component độc lập hoàn toàn** cho từng tinh thần thẩm mỹ thay vì nhồi `variant="..."` vào một khối duy nhất.
* **Kỹ thuật Thuần SVG + React + Tailwind + KaTeX + Motion (Zero Heavy Chart Bloat):** Toàn bộ biểu đồ, sơ đồ SmartArt, cây phân cấp, Venn và kiến trúc hệ thống được tính toán hình học bằng hàm TypeScript thuần (dễ unit test bằng `node:test`) và render qua **SVG sắc nét tuyệt đối ở mọi mức zoom** + `motion/react`. Không phụ thuộc các thư viện chart cồng kềnh khó kiểm soát layout trên `1280×720`.
* **Tương thích ngược 100%:** Giữ nguyên toàn bộ props hiện hữu của `MathBlock`, `CodeBlock`, `StepItem`, `DiagramFrame`; mọi nâng cấp đều là props mở rộng tùy chọn.
* **Kỷ luật Thẩm mỹ Chống "AI Slop":**
  * Không lạm dụng pill badge, không dùng viền `border-l-4` công thức cho callout, không chấm tròn nhấp nháy vô nghĩa, không hiệu ứng phát sáng neon rẻ tiền.
  * Bắt buộc `tabular-nums` cho mọi bảng, trục biểu đồ, số dòng mã và KPI; đảm bảo độ tương phản WCAG AA trên cả 3 bề mặt; giữ khoảng thở nội bộ chuẩn xác cho khung hình cố định `1280×720` (không dùng breakpoint `sm:` / `md:` / `lg:` bên trong primitive).
* **An toàn In ấn (`?print=1`) & Truy cập (`prefers-reduced-motion`):** Khi `printMode = true`, mọi primitive tích hợp `StepContext` hiển thị trọn vẹn trạng thái cuối rõ nét, không che mờ, không mất nhãn đồ thị, không phụ thuộc hover.

---

## 2. Kiến trúc `Primitives System v2`

### 2.1. Cấu trúc Thư mục Chuẩn

```text
src/
  slide-kit/
    primitives/
      types.ts                         # Contract chuẩn: Category, Origin, Surface, PropSchema, PrimitiveEntry
      tokens.ts                        # Surface Tokens chuẩn hóa cho editorial / kinetic / blueprint / inherit
      utils.ts                         # Helper thuần túy: KaTeX renderer, syntax tokenizer, chart/tree/venn math
      registry.ts                      # Single Source of Truth cho 36 primitives + sampleProps + snippet builders
      core/                            # Nhóm 1: Học thuật, Công thức & Lập trình (7 primitives)
        MathBlock.tsx                  # (Nâng cấp tương thích ngược)
        EquationDerivation.tsx
        CodeBlock.tsx                  # (Nâng cấp tokenizer thuần + step spotlight)
        DiffCodeBlock.tsx
        TerminalBlock.tsx
        StepItem.tsx                   # (Nâng cấp kết nối Animation Engine v2)
        DiagramFrame.tsx               # (Nâng cấp lưới tọa độ & figure caption)
        index.ts
      data/                            # Nhóm 2: Biểu đồ & Bảng chuẩn PPT / Keynote (7 primitives)
        BarChartBlock.tsx
        LineAreaChart.tsx
        DonutGaugeRing.tsx
        ScatterPlotMatrix.tsx
        DataTableBlock.tsx
        KpiMetricTile.tsx
        ProgressBenchmarkBar.tsx
        index.ts
      diagrams/                        # Nhóm 3: SmartArt & Sơ đồ Cấu trúc (7 primitives)
        ProcessChevronFlow.tsx
        HierarchyTreeGraph.tsx
        CycleRadialDiagram.tsx
        MatrixQuadrant2x2.tsx
        VennOverlapDiagram.tsx
        TimelineRail.tsx
        ConnectorAnnotation.tsx
        index.ts
      media/                           # Nhóm 4: Đa phương tiện, Khung & Biên tập Keynote (6 primitives)
        MediaMaskFrame.tsx
        DeviceMockupFrame.tsx
        BeforeAfterCompare.tsx
        CalloutBox.tsx
        QuotePullBlock.tsx
        FootnoteReferenceBar.tsx
        index.ts
      signature/                       # Nhóm 5: 9 Signature Primitives thẩm mỹ vượt trội (độc quyền SlideKit)
        EditorialTheoremCard.tsx
        MarginaliaLayout.tsx
        SumiInkAnnotation.tsx
        LiquidGlassPanel.tsx
        BentoShowcaseGrid.tsx
        FocusSpotlightLens.tsx
        BlueprintSpecSheet.tsx
        ArchitectureNodeCanvas.tsx
        LiveFormulaInspector.tsx
        index.ts
      index.ts                         # Public API duy nhất cho src/slide-kit/index.ts & mdx-components.tsx
      primitives.test.ts               # Unit tests: 36 ID duy nhất, chart/tree/venn geometry, tokenizer, KaTeX, print
  catalog/
    components/
      PrimitivesLab/
        labUtils.ts                    # Pure filter (category, origin, surface, search), Trio matrix & snippet export
        labUtils.test.ts               # Unit tests cho bộ lọc, dataset presets & sinh mã JSX/MDX/JSON
        PrimitivesLabStudio.tsx        # Không gian workbench 3 vùng đồng bộ Transition & Animation Studio
        PrimitiveFilterBar.tsx         # Tìm kiếm + lọc Nhóm + Nguồn (PPT / Keynote / Signature) + Phong cách
        PrimitiveCardGrid.tsx          # Lưới 36 thẻ có mini schematic preview & nhãn nguồn/tương thích
        PrimitiveStageLab.tsx          # Sân khấu 1280×720: Single / Trio 3-Theme Matrix / Composition Sandbox / Grid Guard
        PrimitiveControlsPanel.tsx     # Props & Dataset Editor trực tiếp + ghép cặp Animation v2 + StepContext
        PrimitiveExportDrawer.tsx      # Xuất mã 1 chạm: JSX, MDX (slideMdxComponents), Data JSON & Next.js import
```

### 2.2. Hợp đồng Dữ liệu & Token Bề mặt (`types.ts` & `tokens.ts`)

```ts
export type PrimitiveCategory =
  | 'core'       // Học thuật, Toán học KaTeX, Code & Step
  | 'data'       // Biểu đồ & Bảng chuẩn PowerPoint / Keynote
  | 'diagrams'   // SmartArt, Cấu trúc & Chú thích Vectơ
  | 'media'      // Ảnh, Khung Thiết bị, So sánh & Trích dẫn
  | 'signature'; // Thẩm mỹ vượt trội độc quyền SlideKit

export type PrimitiveOrigin = 'powerpoint' | 'keynote' | 'both' | 'signature' | 'academic';

export type PrimitiveSurface = 'editorial' | 'kinetic' | 'blueprint' | 'inherit';

export interface PrimitiveSurfaceTokens {
  surface: Exclude<PrimitiveSurface, 'inherit'>;
  canvasBg: string;          // Nền sân khấu tham chiếu
  panelBg: string;           // Nền khối nội dung
  panelElevatedBg: string;   // Nền lớp nổi / header bảng
  border: string;            // Đường hairline chính
  borderStrong: string;      // Đường phân tách hoặc viền focus
  inkPrimary: string;        // Màu chữ chính (WCAG AAA/AA)
  inkSecondary: string;      // Màu chữ phụ / chú giải
  inkMuted: string;          // Màu nhãn trục / số dòng
  accent: string;            // Màu nhấn chính
  accentSoft: string;        // Nền nhấn dịu (highlight dòng, vùng chọn)
  seriesPalette: readonly [string, string, string, string, string]; // 5 màu biểu đồ chuẩn tương phản
  fontDisplay: string;       // Font tiêu đề
  fontBody: string;          // Font nội dung
  fontMono: string;          // Font mã nguồn & số liệu tabular
  radiusPx: number;          // Bo góc chuẩn ngôn ngữ thiết kế (Editorial: 4, Kinetic: 14, Blueprint: 2)
}

export interface PrimitiveRegistryEntry<TProps = Record<string, unknown>> {
  id: string;                            // kebab-case: 'bar-chart-block', 'editorial-theorem-card'
  componentName: string;                 // PascalCase: 'BarChartBlock', 'EditorialTheoremCard'
  title: string;                         // Tên hiển thị ngắn gọn
  category: PrimitiveCategory;
  origin: PrimitiveOrigin;
  recommendedSurfaces: PrimitiveSurface[];
  supportsStepSync: boolean;             // Hỗ trợ StepContext tiến/lùi từng phần
  supportsMotionLineDraw: boolean;       // Tích hợp SvgPathDraw / Animation Engine v2
  supportsMagicMove: boolean;            // Hỗ trợ morphId cho MorphElement
  summary: string;
  tags: string[];
  defaultProps: TProps;
  datasetPresets?: Record<string, { label: string; props: Partial<TProps> }>;
  buildJsxSnippet: (props: TProps) => string;
  buildMdxSnippet: (props: TProps) => string;
}
```

### 2.3. Chuẩn Liên thông Hệ sinh thái SlideKit

Mọi primitive trong `Primitives System v2` đều tôn trọng 4 giao diện tích hợp chuẩn:
1. **Kết nối `StepContext`:** Các primitive đa phần tử (`EquationDerivation`, `BarChartBlock`, `DataTableBlock`, `ProcessChevronFlow`, `TimelineRail`, `FocusSpotlightLens`, `LiveFormulaInspector`, `CodeBlock`) đọc `currentStep` từ `useStep()` (khi `stepSync={true}`) hoặc nhận `activeStep?: number` điều khiển trực tiếp trong Lab/Storyboard.
2. **Kết nối `Animation Engine v2`:** Có thể bọc bất kỳ primitive nào trong `<MotionBlock animation="..." />`, đồng thời các primitive có đồ họa nét SVG (`LineAreaChart`, `HierarchyTreeGraph`, `ConnectorAnnotation`, `SumiInkAnnotation`, `ArchitectureNodeCanvas`) tích hợp sẵn `SvgPathDraw` ở mức nội bộ.
3. **Kết nối `Transition Engine v2` (`Magic Move`):** Các khối chính (`KpiMetricTile`, `MediaMaskFrame`, `DeviceMockupFrame`, `CalloutBox`, `DiagramFrame`, `MathBlock`) hỗ trợ prop tùy chọn `morphId?: string` để nối trực tiếp với `<MorphElement />` khi chuyển trang kiểu Apple Keynote Magic Move.
4. **Kết nối MDX (`src/slide-kit/mdx/mdx-components.tsx`):** Toàn bộ 36 primitive được ánh xạ trực tiếp vào `slideMdxComponents` để tác giả viết thẳng `<BarChartBlock ... />` hay `<EditorialTheoremCard ... />` ngay trong file `.mdx` mà không cần cấu hình thêm.

---

## 3. Danh mục Đầy đủ 36 Presentation Primitives (5 Nhóm)

### Nhóm 1: Học thuật, Toán học & Lập trình Cốt lõi — Core Academic & Technical (7 primitives)

| ID / Component | Tên hiển thị | Nguồn cảm hứng | Kỹ thuật dựng & Đặc trưng thẩm mỹ | Tích hợp Engine & Phong cách |
| :--- | :--- | :--- | :--- | :--- |
| `math-block` / `MathBlock` | **KaTeX Formula Block** *(Nâng cấp)* | Keynote *Equation* / LaTeX | Render KaTeX display & inline sắc nét, hỗ trợ đánh số phương trình `(1.4)`, nhãn đặt tên định lý, fallback lỗi an toàn và `morphId` | `StepContext`, `math-term-unfold`, Cả 3 phong cách |
| `equation-derivation` / `EquationDerivation` | **Stepped Proof Derivation** | LaTeX `align*` + 3Blue1Brown | Dãy biến đổi đại số căn thẳng dấu `=`, cột lý giải bên phải rõ ràng, highlight dòng đang chứng minh và mở tuần tự theo `StepContext` | `StepContext`, `highlighter-sweep`, `Editorial` & `Blueprint` |
| `code-block` / `CodeBlock` | **Syntax Code Stage** *(Nâng cấp)* | Keynote Live Code / Carbon | Tokenizer thuần TS siêu nhẹ (TS/JS/Python/SQL/Rust/Math), số dòng `tabular-nums`, tiêu đề tệp, thanh `code-line-spotlight` trượt spring theo bước | `StepContext`, `code-line-spotlight`, Cả 3 phong cách |
| `diff-code-block` / `DiffCodeBlock` | **Before / After Code Diff** | GitHub Diff / Technical Keynote | So sánh mã nguồn dạng *Unified* hoặc *Split* với dải màu `+`/`-` tiết chế, dấu chỉ dòng sửa đổi rõ ràng không rối mắt | `StepContext`, `wipe-reveal`, `Kinetic` & `Blueprint` |
| `terminal-block` / `TerminalBlock` | **Precision CLI & Output** | Developer Keynote / REPL | Khung dòng lệnh tối giản tách biệt rõ prompt, lệnh thực thi, stdout/stderr và badge mã thoát; hỗ trợ hiệu ứng gõ `typewriter-cursor-cad` | `typewriter-cursor-cad`, `Kinetic` & `Blueprint` |
| `step-item` / `StepItem` | **Step Choreography Wrapper** *(Nâng cấp)* | Keynote *Build Order* | Giữ 100% tương thích 4 mode cũ và mở khóa toàn bộ 42 hiệu ứng *Animation Engine v2* gắn chặt `StepContext` + an toàn `?print=1` | Toàn bộ 42 Animations, Cả 3 phong cách |
| `diagram-frame` / `DiagramFrame` | **Figure & Diagram Canvas** *(Nâng cấp)* | Academic Publishing / CAD | Khung khóa tỷ lệ `16:9 / 4:3 / 1:1 / auto`, số hiệu hình `Fig. 2.1`, chú thích học thuật, tùy chọn lưới tọa độ tinh tế & đường gióng an toàn | `SvgPathDraw`, `morphId`, Cả 3 phong cách |

### Nhóm 2: Trực quan hóa Dữ liệu — PowerPoint & Keynote Data Visualization (7 primitives)

| ID / Component | Tên hiển thị | Nguồn cảm hứng | Kỹ thuật dựng & Đặc trưng thẩm mỹ | Tích hợp Engine & Phong cách |
| :--- | :--- | :--- | :--- | :--- |
| `bar-chart-block` / `BarChartBlock` | **Precision Bar Chart** | Keynote *Bar/Column* & PPT *Chart* | Biểu đồ cột dọc/ngang, nhóm (*grouped*) và chồng (*stacked*) thuần SVG; nhãn giá trị đặt trực tiếp trên đỉnh cột (`tabular-nums`), đường lưới ngang siêu mảnh, làm nổi bật 1 cột trọng tâm | `StepContext`, `stagger-cascade-grid`, Cả 3 phong cách |
| `line-area-chart` / `LineAreaChart` | **Trend Line & Area Chart** | Apple Keynote *Interactive Line* | Biểu đồ đường/miền đa chuỗi thuần SVG (tuyến tính hoặc monotone spline), vẽ nét dần bằng `SvgPathDraw`, đường ngưỡng tham chiếu (*benchmark line*) và nhãn cuối chuỗi sạch gọn | `line-draw-stroke`, `StepContext`, Cả 3 phong cách |
| `donut-gauge-ring` / `DonutGaugeRing` | **Keynote Ring & Arc Gauge** | Apple Keynote *Donut* / Apple Watch Ring | Vòng tròn tỷ trọng và đồng hồ đo bán nguyệt bằng `stroke-dasharray` mượt mà, chỉ số trọng tâm ở giữa chạy `number-counter-roll`, chú giải gọn căn chuẩn | `line-draw-stroke`, `number-counter-roll`, `Kinetic` & `Editorial` |
| `scatter-plot-matrix` / `ScatterPlotMatrix` | **Scatter & Bubble Plot** | PPT *XY Scatter* / Scientific Plot | Biểu đồ phân tán 2D & kích thước bong bóng, hỗ trợ đường hồi quy tuyến tính, đường chia góc phần tư và nhãn chú thích trực tiếp cho điểm ngoại lệ | `keynote-pop`, `StepContext`, `Editorial` & `Blueprint` |
| `data-table-block` / `DataTableBlock` | **Keynote Magic Table** | Apple Keynote *Table* / Swiss Table | Bảng dữ liệu siêu sạch kiểu biên tập (chỉ dùng đường ngang hairline, không lưới dọc rối mắt), căn phải số `tabular-nums`, cột micro-bar nội tuyến, highlight hàng/cột đang giảng theo bước | `StepContext`, `color-shift-accent`, Cả 3 phong cách |
| `kpi-metric-tile` / `KpiMetricTile` | **Executive KPI Metric** | Keynote *Hero Metric* / Financial Deck | Khối số liệu lớn (1–4 chỉ số) kết hợp tỷ lệ tăng trưởng (`+24.8%`), đường sparkline SVG mini và nhãn đơn vị tinh gọn, cân đối hoàn hảo ở `1280×720` | `number-counter-roll`, `morphId`, `Kinetic` & `Editorial` |
| `progress-benchmark-bar` / `ProgressBenchmarkBar` | **Benchmark Comparison Bars** | Keynote *Comparison* / ML Eval | Dải thanh so sánh hiệu năng/độ chính xác đa mô hình có mốc baseline thẳng hàng, làm nổi bật phương án dẫn đầu bằng độ tương phản có chủ đích | `wipe-reveal`, `StepContext`, Cả 3 phong cách |

### Nhóm 3: Sơ đồ Cấu trúc — PowerPoint SmartArt & Keynote Diagramming (7 primitives)

| ID / Component | Tên hiển thị | Nguồn cảm hứng | Kỹ thuật dựng & Đặc trưng thẩm mỹ | Tích hợp Engine & Phong cách |
| :--- | :--- | :--- | :--- | :--- |
| `process-chevron-flow` / `ProcessChevronFlow` | **SmartArt Process Flow** | MS PowerPoint *SmartArt Process* | Chuỗi 3–6 bước quy trình dạng mũi tên hình học / thanh nối thanh lịch (ngang hoặc dọc), số thứ tự rõ ràng, chuyển trạng thái *completed → active → upcoming* theo `StepContext` | `StepContext`, `stagger-cascade-grid`, Cả 3 phong cách |
| `hierarchy-tree-graph` / `HierarchyTreeGraph` | **SmartArt Hierarchy Tree** | PPT *SmartArt Hierarchy* / CS Tree | Sơ đồ cây phân cấp (tổ chức, cây cú pháp AST, cây quyết định) tính tọa độ tự động bằng thuật toán Reingold–Tilford rút gọn thuần TS + dây nối Bezier/vuông góc SVG | `line-draw-stroke`, `StepContext`, `Blueprint` & `Editorial` |
| `cycle-radial-diagram` / `CycleRadialDiagram` | **SmartArt Cycle Loop** | MS PowerPoint *SmartArt Cycle* | Sơ đồ chu trình 3–6 giai đoạn bố trí tròn chính xác theo lượng giác, mũi tên cung tròn nối tiếp và khối tổng hợp trung tâm | `line-draw-stroke`, `StepContext`, Cả 3 phong cách |
| `matrix-quadrant-2x2` / `MatrixQuadrant2x2` | **Strategic 2×2 Quadrant** | PPT *Matrix* / Consulting Deck | Ma trận 4 góc phần tư với hai trục tọa độ có mũi tên định hướng, tiêu đề góc phần tư tinh tế và các điểm neo `(x, y)` định vị đối tượng chính xác | `keynote-pop`, `StepContext`, `Editorial` & `Blueprint` |
| `venn-overlap-diagram` / `VennOverlapDiagram` | **Analytical Venn Diagram** | PPT *SmartArt Relationship* / Logic | Sơ đồ Venn 2 tập hoặc 3 tập thuần SVG với độ trong suốt hòa trộn quang học (tránh bùn màu trên cả nền sáng & tối), vùng giao điểm nhấn rõ và nhãn kéo ngoài không chồng chữ | `dissolve-in`, `StepContext`, `Editorial` & `Kinetic` |
| `timeline-rail` / `TimelineRail` | **Milestone Timeline Rail** | Keynote *Timeline* / Roadmap | Trục thời gian ngang/dọc có vạch chia tỷ lệ, khoảng giai đoạn (*phase span*), mốc thời gian `tabular-nums` và thẻ mô tả so le trên/dưới gọn gàng | `StepContext`, `line-draw-stroke`, Cả 3 phong cách |
| `connector-annotation` / `ConnectorAnnotation` | **Vector Callout & Brace** | Keynote *Callouts* & PPT *Connectors* | Hệ mũi tên thẳng/cong Bezier, ngoặc nhọn `{}` gộp nhóm, và ghim chú thích có đầu tròn/mũi tên tọa độ chuẩn `1280×720` đặt phủ lên sơ đồ, mã nguồn hoặc ảnh | `line-draw-stroke`, `StepContext`, Cả 3 phong cách |

### Nhóm 4: Đa phương tiện, Khung Trình diễn & Khối Biên tập — Keynote Media & Framing (6 primitives)

| ID / Component | Tên hiển thị | Nguồn cảm hứng | Kỹ thuật dựng & Đặc trưng thẩm mỹ | Tích hợp Engine & Phong cách |
| :--- | :--- | :--- | :--- | :--- |
| `media-mask-frame` / `MediaMaskFrame` | **Keynote Masked Media** | Apple Keynote *Mask with Shape* | Khung hình ảnh/minh họa khóa tỷ lệ (`16:9`, `4:3`, `1:1`, `golden`), cắt mặt nạ hình học (bo góc chuẩn, vòm kiến trúc, cắt chéo, tròn), tùy chọn zoom tĩnh nhẹ và chú thích bản quyền dưới ảnh | `morphId`, `blur-focus-in`, Cả 3 phong cách |
| `device-mockup-frame` / `DeviceMockupFrame` | **Minimalist Device Frame** | Apple Keynote *Product Showcase* | Khung thiết bị vectơ tinh giản (Browser Window, Laptop Deck, Mobile Phone, Tablet) đường nét siêu mảnh tôn nội dung bên trong, không dùng ảnh chụp viền nặng nề | `magnetic-card-tilt-in`, `morphId`, `Kinetic` & `Blueprint` |
| `before-after-compare` / `BeforeAfterCompare` | **Split Comparison Lens** | Keynote *Wipe Compare* / Design Review | So sánh 2 trạng thái *Trước / Sau* bằng rèm trượt tương tác kéo tay hoặc tự động dịch chuyển theo `StepContext` kèm nhãn 2 cực sắc nét | `StepContext`, `wipe-reveal`, Cả 3 phong cách |
| `callout-box` / `CalloutBox` | **Editorial Callout Block** | Sách giáo khoa Thụy Sĩ / Keynote | Hộp nhấn ngữ nghĩa (*Definition*, *Intuition*, *Warning*, *Key Insight*, *Note*) với thanh tiêu đề hairline tinh tế & biểu tượng mảnh — tuyệt đối tránh kiểu `border-l-4` đại trà | `float-in`, `border-beam-trace`, Cả 3 phong cách |
| `quote-pull-block` / `QuotePullBlock` | **Typographic Pull Quote** | Tạp chí Biên tập / Keynote | Khối trích dẫn lớn tạo điểm nhấn cảm xúc bằng dấu ngoặc kép điêu khắc, nhịp dòng rộng, tên tác giả & nguồn ấn phẩm căn chuẩn | `editorial-mask-rise`, `kinetic-word-blur`, `Editorial` & `Kinetic` |
| `footnote-reference-bar` / `FootnoteReferenceBar` | **Academic Citation Footer** | Bài giảng Đại học / Nature & IEEE | Dải chú thích chân slide tinh gọn gắn neo đáy `1280×720`, đánh số `[1]`, `[2]` chuẩn học thuật, giữ khoảng đệm an toàn không bao giờ đè lên nội dung chính | `dissolve-in`, `Editorial` & `Blueprint` |

### Nhóm 5: Ultra-Aesthetic Signature Primitives — Thẩm mỹ Vượt trội Độc quyền SlideKit (9 primitives)

Nhóm 9 thành phần được chế tác ở đẳng cấp thẩm mỹ cao nhất, biến mỗi slide của SlideKit thành một tác phẩm thiết kế có chiều sâu và bản sắc rõ rệt thay vì cảm giác "template văn phòng":

| ID / Component | Tên hiển thị | Cảm hứng Nghệ thuật | Kỹ thuật dựng & Trải nghiệm Thị giác | Ghép cặp Phong cách |
| :--- | :--- | :--- | :--- | :--- |
| `editorial-theorem-card` / `EditorialTheoremCard` | **Knuth Theorem & Proof Plate** | Sách Toán cổ điển & Lưới Thụy Sĩ | Thẻ định lý/bổ đề chuẩn xuất bản với đường kẻ đôi mảnh đầu khối, nhãn *Theorem 3.2* chữ nhỏ giãn tracking, nội dung chữ serif nghiêng tinh tế, phần *Proof* mở dần theo bước và dấu kết thúc **Q.E.D. `□`** căn phải | `Academic Editorial` *(Signature!)* |
| `marginalia-layout` / `MarginaliaLayout` | **Tufte Marginalia Layout** | Sách *Visual Explanations* (Edward Tufte) | Bố cục bất đối xứng tỷ lệ biên tập (`68%` luồng nội dung chính + `28%` cột lề phải) căn thẳng hàng các ghi chú bên lề, công thức phụ hoặc hình nhỏ ngay ngang đoạn giải thích tương ứng | `Academic Editorial` *(Signature!)* |
| `sumi-ink-annotation` / `SumiInkAnnotation` | **Sumi-e Ink Emphasis** | Nét bút mực trên giấy mỹ thuật | Nét vẽ SVG hữu cơ biến thiên độ dày (gạch chân sóng nhẹ, vòng khoanh bất đối xứng hoặc móc ngoặc biên) tự vẽ mượt bằng `SvgPathDraw` làm nổi bật từ khóa ngay trong câu | `Academic Editorial` *(Signature!)* |
| `liquid-glass-panel` / `LiquidGlassPanel` | **Apple Liquid Glass Panel** | Apple VisionOS & Liquid Glass | Tấm kính mờ đa lớp có độ sâu quang học tiết chế, viền phản quang trên `1px` (`linear-gradient` sáng dịu), bóng nội vi siêu mịn và tùy chọn quét tia sáng `liquid-glass-shimmer` | `Obsidian Kinetic` *(Signature!)* |
| `bento-showcase-grid` / `BentoShowcaseGrid` | **Keynote Bento Showcase** | Apple Product Keynote Bento | Lưới Bento bất đối xứng chuẩn hóa cho khung `1280×720` (`hero-left`, `top-banner`, `four-quad`, `asymmetric-5`) đồng nhất độ bo góc, tỷ lệ khoảng thở và hiệu ứng `stagger-cascade-grid` | `Obsidian Kinetic` *(Signature!)* |
| `focus-spotlight-lens` / `FocusSpotlightLens` | **Dynamic Focus Spotlight** | Apple Keynote Focus + 3Blue1Brown | Màn phủ tối dịu có khẩu độ sáng chuyển động mượt (`spring`) đến đúng vùng tọa độ `(x, y, w, h)` theo từng bước `StepContext`, kèm nhãn giải thích neo thông minh ngoài vùng sáng | `Obsidian Kinetic` *(Signature!)* |
| `blueprint-spec-sheet` / `BlueprintSpecSheet` | **CAD Engineering Spec Plate** | Bản vẽ Kiến trúc & Cơ khí CAD | Tấm thông số kỹ thuật có 4 dấu chữ thập định vị góc, mũi tên kích thước `↔`, khung tiêu đề bản vẽ (*Title Block*) chuẩn kỹ thuật, dòng thông số monospace căn lề bảng chính xác | `Blueprint Studio` *(Signature!)* |
| `architecture-node-canvas` / `ArchitectureNodeCanvas` | **Precision System DAG Canvas** | Sơ đồ Kiến trúc Stripe / Linear / CAD | Khối vẽ kiến trúc hệ thống phân lớp (*Client → Edge → Compute → Storage*) bằng đường bus vuông góc sắc nét, nhãn giao thức trên dây nối và xung tín hiệu di chuyển mượt dọc đường truyền | `Blueprint Studio` *(Signature!)* |
| `live-formula-inspector` / `LiveFormulaInspector` | **Interactive Formula Dissector** | 3Blue1Brown / Manim Pedagogy | Công thức KaTeX nơi từng ký hiệu/biểu thức con được gắn mã màu tinh tế; khi bấm bước `StepContext` hoặc di chuột vào từng biến, ký hiệu tương ứng phát sáng và hiện thẻ giải nghĩa trực giác ngay bên dưới | **Cross-Style** *(Signature Sư phạm!)* |

---

## 4. Thiết kế Trải nghiệm **Primitives Lab Studio** (`src/catalog/`)

Nâng cấp `src/catalog/components/PrimitivesLab.tsx` thành **Primitives Lab Studio** (`src/catalog/components/PrimitivesLab/`) sử dụng nhất quán ngôn ngữ giao diện *neutral developer workbench* (`#FAFAFA` / `#FFFFFF` / `#F2F2F5` / `zinc-900`) của **Transition Gallery Studio** và **Animation Gallery Studio**, tạo cảm giác thống nhất toàn bộ thanh điều hướng *Slide Engine*.

### 4.1. Bố cục 3 Vùng Tối ưu cho Màn hình `1440×900`

```text
┌────────────────────────────────────────────────────────────────────────────┐
│ Header: Slide Engine / Primitives Lab Studio [36 primitives]               │
│   [Tất cả (36) | Core (7) | Data (7) | Diagrams (7) | Media (6) | ✨ (9)]  │
│                       [Single Stage] [Trio 3-Theme] [Composition Sandbox]  │
├─────────────────────────────────────────────────────┬──────────────────────┤
│                                                     │ Workbench Inspector  │
│   SÂN KHẤU KIỂM THỬ 1280×720 (SlideStage)           │                      │
│   ┌─────────────────────────────────────────────┐   │ [Thư viện (36)]      │
│   │  Dataset Preset: [ML Eval | Systems | Math] │   │ [Dữ liệu & Props]    │
│   │                                             │   │ [Motion & Step]      │
│   │           Live Primitive Stage              │   │ [Mã nhúng]           │
│   │   (hoặc Trio 3-Theme / Composition Canvas)  │   │                      │
│   │                                             │   │ - Search & Origin:   │
│   └─────────────────────────────────────────────┘   │   PPT / Keynote / ✨ │
│                                                     │ - Thẻ primitive kèm  │
│   Bề mặt: [Editorial | Kinetic | Blueprint]         │   mini schematic SVG │
│   [◀ Bước trước] [Bước 1/4] [Bước tiếp ▶]           │   & badge tương thích│
│   Tiện ích: [Lưới 1280×720] [Print ?print=1]        │                      │
│             [Reduced Motion] [▶ Replay Motion]      │                      │
└─────────────────────────────────────────────────────┴──────────────────────┘
```

### 4.2. Các Tính năng Nổi bật của Primitives Lab Studio

1. **Chế độ Xem 3 Bề mặt Trực tiếp (*Single Stage* & *Trio 3-Theme Matrix*):**
   * Ở chế độ **Single Stage**, kiểm thử chi tiết 1 primitive trên sân khấu `1280×720` chuẩn và chuyển 1 chạm giữa nền `Academic Editorial` (giấy ấm), `Obsidian Kinetic` (tối sâu) và `Blueprint Studio` (lưới kỹ thuật).
   * Ở chế độ **Trio 3-Theme Matrix**, hiển thị song song cùng một primitive với cùng dữ liệu trên cả 3 phong cách để kiểm tra tức thì độ tương phản, cân bằng màu chuỗi biểu đồ và độ sắc nét chữ.
2. **Trình Chỉnh sửa Dữ liệu & Props Trực tiếp (*Dataset & Props Inspector*):**
   * Cho phép chỉnh sửa nhanh tiêu đề, số liệu bảng/biểu đồ, danh sách bước, công thức KaTeX, mã nguồn hoặc đổi nhanh giữa 3 bộ dữ liệu mẫu thực chiến (*Trí tuệ Nhân tạo / Hệ thống Phân tán / Giải tích & Toán học*) có đầy đủ tiếng Việt có dấu để kiểm tra độ bền bố cục.
3. **Thử nghiệm Liên thông Motion, Step & Magic Move:**
   * Ngay trong tab **Motion & Step**, người dùng có thể gắn bất kỳ hiệu ứng nào trong **42 hiệu ứng của Animation Engine v2** bọc ngoài primitive hiện tại, nhấn `▶ Replay Motion` ở tốc độ `0.25x / 1x`, và bấm tiến/lùi `StepContext` để kiểm tra highlight từng dòng code, từng cột biểu đồ hay từng biến trong `LiveFormulaInspector`.
4. **Sân khấu Ghép Khối (*Composition Sandbox*):**
   * Cung cấp **4 bố cục ghép thử tiêu chuẩn** trên đúng khung `1280×720` (ví dụ: *Bài giảng Toán: `EditorialTheoremCard` + `MarginaliaLayout` + `LineAreaChart`*; *Báo cáo Sản phẩm: `BentoShowcaseGrid` + `KpiMetricTile` + `DonutGaugeRing`*; *Kiến trúc Hệ thống: `BlueprintSpecSheet` + `ArchitectureNodeCanvas` + `TerminalBlock`*; *Đánh giá Thuật toán: `CodeBlock` + `ProgressBenchmarkBar` + `DataTableBlock`*) để kiểm chứng sự hòa hợp khi đặt nhiều primitive cùng lúc trên một slide.
5. **Bộ Kiểm định Chất lượng Trình chiếu (*Stage Guard Tools*):**
   * Nút bật/tắt **Lưới An toàn `1280×720`** (đường biên an toàn 64px, trục giữa 12 cột), **Mô phỏng Print Mode (`?print=1`)** và **Reduced Motion** ngay trên sân khấu để phát hiện ngay lỗi tràn khung, mất chữ khi in PDF hoặc vi phạm tương phản.
6. **Xuất Mã Đa Định Dạng 1 Chạm (`PrimitiveExportDrawer`):**
   * Sinh tức thì 4 định dạng sạch sẽ dùng ngay: **React / JSX Component**, **Slide MDX (`---` + thẻ gọi thẳng từ `slideMdxComponents`)**, **Typed Data JSON**, và **Next.js App Router Import Snippet**.

---

## 5. Lộ trình Triển khai Chi tiết (5 Giai đoạn — 12 Ngày)

### Giai đoạn P1: Nền tảng `Primitives System v2`, Surface Tokens & Nâng cấp Nhóm Core (Ngày 1 – Ngày 2) — ✅ Hoàn thành
* **Mục tiêu:** Thiết lập kiến trúc thư mục mới, hợp đồng `SurfaceTokens`, `registry.ts`, nâng cấp tương thích ngược 4 primitive hiện hữu và bổ sung 3 primitive học thuật/lập trình mới (đủ **7 Core Primitives**).
* **Hạng mục công việc:**
  - [x] Tạo `src/slide-kit/primitives/types.ts` và `tokens.ts` định nghĩa bộ màu tương phản WCAG AA, 5-color chart series palette và typography tokens cho `editorial`, `kinetic`, `blueprint`.
  - [x] Tái cấu trúc 4 primitive hiện có vào `src/slide-kit/primitives/core/` (`MathBlock`, `CodeBlock` bổ sung tokenizer thuần TS, `StepItem`, `DiagramFrame` bổ sung coordinate grid & `morphId`) và re-export nguyên vẹn tại `src/slide-kit/primitives/index.ts` để đảm bảo **0 breaking changes**.
  - [x] Xây dựng mới `EquationDerivation.tsx`, `DiffCodeBlock.tsx` và `TerminalBlock.tsx` hỗ trợ `StepContext` và `?print=1`.
  - [x] Khởi tạo `src/slide-kit/primitives/registry.ts` và mở rộng `src/slide-kit/primitives/primitives.test.ts` kiểm thử tokenizer thuần TS, KaTeX fallback, surface tokens và tương thích ngược.

### Giai đoạn P2: Bộ Trực quan hóa Dữ liệu Chuẩn PowerPoint & Keynote — 7 Data Primitives (Ngày 3 – Ngày 5) — ✅ Hoàn thành
* **Mục tiêu:** Hoàn thiện trọn bộ biểu đồ thuần SVG & bảng ma thuật có độ sắc nét biên tập cao, không phụ thuộc thư viện chart nặng.
* **Hạng mục công việc:**
  - [x] Xây dựng bộ hàm toán học đồ thị thuần túy trong `src/slide-kit/primitives/utils.ts` (nice axis ticks, monotone cubic spline path, area path, donut arc path, OLS regression line, metric formatting) kèm unit tests toàn diện trong `primitives.test.ts`.
  - [x] Triển khai 7 component trong `src/slide-kit/primitives/data/`: `BarChartBlock`, `LineAreaChart` (tích hợp `SvgPathDraw`), `DonutGaugeRing` (tích hợp `number-counter-roll`), `ScatterPlotMatrix`, `DataTableBlock`, `KpiMetricTile`, `ProgressBenchmarkBar`.
  - [x] Đảm bảo tất cả biểu đồ dùng `tabular-nums`, hỗ trợ `StepContext` highlight chuỗi/hàng dữ liệu và hiển thị đầy đủ nhãn trong chế độ `?print=1`.

### Giai đoạn P3: Bộ Sơ đồ SmartArt, Keynote Diagramming & Media Framing — 13 Primitives (Ngày 6 – Ngày 8) — ✅ Hoàn thành
* **Mục tiêu:** Bao phủ trọn vẹn khả năng dựng sơ đồ tư duy/cấu trúc của MS PowerPoint (*SmartArt*) và khung trình diễn media đặc trưng của Apple Keynote.
* **Hạng mục công việc:**
  - [x] Xây dựng thuật toán layout cây phân cấp, tọa độ vòng tròn chu trình và đường cong Bezier nối nhãn thuần túy trong `utils.ts` + unit tests kiểm chứng không chồng lấn tọa độ.
  - [x] Triển khai 7 component trong `src/slide-kit/primitives/diagrams/`: `ProcessChevronFlow`, `HierarchyTreeGraph`, `CycleRadialDiagram`, `MatrixQuadrant2x2`, `VennOverlapDiagram`, `TimelineRail`, `ConnectorAnnotation`.
  - [x] Triển khai 6 component trong `src/slide-kit/primitives/media/`: `MediaMaskFrame`, `DeviceMockupFrame`, `BeforeAfterCompare`, `CalloutBox`, `QuotePullBlock`, `FootnoteReferenceBar`.

### Giai đoạn P4: 9 Ultra-Aesthetic Signature Primitives & Đồng bộ MDX Mapping (Ngày 9 – Ngày 10) — ✅ Hoàn thành
* **Mục tiêu:** Chế tác 9 component biểu tượng mang thẩm mỹ vượt trội cho 3 ngôn ngữ thị giác SlideKit và kết nối toàn bộ 36 primitives vào MDX compiler.
* **Hạng mục công việc:**
  - [x] Triển khai 3 Signature cho *Academic Editorial*: `EditorialTheoremCard`, `MarginaliaLayout`, `SumiInkAnnotation`.
  - [x] Triển khai 3 Signature cho *Obsidian Kinetic*: `LiquidGlassPanel`, `BentoShowcaseGrid`, `FocusSpotlightLens`.
  - [x] Triển khai 2 Signature cho *Blueprint Studio*: `BlueprintSpecSheet`, `ArchitectureNodeCanvas`.
  - [x] Triển khai Signature sư phạm đa phong cách: `LiveFormulaInspector` (KaTeX interactive symbol dissection đồng bộ cả hover lẫn `StepContext`).
  - [x] Hoàn thiện đăng ký đủ **36 primitives** trong `src/slide-kit/primitives/registry.ts`, export ra `src/slide-kit/index.ts`, và ánh xạ toàn bộ 36 thẻ vào `slideMdxComponents` tại `src/slide-kit/mdx/mdx-components.tsx`.

### Giai đoạn P5: Nâng cấp **Primitives Lab Studio** & Kiểm thử Toàn diện (Ngày 11 – Ngày 12) — ✅ Hoàn thành
* **Mục tiêu:** Xây dựng không gian workbench tương tác hiện đại trong `src/catalog/components/PrimitivesLab/` và nghiệm thu chất lượng hình ảnh lẫn kiến trúc.
* **Hạng mục công việc:**
  - [x] Xây dựng trọn bộ module `src/catalog/components/PrimitivesLab/`: `labUtils.ts` + `labUtils.test.ts`, `PrimitivesLabStudio.tsx`, `PrimitiveFilterBar.tsx`, `PrimitiveCardGrid.tsx`, `PrimitiveStageLab.tsx` (Single Stage, Trio 3-Theme Matrix, Composition Sandbox, Safe Grid Overlay, Print/Reduced Motion toggle), `PrimitiveControlsPanel.tsx` (Props/Dataset Editor + Animation Engine v2 pairing) và `PrimitiveExportDrawer.tsx`.
  - [x] Cập nhật `src/catalog/components/PrimitivesLab.tsx` chuyển tiếp gọn sang `PrimitivesLabStudio` (giữ nguyên định tuyến tại `CatalogApp.tsx` và cập nhật bộ đếm `[36]` trên `CatalogSidebar.tsx`).
  - [x] Kiểm thử hồi quy toàn diện:
    * Chạy `npm run lint` + `compile_applet` + toàn bộ unit tests (`primitives.test.ts`, `labUtils.test.ts`, `catalog-integrity.test.ts`, `compileMdxDeck.test.ts`).
    * Kiểm tra biên giới thư viện `src/slide-kit/` bằng `grep` đảm bảo **zero import** từ `src/catalog/` và đủ `'use client';` cho mọi client component.
    * Kiểm thử trực quan trên trình duyệt thực tế (`playwright-cli`) tại `1440×900` và `1280×720` xác nhận 0 lỗi console, render sắc nét ở chế độ *Single*, *Trio 3-Theme Matrix*, *Composition Sandbox*, các Signature Primitives (`EditorialTheoremCard`, `LiquidGlassPanel`, `BentoShowcaseGrid`, `BlueprintSpecSheet`, `LiveFormulaInspector`) và chế độ `?print=1`.

---

## 6. Tiêu chí Nghiệm thu & Chuẩn Chất lượng Primitives

| Tiêu chí | Ngưỡng bắt buộc | Cách kiểm chứng |
| :--- | :--- | :--- |
| **Độ phủ hệ sinh thái** | Đủ **36 primitives** trải đều 5 nhóm (bao phủ đầy đủ PPT SmartArt/Charts/Tables, Keynote Framing/Mockups/Interactive Charts và 9 Signature Primitives độc quyền) | Unit test `primitives.test.ts` xác minh đủ 36 ID duy nhất, schema metadata, defaultProps & snippet builders hợp lệ |
| **Chuẩn Thẩm mỹ & Anti-Slop** | Không pill spam, không callout `border-l-4` sáo rỗng, tương phản chữ đạt chuẩn WCAG AA trên cả 3 nền (`Editorial`, `Kinetic`, `Blueprint`), mọi số liệu dùng `tabular-nums` | Kiểm thử trực quan trên trình duyệt ở chế độ **Trio 3-Theme Matrix** và **Composition Sandbox** |
| **Độ chính xác Tiếng Việt, KaTeX & SVG** | Tiếng Việt có dấu không bị cắt descender/dấu thanh; `MathBlock` & `LiveFormulaInspector` render KaTeX chính xác 100%; biểu đồ & cây SVG không chồng nhãn | Unit test hình học trong `primitives.test.ts` + soi chụp màn hình `playwright-cli` trên dataset tiếng Việt |
| **Khung hình `1280×720` & An toàn In PDF** | 0 tràn khung (`overflow` cắt mất nội dung) trong `SlideStage` `1280×720`; chế độ `?print=1` hiển thị 100% dữ liệu/bước cuối rõ nét; `prefers-reduced-motion` vận hành sạch | Kiểm thử trình duyệt với lớp lưới an toàn `1280×720`, `?print=1` và `reducedMotion: 'reduce'` |
| **Liên thông Engine & MDX** | Hoạt động mượt với `StepContext`, 42 presets *Animation Engine v2*, `MorphElement` và biên dịch thành công trực tiếp trong `MdxCompilerLab` | Unit test `compileMdxDeck.test.ts` + kiểm thử trực tiếp trong `PrimitivesLabStudio` & `MdxCompilerLab` |
| **Tính độc lập thư viện (`AGENTS.md`)** | 100% mã nguồn primitive nằm trong `src/slide-kit/primitives/`, zero import từ `src/catalog/`, tương thích ngược 100% cho 4 primitive cũ | Kiểm tra biên giới bằng `grep`, `tsc --noEmit` và `npm run lint` |
