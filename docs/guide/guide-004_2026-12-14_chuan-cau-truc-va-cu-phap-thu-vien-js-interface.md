# Hướng dẫn Chuẩn Cấu trúc & Cú pháp Thư viện `js-interface-packages` (`guide-004` · Đặc tả Kiến trúc v2.1)

- **Ngày:** 2026-12-14 · **Cập nhật v2.0:** 2026-12-17 · **Cập nhật v2.1:** 2026-12-20 (`plan-070` — Ma trận 5 trục & Khóa CI Mục 23)
- **Phạm vi:** Toàn bộ các gói mới và hiện có trong `js-interface-packages/` (Kiến trúc *"1 Nguồn Chân lý — 3 Hình thái Trình diễn"*)
- **Tiền nhiệm (Trước đó):** [guide-003](guide-003_2026-12-12_thiet-ke-chuan-cac-goi-js-compute-va-jsatlas.md) · [rev-011](../reviews/rev-011_2026-12-14_tai-danh-gia-cau-truc-src-va-thu-muc-goc-js-interface-packages-sau-plan-021.md) · [plan-021](../plans/plan-021_2026-12-14_don-sach-artifact-cuc-bo-va-tach-test-2-goi-loi-js-interface-packages.md)
- **Kế nhiệm / Liên quan:** [rev-022](../reviews/rev-022_2026-12-16_danh-gia-tuan-thu-js-interface-theo-guide-004.md) · [rev-053](../reviews/rev-053_2026-12-17_so-sanh-doi-chieu-component-nguoi-dung-cuoi-js-interface.md) · [plan-051](../plans/plan-051_2026-12-17_dong-bo-ngan-han-phan-loai-ten-goi-va-chuan-ui-js-interface.md) · [plan-052](../plans/plan-052_2026-12-17_mo-rong-trung-han-primitives-diagrams-va-40-domain-visuals-js-interface.md) · [plan-053](../plans/plan-053_2026-12-17_kien-truc-dai-han-mot-nguon-chan-ly-ba-hinh-thai-js-interface.md) · [rev-056](../reviews/rev-056_2026-12-17_tong-ket-kien-truc-dai-han-plan-053-mot-nguon-ba-hinh-thai.md)

> Tài liệu này là **chuẩn mực chính thức v2.0** để khởi tạo và duy trì mọi thư viện giao diện mới trong `js-interface-packages/`, đảm bảo **đồng bộ tuyệt đối** cấu trúc 6 ngăn, kiến trúc lõi `@webdocs/domain-visuals` (40/40 renderer + `UnifiedVisualTheme` + `lessons/`) và vượt qua cổng kiểm định tự động `npm run verify:ecosystem` (15 mục đối xứng + test toàn hệ sinh thái).

---

## 1. Phân loại 2 Dạng gói trong `js-interface-packages/`

1. **Gói Studio (`<medium>-studio`, ví dụ `slidekit-studio`, `remotion-studio`, `mdx-book-studio`):**
   - Gồm **Thư viện UI 6 ngăn** (`src/lib/`) + **Ứng dụng xem trước Vite + React 19** (`src/app/`).
   - Tiêu thụ 2 gói lõi `@webdocs/scene-renderer`, `@webdocs/domain-visuals` và bộ `js-compute-packages` (`fast*`).
2. **Gói Lõi dùng chung (`scene-renderer`, `domain-visuals`):**
   - Thư viện headless / React+SVG thuần dùng chung cho mọi Studio, không có `src/app/`.
   - Cấu trúc gốc tối giản: `dist/`, `src/`, `tests/`, `package.json`, `tsconfig.json`, `tsconfig.build.json`.

---

## 2. Cấu trúc Thư mục Chuẩn Tuyệt đối cho một Studio Mới

### 2.1. Cây thư mục chuẩn

```text
<studio-name>/
├── docs/                       # Tài liệu thiết kế, hướng dẫn nội bộ của studio
├── examples/                   # Dữ liệu mẫu / bài trình diễn / composition hoàn chỉnh
├── scripts/                    # Script verify-lib.mjs, build-lib(s).mjs, dev-api.mjs...
├── tests/                      # TOÀN BỘ tệp *.test.ts / *.test.tsx (0 tệp test trong src/)
├── src/
│   ├── App.tsx                 # Shell gốc gắn ứng dụng trong src/app/
│   ├── main.tsx                # Mount React 19 (#root) + import ./index.css
│   ├── index.css               # CSS toàn cục của studio
│   ├── app/                    # Ứng dụng Catalog / Showcase / Preview (Vite SPA)
│   └── lib/                    # CHỈ gồm index.ts + ĐÚNG 6 ngăn (cấm file rời, cấm __tests__)
│       ├── index.ts            # Public API duy nhất của thư viện + 6 namespace
│       ├── core/               # Ngăn 1: Runtime, Stage, Context, Theme, Types
│       │   └── index.ts
│       ├── layouts/            # Ngăn 2: Bố cục khung thuần túy (không chứa logic miền)
│       │   └── index.ts
│       ├── primitives/         # Ngăn 3: Khối UI nguyên tử phi môn học (Typography, Overlays, Surfaces, Media, Diagrams, Effects; cấm đặt biểu đồ dữ liệu)
│       │   └── index.ts
│       ├── domains/            # Ngăn 4: Trực quan chuyên ngành bọc @webdocs/domain-visuals
│       │   ├── index.ts
│       │   ├── math/index.ts
│       │   ├── physics/index.ts
│       │   ├── chemistry/index.ts
│       │   ├── charts/index.ts
│       │   └── code/index.ts
│       ├── compute/            # Ngăn 5: Cầu nối SceneIR & 12 gói fast* (@webdocs/scene-renderer)
│       │   └── index.ts
│       └── <output>/           # Ngăn 6: Đặc thù đầu ra (vd: slide/, video/, book/, quiz/...)
│           └── index.ts
├── index.html
├── vite.config.ts
├── tsconfig.json
├── vitest.config.ts            # (Nếu dùng Vitest)
├── package.json
├── .gitignore
└── AGENTS.md                   # Quy tắc kiến trúc riêng của studio
```

### 2.2. Quy tắc bất biến về ranh giới

1. **Gốc `src/lib/` chỉ chứa duy nhất `index.ts` và 6 thư mục ngăn:** Không đặt component rời hoặc `__tests__/` trực tiếp dưới `src/lib/`.
2. **Không test trong `src/`:** 100% tệp `*.test.ts(x)` đặt trong `tests/` ở gốc.
3. **Chiều phụ thuộc một chiều:**
   - `src/app/` và `examples/` được import từ `src/lib/`.
   - **Cấm tuyệt đối** `src/lib/` import ngược từ `src/app/` hoặc `examples/`.
   - Các ngăn miền trong `src/lib/domains/*` chỉ phụ thuộc `src/lib/core/` và `@webdocs/domain-visuals`, không import chéo lẫn nhau.
4. **Phần mở rộng theo công cụ (chỉ thêm khi thực sự cần):**
   - Nếu studio có Schema/Server riêng như `mdx-book-studio`, đặt ở `src/schema/`, `src/server/` (phần compiler đặt trong `src/lib/book/compiler/`, không giữ `src/compiler/` ngoài `src/lib/`) và tách output Vite UI ra `dist-app/` để không ghi đè `dist/` của gói npm.
   - Nếu dùng Remotion CLI, thêm `src/Root.tsx`, `src/index.ts` và `remotion.config.js`.
5. **Các đường dẫn bị cấm (Ultra-Strict):** `src/slide-kit`, `src/libs`, `src/reader`, `src/adapters`, `src/examples`, `src/showcase`, `src/lib/medium`, `src/lib/themes`, `src/lib/__tests__`, `demo/`, `books/`, `designs/`, `bun.lock`, `metadata.json`.

---

## 3. Cú pháp Chuẩn (Mẫu Copy–Paste)

### 3.1. Public Barrel `src/lib/index.ts`

```ts
// Public API duy nhất của <studio-name> (Canonical 6-Slot Structure — 0 export * trần)
// Export tường minh từng symbol hoặc theo 6 namespace đối xứng bắt buộc:
export * as StudioCore from './core';
export * as StudioLayouts from './layouts';
export * as StudioPrimitives from './primitives';
export * as StudioDomains from './domains';
export * as StudioCompute from './compute';
export * as StudioOutput from './<output>';
```

*(Lưu ý: với gói có build tree-shaking nghiêm ngặt như `remotion-studio`, các file `index.ts` con trong từng ngăn phải dùng **named exports tường minh** `export { Foo } from './Foo'; export type { FooProps } from './Foo';`, tránh `export *`).*

### 3.1B. Chuẩn cấu trúc nội bộ Ngăn 1 (`src/lib/core/`) & Quy tắc phụ thuộc 1 chiều

Ngăn `src/lib/core/` tuân thủ nguyên tắc **"Zero-Visual-Chrome Core"** và chỉ được phép chứa `index.ts` cùng tối đa **13 thư mục chuẩn** (Studio không dùng tính năng nào thì **không tạo thư mục rỗng**; tuyệt đối **không** dùng tên `kernel/` hay đặt component UI/khung phương tiện vào `core/`):

```text
src/lib/core/
├── index.ts          # Barrel: chỉ export nội bộ core/, cấm import ngược Ngăn 2–6
├── runtime/          # Provider, Context môi trường, Capabilities, Fonts
├── tokens/           # Design tokens, theme presets
├── utils/            # Pure geometry, colorUtils, useSvgId
├── state/            # Trạng thái phiên động (StepContext, session state)
├── text/             # Pure plain-text, text tokenization/measurement
├── types/            # Hợp đồng kiểu TypeScript lõi của core/
├── animation/        # Pure animation resolver, paths, presets (slide/video)
├── motion/           # Physics, spring, easing kinematics (slide/video)
├── timeline/         # Trục thời gian, stagger, frame/beat sync (slide/video)
├── transitions/      # Pure transition resolver & easing presets (slide/video)
├── preferences/      # User preferences & persistent store (book/slide)
├── progress/         # Pure progress state & store (book/slide)
└── links/            # Anchor, cross-ref target helpers (book/slide)
```

- **Quy tắc phụ thuộc 1 chiều (bị khóa bởi `scripts/verify-interface-symmetry.mjs` Mục 6):** mọi tệp trong `src/lib/core/` **cấm** import/re-export từ `layouts/`, `primitives/`, `domains/`, `compute/`, `slide/ | video/ | book/` hoặc `src/app/`. Toàn bộ UI hiển thị (`typography/`, `surfaces/`, `effects/`) đặt tại `src/lib/primitives/`; vỏ khung phương tiện (`stage/`, `deck/`, `paging/`) đặt tại Ngăn 6.

### 3.1C. Chuẩn cấu trúc nội bộ Ngăn 2 (`src/lib/layouts/`)

Ngăn `src/lib/layouts/` chỉ chứa các **khung bố cục không gian thuần (*Pure Spatial Containers*)**, bắt buộc có đủ **5 thư mục cốt lõi** và tùy chọn tối đa 2 thư mục mở rộng (`flow/`, `math/`):

```text
src/lib/layouts/
├── index.ts          # Barrel: chỉ export nội bộ layouts/, cấm re-export Ngăn 3–6
├── shell/            # BẮT BUỘC: Khung vỏ màn hình/chương theo tiền tố medium (SlideLayoutShell / VideoFrame / BookSectionShell)
├── split/            # BẮT BUỘC: Chia 2 vùng song song (SplitSlideLayout / SplitFrame / SplitBlockLayout)
├── grid/             # BẮT BUỘC: Lưới đa ô / Bento (GridSlideLayout / BentoGridFrame / GridBlockLayout)
├── comparison/       # BẮT BUỘC: Đối chiếu đa cột (ComparisonSlideLayout / ComparisonFrame / ComparisonBlockLayout)
├── focus/            # BẮT BUỘC: Tâm điểm + biên/PiP (FocusSlideLayout / FocusInsetFrame / FocusBlockLayout)
├── flow/             # Tùy chọn: luồng khối đọc dọc thuần
└── math/             # Tùy chọn: tiện ích toán bố cục thuần (layoutMath)
```

- **Quy tắc 0 re-export ngược (bị khóa bởi `scripts/verify-interface-symmetry.mjs` Mục 7):** `layouts/index.ts` **cấm** re-export từ `primitives/`, `domains/`, `compute/` hoặc `slide/ | video/ | book/`; không đặt `overlays/`, `platforms/`, `exercise-*` trong `layouts/`.

### 3.1D. Chuẩn cấu trúc nội bộ Ngăn 3 (`src/lib/primitives/`)

Ngăn `src/lib/primitives/` chứa các **khối nội dung nguyên tử không gắn môn học**, bắt buộc có đủ **5 thư mục cốt lõi** và cấm hoàn toàn tệp rời rạc ở gốc (ngoài `index.ts`) hoặc `primitives/core/`:

```text
src/lib/primitives/
├── index.ts          # Barrel: chỉ export nội bộ primitives/, cấm re-export Ngăn 4–6
├── typography/       # BẮT BUỘC: Chữ, công thức Toán/LaTeX, inline formatting
├── code/             # BẮT BUỘC: Hiển thị đoạn mã nguyên tử (CodeSnippet / CodeBlock / CodeView; Diff/Terminal đặt ở domains/code/standalone/)
├── surfaces/         # BẮT BUỘC: Vật liệu bề mặt, khung thẻ, kính mờ, viền kỹ thuật
├── overlays/         # BẮT BUỘC: Callout, chú thích, title card, trích dẫn, chỉ bước
├── media/            # BẮT BUỘC: Ảnh, audio, video player, simulation, device/mask frame
├── effects/          # Tùy chọn: Spotlight, particles, backdrops, camera
├── animation/        # Tùy chọn: KineticText, MotionBlock, SvgPathDraw
├── diagrams/         # BẮT BUỘC (7 sơ đồ chuẩn trên cả 3 studio): TimelineRail, ProcessChevronFlow, CycleRadialDiagram, HierarchyTreeGraph, MatrixQuadrant2x2, VennOverlapDiagram, ConnectorAnnotation (Book* ở mdx-book)
├── signatures/       # Tùy chọn: Signature showcase components
└── shared/           # Tùy chọn: registry, tokens, types, utils nội bộ primitives/
```

- **Ranh giới bắt buộc `primitives/` vs `domains/`:**
  - `primitives/` chỉ chứa thành phần **nguyên tử phi môn học**; **cấm** đặt biểu đồ dữ liệu đa chuỗi (`BarChart*`, `Line*Chart`, `Donut*`, `Scatter*`, `DataTable*`, `Kpi*`) hoặc trình xem IDE/Diff/Terminal (`DiffCodeBlock`, `TerminalBlock`, `CodeExecutionWatchPanel`) vào `primitives/`.
  - Toàn bộ biểu đồ dữ liệu UI đặt tại `domains/charts/general/`, biểu đồ thống kê gắn `js-compute` đặt tại `domains/charts/faststats/`, và trình xem Diff/Terminal/IDE đặt tại `domains/code/standalone/`.

- **Quy tắc kiểm soát (bị khóa bởi `scripts/verify-interface-symmetry.mjs` Mục 8):** `primitives/index.ts` **cấm** re-export ngược từ `domains/`, `compute/` hoặc `slide/ | video/ | book/`; không tạo thư mục rỗng.

### 3.1E. Chuẩn cấu trúc, đặt tên & Lõi 1 Nguồn Chân lý cho Ngăn 4 (`src/lib/domains/`)

Ngăn `src/lib/domains/` chứa **40 component trực quan chuyên ngành** bọc từ `@webdocs/domain-visuals` theo đúng đặc thù phương tiện của Studio, cùng **Vỏ Medium** (`VideoCoreRendererShell` / `SlideCoreRendererShell` / `BookCoreRendererShell`) gọi trực tiếp `@webdocs/domain-visuals/renderers`:

- **Quy ước đặt tên bắt buộc:**
  - Lõi `@webdocs/domain-visuals`: giữ tên chuẩn `<Name>View` (48 component, Wave 1–4) và alias thuần `<Name>Renderer` trong `./renderers`.
  - Lõi `@webdocs/domain-visuals/typography`: xuất khẩu pure parser/helper dùng chung (`parseRichMathTokens`, `buildScientificLatex`, `formatScientificNumber`); tầng Studio chuẩn hóa bộ 4 `<OutputPascal>{RichMathText, ScientificNumber, AnnotatedEquation, EquationDerivation}.tsx` trong `primitives/typography/` (khóa cứng bởi **Mục 18**).
  - Tầng Studio: bắt buộc dùng tiền tố phương tiện **`<OutputPascal><Name>`** (`Slide*` ở `slidekit-studio`, `Video*` ở `remotion-studio`, `Book*` ở `mdx-book-studio`), **cấm** dùng `Domain*` hay bare `*View` ở tầng Studio. Riêng `DomainFigureView` ở `mdx-book-studio` chỉ giữ vai trò bộ điều phối JSON cho compiler MDX đọc thẻ `<DomainFigure>`, đặt gọn trong `domains/dispatcher/` và ủy quyền trực tiếp cho `BookCoreRendererShell` (`getCoreRenderer()`).
- **Cấu trúc thư mục chuẩn `src/lib/domains/` (1-File = 1-Component & Pure Barrel):** gốc `domains/` chỉ có duy nhất `index.ts` *(cộng `dist/` nếu build)*, thư mục `shared/theme.ts` bắt buộc trên cả 3 studio, và **5 thư mục môn học bắt buộc** (`math/` 12, `physics/` 10, `chemistry/` 10, `charts/` 13, `code/` 3) — mỗi môn học chứa **pure barrel `index.ts`** *(cấm `index.tsx`)* và **48/48 tệp `<OutputPascal><BaseName>.tsx`** tách riêng từng component (`Video*` / `Slide*` / `Book*`), cùng tối đa 2 thư mục con tùy chọn (`dispatcher/`, `native/`):

```text
src/lib/domains/
├── index.ts          # Barrel: xuất khẩu 48 <OutputPascal>* + <OutputPascal>CoreRendererShell + 5 namespace môn học
├── shared/           # BẮT BUỘC: theme.ts (useResolved<Prefix>DomainContext, <Prefix>DomainVisualProps) + vỏ *CoreRendererShell
├── math/             # BẮT BUỘC: index.ts (pure barrel) + 12 tệp <OutputPascal><BaseName>.tsx
├── physics/          # BẮT BUỘC: index.ts (pure barrel) + 10 tệp <OutputPascal><BaseName>.tsx
├── chemistry/        # BẮT BUỘC: index.ts (pure barrel) + 10 tệp <OutputPascal><BaseName>.tsx
├── charts/           # BẮT BUỘC: index.ts (pure barrel) + 13 tệp lõi <OutputPascal><BaseName>.tsx (+ general/ & faststats/)
├── code/             # BẮT BUỘC: index.ts (pure barrel) + 3 tệp lõi <OutputPascal><BaseName>.tsx (+ standalone/ cho Diff, Terminal, IDE Watch)
├── dispatcher/       # Tùy chọn (mdx-book): domain-figure-view.tsx (BookCoreRendererShell + DomainFigureView)
└── native/           # Tùy chọn (remotion): các component animation frame-by-frame đặc thù video
```

- **Tầng lõi `@webdocs/domain-visuals` v2.0 & Cổng CI (`npm run verify:ecosystem`):**
  - `@webdocs/domain-visuals/theme`: `UnifiedVisualTheme` (`editorial`, `modern`, `blueprint`, `chalkboard`, `surfaces.L0..L3`, `UNIFIED_SPACING_SCALE`, `UNIFIED_STROKE_SCALE`, `UNIFIED_SCALE_FLOORS_BY_MEDIUM`) & `resolveMediumProgress()` (`0..1`).
  - `@webdocs/domain-visuals/renderers`: `CORE_RENDERER_REGISTRY` (48/48 renderer thuần SVG/HTML), `getCoreRenderer()`, `CoreSvgCanvas`, `resolveRendererContext()`.
  - `@webdocs/domain-visuals/typography`: pure parser & formatter (`parseRichMathTokens`, `buildScientificLatex`, `formatScientificNumber`).
  - `@webdocs/domain-visuals/lessons`: `CANONICAL_UNIFIED_LESSONS` (5 môn, 12/12 `js-compute-packages`), `validateUnifiedLesson()`, `compileLessonForMedium()` đảm bảo Cross-Medium Parity.
- **Quy tắc kiểm soát (bị khóa bởi `scripts/verify-interface-symmetry.mjs` Mục 5, 9, 14, 15, 17, 18, 19, 20 & `npm run verify:ecosystem`):** bắt buộc đủ 5/5 thư mục môn học, đủ 48/48 tệp `<OutputPascal><BaseName>.tsx`, 5/5 pure barrel `index.ts` *(0 `domains/<subject>/index.tsx`)*, `domains/shared/theme.ts`, 4/4 tệp `<OutputPascal>*` trong `primitives/typography/`, 7/7 sơ đồ `diagrams/`, 3 vỏ `*CoreRendererShell`, 0 tệp rời rạc ở gốc `domains/`, 0 bare `*View` / `Domain*` lạc; tầng Web App trên cả 3 studio bắt buộc dùng chung `StudioShellLayout`, `StudioComponentWorkbench`, `StudioTemplateWorkbench`, `StudioInspectorDrawer` (`Props`, `Usage`, `Schema`) với duy nhất **4 `CanonicalThemeId`** từ Topbar (`Mục 19`), và phân loại trực quan **`StudioSyncTier`** (`synced-100` / `studio-native` / `core-infra`) kèm `StudioSyncSummaryCard` trên Overview (`Mục 20`).

### 3.1F. Chuẩn cấu trúc & quy tắc Ngăn 5 (`src/lib/compute/`)

Ngăn `src/lib/compute/` là tầng cầu nối tới **12 gói `js-compute-packages`** và **`@webdocs/scene-renderer`**, bắt buộc tuân thủ 4 nguyên tắc bất biến:

1. **Cấu trúc 4 thư mục con chuẩn** (`views/`, `engines/{math,physics,chemistry}.ts`, `theme/`, `runtime/`), gốc `compute/` chỉ có duy nhất `index.ts`.
2. **0 re-export ngoài:** không tạo tệp re-export rỗng (như `fast-error-box.tsx`); caller dùng `FastComputeErrorBox`, `isAnyFastError`, `formatFastErrorMessage` phải import trực tiếp từ `@webdocs/scene-renderer`.
3. **0 legacy / `@deprecated`:** không giữ hàm chuyển đổi cũ trùng lặp hay gắn `@deprecated`.
4. **Không đặt code compute ngoài `src/lib/`:** mọi logic chạy `fast*` phải nằm trong `src/lib/compute/` (như ở `mdx-book-studio`, compiler MDX sách đặt tại `src/lib/book/compiler/`, không giữ `src/compiler/`).

```text
src/lib/compute/
├── index.ts                  # Barrel: export trực tiếp từ nội bộ compute/ (0 re-export ngoài)
├── views/
│   ├── fast-scene-view.tsx   # FastSceneView (bọc UnifiedSceneView theo phương tiện)
│   └── fast-table-view.tsx   # FastTableView (bọc FastTableData theo phương tiện)
├── engines/
│   ├── math.ts               # Bộ thực thi 4 gói Toán (fastcalc, fastgeo, fastgraph, faststats)
│   ├── physics.ts            # Bộ thực thi 4 gói Vật lý (fastmechanicdynamics, fastthermodynamics, fastelectromagnetics, fastnuclearquantum)
│   └── chemistry.ts          # Bộ thực thi 4 gói Hóa học (fastgeneralchemistry, fastinorganicchemistry, fastorganicchemistry, fastappliedchemistry)
├── theme/                    # Map theme Studio -> theme SceneIR/SVG + kiểm tương phản
└── runtime/                  # Helper runtime (scene-helpers.ts / disk-cache.ts / check-svg.ts / run-figure.ts)
```

- **Quy tắc kiểm soát (bị khóa bởi `scripts/verify-interface-symmetry.mjs` Mục 5 & Mục 10):** bắt buộc đủ 4/4 thư mục con, đủ 6/6 tệp chuẩn, 0 tệp rời ở gốc `compute/`, 0 re-export ngoài, 0 `@deprecated`.

### 3.1G. Chuẩn cấu trúc & quy tắc Ngăn 6 (`src/lib/<slide|video|book>/`)

Ngăn 6 là tầng đặc thù phương tiện (`slide/`, `video/`, `book/`) và bắt buộc tuân thủ **4 quy tắc bất biến**:

1. **Tiền tố nhận diện gói bắt buộc:** mọi component, provider và registry trong Ngăn 6 đều mang tiền tố **`Slide*`** (`slidekit-studio`), **`Video*`** (`remotion-studio`) hoặc **`Book*`** (`mdx-book-studio`).
2. **Cây 5 tiểu-ngăn phân nhóm sâu đồng bộ (21 thư mục con):** gốc `src/lib/<slide|video|book>/` chỉ chứa `index.ts` và 5 tiểu-ngăn `stage/`, `navigation/`, `compiler/`, `themes/`, `templates/`.
3. **4 Theme chuẩn hóa đồng tên (`CanonicalThemeId`):** `editorial | modern | blueprint | chalkboard`, xuất `CANONICAL_THEME_IDS`, `<Prefix>ThemeProvider`, `use<Prefix>Theme`, `resolve<Prefix>Theme` từ `themes/index.ts`.
4. **Đối xứng 28/28 mục đích sư phạm:** chia 5 nhóm (`opening/` 4, `theory/` 6, `analysis/` 6, `practice/` 6, `stem/` 6) + `shared/` + `templates/registry.ts` (`SLIDE_TEMPLATE_REGISTRY`, `VIDEO_TEMPLATE_REGISTRY`, `BOOK_TEMPLATE_REGISTRY`), 0 `@deprecated`, 0 re-export ngoài Ngăn 6.

```text
src/lib/<slide|video|book>/
├── index.ts
├── stage/          # shell/, view/, flow/
├── navigation/     # transitions/, overlays/, controls/, progress/, search/
├── compiler/       # parser/, assets/, cli/
├── themes/         # editorial/, modern/, blueprint/, chalkboard/ + index.ts
└── templates/      # opening/, theory/, analysis/, practice/, stem/, shared/ + registry.ts
```

- **Quy tắc kiểm soát (bị khóa bởi `scripts/verify-interface-symmetry.mjs` Mục 11 & Mục 12):**
  - **Mục 11:** gốc Ngăn 6 chỉ có `index.ts` + 5 tiểu-ngăn, đủ 21 thư mục con, đủ 4/4 `CanonicalThemeId`, đủ 28/28 templates trong `templates/registry.ts`, 0 `@deprecated`, 0 re-export ngoài Ngăn 6.
  - **Mục 12 (Khóa toàn cục 6 ngăn):** **0 `export * from`** trần trên mọi `index.ts` của `src/lib/**` (chỉ cho phép `export * as <Namespace>` ở barrel phân nhóm), **0 `@deprecated`** trong toàn bộ `src/lib/**`, và bắt buộc đủ cả `core/tokens/` + `core/runtime/` trên mọi Studio.

### 3.2. Ngăn 4 (`src/lib/domains/index.ts`) & Ngăn 5 (`src/lib/compute/index.ts`)

```ts
// src/lib/domains/index.ts
export * as MathDomain from './math';
export * as PhysicsDomain from './physics';
export * as ChemistryDomain from './chemistry';
export * as ChartsDomain from './charts';
export * as CodeDomain from './code';
```

```ts
// src/lib/compute/index.ts — Chỉ export nội bộ compute/, 0 re-export ngoài, 0 export * trần
export { FastSceneView, type FastSceneViewProps } from './views/fast-scene-view';
export { FastTableView, type FastTableViewProps } from './views/fast-table-view';
export * as MathComputeEngines from './engines/math';
export * as PhysicsComputeEngines from './engines/physics';
export * as ChemistryComputeEngines from './engines/chemistry';
```

### 3.3. Hợp đồng viết React 19 Component trong `src/lib/`

1. **React Client Directive:** Mọi tệp dùng React hooks (`useState`, `useEffect`, `useId`, ...) hoặc `motion/react` bắt buộc đặt `'use client';` ở dòng đầu tiên (để tương thích Next.js App Router).
2. **Tên tệp & kiểu TypeScript:**
   - Mọi component người dùng cuối export **`PascalCase`**; các lớp đặc thù Ngăn 6, `domains/` và `layouts/shell/` bắt buộc mang tiền tố medium (`Video*`, `Slide*`, `Book*`).
   - Quy ước tệp chuẩn là `PascalCase.tsx` trùng tên component export chính (`<ComponentName>.tsx`). Riêng các tệp kế thừa dạng `kebab-case.tsx` của `mdx-book-studio` chỉ được giữ khi export chính vẫn là `PascalCase` chuẩn, và mọi tệp tạo mới ưu tiên `PascalCase.tsx`.
   - Bắt buộc export `export interface <ComponentName>Props` và component `export const <ComponentName>: React.FC<<ComponentName>Props> = ...` (hoặc `export function <ComponentName>(props: <ComponentName>Props)`).
3. **Theme-first & WCAG AA:** Không hardcode mã màu UI tĩnh (`#0f172a`, `#ffffff`, ...); đọc token màu qua hook theme của studio hoặc `resolveVisualTokens` từ `@webdocs/domain-visuals/theme` (tỷ lệ tương phản `>= 4.5`).
4. **SVG an toàn đa thực thể & Deterministic:**
   - Mọi `<mask>`, `<clipPath>`, `<linearGradient>`, `<marker>` phải tạo ID bằng `useId().replace(/:/g, '')` (tuyệt đối không dùng ID tĩnh).
   - Cấm `Math.random()`, `Date.now()`; mọi render cùng input phải cho kết quả giống hệt nhau (deterministic).
5. **Công thức Toán/Lý/Hóa:** Viết bằng chuỗi LaTeX chuẩn và render qua `katex` (`trust: false`), không chắp vá ký tự Unicode (`x²`, `∫₀¹`).

### 3.4. Bộ tệp cấu hình chuẩn ở gốc

**`package.json`:**
```json
{
  "name": "<studio-name>",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite --port=3103 --host=0.0.0.0",
    "build": "vite build",
    "preview": "vite preview",
    "lint": "tsc --noEmit",
    "test": "vitest run",
    "verify:lib": "node scripts/verify-lib.mjs"
  },
  "dependencies": {
    "@webdocs/domain-visuals": "file:../domain-visuals",
    "@webdocs/scene-renderer": "file:../scene-renderer",
    "katex": "^0.19.1",
    "react": "^19.0.1",
    "react-dom": "^19.0.1",
    "vite": "^8.3.0"
  }
}
```

**`vite.config.ts` (alias chuẩn tới `js-compute-packages`):**
```ts
import path from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  resolve: {
    dedupe: ['react', 'react-dom'],
    alias: [
      { find: '@', replacement: path.resolve(import.meta.dirname, '.') },
      {
        find: /^fast(calc|geo|graph|stats|mechanicdynamics|thermodynamics|electromagnetics|nuclearquantum|generalchemistry|inorganicchemistry|organicchemistry|appliedchemistry)\/ir$/,
        replacement: path.resolve(import.meta.dirname, '../../js-compute-packages/fast$1/dist/ir/index.js'),
      },
      {
        find: /^fast(calc|geo|graph|stats|mechanicdynamics|thermodynamics|electromagnetics|nuclearquantum|generalchemistry|inorganicchemistry|organicchemistry|appliedchemistry)\/(svg|canvas)$/,
        replacement: path.resolve(import.meta.dirname, '../../js-compute-packages/fast$1/dist/drivers/$2/index.js'),
      },
      {
        find: /^fast(calc|geo|graph|stats|mechanicdynamics|thermodynamics|electromagnetics|nuclearquantum|generalchemistry|inorganicchemistry|organicchemistry|appliedchemistry)\/(themes|errors|serialization|types)$/,
        replacement: path.resolve(import.meta.dirname, '../../js-compute-packages/fast$1/dist/$2/index.js'),
      },
      {
        find: /^fast(calc|geo|graph|stats|mechanicdynamics|thermodynamics|electromagnetics|nuclearquantum|generalchemistry|inorganicchemistry|organicchemistry|appliedchemistry)$/,
        replacement: path.resolve(import.meta.dirname, '../../js-compute-packages/fast$1/dist/index.js'),
      },
    ],
  },
});
```

**`tsconfig.json`:**
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "types": ["node", "vite/client"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "skipLibCheck": true,
    "noEmit": true
  },
  "include": ["src/**/*.ts", "src/**/*.tsx", "tests/**/*.ts", "tests/**/*.tsx", "vite.config.ts"],
  "exclude": ["node_modules", "dist", "dist-app"]
}
```

---

## 4. Quy trình 6 bước Khởi tạo Studio Mới & Checklist Nghiệm thu

1. **Tạo cây thư mục chuẩn** theo Mục 2.1 (`docs/`, `examples/`, `scripts/`, `tests/`, `src/app/`, `src/lib/{core,layouts,primitives,domains/{math,physics,chemistry,charts,code},compute,<output>}`).
2. **Sao chép bộ tệp gốc** (`index.html`, `vite.config.ts`, `tsconfig.json`, `vitest.config.ts`, `package.json`, `.gitignore`, `AGENTS.md`, `scripts/verify-lib.mjs`) và cài phụ thuộc (`npm install`).
3. **Nối 2 gói lõi** `@webdocs/scene-renderer` và `@webdocs/domain-visuals` vào `src/lib/compute/` và `src/lib/domains/`.
4. **Xây dựng ngăn thứ 6 `<output>/`** phản ánh đúng đầu ra đặc thù (không gọi chung là `medium/`) và ứng dụng preview ở `src/app/`.
5. **Đăng ký vào hệ thống kiểm tra gốc:**
   - Thêm entry mới vào mảng `STUDIOS` trong [scripts/verify-interface-symmetry.mjs](../../scripts/verify-interface-symmetry.mjs).
   - (Nếu cần chạy chung cổng) Thêm vào [scripts/portal.mjs](../../scripts/portal.mjs) và [scripts/status.mjs](../../scripts/status.mjs).
6. **Nghiệm thu bắt buộc trước khi bàn giao:**
   - [ ] `tsc --noEmit` đạt 0 lỗi.
   - [ ] Toàn bộ test trong `tests/` PASS 100%; **0** tệp test trong `src/`.
   - [ ] `vite build` thành công.
   - [ ] `node scripts/verify-interface-symmetry.mjs` (từ gốc `webdocs/`) PASS 100% (13/13 mục).

---

## 5. Chuẩn Template Thuần & 4 Theme Đồng bộ (Khóa CI Mục 13 sau `plan-032`)

- **1 component thuần / mục đích (26 mục đích × 5 nhóm):** Mỗi mục đích template (`opening`, `theory`, `analysis`, `practice`, `stem`) chỉ có **1 component thuần duy nhất** (`Slide*Template` / `Video*Scene` / `Book*Section`) đọc theme từ 4 `CanonicalThemeId` (`editorial`, `modern`, `blueprint`, `chalkboard`). **Cấm** nhân bản 3 thư mục style cũ (`academic-editorial/`, `obsidian-kinetic/`, `blueprint-studio/`) trong `slidekit-studio/src/lib/slide/templates/`.
- **4 Theme chuẩn trong `mdx-book-studio`:** `BOOK_THEMES` chỉ chứa đúng 4 theme chuẩn `["editorial", "modern", "blueprint", "chalkboard"]`; **cấm** alias theme cũ (`classic`, `notebook`) trong `BOOK_THEMES` và CSS `[data-style]`. Cả 4 `blocks.css` phải có rule `[data-block="book-section"]`.
- **Khóa CI tự động:** Mục 13 trong [scripts/verify-interface-symmetry.mjs](../../scripts/verify-interface-symmetry.mjs) kiểm tra và chặn tự động mọi vi phạm nêu trên.

---

## 6. Chuẩn Ruột 28 Templates, `CANONICAL_TEMPLATE_SAMPLES` & `CHALKBOARD_THEME` (Khóa CI Mục 21 sau `plan-062`)

- **Nguồn dữ liệu mẫu dùng chung:** `@webdocs/domain-visuals/templates` export `CANONICAL_TEMPLATE_GROUP_TAGS` (`28/28` mục đích) và `CANONICAL_TEMPLATE_SAMPLES` (`lesson-intro`, `6` mục `theory/`, `6` mục `stem/`).
- **Công thức KaTeX thật trên `mdx-book-studio`:** `6/6` template `theory/` dùng `BookRichMathText`, `BookAnnotatedEquation`, `BookEquationDerivation` (render qua `katex`, không dùng Unicode thuần); `BookSectionScaffold` hỗ trợ `archetype` (`hero`, `split`, `theorem`, `standard`) và surface styling rõ rệt cho `blueprint` / `chalkboard`.
- **STEM Domain Visuals thật (`6/6`):** Cả `mdx-book-studio` (`Book*`) và `remotion-studio` (`Video*`) đều phải nhúng wrapper canonical thật (`VariationTable`, `ForceVector`, `SpringOscillator`, `EnergyProfile`, `MoleculeDiagram`, `TraceTable`) thay vì vẽ `<svg>` tay hardcode.
- **Theme bảng phấn chính thức:** `remotion-studio` khai báo `CHALKBOARD_THEME` (`#14221b`, text `#f8fafc`, accent `#facc15`) tại `src/lib/core/tokens/tokens.ts` và kết nối trực tiếp vào `FocusStageView.tsx`.
- **Khóa CI tự động:** Mục 21 trong [scripts/verify-interface-symmetry.mjs](../../scripts/verify-interface-symmetry.mjs) kiểm tra toàn bộ các ràng buộc trên.

---

## 7. Chuẩn Header 3 Tầng, `Preview / MDX / JSX` & Inspector `Props & Đầu vào` (Khóa CI Mục 22 sau `plan-063`)

- **Header (`StudioTopBar`) đồng bộ 100%:** breadcrumb cố định 3 tầng (`<Studio Name> / Templates / <Purpose Label>`), đúng **4 nút Theme** (`Editorial · Modern · Blueprint · Chalkboard`, không đặt `"Theo sách"` trên Topbar), Media Preset đặt **duy nhất 1 lần** trên Header (`Remotion`: `16:9 · 9:16 · 4:5 · 1:1`, `SlideKit`: `16:9 · 4:3`, `MDX-Book`: `Web · Tab · Mob · A4`).
- **Template Workbench (phong cách `SlideKit`):** thanh tab **`[ Preview ] [ MDX ] [ JSX ]`** + badge `groupTag` + nút **Sao chép** 1 chạm + `stageFooter` dưới đáy canvas.
- **Inspector bên phải (phong cách `Remotion`):** 3 tab chuẩn **`Props & Đầu vào | Cú pháp | Schema`**.
- **Khóa CI tự động:** Mục 22 trong [scripts/verify-interface-symmetry.mjs](../../scripts/verify-interface-symmetry.mjs) kiểm tra toàn bộ các ràng buộc trên.

---

## 8. Ma trận 5 Trục Phân loại `Components` & Khóa CI Mục 23 (`v2.1` sau `plan-070`)

Mọi component mới hoặc chỉnh sửa trong `js-interface-packages/` phải vượt qua **5 câu hỏi nhị phân từ trên xuống**:

1. **Runtime vs Visual:** Headless context / tokens / hooks / store → **`core/`** (hoặc **`compute/`** nếu thuộc `js-compute` / `SceneIR`). Cấm đặt Context thuần trong `primitives/`.
2. **Domain-Agnostic vs Domain-Specific:** Tri thức môn học (Toán/Lý/Hóa/Thống kê/Thuật toán) hoặc biểu đồ dữ liệu định lượng → **`domains/<subject>/`**.
3. **Spatial Container vs Content Atom:** Chia không gian cho `children`/slots không chứa nội dung riêng → **`layouts/`**; còn lại là **`primitives/`** (gồm cả `7` sơ đồ tư duy `Diagrams`).
4. **Canonical vs Studio-Native:** Dùng chung 1-1 trên cả 3 hình thái qua `@webdocs/domain-visuals` → gắn **`Đồng bộ 100%`** (`synced-100`); mở rộng riêng 1 studio → **`Đặc thù Studio`** (`studio-native`).
5. **Single Source of Truth:** Không tạo bản song song ngang hàng không phân tầng với canonical. Trên UI, `Domains` mặc định hiện đúng **48 Canonical** (`Slide*` / `Video*` / `Book*`); tầng mở rộng native đặt sau công tắc `+ Xem Native`.

- **Cấm build artifact trong `src/lib/`:** mọi output declarations (`dist-libs/`) phải nằm ngoài `src/lib/`.
- **Khóa CI tự động:** Mục 23 trong [scripts/verify-interface-symmetry.mjs](../../scripts/verify-interface-symmetry.mjs) kiểm tra toàn bộ các ràng buộc trên.
