# Kế hoạch Ngắn hạn: Đồng bộ Phân loại, Tên gọi & Chuẩn UI `design-001` v2.0 trên `js-interface-packages` (`plan-051`)

- **Ngày lập:** 2026-12-17
- **Trạng thái:** ✅ Hoàn thành (GĐ 1–5) · Hậu kiểm [rev-054](../reviews/rev-054_2026-12-17_hau-kiem-dong-bo-ngan-han-plan-051-js-interface.md)
- **Phạm vi:** [guide-004](../guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md), `remotion-studio`, `slidekit-studio`, `mdx-book-studio`, `scripts/verify-interface-symmetry.mjs`
- **Tiền nhiệm (Trước đó):** [rev-053](../reviews/rev-053_2026-12-17_so-sanh-doi-chieu-component-nguoi-dung-cuoi-js-interface.md) · [design-001 v2.0](../design/design-001_2026-12-17_nguyen-ly-thiet-ke-ui-component-remotion-studio.md)
- **Kế nhiệm (Tiếp theo):** [rev-054](../reviews/rev-054_2026-12-17_hau-kiem-dong-bo-ngan-han-plan-051-js-interface.md) · [plan-052](plan-052_2026-12-17_mo-rong-trung-han-primitives-diagrams-va-40-domain-visuals-js-interface.md)

---

## 1. Mục tiêu Ngắn hạn (P0)
Giải quyết dứt điểm 3 bất hợp lý cấu trúc và chuẩn hiển thị được chỉ ra trong [rev-053](../reviews/rev-053_2026-12-17_so-sanh-doi-chieu-component-nguoi-dung-cuoi-js-interface.md):
1. Chốt ranh giới rạch ròi giữa `primitives/` (nguyên tử phi môn học) và `domains/` (biểu đồ dữ liệu, IDE/Code, STEM).
2. Xử lý các điểm lệch tên cục bộ (`SlideFrame` ở `remotion-studio`, lệch quy ước file ở `mdx-book-studio`).
3. Nhân rộng chuẩn định lượng của [design-001 v2.0](../design/design-001_2026-12-17_nguyen-ly-thiet-ke-ui-component-remotion-studio.md) (spacing 8px, `L0–L3`, `measureMaxCh`, `tabular-nums`, Playwright Geometry Gate) sang `slidekit-studio` và `mdx-book-studio`.

---

## 2. Lộ trình 5 Giai đoạn Triển khai

### Giai đoạn 1 — Chốt Ranh giới Phân loại & Quy ước Đặt tên trong `guide-004` — ✅ Hoàn thành
- [x] **1.1. Bổ sung Quy tắc Phân biệt `primitives/` vs `domains/` vào [guide-004](../guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md):**
  - `primitives/`: chỉ chứa thành phần nguyên tử phi môn học (`typography`, `overlays`, `surfaces`, `media`, `diagrams`, `effects`, `code` tối giản chỉ 1 inline snippet); cấm đặt biểu đồ dữ liệu (`BarChart*`, `Line*Chart`, `Donut*`, `Scatter*`, `DataTable*`, `Kpi*`) hay `DiffCodeBlock`/`TerminalBlock` vào `primitives/`.
  - `domains/`: chứa mọi biểu đồ dữ liệu (`domains/charts/general/` cho UI charts & `domains/charts/faststats/` cho `FastStats`), trình xem Diff/Terminal/IDE (`domains/code/standalone/`), và các module chuyên ngành Toán/Lý/Hóa/Thống kê.
- [x] **1.2. Chuẩn hóa quy ước tên `layouts/shell/` & tệp component:**
  - Quy định tên shell của 3 studio: `VideoFrame` (`remotion-studio`) | `SlideLayoutShell` (`slidekit-studio`) | `BookSectionShell` (`mdx-book-studio`), đồng bộ `28/28` mục đích sư phạm và chuẩn `PascalCase` / ngoại lệ `kebab-case.tsx` kế thừa ở `mdx-book-studio`.

---

### Giai đoạn 2 — Tái phân loại `slidekit-studio` (`primitives/data/` & `primitives/code/`) — ✅ Hoàn thành
- [x] **2.1. Di chuyển 7 biểu đồ UI từ `primitives/data/` sang `domains/charts/general/`:**
  - `BarChartBlock`, `LineAreaChart`, `DonutGaugeRing`, `ScatterPlotMatrix`, `DataTableBlock`, `KpiMetricTile`, `ProgressBenchmarkBar` + `domains/charts/general/index.ts`, xóa sạch `primitives/data/`.
- [x] **2.2. Tách bạch `primitives/code/` sang `domains/code/standalone/`:**
  - Chuyển `DiffCodeBlock`, `TerminalBlock` sang `domains/code/standalone/`; giữ `CodeBlock` nguyên tử tại `primitives/code/`.
- [x] **2.3. Đồng bộ Showcase, barrel exports & xóa sạch re-export cũ:**
  - Cập nhật `primitives/index.ts`, `domains/{charts,code}/index.tsx`, `domains/index.ts`, `src/lib/index.ts`, `primitives/shared/registry.ts`, `fast-table-view.tsx`, `mdx-components.tsx`, 3 templates và `PrimitivesLab` (0 `export *`, 0 `@deprecated`).
- [x] **2.4. Kiểm chứng Giai đoạn 2:** `npx.cmd tsc --noEmit` (PASS), `npm.cmd run build` (PASS, 2985 modules), `npm.cmd test` (PASS), `node scripts/verify-interface-symmetry.mjs` (13/13 PASS).

---

### Giai đoạn 3 — Dọn Lệch Tên Cục bộ (`remotion-studio` & `mdx-book-studio`) — ✅ Hoàn thành
- [x] **3.1. Đổi `SlideFrame` → `VideoFrame` tại `remotion-studio`:**
  - Chuyển `src/lib/layouts/shell/SlideFrame.tsx` → `VideoFrame.tsx`, đổi `SlideFrame`/`SlideFrameProps`/`SlideContentAlign` → `VideoFrame`/`VideoFrameProps`/`VideoContentAlign` trên toàn bộ barrels (`layouts/shell/index.ts`, `layouts/index.ts`), `src/app/showcase/registry.tsx`, `tests/lib/contracts.test.tsx`, và 7 ví dụ `examples/videos/`.
- [x] **3.2. Kiểm tra & thống nhất quy ước tên tệp/export ở `mdx-book-studio`:**
  - Xác nhận 100% component người dùng cuối tại `mdx-book-studio/src/lib/` đã export `PascalCase` chuẩn theo `guide-004`.
- [x] **3.3. Kiểm chứng Giai đoạn 3:** `npm.cmd run build:libs` (9/9 PASS), `npx.cmd tsc --noEmit` trên `remotion-studio` & `mdx-book-studio` (PASS), `npx.cmd vitest run` (`stage-layouts-v2`, `classification`, `contracts` — 125/125 PASS), `node scripts/verify-interface-symmetry.mjs` (13/13 PASS).

---

### Giai đoạn 4 — Nhân rộng Chuẩn UI `design-001` v2.0 sang `slidekit-studio` & `mdx-book-studio` — ✅ Hoàn thành
- [x] **4.1. Nâng cấp `slidekit-studio/src/lib/core/tokens/slideTokens.ts`:**
  - Bổ sung `surfaceElevated` (`L2`), `surfaceOverlay` (`L3`), `accentSoft`, `SLIDE_SPACING_SCALE` (8px), `SLIDE_TYPOGRAPHY_STANDARDS` (`measureMaxCh: 62`, `minBodyPx: 18`, `minCaptionPx: 13`, `lineHeights`/`letterSpacings`), và mở rộng `buildSlideThemeCssVars()`.
- [x] **4.2. Nâng cấp `mdx-book-studio/src/lib/core/tokens/book-design-tokens.ts` & `BookThemeProvider`:**
  - Tạo `BOOK_CORE_TOKENS` 4 bậc `L0–L3` trên cả 4 canonical themes, `BOOK_SPACING_SCALE` (8px), `BOOK_TYPOGRAPHY_STANDARDS` (`measureMaxCh: 65`, `lineHeights.body: 1.65`), và gắn `buildBookThemeCssVars()` trực tiếp vào `BookThemeProvider`.
- [x] **4.3. Kiểm chứng Giai đoạn 4:** `slidekit-studio` (`tsc --noEmit`, `vite build`, `npm test`, `tests/slide-tokens-v2.test.ts` PASS), `mdx-book-studio` (`tsc --noEmit`, `npm run build` PASS), `node scripts/verify-interface-symmetry.mjs` (13/13 PASS).

---

### Giai đoạn 5 — Mở rộng Cổng Kiểm định Tự động & Hậu kiểm (`rev-054`) — ✅ Hoàn thành
- [x] **5.1. Cập nhật `scripts/verify-interface-symmetry.mjs`:**
  - Xóa `"data"` khỏi `ALLOWED_PRIM_DIRS`, cấm `SlideFrame.tsx` trong `remotion-studio/src/lib/layouts/shell/`, và bắt buộc `surfaceElevated` trong `core/tokens/` của cả 3 studio.
- [x] **5.2. Chạy kiểm chứng toàn hệ thống 3 studio:**
  - `remotion-studio` (`tsc` PASS), `slidekit-studio` (`tsc` + 17 test files PASS), `mdx-book-studio` (`tsc` PASS), `node scripts/verify-interface-symmetry.mjs` (**13/13 PASS**).
- [x] **5.3. Xuất báo cáo hậu kiểm [rev-054](../reviews/rev-054_2026-12-17_hau-kiem-dong-bo-ngan-han-plan-051-js-interface.md)** và đóng `plan-051`.
