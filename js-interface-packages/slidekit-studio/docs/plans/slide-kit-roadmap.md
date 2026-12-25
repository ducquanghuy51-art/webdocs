# Kiến trúc Danh mục Slide & Kế hoạch Triển khai `slide-kit`

Tài liệu quy chuẩn hệ thống phân loại **14 mục đích slide (`purpose`)**, **3 phong cách thị giác (`style`)**, kiến trúc thư mục và lộ trình triển khai chi tiết theo từng giai đoạn cho thư viện trình chiếu **SlideKit Studio** trên nền **React 19 / Next.js App Router + MDX + Tailwind CSS v4 + Motion (`motion/react`) + Lucide React**.

> **Tình trạng hiện tại của dự án:** **Toàn bộ 4 Giai đoạn đã hoàn thành 100%** — bao gồm Core Engine (`SlideStage`, `SlideDeck` có **Slide Overview phím `O` tỷ lệ `scale(0.24)`** & **Xuất PDF `?print=1` khổ ngang `1280×720`**), 4 khối Primitives, luồng biên dịch MDX hoàn chỉnh (`@mdx-js/mdx` + `remark-gfm` + `remark-math` + `rehype-katex`), tài liệu tích hợp Next.js App Router (`docs/nextjs-adapter/README.md`), trọn bộ **42 components độc lập** (`14 purposes × 3 styles`), ứng dụng Catalog (kèm **MDX Deck Compiler** & `Live Deck Demo` 8 trang) và bộ kiểm thử hồi quy tự động.

---

## 1. Cấu trúc Thư mục Chuẩn (`src/slide-kit/` & `src/catalog/`)

Thư viện `src/slide-kit/` được tách biệt hoàn toàn khỏi giao diện ứng dụng Catalog (`src/catalog/`) để đảm bảo tính độc lập, không import chéo và có thể sao chép nguyên vẹn sang mọi dự án Next.js App Router:

```text
AGENTS.md                                  # [Đã có] Quy chuẩn kiến trúc bắt buộc cho AI Agent & Developer
docs/
  plan/
    slide-kit-roadmap.md                   # [Tài liệu này] Quy hoạch 14 purposes × 3 styles & lộ trình 4 giai đoạn
  nextjs-adapter/
    README.md                              # [Đã có] Mẫu tích hợp Next.js App Router (lib/slides.ts, app/decks/[slug]/page.tsx, @page CSS)
src/
  slide-kit/                               # === PHẦN 1: THƯ VIỆN SLIDE ĐỘC LẬP ===
    engine/                                # [Đã có] Lõi điều khiển trình chiếu
      SlideStage.tsx                       # Sân khấu 1280×720 cố định, tự scale qua ResizeObserver
      SlideDeck.tsx                        # Điều hướng phím, URL (?s=), Slide Overview (O · scale 0.24), Xuất PDF (?print=1), fullscreen
      StepContext.tsx                      # Quản lý trạng thái hiện từng ý (<Step>, StepProvider, overview & print helpers)
      transitions.ts                       # 5 preset chuyển slide (directional-slide, fade-scale, vertical-lift, zoom-blur, none)
      types.ts                             # TypeScript contract chuẩn cho Engine, PropSchema & Catalog Registry
      navigation.test.ts                   # Unit tests cho điều hướng Step/Slide, Overview jump & URL (?s=, ?print=1)
    primitives/                            # [Đã có] Khối logic dùng chung (không áp đặt CSS phong cách)
      MathBlock.tsx                        # Bọc công thức KaTeX (inline & display, an toàn lỗi cú pháp)
      CodeBlock.tsx                        # Hiển thị mã nguồn kèm highlight dòng & đồng bộ StepContext
      StepItem.tsx                         # Wrapper kết nối StepContext (fade-up, fade, highlight, reveal, printMode)
      DiagramFrame.tsx                     # Khung chứa SVG / Canvas / biểu đồ tương tác chuẩn tỷ lệ
      utils.ts                             # Pure helpers (parseHighlightLines, renderKatexToHtml, aspectRatio)
      primitives.test.ts                   # Unit tests cho primitives
      index.ts                             # Barrel export
    mdx/                                   # [Đã có] Lớp kết nối & biên dịch MDX
      mdx-components.tsx                   # Export slideMdxComponents (42 slides) & useMDXComponents() cho Next.js @next/mdx
      splitMdxSlides.ts                    # Bộ tách chuỗi MDX theo `---` (bỏ qua code fence ``` / ~~~ & YAML frontmatter)
      splitMdxSlides.test.ts               # Unit tests cho splitMdxSlides
      compileMdxDeck.ts                    # Pipeline biên dịch @mdx-js/mdx + remark-gfm + remark-math + rehype-katex
      compileMdxDeck.test.ts               # Unit tests cho compileMdxDeck & YAML frontmatter
    slides/                                # Phân cấp nghiêm ngặt: [purpose]/[style]/[PurposePascal][StylePascal].tsx
      lesson-intro/                        # [Đã có 3/3 styles]
        academic-editorial/                # [Đã có] LessonIntroEditorial.tsx + index.ts
        obsidian-kinetic/                  # [Đã có] LessonIntroKinetic.tsx + index.ts
        blueprint-studio/                  # [Đã có] LessonIntroBlueprint.tsx + index.ts
        meta.ts                            # [Đã có] Metadata nhóm mục đích & danh sách styles
        index.ts                           # [Đã có]
      agenda-roadmap/                      # [Đã có 3/3 styles] Lộ trình 3–5 chặng kèm thời lượng
      section-divider/                     # [Đã có 3/3 styles] Editorial, Kinetic, Blueprint
      concept-definition/                  # [Đã có 3/3 styles] Tích hợp MathBlock (KaTeX)
      intuition-analogy/                   # [Đã có 3/3 styles] Cầu nối trực giác ↔ mô hình hình thức (MathBlock)
      key-takeaway-quote/                  # [Đã có 3/3 styles] Trích dẫn & luận điểm trọng tâm
      split-comparison/                    # [Đã có 3/3 styles] Editorial, Kinetic, Blueprint
      pillar-grid/                         # [Đã có 3/3 styles] Lưới 3–4 cột tự thích nghi
      visual-spotlight/                    # [Đã có 3/3 styles] Tích hợp DiagramFrame & 3 sơ đồ SVG mẫu
      timeline-evolution/                  # [Đã có 3/3 styles] Trục tiến hóa 3–5 mốc giai đoạn
      step-derivation/                     # [Đã có 3/3 styles] Tích hợp StepItem + MathBlock (KaTeX)
      code-walkthrough/                    # [Đã có 3/3 styles] Tích hợp CodeBlock + StepItem đồng bộ dòng
      worked-example/                      # [Đã có 3/3 styles] Đề bài dải trên + Ý tưởng & Lời giải StepItem
      summary-checklist/                   # [Đã có 3/3 styles] Checklist tổng kết + khung bài tập & tài liệu
      catalog-integrity.test.ts            # [Đã có] Unit tests kiểm chứng đủ 14 purposes × 3 styles = 42 slides
    registry.ts                            # [Đã có] Single source of truth: 42 entries, propSchema, buildMdx/JsxSnippet
    index.ts                               # [Đã có] Public API duy nhất của thư viện
  catalog/                                 # === PHẦN 2: APP CATALOG & PLAYGROUND (Đã có) ===
    components/
      CatalogSidebar.tsx                   # Menu phân cấp: Live Deck Demo -> 42 Slides (14 nhóm) -> Transitions -> Primitives -> AGENTS.md
      StagePreview.tsx                     # Sân khấu thử 16:9, Replay, Transition preset, Fullscreen, Step Preview & Print Mode
      PropsEditor.tsx                      # Chỉnh sửa live toàn bộ schema cho cả 14 mục đích slide
      CodeSnippetPanel.tsx                 # Sinh mã MDX / JSX live + nút Copy + bộ test splitMdxSlides
      AgentsDocViewer.tsx                  # Drawer đọc trực tiếp nội dung /AGENTS.md?raw
      PrimitivesLab.tsx                    # Sân khấu 1280×720 kiểm thử live 4 khối Primitives & Print Mode
      MdxCompilerLab.tsx                   # Trình biên dịch MDX nhiều slide live + hướng dẫn Next.js App Router
    data/
      demo-deck.ts                         # Bộ 8 slide bài giảng đầy đủ từ Lesson Intro đến Summary Checklist
    CatalogApp.tsx
```

---

## 2. Danh mục 14 Mục đích Slide (`slide purposes`)

Mỗi `purpose` giải quyết một nhiệm vụ sư phạm hoặc trình bày duy nhất trên khung hình chuẩn **1280×720 (`16:9`)**:

| Nhóm sư phạm | Thư mục (`purpose`) | Tên lớp Component | Trạng thái | Vai trò & Nội dung cốt lõi | Bố cục chuẩn (`1280×720`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **A. Mở đầu & Điều hướng** | `lesson-intro` | `LessonIntro*` | **✅ 3/3 styles** | Mở đầu bài học, chuyên đề hoặc bài thuyết trình chính | Lưới 12 cột bất đối xứng hoặc Hero Spotlight; gồm số bài, tiêu đề lớn, 3–4 mục tiêu và thông tin giảng viên |
| | `agenda-roadmap` | `AgendaRoadmap*` | **✅ 3/3 styles** | Trình bày cấu trúc toàn bài và phân bổ thời lượng | Danh sách 3–5 chặng đánh số lớn kèm mô tả ngắn và nhãn thời gian từng phần |
| | `section-divider` | `SectionDivider*` | **✅ 3/3 styles** | Ngắt nhịp chuyển sang chương mới hoặc chủ đề lớn tiếp theo | Số thứ tự chương cỡ đại làm điểm neo thị giác, tên phần mới và câu dẫn 1 dòng |
| **B. Kiến tạo lý thuyết** | `concept-definition` | `ConceptDefinition*` | **✅ 3/3 styles** | Phát biểu chính thức định nghĩa, định lý, tiên đề hoặc nguyên lý | Khung nhấn mạnh trung tâm cho phát biểu cốt lõi, kèm vùng ký hiệu và điều kiện biên |
| | `intuition-analogy` | `IntuitionAnalogy*` | **✅ 3/3 styles** | Cầu nối giữa trực giác đời thường và mô hình hình thức | Chia 2 vùng đối xứng ngang: bên trái là hình ảnh/ví dụ trực quan, bên phải là công thức/định nghĩa |
| | `key-takeaway-quote` | `KeyTakeawayQuote*` | **✅ 3/3 styles** | Nhấn mạnh một luận điểm then chốt, hệ quả hoặc trích dẫn kinh điển | Một câu phát biểu cỡ chữ lớn chiếm trọng tâm khung hình, kèm nguồn trích dẫn và bối cảnh |
| **C. Phân tích & Trực quan** | `split-comparison` | `SplitComparison*` | **✅ 3/3 styles** | Đối chiếu 2 phương pháp, 2 khái niệm hoặc trạng thái Trước — Sau | Hai cột độc lập có tiêu đề tương phản và các hàng tiêu chí đối xứng nhau |
| | `pillar-grid` | `PillarGrid*` | **✅ 3/3 styles** | Trình bày 3 hoặc 4 tính chất, phân loại hoặc trụ cột hệ thống | Lưới 3–4 thẻ dọc bằng nhau, mỗi thẻ gồm số thứ tự/icon, tiêu đề ngắn và 2–3 dòng giải thích |
| | `visual-spotlight` | `VisualSpotlight*` | **✅ 3/3 styles** | Trình diễn hình vẽ hình học, biểu đồ dữ liệu, kiến trúc hoặc SVG tương tác | Tỷ lệ 65/35: diện tích bên trái cho khung hình `DiagramFrame`, bên phải cho chú giải từng thành phần |
| | `timeline-evolution` | `TimelineEvolution*` | **✅ 3/3 styles** | Mô tả chuỗi phát triển lịch sử, các giai đoạn thuật toán hoặc lộ trình | Trục ngang hoặc dọc nối 3–5 mốc thời gian/giai đoạn kèm thẻ sự kiện gắn tại từng nút |
| **D. Chứng minh & Thực hành** | `step-derivation` | `StepDerivation*` | **✅ 3/3 styles** | Chứng minh toán học hoặc biến đổi công thức từng bước | Danh sách biến đổi dọc tích hợp `StepItem` + `MathBlock` để mở dần từng bước kèm lời giải thích bên lề |
| | `code-walkthrough` | `CodeWalkthrough*` | **✅ 3/3 styles** | Phân tích đoạn mã nguồn, thuật toán hoặc cấu trúc dữ liệu | Khung code định dạng rõ nét bên trái (60%) đi kèm thẻ phân tích logic/độ phức tạp bên phải (40%) |
| | `worked-example` | `WorkedExample*` | **✅ 3/3 styles** | Đề bài ví dụ minh họa tách bạch với hướng giải và lời giải chi tiết | Dải ngang phía trên đóng khung đề bài/giả thiết; vùng bên dưới chia 2 cột cho Ý tưởng và Các bước giải |
| **E. Tổng kết** | `summary-checklist` | `SummaryChecklist*` | **✅ 3/3 styles** | Chốt lại các ý cốt lõi cần nhớ và bài tập/hành động tiếp theo | 3–4 gạch đầu dòng tổng kết bên trái và khung ghi chú bài tập/tài liệu tham khảo bên phải |

---

## 3. Hệ thống 3 Phong cách Thị giác Chủ đạo (`visual styles`)

Tuân thủ nguyên tắc **Opinionated Specialization** trong `AGENTS.md`: mỗi cặp `(purpose, style)` là một component độc lập hoàn toàn, không dùng chung prop `theme`/`variant` để tránh phình logic và đạt độ tinh xảo tối đa. Toàn bộ hệ thống dùng chung bộ font tiếng Việt chuẩn **2+1** đã khai báo sẵn trong `index.html` và `src/index.css`: `Playfair Display` (`--font-serif`), `Plus Jakarta Sans` (`--font-sans`), và `JetBrains Mono` (`--font-mono`, `tabular-nums`).

### 3.1. `academic-editorial` — Học thuật Biên tập (Sáng ấm) *(Đã triển khai mẫu)*
* **Bối cảnh:** Bài giảng dài trên lớp sáng đèn, chuyên đề toán/lý thuyết, tài liệu xuất bản PDF để học viên in ấn.
* **Bảng màu:** Nền giấy ngà ấm `#FAF8F4`, nền thẻ phụ `#F3EFE6`, chữ chính `#18181B`, chữ phụ `#52525B`, màu nhấn chính xanh Cobalt `#1E40AF`, màu nhấn phụ đỏ đô `#9F1239`, đường kẻ mảnh `1px solid #DFD8CA` / `rgba(24, 24, 27, 0.15)`.
* **Typography:** Tiêu đề và số chương dùng Serif học thuật (`Playfair Display` — `font-serif`); nội dung dùng Sans sắc nét (`Plus Jakarta Sans` — `font-sans`); chỉ số và mã học phần dùng `JetBrains Mono` (`tabular-nums`).
* **Motion:** Tiết chế, mô phỏng nhịp biên tập (`scaleX` cho đường kẻ ngang, `opacity` + trượt nhẹ `y: 14–18px`, `ease: [0.22, 1, 0.36, 1]`, tôn trọng `useReducedMotion()`).

### 3.2. `obsidian-kinetic` — Sân khấu Tối Năng động (Tối sâu) *(Đã triển khai mẫu)*
* **Bối cảnh:** Thuyết trình sân khấu, video bài giảng ghi hình, demo sản phẩm công nghệ, màn hình độ tương phản cao.
* **Bảng màu:** Nền tối sâu `#07090F` kết hợp lớp lưới tọa độ mờ (`.obsidian-dot-grid`), bề mặt kính mờ `bg-white/[0.03]` kèm viền `border-white/10`, chữ chính `#FFFFFF`, chữ phụ `#CBD5E1` / `#94A3B8`, màu nhấn gradient Sky → Cyan → Indigo (`from-sky-300 via-cyan-200 to-indigo-300`), ánh sáng ambient radial mềm phía sau vùng trọng tâm.
* **Typography:** Sans hình học đậm (`Plus Jakarta Sans`, `font-extrabold tracking-[-0.03em]`) kết hợp `JetBrains Mono` cho chỉ số thẻ và mã học phần.
* **Motion:** Đàn hồi (`type: 'spring'`, `stiffness: 240, damping: 24, mass: 0.9`), `stagger` rõ nhịp, hiệu ứng nổi khối nhẹ (`scale: 0.96 -> 1`, tôn trọng `useReducedMotion()`).

### 3.3. `blueprint-studio` — Bản vẽ Kỹ thuật & Tư duy (Trung tính Lưới) *(Đã triển khai trọn bộ Tầng 1)*
* **Bối cảnh:** Chứng minh thuật toán, phân tích kiến trúc hệ thống, hình học trực quan, hướng dẫn thực hành từng bước.
* **Bảng màu:** Nền xám trắng kỹ thuật `#F4F6F9` phủ lưới chấm/ô vuông mảnh (`rgba(15, 23, 42, 0.06)`), thẻ trắng tinh `#FFFFFF` viền sắc nét `1px solid #CBD5E1`, chữ chính `#0F172A`, chữ phụ `#475569`, màu nhấn cam kỹ thuật `#EA580C` và xanh dương `#0284C7`.
* **Typography:** Kết hợp chữ không chân sắc nét (`Plus Jakarta Sans`) cho nội dung với đơn cách (`JetBrains Mono`, `tabular-nums`) cho nhãn bước, tọa độ, ký hiệu và mã nguồn.
* **Motion:** Nhanh, dứt khoát theo trục tọa độ (`duration: 0.24s`), làm nổi bật từng bước giải hoặc khối logic bằng khung viền nhấn.

### Bảng đối chiếu nhanh 3 phong cách

| Tiêu chí | `academic-editorial` | `obsidian-kinetic` | `blueprint-studio` |
| :--- | :--- | :--- | :--- |
| **Chế độ màu** | Sáng ấm (`#FAF8F4`) | Tối sâu (`#07090F`) | Sáng kỹ thuật (`#F4F6F9`) |
| **Cảm giác bề mặt** | Giấy in cao cấp, đường kẻ mảnh | Kính mờ, lưới tọa độ & ambient glow | Thẻ phẳng viền nét trên nền lưới |
| **Font tiêu đề** | `Playfair Display` (Serif) | `Plus Jakarta Sans` (Bold Sans) | `Plus Jakarta Sans` + `JetBrains Mono` |
| **Màu nhấn chủ đạo** | Xanh Cobalt (`#1E40AF`) | Sky / Cyan / Indigo Gradient | Cam kỹ thuật (`#EA580C`) |
| **Nhịp Motion** | Mềm mại, tiết chế (`cubic-bezier`) | Đàn hồi (`spring`), nổi khối | Nhanh, dứt khoát theo trục |
| **Thế mạnh nội dung** | Định lý, lý thuyết, bài giảng dài | Mở đầu, keynote, demo sản phẩm | Chứng minh từng bước, code, sơ đồ |

---

## 4. Kế hoạch Thực hiện Chi tiết (4 Giai đoạn — 14 Ngày)

Lộ trình chia thành **4 giai đoạn tuần tự**, đảm bảo kế thừa trực tiếp nền tảng đã có và mở rộng dần theo mức độ ưu tiên sử dụng thực tế.

### Giai đoạn 1: Core Engine, Primitives & Quy chuẩn (Ngày 1 – Ngày 2) — ✅ Hoàn thành
* **Mục tiêu:** Hoàn thiện bộ khung kỹ thuật của `src/slide-kit/` và ứng dụng Catalog cơ bản để mọi component sau này chỉ việc cắm vào `registry.ts` là chạy ngay.
* **Tiến độ & công việc cụ thể:**
  - [x] Khởi tạo `AGENTS.md` tại thư mục gốc, khóa cứng **Stage Contract (`1280×720`)**, quy tắc đặt tên file/class và quy trình đăng ký 4 bước.
  - [x] Xây dựng hoàn chỉnh `src/slide-kit/engine/` (`SlideStage`, `SlideDeck`, `StepContext` kèm `printMode`, `transitions`, `types`) kèm unit tests (`navigation.test.ts`).
  - [x] Xây dựng lớp MDX (`mdx-components.tsx`, `splitMdxSlides.ts`) kèm unit tests (`splitMdxSlides.test.ts`).
  - [x] Dựng hoàn chỉnh ứng dụng Catalog (`src/catalog/`): `CatalogSidebar`, `StagePreview` (Replay, Fullscreen, đổi Transition, chuyển tab Preview / MDX-JSX), `PropsEditor`, `CodeSnippetPanel`, `AgentsDocViewer`, `Live Deck Demo`, `Transitions Gallery` và `Primitives Lab`.
  - [x] Hoàn thiện `src/slide-kit/primitives/`: `MathBlock.tsx` (KaTeX), `CodeBlock.tsx` (highlight dòng & Step-sync), `StepItem.tsx` (`fade-up`/`fade`/`highlight`/`reveal` + `printMode`) và `DiagramFrame.tsx` kèm unit tests (`primitives.test.ts`) và export ra `mdx-components.tsx` + `index.ts`.
* **Tiêu chí hoàn thành (Definition of Done):** Chạy thử mượt bộ deck mẫu trong `SlideDeck`, unit tests (`npx --yes tsx --test`) đạt 100%, và cả 4 primitives sẵn sàng để nhúng vào các slide Tầng 1.

---

### Giai đoạn 2: Xây dựng Bộ Lõi Tầng 1 — 6 Mục đích Thiết yếu (Ngày 3 – Ngày 6) — ✅ Hoàn thành (18/18 components)
* **Mục tiêu:** Hoàn thiện **18 components** (`6 purposes × 3 styles`) đủ sức biên soạn trọn vẹn một bài giảng học thuật hoàn chỉnh.
* **Lịch trình chi tiết:**
  * **Ngày 3 — Nhóm Mở đầu & Chuyển chương:**
    - [x] `lesson-intro`: `LessonIntroEditorial` (`academic-editorial`), `LessonIntroKinetic` (`obsidian-kinetic`).
    - [x] `lesson-intro`: Bổ sung `LessonIntroBlueprint` (`blueprint-studio`) và cập nhật `lesson-intro/meta.ts`.
    - [x] `section-divider`: `SectionDividerEditorial`, `SectionDividerKinetic`, `SectionDividerBlueprint`.
  * **Ngày 4 — Nhóm Lý thuyết & Đối chiếu:**
    - [x] `concept-definition`: `ConceptDefinitionEditorial`, `ConceptDefinitionKinetic`, `ConceptDefinitionBlueprint` (tích hợp `MathBlock` cho định lý/công thức).
    - [x] `split-comparison`: `SplitComparisonEditorial`, `SplitComparisonKinetic`, `SplitComparisonBlueprint`.
  * **Ngày 5 — Nhóm Trực quan & Chứng minh từng bước:**
    - [x] `visual-spotlight`: `VisualSpotlightEditorial`, `VisualSpotlightKinetic`, `VisualSpotlightBlueprint` (tích hợp `DiagramFrame` cho hình vẽ SVG/Canvas).
    - [x] `step-derivation`: `StepDerivationEditorial`, `StepDerivationKinetic`, `StepDerivationBlueprint` (tích hợp `StepItem` và `MathBlock` để hiện từng dòng biến đổi).
  * **Ngày 6 — Rà soát đồng bộ & Đăng ký Registry:**
    - [x] Cập nhật đầy đủ `defaultProps`, `propSchema`, `buildMdxSnippet`, `buildJsxSnippet` vào `src/slide-kit/registry.ts`.
    - [x] Export toàn bộ 18 components ra `src/slide-kit/mdx/mdx-components.tsx` và `src/slide-kit/index.ts`.
    - [x] Nâng cấp `PropsEditor`, `StagePreview` (Step Preview + Print Mode), `Live Deck Demo` (6 slide Tầng 1) và kiểm tra trực quan độ tương phản & bố cục `1280×720` trên trình duyệt.

---

### Giai đoạn 3: Mở rộng Bộ Chuyên sâu Tầng 2 — 8 Mục đích Còn lại (Ngày 7 – Ngày 11) — ✅ Hoàn thành (42/42 components)
* **Mục tiêu:** Bổ sung **24 components** (`8 purposes × 3 styles`) để phủ kín các tình huống giảng dạy bài tập, lập trình và thuyết trình tổng hợp.
* **Lịch trình chi tiết:**
  * **Đợt 3A — Nhóm Thực hành & Kỹ thuật (Ngày 7 – Ngày 9):**
    - [x] `code-walkthrough` (3 styles): Kết nối `CodeBlock` + `StepItem` để highlight từng khối lệnh tương ứng với giải thích bên phải.
    - [x] `worked-example` (3 styles): Tách rõ vùng Đề bài (cố định phía trên) và vùng Ý tưởng + Lời giải từng bước (phía dưới).
    - [x] `pillar-grid` (3 styles): Hỗ trợ linh hoạt cấu hình 3 cột hoặc 4 cột đều nhau.
    - [x] `timeline-evolution` (3 styles): Hỗ trợ 3–5 mốc giai đoạn theo trục ngang.
  * **Đợt 3B — Nhóm Điều hướng & Tổng kết (Ngày 10 – Ngày 11):**
    - [x] `agenda-roadmap` (3 styles): Danh sách lộ trình kèm nhãn thời lượng.
    - [x] `intuition-analogy` (3 styles): Bố cục cầu nối trực quan — hình thức tích hợp `MathBlock`.
    - [x] `key-takeaway-quote` (3 styles): Slide nhấn mạnh luận điểm trọng tâm.
    - [x] `summary-checklist` (3 styles): Tổng kết bài học và giao bài tập/tài liệu.

---

### Giai đoạn 4: Tích hợp Next.js App Router, MDX Compiler & Xuất bản PDF (Ngày 12 – Ngày 14) — ✅ Hoàn thành
* **Mục tiêu:** Hoàn thiện luồng biên dịch MDX (`@mdx-js/mdx` + GFM + KaTeX), chế độ tổng quan slide (`O`), chế độ xuất PDF (`?print=1` khổ `1280×720`), gói tài liệu tích hợp Next.js App Router và kiểm thử hồi quy toàn bộ 42 components.
* **Công việc đã hoàn thành:**
  1. **Ngày 12 — MDX Compiler Pipeline:**
     - [x] Cài đặt `@mdx-js/mdx`, `remark-gfm`, `remark-math`, `rehype-katex`, `katex`.
     - [x] Xây dựng `src/slide-kit/mdx/compileMdxDeck.ts` (kết hợp `splitMdxSlides`, YAML frontmatter parser và `slideMdxComponents`) chạy đồng nhất trên cả Next.js Server Components lẫn trình duyệt, kèm màn hình **MDX Deck Compiler** trong Catalog và mẫu `lib/slides.ts` trong `docs/nextjs-adapter/README.md`.
  2. **Ngày 13 — Routing & Tối ưu Trải nghiệm Trình chiếu:**
     - [x] Hoàn thiện mẫu route `app/decks/[slug]/page.tsx` đọc `searchParams` (`?s=` và `?print=1`) ngay trên Server để truyền `initialSlide` và `printMode` vào `SlideDeck`.
     - [x] Bổ sung chế độ lưới tổng quan **Slide Overview** (phím `O` hoặc nút trên thanh điều khiển) thu nhỏ toàn bộ các slide theo tỷ lệ `scale(0.24)` để nhảy nhanh tới bất kỳ trang nào.
  3. **Ngày 14 — Chế độ Xuất PDF (`?print=1`) & Kiểm thử Toàn diện:**
     - [x] Cấu hình layout in khổ ngang chuẩn `1280px × 720px` (`@page { size: 1280px 720px; margin: 0; }`) khi truy cập URL kèm `?print=1` hoặc nhấn nút Xuất PDF, tự động mở hiển thị đầy đủ mọi `Step` / `StepItem` / `CodeBlock`.
     - [x] Kiểm thử hồi quy toàn bộ 42 components (`14 purposes × 3 styles`), MDX compiler, Overview và Print mode qua `tsc --noEmit`, unit tests và trình duyệt thực tế.

---

## 5. Checklist Nghiệm thu Mỗi Slide Component

Trước khi đánh dấu hoàn thành bất kỳ component mới nào trong `src/slide-kit/slides/`, bắt buộc kiểm tra 6 tiêu chí sau (đồng bộ với `AGENTS.md`):

- [x] **Đúng vị trí, chỉ thị Client & tên gọi:** Có `'use client';` ở dòng 1 (nếu dùng hook/Motion), nằm tại `src/slide-kit/slides/<purpose>/<style>/<PurposePascal><StylePascal>.tsx` và export qua `index.ts`.
- [x] **Tuân thủ Stage Contract `1280×720`:** Bao phủ trọn vẹn `w-full h-full relative overflow-hidden`, không dùng breakpoint `sm:`/`md:`/`lg:` làm biến dạng nội dung bên trong, không tràn chữ (overflow) với dữ liệu mẫu.
- [x] **Độc lập tuyệt đối:** Không import từ `src/catalog/`, không dùng Node.js API trong UI, không trộn lẫn bảng màu hay font chữ của 2 phong cách khác nhau.
- [x] **Khả năng đọc từ xa & Tương phản:** Đạt WCAG AA; tiêu đề chính `44px–60px`, tiêu đề phụ/thẻ `16px–24px`, mô tả đọc rõ trên sân khấu `1280×720` (tối thiểu `18px–22px` cho các slide giảng dạy nội dung chính).
- [x] **Motion an toàn & Tương thích Print/PDF:** Tôn trọng `useReducedMotion()`; khi tắt animation hoặc ở chế độ in (`printMode = true`), toàn bộ nội dung và các bước ẩn (`<Step>` / `StepItem`) hiển thị rõ ràng, không kẹt ở `opacity: 0`.
- [x] **Đã đăng ký đầy đủ:** Có `sampleProps`, `buildMdxSnippet`, `buildJsxSnippet`, `propSchema` trong `src/slide-kit/registry.ts`, cập nhật `<purpose>/meta.ts`, re-export tại `src/slide-kit/index.ts`, và ánh xạ trong `src/slide-kit/mdx/mdx-components.tsx`.
