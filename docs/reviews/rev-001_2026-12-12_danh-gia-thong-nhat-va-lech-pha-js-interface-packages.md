# Đánh giá Thống nhất & Lệch pha của `js-interface-packages` (Cơ chế & Nội dung Hiển thị)

**Mã tài liệu:** `rev-001`  
**Ngày lập:** 2026-12-12  
**Tiền nhiệm (Trước đó):** [plan-007](../plans/plan-007_2026-12-12_thong-nhat-hop-dong-hien-thi-sceneir-chung.md) · [plan-008](../plans/plan-008_2026-12-12_tich-hop-js-compute-vao-mdx-book-studio.md)  
**Kế nhiệm (Tiếp theo):** [plan-009](../plans/plan-009_2026-12-12_chuan-hoa-co-che-va-noi-dung-js-interface-packages.md)  
**Phạm vi rà soát:** `scene-renderer` (`@webdocs/scene-renderer`), `slidekit-studio`, `remotion-studio`, `mdx-book-studio`

---

## 1. Bức tranh Tổng thể các Gói trong `js-interface-packages`

| Gói | Vai trò | Công nghệ & Bundler | Cổng Dev | Đầu ra chính |
| :--- | :--- | :--- | :--- | :--- |
| **`scene-renderer`** (`@webdocs/scene-renderer`) | Hợp đồng hiển thị `SceneIR` dùng chung | React 19 + TypeScript (`tsconfig.build.json` → `dist/`) | — | `UnifiedSceneView`, viewport/theme/playback/KaTeX helpers |
| **`slidekit-studio`** | Studio trình chiếu `1280×720` & MDX Deck | Vite 8 + React 19 + Tailwind v4 + `@mdx-js/mdx` | `3002` | Slide Catalog (78 biến thể), Live Deck Demo, Compiler Lab |
| **`remotion-studio`** | Studio video/animation theo frame | Vite 8 + Remotion 4 + React 19 + Tailwind v4 | `3003` (mặc định `3000`) | Showcase 37+ component video STEM & video MP4 |
| **`mdx-book-studio`** (`mdx-books`) | Trình biên dịch & trình đọc sách điện tử | Next.js 16 (`demo/`) + `tsc` (`NodeNext` → `dist/`) + `remark` | `3100` | Gói `.tgz` cho `fastdocs`, JSON bài học, trình đọc 3 theme |

---

## 2. Những Điểm Đã Thống nhất (Kết quả sau `plan-007` & `plan-008`)

1. **Hợp đồng Hiển thị `SceneIR` Chung (`@webdocs/scene-renderer`):**
   - Cả 3 studio giao diện (`slidekit-studio`, `remotion-studio`, `mdx-book-studio`) đều đã gắn và dùng `UnifiedSceneView` để render `SceneIR` từ `js-compute-packages`.
   - Thống nhất chuẩn hóa **4 trụ cột**: `resolveSceneViewportMetrics` (khóa tỷ lệ 1:1, padding an toàn), `resolveUnifiedTheme` (8 `InterfaceThemeName` ↔ 12 `ThemeId`, kiểm tra WCAG AA `>= 4.5`), `resolveScenePlayback` (`stepIndex` & `progress 0..1`), và `extractLatexOverlays` (`dom-overlay` & `svg-foreign-object`).
2. **Nền tảng React & Công thức Toán:**
   - Cả 4 gói đều dùng **React 19** (`^19.0.0` / `19.3.x`) và **KaTeX `0.19.1`** để hiển thị công thức toán học sắc nét.
3. **Khai báo Phụ thuộc `js-compute-packages`:**
   - Cả `slidekit-studio`, `remotion-studio` và `mdx-book-studio` đều đã khai báo chính thức 4 gói `fastcalc`, `fastgeo`, `fastgraph`, `faststats` qua `file:../../js-compute-packages/...`.

---

## 3. Phân tích Lệch pha về Cơ chế (`Mechanisms`)

| Khía cạnh | `slidekit-studio` | `remotion-studio` | `mdx-book-studio` | Mức độ lệch pha |
| :--- | :--- | :--- | :--- | :--- |
| **Thời điểm chạy `fast*`** | Runtime trên trình duyệt (client) | Frame-by-frame trên Remotion Player / Render | **Build-time** trong tiến trình Node con + `disk-cache` | 🟡 *Hợp lý theo ngữ cảnh, nhưng cần giữ ranh giới* |
| **Module Resolution & Build** | Vite (`bundler`), không xuất thư viện `.tgz` | Vite (`bundler`), `build:libs` cho `src/libs/*` | `NodeNext` (`tsc -p tsconfig.build.json` → `dist/`), xuất `.tgz` | 🔴 **Lệch cao** (từng gây lỗi `TS2835` & Turbopack symlink) |
| **Hệ thống Theme & Token** | Tailwind v4 + 3 style (`academic-editorial`, `obsidian-kinetic`, `blueprint-studio`) | `useVideoTheme()` (`remotion-light`, `remotion-dark`) + inline/canvas props | Thuộc tính DOM `data-style` (`classic`, `modern`, `notebook`) + `data-theme` + biến CSS (`--bg`, `--text`, `--accent`, `--line`) | 🔴 **Lệch cao** (chưa có token UI/CSS dùng chung ngoài `SceneIR`) |
| **Kiểm thử & Scripts `package.json`** | Dùng `node --import tsx --test`, **thiếu** `"test"` trong `package.json` | Dùng `vitest run` (`"test"` có sẵn) | Dùng `vitest run --dir tests` (`"test"` có sẵn) | 🟠 **Lệch trung bình** |
| **Cơ chế Bảo mật & Cô lập** | Không cần cổng phân quyền | Không cần cổng phân quyền | Bắt buộc cổng đọc `reader-gate`, tách bài `free`/`paid`, sandbox `<Simulation>` | 🟢 *Đặc thù bắt buộc của `mdx-books`* |
| **Chế độ In / Xuất bản tĩnh** | `printMode` trong engine animation | Export video frame-accurate | `@media print` + `paged.css` dùng `fallbackSvg` | 🟡 **Khác cơ chế**, đã có `fallbackSvg` chung ở `UnifiedSceneView` |

### Hệ quả kỹ thuật của sự lệch pha cơ chế:
1. **`NodeNext` vs `bundler`:** Khi `mdx-book-studio` (`NodeNext`) dùng chung package nội bộ (`@webdocs/scene-renderer`), package dùng chung bắt buộc phải biên dịch ra `dist/*.js` + `dist/*.d.ts` (không thể trỏ thẳng `./src/index.ts` như Vite).
2. **Duplicate React khi link `file:../`:** Cả `remotion-studio` và `mdx-book-studio` đều gặp lỗi `Invalid hook call / useState null` nếu cấu hình Vite/Vitest thiếu `resolve.dedupe: ['react', 'react-dom']`.
3. **Thiếu chuẩn scripts gốc:** Không thể chạy một lệnh `npm run test` đồng bộ trên tất cả gói trong `js-interface-packages/` vì `slidekit-studio` chưa khai báo script `"test"`.

---

## 4. Phân tích Lệch pha về Nội dung Có thể Hiển thị (`Displayable Content`)

| Loại nội dung hiển thị | `slidekit-studio` | `remotion-studio` | `mdx-book-studio` | Nhận xét lệch pha |
| :--- | :--- | :--- | :--- | :--- |
| **Hình vẽ `SceneIR` (`fastcalc`, `fastgeo`, `fastgraph`, `faststats`)** | ✅ `FastSceneSvg`, `FastSceneCanvas`, `FastSceneInteractive`, `UnifiedSceneView` | ✅ `SceneIRCanvas` (dùng `UnifiedSceneView` + `progress 0..1`) | ✅ `FastFigure` / `FastSceneView` (dùng `UnifiedSceneView` + nút `Trước`/`Sau`/`Xem tất cả`) | 🟢 **Đã thống nhất lõi**, chỉ khác điều khiển bước/tiến trình |
| **Bảng biến thiên & Bảng xét dấu** | ⚠️ Chưa có component chuyên biệt nối trực tiếp `buildVariationModel` | ✅ Có `VariationTable`, `SignTable` hoàn chỉnh (cùng adapter `fromFastCalcVariation`) | ❌ Chưa có component `VariationTable` / `SignTable` trong `reader/` | 🔴 **Lệch lớn** (chỉ `remotion-studio` có sẵn) |
| **Bảng số liệu từ `fast*` (`FastTable`)** | ✅ Có `FastTableView` (`convertFastTableToBlockData`) | ⚠️ Chưa dùng chung `FastTableView` | ❌ Chỉ có `<Table>` Markdown tĩnh | 🔴 **Lệch lớn** |
| **Đồ thị & Hình học chuyên sâu** | 78 mẫu catalog (một phần vẫn dùng helper tự vẽ trong `stem-geometry`) | `@lib/math` (`CoordinatePlane`, `GeometryCanvas`) + adapter `fast*` | `<Figure>` (`*.fig.ts` SVG tĩnh) + `<FastFigure>` (`SceneIR`) | 🟠 **Lệch trung bình** |
| **Vật lý & Hóa học trực quan** | Slide mẫu tĩnh/step trong catalog | ✅ Rất mạnh (`@lib/physics`, `@lib/chemistry`: piston, chu trình nhiệt, quang hình, tinh thể 3D, phổ...) | ⚠️ Chỉ có `<Simulation>` HTML tự viết cách ly (`iframe sandbox`) | 🔴 **Lệch rất lớn** (đang chờ các gói `fastmechanicdynamics`, `fastelectromagnetics`, `fastthermodynamics`, `fastnuclearquantum`) |
| **Mã nguồn & Thuật toán** | Code highlighter + diff + `FastGraph` trace frames | `@lib/code` walkthrough presentation | `shiki` tô màu mã tĩnh | 🟡 *Phù hợp mục đích từng app* |
| **Đa phương tiện & Sư phạm** | Transitions (32), Animations (42), LiveDeck 4 tab | Timeline video, audio/lồng tiếng frame | `<Audio>`, `<Video>`, `<Exercise>` (Gợi ý/Lời giải), `<Solutions>`/`<Way>`, Chú thích lề | 🟢 *Đặc thù đúng vai trò* (Slide / Video / Sách) |

---

## 5. Ma trận Phân tách Toàn diện: Dùng chung (`Shared Core`) vs Đặc thù (`Studio-Specific`)

Nguyên tắc chuẩn hóa: **Thống nhất lớp cơ chế nền và mô hình nội dung dùng chung (`@webdocs/scene-renderer`), đồng thời giữ nguyên tuyệt đối các cơ chế và cấu trúc đặc thù của Slide / Video / Sách.**

### 5.1. Các Cơ chế Bắt buộc Thống nhất (`Shared Mechanisms`)

| Cơ chế | Chuẩn thống nhất | Nơi đặt / Áp dụng |
| :--- | :--- | :--- |
| **Biên dịch & Exports gói dùng chung** | Luôn biên dịch ra `dist/*.js` + `dist/*.d.ts` (`tsconfig.build.json`) để tương thích cả `NodeNext` (`mdx-book-studio`) lẫn `bundler` (`Vite`/`Next.js`). | `scene-renderer` và mọi gói shared mới |
| **Scripts `package.json`** | Mọi gói trong `js-interface-packages/*` đều có đủ `"lint"`, `"build"`, `"test"`, `"check"`. | `scene-renderer`, `slidekit-studio`, `remotion-studio`, `mdx-book-studio` |
| **React Dedupe** | Luôn bật `resolve.dedupe: ['react', 'react-dom']` ở cấu hình Vite/Vitest khi link gói nội bộ qua `file:../`. | `slidekit-studio`, `remotion-studio`, `mdx-book-studio` |
| **Hiển thị `SceneIR`** | Mọi hình vẽ từ `js-compute-packages` đều đi qua `UnifiedSceneView` (viewport 1:1, `theme-bridge` WCAG AA `>= 4.5`, `stepIndex`/`progress 0..1`, `extractLatexOverlays`, `hitTestScene`, `fallbackSvg`). | `@webdocs/scene-renderer` |
| **Xử lý lỗi `fast*`** | Thống nhất `isAnyFastError`, `formatFastErrorMessage` và `FastComputeErrorBox` thành helper dùng chung khi `fast*` ném lỗi `Fast<Pkg>Error`. | Đưa lên `@webdocs/scene-renderer` |
| **Design Tokens Giao diện** | Thống nhất bảng token trung gian (`canvas`, `surface`, `ink`, `muted`, `accent`, `line`, `fontUi`, `fontMath`, `fontMono`) ánh xạ từ 8 `InterfaceThemeName` để các widget nhúng tự ăn màu theo từng studio. | `@webdocs/scene-renderer` |

### 5.2. Các Cấu trúc Nội dung Có thể Hiển thị Cần Thống nhất (`Shared Content Models`)

| Cấu trúc nội dung | Hợp đồng dữ liệu đề xuất dùng chung | Lợi ích khi dùng chung trên cả 3 Studio |
| :--- | :--- | :--- |
| **`VariationTableModel` & `SignTableModel`** | Tái sử dụng model từ `fromFastCalcVariation` (`nodes`: `x`, `yLeft`, `yRight`, `yDoubleBar`, `fPrimeSign`, `arrow`; `intervals`: `sign`, `trend`). | Sách (`mdx-book-studio`), Slide (`slidekit-studio`) và Video (`remotion-studio`) render cùng một kiểu bảng biến thiên/xét dấu chuẩn SGK Việt Nam bằng KaTeX. |
| **`FastTableModel`** | Tái sử dụng model từ `convertFastTableToBlockData` (`headers`, `rows`, `align`, `caption`, `numericColumns`). | Dùng chung cho bảng tần số/thống kê (`faststats`), bảng giá trị hàm (`fastcalc`), ma trận kề/đường đi (`fastgraph`). |
| **`AlgorithmTraceModel`** | Danh sách `frames` (`step`, `activeNodes`, `activeEdges`, `visited`, `distances`, `note`). | Slide & Sách dùng nút `Trước`/`Sau` duyệt từng bước; Video dùng `useSafeFrame()` nội suy mượt giữa các frame. |
| **`MathFormulaContract`** | Chuẩn hóa rendering KaTeX (`inline` / `display`), fallback an toàn khi biểu thức lỗi (`try/catch`), không dùng ký tự Unicode chắp vá. | Đồng bộ chất lượng hiển thị công thức giữa JSX, MDX và `SceneIR` overlay. |

### 5.3. Các Cơ chế & Cấu trúc Đặc thù Bắt buộc Giữ nguyên (`Studio-Specific`)

| Gói | Cơ chế & Cấu trúc đặc thù cần bảo toàn nguyên vẹn | Lý do không ép đồng nhất |
| :--- | :--- | :--- |
| **`slidekit-studio`** | - Khung trình chiếu `1280×720` (`16:9`) và chế độ `printMode`.<br>- Engine 32 Transitions & 42 Build-order Animations (`Entrance`, `Emphasis`, `Exit`, `Motion Paths`, `Signature`).<br>- `LiveDeck` 4 tab (`js-compute`, `js-interface`, `Mã MDX`, `Đầu ra Runtime`) & biên dịch `@mdx-js/mdx` trực tiếp trên client. | Phục vụ soạn giảng, trình chiếu tương tác và kiểm tra code trực tiếp theo từng slide. |
| **`remotion-studio`** | - Điều khiển theo frame (`useSafeFrame()`, `durationFrames`, `staggerFrames`, `fps`) & `remotionBridge.ts`.<br>- KaTeX mode `svg-foreign-object` để render video MP4 không lệch font.<br>- Thư viện hoạt họa chuyên sâu (`@lib/physics`, `@lib/chemistry`, `@lib/code`, `BackdropStage`). | Phục vụ xuất video deterministic theo từng frame ở `1920×1080` với chuyển động liên tục. |
| **`mdx-book-studio`** | - Chạy `fast*` ở **build-time** (Node child process + `disk-cache`), nhúng kết quả vào `LessonDocument` — **không** chạy engine tính toán trên trình duyệt người đọc.<br>- Cổng đọc `reader-gate` (`free`/`paid`, `search-index` không rò rỉ bài khóa), đóng gói `.tgz` sang `fastdocs/vendor/`.<br>- Khối sư phạm sách (`Definition`, `Theorem`, `Proof`, `Exercise` + `Hint`/`Solution`, `Solutions`/`Way`, chú thích lề), `paged.css` lật trang, `@media print` dùng `fallbackSvg`, và `<Simulation>` HTML cách ly `sandbox="allow-scripts"`. | Phục vụ xuất bản sách thương mại, bảo vệ bản quyền bài trả phí, in ấn/PDF và đọc dài trên nhiều thiết bị. |

---

## 6. Kiến trúc Đích 3 Tầng Sau Chuẩn hóa

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ TẦNG 1: js-compute-packages (Tính toán thuần, Zero UI, xuất SceneIR & Model) │
│   fastcalc · fastgeo · fastgraph · faststats (+ 4 gói Vật lý mới từ AI Studio)│
└───────────────────────────────────────┬──────────────────────────────────────┘
                                        ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│ TẦNG 2: Shared Interface Layer (@webdocs/scene-renderer mở rộng)             │
│   • UnifiedSceneView (SceneIR + Viewport 1:1 + 8↔12 Themes + KaTeX + Step)   │
│   • Shared Content Views: VariationTableView · FastTableView · AlgoTraceView │
│   • Shared Error & Tokens: FastComputeErrorBox · InterfaceThemeTokens        │
└──────────────┬────────────────────────┬───────────────────────┬──────────────┘
               ▼                        ▼                       ▼
┌─────────────────────────┐ ┌───────────────────────┐ ┌────────────────────────┐
│ TẦNG 3A: slidekit-studio│ │ TẦNG 3B: remotion     │ │ TẦNG 3C: mdx-book      │
│ • 1280×720, Transitions │ │ • useSafeFrame()      │ │ • Build-time compiler  │
│ • 42 Animations         │ │ • foreignObject KaTeX │ │ • reader-gate free/paid│
│ • LiveDeck 4 tab        │ │ • MP4 / Video libs    │ │ • paged.css & Print SVG│
└─────────────────────────┘ └───────────────────────┘ └────────────────────────┘
```

---

## 7. Định hướng Lộ trình Chuẩn hóa (`plan-009`)

Lộ trình chi tiết được tách thành kế hoạch thực thi tại **[plan-009_2026-12-12_chuan-hoa-co-che-va-noi-dung-js-interface-packages.md](../plans/plan-009_2026-12-12_chuan-hoa-co-che-va-noi-dung-js-interface-packages.md)** theo 3 mức ưu tiên:
- **P0 (Cơ chế build & scripts):** Đồng bộ `"lint"`, `"build"`, `"test"`, `"check"` và `resolve.dedupe` trên cả 4 gói.
- **P1 (Nội dung dùng chung):** Đưa `InterfaceThemeTokens`, `FastComputeErrorBox`, `VariationTableView`, `FastTableView` lên `@webdocs/scene-renderer` rồi kết nối vào `slidekit-studio`, `remotion-studio`, `mdx-book-studio` mà vẫn giữ nguyên toàn bộ cơ chế đặc thù.
- **P2 (Mở rộng Vật lý):** Chuẩn bị khung adapter đón 4 gói Vật lý mới (`fastmechanicdynamics`, `fastelectromagnetics`, `fastthermodynamics`, `fastnuclearquantum`) theo [guide-003](../guide/guide-003_2026-12-12_thiet-ke-chuan-cac-goi-js-compute-va-jsatlas.md).
