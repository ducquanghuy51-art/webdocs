# Kế hoạch Dài hạn: Kiến trúc "1 Nguồn Chân lý — 3 Hình thái Trình diễn" (`plan-053`)

- **Ngày lập:** 2026-12-17
- **Trạng thái:** ✅ Hoàn thành *(5/5 Giai đoạn · Tổng kết tại [rev-056](../reviews/rev-056_2026-12-17_tong-ket-kien-truc-dai-han-plan-053-mot-nguon-ba-hinh-thai.md))*
- **Phạm vi:** `@webdocs/domain-visuals`, `@webdocs/scene-renderer`, `remotion-studio`, `slidekit-studio`, `mdx-book-studio`, `fastdocs`
- **Tiền nhiệm (Trước đó):** [plan-052](plan-052_2026-12-17_mo-rong-trung-han-primitives-diagrams-va-40-domain-visuals-js-interface.md) · [rev-053](../reviews/rev-053_2026-12-17_so-sanh-doi-chieu-component-nguoi-dung-cuoi-js-interface.md)
- **Kế nhiệm (Tiếp theo):** *(Kiến trúc đích dài hạn cho toàn bộ hệ sinh thái `js-interface-packages`)*

---

## 1. Mục tiêu Dài hạn (P2)
Chuyển mô hình hiện tại (mỗi studio tự giữ bản cài đặt SVG riêng cho cùng một biểu đồ/hình vẽ) sang kiến trúc **"1 Nguồn Chân lý — 3 Hình thái Trình diễn"**:
- **Lõi thuần SVG/hình học (`stateless`, `frame-agnostic`)** nằm tập trung tại `@webdocs/domain-visuals` (nhận `theme` + `progress?: number`).
- **3 studio chỉ giữ lớp vỏ đặc thù theo medium:** biên đạo frame/audio/9:16 ở `remotion-studio`, bước nhấn/presenter ở `slidekit-studio`, và đọc dài/in ấn/bài tập ở `mdx-book-studio`.

---

## 2. Lộ trình 5 Giai đoạn Triển khai

### Giai đoạn 1 — Chuẩn hóa Hợp đồng Token & Motion-Progress Đa Hình thái (`@webdocs/domain-visuals` Core Spec) — ✅ Hoàn thành
- [x] **1.1. Định nghĩa `UnifiedVisualTheme` trong `@webdocs/domain-visuals`:**
  - Khớp 100% 4 `CanonicalThemeId` (`editorial`, `modern`, `blueprint`, `chalkboard`), thang spacing 8px (`UNIFIED_SPACING_SCALE`), bậc bề mặt `L0–L3`, `UNIFIED_STROKE_SCALE`, `UNIFIED_SCALE_FLOORS_BY_MEDIUM` (`video`/`slide`/`book`), `tabular-nums`, `resolveCanonicalThemeId()`, `resolveUnifiedVisualTheme()`, `resolveUnifiedSvgFontSize()`, `normalizeVisualText()`.
- [x] **1.2. Chuẩn hóa prop `progress?: number` (`0..1`) trên mọi core renderer (`src/progress.ts`):**
  - Export `clampProgress()`, `resolveMediumProgress()`, `resolveProgressStage()`, `resolveStaggeredProgress()`; cập nhật `slidekit-studio` (`useSlideDomainProgress`) dùng chung `resolveMediumProgress()`.
- [x] **1.3. Kiểm chứng Giai đoạn 1:** `tests/unified-theme-progress.test.ts` (4/4 test mới, tổng `domain-visuals` **17/17 PASS**), `lint` & `build` PASS; 3 studio `tsc --noEmit` PASS; `verify-interface-symmetry.mjs` **14/14 PASS**.

---

### Giai đoạn 2 — Tách Lõi Hình học/Biểu đồ Thuần SVG vào `@webdocs/domain-visuals` — ✅ Hoàn thành
- [x] **2.1. Di chuyển/chuẩn hóa tầng lõi vẽ thuần của nhóm Toán & Thống kê (`src/renderers/math.tsx`, `src/renderers/charts.tsx`):**
  - Export 10 renderer Toán (`VariationTableRenderer` .. `VectorField2DRenderer`) và 10 renderer Thống kê (`BoxPlotRenderer` .. `ContingencyTableRenderer`) qua `@webdocs/domain-visuals/renderers`.
- [x] **2.2. Di chuyển/chuẩn hóa tầng lõi vẽ thuần của nhóm Vật lý, Hóa học & Code (`src/renderers/physics.tsx`, `chemistry.tsx`, `code.tsx`):**
  - Export 8 renderer Vật lý, 9 renderer Hóa học, 3 renderer Code; gom đủ 40/40 vào `CORE_RENDERER_REGISTRY` & `getCoreRenderer()`.
- [x] **2.3. Bảo đảm quy chuẩn `design-001` v2.0 tại lõi:**
  - Tạo `CoreSvgCanvas` + `resolveRendererContext()` (`src/renderers/core.tsx`), nâng cấp `svg-frame.tsx` & `charts/index.tsx` dùng `UNIFIED_STROKE_SCALE`, `resolveUnifiedSvgFontSize()`, `tabular-nums` và `normalizeVisualText()`. Kiểm chứng `tests/core-renderers-v2.test.ts` (**20/20 PASS**), `tsc --noEmit` 3 studio PASS, `verify-interface-symmetry.mjs` **14/14 PASS**.

---

### Giai đoạn 3 — Tái cấu trúc Lớp Vỏ Đặc thù cho 3 Hình thái Trình diễn — ✅ Hoàn thành
- [x] **3.1. `remotion-studio` (Video Engine Shell):**
  - Đồng bộ 5 `videoShared.ts` dùng `resolveMediumProgress()` + `beatDelayFrames`; tạo `VideoCoreRendererShell` (`domains/shared/VideoCoreRendererShell.tsx`) hỗ trợ `16:9`/`9:16` & `ChoreographyBeat`, gọi `getCoreRenderer()` từ `@webdocs/domain-visuals/renderers`.
- [x] **3.2. `slidekit-studio` (Presentation Deck Shell):**
  - Tạo `SlideCoreRendererShell` (`domains/shared/slide-shell.tsx`) nối `useSlideDomainProgress()` + `resolveSlideDomainTheme()` với `@webdocs/domain-visuals/renderers`, export qua `domains/index.ts` & `src/lib/index.ts`.
- [x] **3.3. `mdx-book-studio` (Book & Exercise Shell):**
  - Tái cấu trúc `DomainFigureView` dùng `getCoreRenderer()` (`medium="book"`, `progress={1}`) và tạo `BookCoreRendererShell` (`domains/dispatcher/domain-figure-view.tsx`). Kiểm chứng `remotion` (120/120), `slidekit` (`tsc` + `npm test`), `mdx-book` (`tsc` + `book-domain-wave3` + `build`), `verify-interface-symmetry.mjs` (**14/14 PASS**).

---

### Giai đoạn 4 — Kịch bản Liên thông "1 Nguồn — 3 Đầu ra" (`Unified Lesson Authoring Pipeline`) — ✅ Hoàn thành
- [x] **4.1. Xây dựng bộ kịch bản chuẩn 5 môn học (`src/lessons/index.ts`):**
  - Tạo `CANONICAL_UNIFIED_LESSONS` (5 kịch bản cho `math`, `physics`, `chemistry`, `charts`, `code`, phủ đủ 12/12 `js-compute-packages`), `validateUnifiedLesson()`, `compileLessonForMedium()` qua `@webdocs/domain-visuals/lessons`.
- [x] **4.2. Kiểm chứng Cross-Medium Parity:**
  - `domain-visuals/tests/unified-lesson-parity.test.ts` (**23/23 PASS**: hình học SVG, KaTeX, bảng màu nhất quán 100% trên `video`/`slide`/`book` khi `forceComplete`, và hành vi progress riêng theo medium), `remotion-studio/tests/lib/domains/unified-lesson-video.test.tsx` PASS, `mdx-book-studio/tests/unified-lesson-book.test.tsx` PASS, `slidekit-studio` `tsc` PASS, `verify-interface-symmetry.mjs` **14/14 PASS**.

---

### Giai đoạn 5 — Cổng Kiểm định Đa Studio Tự động & Tổng kết Kiến trúc (`rev-056`) — ✅ Hoàn thành
- [x] **5.1. Hợp nhất Cổng Kiểm định Toàn Hệ sinh thái ở gốc `webdocs`:**
  - Nâng cấp `scripts/verify-interface-symmetry.mjs` (thêm Mục 15 khóa `progress.js`/`renderers/`/`lessons/` & 3 `*CoreRendererShell`), tạo `scripts/verify-ecosystem-ci.mjs`, và thêm `"verify:ecosystem"` vào `package.json`. Chạy thực tế `npm run verify:ecosystem` đạt **10/10 bước PASS**.
- [x] **5.2. Cập nhật [guide-004](../guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md) thành đặc tả kiến trúc v2.0** và xuất báo cáo tổng kết [rev-056](../reviews/rev-056_2026-12-17_tong-ket-kien-truc-dai-han-plan-053-mot-nguon-ba-hinh-thai.md).
