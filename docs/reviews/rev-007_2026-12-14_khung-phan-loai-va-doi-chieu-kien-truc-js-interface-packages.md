# Đánh giá `rev-007`: Khung Phân loại Thống nhất & Đối chiếu Kiến trúc `js-interface-packages`

**Ngày lập:** 2026-12-14  
**Phạm vi:** `@webdocs/scene-renderer`, `@webdocs/domain-visuals`, `slidekit-studio`, `remotion-studio`, `mdx-book-studio` (+ `fastdocs`)  
**Tiền nhiệm (Trước đó):** [rev-006](rev-006_2026-12-14_tai-danh-gia-component-hien-thi-va-tich-hop-js-compute-sau-plan-015-016.md) · [plan-016](../plans/plan-016_2026-12-14_kien-truc-khung-chung-va-component-theo-mien-js-interface-packages.md) · [plan-017](../plans/plan-017_2026-12-14_nang-cap-tinh-khoa-hoc-va-dong-bo-sau-js-interface-packages.md)  
**Kế nhiệm (Tiếp theo):** [plan-018](../plans/plan-018_2026-12-14_chuan-hoa-cau-truc-thu-muc-6-ngan-js-interface-packages.md)

> [!NOTE]
> Tài liệu này là **bản đồ tư duy thiết kế chuẩn** cho toàn bộ `js-interface-packages`: giúp nhìn một lần là thấy ngay **một component thuộc loại nào, phải đặt ở đâu, tuân theo hợp đồng nào, và 3 studio đang đối xứng với nhau ra sao**.

---

## 1. Khung Phân loại Thống nhất 5 Loại Component (Loại A → Loại E)

Mọi component trong hệ sinh thái `js-interface-packages` đều quy về **đúng 1 trong 5 loại** sau, phân biệt theo **mức độ phụ thuộc môi trường (Medium)** và **ngữ nghĩa môn học (Domain)**:

| Mã loại | Tên gọi chuẩn | Vai trò thiết kế | Phụ thuộc môi trường | Phụ thuộc môn học | Nguồn chân lý (Single Source of Truth) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Loại A** | **Runtime, Sân khấu & Vòng đời** *(Stage & Lifecycle Shell)* | Khởi tạo khung hiển thị, điều phối thời gian/bước/trang, ngữ cảnh theme, bảo vệ quyền đọc và in ấn. | **Tuyệt đối đặc thù** | Không | Riêng từng studio (`engine/`, `core/`, `reader/`) |
| **Loại B** | **Bố cục & Khung Sư phạm Thuần** *(Pure Medium Layouts)* | Dàn trang bài giảng/slide/chương sách (mở đầu, so sánh 2 cột, định lý, chứng minh, bài tập, tổng kết). | **Đặc thù môi trường** | Không (trung lập môn học) | `slidekit-studio/layouts/`, `remotion-studio/@lib/general`, `mdx-book-studio/src/reader/block-view.tsx` |
| **Loại C** | **Nguyên tử Nội dung Phổ thông** *(Universal Content Primitives)* | Công thức KaTeX, khối mã nguồn, bảng dữ liệu, callout, chú thích, thẻ KPI dùng mọi môn. | Nhẹ / Trung tính | Không | `slidekit-studio/primitives/`, `remotion-studio/@lib/core` + `charts` + `code`, `mdx-book-studio/src/reader/` |
| **Loại D** | **Component Đặc thù Theo Miền** *(Domain Visuals)* | Biểu diễn trực quan tri thức Toán, Vật lý, Hóa học, Thống kê, Thuật toán (bảng biến thiên, nguyên tử Bohr, mạch điện, đồ thị, hộp...). | **Tách đôi:**<br>• **D1 (Lõi thuần):** Không<br>• **D2 (Lớp bọc):** Gắn theme/timeline studio | **Có (5 miền)** | • **D1:** `@webdocs/domain-visuals` (26 component)<br>• **D2:** `domains/` (`slidekit`), `domainVisuals.tsx` (`remotion`), `reader/domains/` (`mdx-book`) |
| **Loại E** | **Lõi Hình học & Tính toán `SceneIR`** *(Compute-Driven Scene Renderer)* | Kết xuất đồ họa vector chính xác từ 12 gói `js-compute-packages` (`SceneIR`, `renderSvg`, `renderCanvas`) kèm hit-test và KaTeX overlay. | Không (nhận `playback`, `theme`) | **12 gói Toán–Lý–Hóa** | `@webdocs/scene-renderer` (`UnifiedSceneView`) + `@webdocs/domain-visuals/adapters` |

---

## 2. Ma trận So sánh Trực diện Giữa 2 Gói Lõi & 3 Studio

Bảng dưới đây đặt **2 gói lõi dùng chung** cạnh **3 studio đầu ra** trên cùng 8 trục kiến trúc để nhìn rõ sự đối xứng:

| Trục so sánh | `@webdocs/scene-renderer` *(Lõi E)* | `@webdocs/domain-visuals` *(Lõi D1)* | `slidekit-studio` *(Slide `:3002`)* | `remotion-studio` *(Video `:3003`)* | `mdx-book-studio` & `fastdocs` *(Sách `:3100` / `:3000`)* |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Đầu ra & Khung hình** | Vector SVG thuần (`viewBox` khóa tỷ lệ) | Vector SVG & HTML SSR-safe (`progress: 0..1`) | Sân khấu cố định **`1280×720`** (`16:9`) | Timeline **`1920×1080` / `1080×1920`** (`30fps`) | Trang đọc dài + **Lật trang & In PDF** (`paged.css`) |
| **Trục điều khiển** | `playback: { stepIndex, progress, animatePaths }` | `progress = 1` (tĩnh) hoặc `0..1` (động), `latexMode` | **`StepContext`** (`currentStep`, `printMode`, `useReducedMotion`) | **`useSafeFrame()`** + `interpolate` (cấm CSS anim) | **`BookStyleContext`** + `ReaderOptions` + **`reader-gate`** |
| **Hệ Theme & WCAG AA** | 8 theme giao diện ↔ 12 theme compute (≥ 4.5) | `VisualThemeTokens` ánh xạ từ `scene-renderer` (≥ 4.5) | `academic-editorial`, `obsidian-kinetic`, `blueprint-studio` | `dark`, `light`, `paper`, `chalkboard`, `contrast` | `classic`, `modern`, `notebook` |
| **Loại A (Shell / Runtime)** | `viewport`, `playback`, `hit-test`, `latex-overlay` | `theme.ts`, `math-label.tsx`, `schemas/` | `SlideStage`, `SlideDeck`, `StepContext`, `transitions/`, `animations/` | `useSafeFrame`, `useVideoTheme`, `StageLayout`, `StaticFrameProvider` | `BookPage`, `BookToc`, `PageTurner`, `LockedLesson`, `ProgressProvider` |
| **Loại B (Bố cục thuần)** | — | — | **`layouts/`** (16 nhóm layout + `BentoShowcaseGrid`, `MarginaliaLayout`...) | **`@lib/general`** (`TitleCard`, `SplitFrame`, `ComparisonFrame`, `FocusInsetFrame`...) | `BlockView` (`Theorem`, `Proof`, `Example`, `ExerciseView`, `SolutionsTabs`) |
| **Loại C (Nguyên tử chung)** | — | `CodeWindowView`, `CodeDiffView` | `primitives/` (36 primitives: `MathBlock`, `CodeBlock`, `DataTableBlock`...) | `@lib/core` (`Latex`, `KineticText`, `Fade`) + backdrop | `CodeView`, `renderInline`, `BookImage`, `AudioView`, `VideoView`, `SimulationView` |
| **Loại D (Miền chuyên môn)** | — | **26 component D1** (`math`, `physics`, `chemistry`, `charts`, `code`) + `schemas` | **`domains/`** (26 `Slide*` wrapper + `animateOnStep`) + 18 slide môn học (6×3) | **`domainVisuals.tsx`** (26 `Domain*` wrapper) + **`@lib/*`** (136+ component mở rộng) | **`reader/domains/`** (`DomainFigureView` + thẻ MDX `<DomainFigure>`) |
| **Loại E (`js-compute`)** | **`UnifiedSceneView`** (12/12 primitives + `type`/`kind`) | **`adapters/`** (12/12 gói Toán–Lý–Hóa) | `FastSceneSvg`, `FastSceneInteractive` → `UnifiedSceneView`; `FastSceneCanvas` | `SceneIRCanvas` → `UnifiedSceneView`; adapter trong `jsCompute.tsx` | `FastSceneView` → `UnifiedSceneView` + `fallbackSvg` in ấn (`<FastFigure>` + `<DomainFigure engine src>`) |

---

## 3. Bản đồ Đối xứng Cấu trúc Thư mục (Structural Symmetry Map)

```text
js-interface-packages/
├── scene-renderer/src/                    [LOẠI E — Lõi SceneIR 12/12]
│   ├── UnifiedSceneView.tsx               ← Điểm vẽ chung duy nhất cho FastScene* / SceneIRCanvas / FastSceneView
│   ├── theme-bridge.ts · viewport.ts · playback.ts · latex-overlay.ts · hit-test.ts
│
├── domain-visuals/src/                    [LOẠI D1 — Lõi 26 Component Miền + 12/12 Adapters + Schemas]
│   ├── theme.ts · math-label.tsx          ← VisualThemeTokens (WCAG AA) + SvgMathLabel (KaTeX tùy chọn)
│   ├── math/ · physics/ · chemistry/ · charts/ · code/
│   ├── adapters/index.ts                  ← Pure adapters cho đủ 12/12 gói js-compute-packages
│   └── schemas/index.ts                   ← Schema kiểm định build-time (thuần TS, zero React)
│
├── slidekit-studio/src/slide-kit/         [STUDIO SLIDE 1280×720]
│   ├── engine/                            ← [Loại A] SlideStage, SlideDeck, StepContext, transitions, animations
│   ├── layouts/                           ← [Loại B] Bố cục slide thuần (16 purpose + chrome primitives)
│   ├── primitives/                        ← [Loại C] 36 nguyên tử nội dung phổ thông
│   ├── domains/{math,physics,chemistry,charts,code}/  ← [Loại D2] 26 Slide* wrapper + useSlideDomainProgress
│   ├── slides/                            ← [Loại B+D] 26×3 = 78 template (6×3 đã nối domains/*)
│   └── compute/                           ← [Loại E] FastSceneSvg, FastSceneInteractive, FastSceneCanvas, FastTableView
│
├── remotion-studio/src/                   [STUDIO VIDEO FRAME-BASED]
│   ├── libs/core/                         ← [Loại A+C] useSafeFrame, useVideoTheme, Latex, KineticText, backdrops
│   ├── libs/general/                      ← [Loại B] StageLayout, SplitFrame, TitleCard, ComparisonFrame
│   ├── libs/{math,physics,chemistry,charts,code}/     ← [Loại D2 mở rộng] 136+ component diễn hoạt chuyên sâu
│   ├── adapters/domainVisuals.tsx         ← [Loại D2 chuẩn] 26 Domain* wrapper (useSafeFrame + useVideoTheme)
│   └── adapters/jsCompute.tsx             ← [Loại E] SceneIRCanvas + adapter compute
│
└── mdx-book-studio/src/                   [STUDIO SÁCH MDX & IN ẤN]
    ├── core/                              ← [Loại A+D+E schema] BLOCKS, FastSceneBlock, DomainFigureBlock
    ├── compiler/                          ← Kiểm tra tĩnh, validateDomainVisualData, runFastFigure, runDomainFigure
    ├── reader/                            ← [Loại A+B+C] BookPage, BlockView, ExerciseView, LockedLesson, paged.css
    ├── reader/domains/                    ← [Loại D2] DomainFigureView (useBookStyle)
    └── reader/fast-scene-view.tsx         ← [Loại E] FastSceneView (Web tương tác + fallbackSvg in ấn)
```

### 3.1. Đề xuất Cấu trúc Thư mục Chuẩn hóa Đồng nhất (Canonical 6-Slot Skeleton)

Nhìn vào cây thư mục hiện tại ở Mục 3, có thể thấy 3 studio đã **đồng nhất về vai trò 5 loại component**, nhưng vẫn **lệch nhau về tên thư mục** (`engine/` vs `libs/core/` vs `reader/`; `compute/` vs `adapters/`; `layouts/` vs `libs/general/`). Hoàn toàn có thể chuẩn hóa cả 3 thư viện về **cùng một bộ khung xương 6 ngăn (6-Slot Skeleton)** — trong đó **tên thư mục giống nhau 100%**, chỉ khác các tệp đặc thù bên trong:

```text
<studio-library-root>/                     # slidekit: src/slide-kit/ | remotion: src/ | mdx-book: src/reader/
├── core/                                  # [Loại A] Runtime, Stage, Theme, Context, Hooks, Types
├── layouts/                               # [Loại B] Khung bố cục thuần (không gắn môn học)
├── primitives/                            # [Loại C] Nguyên tử nội dung phổ thông (KaTeX, Code, Table, Callout)
├── domains/                               # [Loại D2] Lớp bọc @webdocs/domain-visuals + mở rộng riêng từng studio
│   ├── math/
│   ├── physics/
│   ├── chemistry/
│   ├── charts/
│   ├── code/
│   └── index.ts
├── compute/                               # [Loại E] Cầu nối @webdocs/scene-renderer (UnifiedSceneView) & 12 gói fast*
├── medium/                                # [Đặc thù đầu ra] Slide templates (slides/) | Video compositions | Book blocks
└── index.ts                               # Public API duy nhất của thư viện
```

#### Bảng Ánh xạ Từ Hiện tại → Cấu trúc Chuẩn hóa 6 Ngăn

| Ngăn chuẩn | `slidekit-studio` (`src/slide-kit/`) | `remotion-studio` (`src/`) | `mdx-book-studio` (`src/reader/` *) |
| :--- | :--- | :--- | :--- |
| **`core/`** *(Loại A)* | Đổi/bọc `engine/` → `core/` (`SlideStage`, `SlideDeck`, `StepContext`, `transitions/`, `animations/`) | Gom `libs/core/` → `core/` (`useSafeFrame`, `useVideoTheme`, `StageLayout`, `StaticFrameProvider`) | Giữ `src/core/` (DAG chung) + gom shell đọc (`BookPage`, `BookToc`, `PageTurner`, `LockedLesson`) vào `reader/core/` |
| **`layouts/`** *(Loại B)* | Đã có `layouts/` (16 purpose + layout chrome) | Gom `libs/general/` (`SplitFrame`, `TitleCard`, `ComparisonFrame`, `FocusInsetFrame`) → `layouts/` | Tách phần dàn khối học thuật (`BlockView`, `ExerciseView`, `SolutionsTabs`, `StatementList`) → `reader/layouts/` |
| **`primitives/`** *(Loại C)* | Đã có `primitives/` (36 primitives) | Gom nguyên tử chung (`Latex`, `KineticText`, `Fade`, backdrops) → `primitives/` | Gom `CodeView`, `renderInline`, `BookImage`, `AudioView`, `VideoView`, `SimulationView` → `reader/primitives/` |
| **`domains/`** *(Loại D2)* | Đã có `domains/{math,physics,chemistry,charts,code}` | Gom `adapters/domainVisuals.tsx` + `libs/{math,physics,chemistry,charts,code}` → `domains/{...}/` | Mở rộng `reader/domains/` (`DomainFigureView` + phân nhóm theo 5 miền khi bổ sung wrapper chuyên sâu) |
| **`compute/`** *(Loại E)* | Đã có `compute/` (`FastSceneSvg`, `FastSceneInteractive`, `FastSceneCanvas`, `FastTableView`) | Chuyển `adapters/jsCompute.tsx` → `compute/` (`SceneIRCanvas` + 12-package builders/adapters) | Chuyển `reader/fast-scene-view.tsx` → `reader/compute/fast-scene-view.tsx` |
| **`medium/`** *(Đặc thù đầu ra)* | `slides/` (78 template `purpose/style`) + `mdx/` | `examples/` (compositions Video) + `showcase/` | `src/compiler/` + `src/server/` + `reader/themes/` (`classic`, `modern`, `notebook`, `paged.css`) |

> [!TIP]
> **\*Lưu ý riêng với `mdx-book-studio`:** Giữ nguyên kiến trúc **4 phần ở cấp `src/`** (`core/`, `compiler/`, `reader/`, `server/`) để bảo toàn `tests/architecture.test.ts`; việc chuẩn hóa 6 ngăn áp dụng gọn bên trong `src/reader/` (tức `reader/core/`, `reader/layouts/`, `reader/primitives/`, `reader/domains/`, `reader/compute/`).
>
> **Nguyên tắc chuyển đổi không gãy (Zero-Breaking-Change):** Khi thực hiện chuẩn hóa tên thư mục ở một kế hoạch tái cấu trúc sau này, giữ barrel re-export tại các đường dẫn cũ (`engine/`, `libs/*`, `adapters/`) để 100% import và test hiện có tiếp tục chạy xanh.

---

## 4. Cây Quyết định Thiết kế Khi Thêm Component Mới

Mỗi khi phát triển thêm tính năng hoặc component hiển thị mới, áp dụng đúng luồng quyết định dưới đây để tránh lặp lại tình trạng "đặt nhầm tầng" như trước đây:

```mermaid
flowchart TD
  Start["Cần thêm một Component Hiển thị mới"] --> Q1{"Có phải hình vẽ trực tiếp từ SceneIR của js-compute-packages?"}
  Q1 -- "Có" --> E["Đặt tại @webdocs/scene-renderer (UnifiedSceneView) hoặc js-compute/ir"]
  Q1 -- "Không" --> Q2{"Có gắn với kiến thức Miền (Toán, Lý, Hóa, Thống kê, Thuật toán) và dùng được cho >= 2 studio?"}
  Q2 -- "Có" --> D["Tạo lõi thuần tại @webdocs/domain-visuals (Loại D1) + schema + adapter → Bọc Loại D2 ở 3 studio"]
  Q2 -- "Không" --> Q3{"Là khung sân khấu / bố cục / tương tác riêng của 1 môi trường (Slide 1280×720, Video timeline, Sách MDX)?"}
  Q3 -- "Có" --> AB["Đặt vào đúng studio: layouts/ (Slide), @lib/general (Video), reader/ (Sách) — Loại A/B"]
  Q3 -- "Không" --> C["Đặt vào nhóm Nguyên tử Nội dung Phổ thông (Loại C) của studio tương ứng"]
```

### 5 Bất biến Bắt buộc (Non-Negotiable Invariants)
1. **Không hardcode màu, phông hay ID SVG:** Component D1/E chỉ đọc màu từ `VisualThemeTokens` / `resolveUnifiedTheme` (đạt WCAG AA ≥ 4.5) và sinh `<marker>` / `<defs>` ID bằng `useId()` + `idPrefix` (không chứa dấu `:`).
2. **Mọi component D1 phải thuần React/SVG & SSR-safe:** Mặc định `progress = 1` để chạy tĩnh cho Slide/Sách; nhận `progress: 0..1` cho Video (`useSafeFrame()`) hoặc Slide step (`useSlideDomainProgress()`). Cấm `Math.random()`, `Date.now()`, CSS animation không xác định.
3. **Mọi dữ liệu miền phải có Schema kiểm định ở Build-time:** Khi thêm component vào `@webdocs/domain-visuals`, bắt buộc khai báo schema trong `src/schemas/index.ts` để `mdx-book-studio` chặn lỗi ngay lúc biên dịch (`tệp:dòng:cột`).
4. **Một công thức — Một chuẩn LaTeX:** Ký hiệu Toán–Lý–Hóa nâng cao hỗ trợ KaTeX với `trust: false` (`latexMode` trong `domain-visuals`, `latexOverlay` trong `scene-renderer`, `<Latex />` trong `remotion-studio`).
5. **Tôn trọng ranh giới kiến trúc từng dự án:** `slidekit-studio/src/slide-kit/` không import `src/catalog/`; `remotion-studio/src/libs/*` không import chéo giữa các miền; `mdx-book-studio` giữ nghiêm DAG 4 phần (`core` ← `compiler` | `reader` | `server`).

---

## 5. Thang điểm Đồng bộ Kiến trúc (Sau `plan-015` → `plan-017`) & Kỷ luật Phát triển

| Trục đánh giá | Mức độ hiện tại | Cơ sở đã kiểm chứng |
| :--- | :--- | :--- |
| **1. Đồng bộ hình vẽ `SceneIR` (`js-compute`)** | **9.5 / 10** | `UnifiedSceneView` đủ 12/12 primitive + `type`/`kind`, Visual Parity Test pass 12/12 gói ở `@webdocs/scene-renderer` (9/9 tests). |
| **2. Chia sẻ Component Miền (Toán–Lý–Hóa–Biểu đồ–Code)** | **9.0 / 10** | `@webdocs/domain-visuals` (26 component, 12/12 adapters, `schemas/`, `latexMode`), phủ đồng bộ cả 3 studio & `fastdocs`. |
| **3. Tách bạch Chung vs Đặc thù (Loại A–E)** | **9.0 / 10** | `slidekit-studio` đã tách `layouts/` vs `domains/` (26/26 tests); `mdx-book-studio` giữ nguyên DAG 4 phần; `remotion-studio` giữ 154+ tests + Showcase. |
| **4. An toàn DOM, SSR & Kiểm định Build-time** | **9.5 / 10** | Khử trùng `<marker id>`, WCAG AA ≥ 4.5 trên 8 theme, schema `<DomainFigure>` tại `parse-lesson.ts`, `compile-baseline` & `next build` xanh. |
| **5. Độ sâu Đặc thù Từng Môi trường** | **9.5 / 10** | Slide giữ sân khấu `1280×720` + `StepContext`; Video giữ `useSafeFrame()` + 136+ component animation; Sách giữ `reader-gate` + `paged.css` + `fallbackSvg`. |

### 4 Quy tắc Kỷ luật khi Mở rộng về sau
- **Quy tắc 1 (Ưu tiên dùng lại trước khi viết mới):** Trước khi tạo component mới trong một studio, kiểm tra `@webdocs/domain-visuals` (26 component) và `@webdocs/scene-renderer` (`UnifiedSceneView`).
- **Quy tắc 2 (Thay đổi ở Lõi = Kiểm chứng Cả 6 Gói):** Bất kỳ chỉnh sửa nào ở `@webdocs/scene-renderer` hoặc `@webdocs/domain-visuals` đều phải chạy `build` + `test` ở 2 gói lõi, 3 studio và `sync-mdx-books` sang `fastdocs`.
- **Quy tắc 3 (Không trộn lớp Tính toán vào lớp Hiển thị):** Tính toán khoa học nằm ở 12 gói `js-compute-packages` → chuyển đổi ở `@webdocs/domain-visuals/adapters` → hiển thị ở Lõi D1/E hoặc Shell của studio.
- **Quy tắc 4 (Giữ bản sắc từng đầu ra):** Slide phục vụ trình chiếu sắc nét từng bước (`1280×720`), Video phục vụ diễn hoạt liên tục theo frame (`useSafeFrame`), Sách phục vụ đọc sâu, tra cứu, bảo vệ bài khóa (`reader-gate`) và in ấn (`paged.css`).
