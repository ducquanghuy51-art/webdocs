# Kế hoạch: Playwright Visual Craft & Bounding-Box Gate cho `slidekit-studio` & `mdx-book-studio` (`plan-054`)

- **Ngày lập:** 2026-12-17
- **Trạng thái:** ✅ Hoàn thành *(4/4 Giai đoạn · Hậu kiểm tại [rev-058](../reviews/rev-058_2026-12-17_hau-kiem-geometry-gate-slidekit-va-mdx-book-plan-054.md))*
- **Phạm vi:** `slidekit-studio`, `mdx-book-studio`, `scripts/verify-ecosystem-ci.mjs`
- **Tiền nhiệm (Trước đó):** [rev-057](../reviews/rev-057_2026-12-17_tai-danh-gia-doi-chieu-component-sau-plan-051-052-053.md) · [plan-049](plan-049_2026-12-17_sua-loi-thi-giac-28-templates-va-kiem-dinh-bounding-box.md) · [plan-050](plan-050_2026-12-17_chuan-hoa-toan-bo-thu-vien-remotion-theo-design-001-v2.md) · [plan-053](plan-053_2026-12-17_kien-truc-dai-han-mot-nguon-chan-ly-ba-hinh-thai-js-interface.md) · [design-001 v2.0](../design/design-001_2026-12-17_nguyen-ly-thiet-ke-ui-component-remotion-studio.md)
- **Kế nhiệm (Tiếp theo):** *(Hậu kiểm tại `rev-058` sau khi hoàn thành)*

---

## 1. Mục tiêu
Đưa chuẩn **Playwright Visual Craft & Bounding-Box Gate** (hiện mới có 168/168 case tự động tại `remotion-studio/scripts/verify-template-geometry.mjs`) sang đầy đủ `slidekit-studio` và `mdx-book-studio` để kiểm định hình học thực tế trên trình duyệt thay vì chỉ dựa vào SSR markup.

---

## 2. Lộ trình 4 Giai đoạn Triển khai

### Giai đoạn 1 — Chuẩn hóa Harness Kiểm định Trình duyệt (`src/app/`) — ✅ Hoàn thành
- [x] **1.1. Xây dựng `SlideGeometryAuditHarness` (`slidekit-studio/src/app/audit/`):**
  - Tạo `domain-audit-samples.ts` (40/40 mẫu dữ liệu) và `SlideGeometryAuditHarness.tsx` (28 `Slide*Template` + 40 `Slide*` + 7 `diagrams/` = 75 mục), nối `?audit=geometry` trong `src/App.tsx`; kiểm chứng `tests/slide-geometry-harness.test.tsx` (**121/121 PASS**), `tsc` & `vite build` PASS.
- [x] **1.2. Xây dựng `BookGeometryAuditHarness` (`mdx-book-studio/src/app/audit/`):**
  - Tạo `domain-audit-samples.ts` (40/40 mẫu dữ liệu) và `BookGeometryAuditHarness.tsx` (28 `Book*Section` + 40 `Book*` + 18 `primitives/`/`diagrams/` = 86 mục ở `mode=read|print`), nối `?audit=geometry` trong `src/App.tsx`; kiểm chứng `tests/book-geometry-harness.test.tsx` PASS, `tsc` & `vite build` PASS; `verify-interface-symmetry.mjs` **15/15 PASS**.

### Giai đoạn 2 — Playwright Bounding-Box & Contrast Gate cho `slidekit-studio` — ✅ Hoàn thành
- [x] **2.1. Tạo `slidekit-studio/scripts/verify-slide-geometry.mjs`:**
  - Export `SLIDE_AUDIT_VIEWPORTS` (`1280×720`, `1920×1080`), `SLIDE_AUDIT_THEMES` (4 `CanonicalThemeId`), `SLIDE_AUDIT_SCOPES`, `SLIDE_MIN_FONT_PX = 12`, và `evaluateSlideAuditGeometry()` (đo tràn ngang/dọc, đè header, sàn cỡ chữ, `NaN`/`undefined`). Hỗ trợ cả Playwright browser runner (`--require-browser`) lẫn Static Geometry & Contrast Fallback Gate khi chưa cài `playwright`.
- [x] **2.2. Thêm script `"verify:geometry"` vào `slidekit-studio/package.json`** và viết `tests/slide-geometry-gate.test.ts`; kiểm chứng `npm run verify:geometry` PASS, `tsc --noEmit` PASS, `npm test` (**123/123 PASS**), `verify-interface-symmetry.mjs` **15/15 PASS**.

### Giai đoạn 3 — Playwright Reading & Print/PDF Gate cho `mdx-book-studio` — ✅ Hoàn thành
- [x] **3.1. Tạo `mdx-book-studio/scripts/verify-book-geometry.mjs`:**
  - Export `BOOK_AUDIT_CONFIGS` (`desktop 1280×900`, `tablet 768×1024`, `print-a4 794×1123`), `BOOK_AUDIT_THEMES` (4 theme sách), `BOOK_AUDIT_SCOPES`, `BOOK_MIN_FONT_PX = 11`, `BOOK_MAX_MEASURE_CH = 72`, và `evaluateBookAuditGeometry()` (đo tràn ngang, cắt ngang SVG, `measureMaxCh`, sàn cỡ chữ, `NaN`/`undefined`). Hỗ trợ Playwright `@media print` (`--require-browser`) và Static Reading/Print Fallback Gate.
- [x] **3.2. Thêm script `"verify:geometry"` vào `mdx-book-studio/package.json`** và viết `tests/book-geometry-gate.test.ts`; kiểm chứng `npm run verify:geometry` PASS (**3/3 tests**), `tsc --noEmit` PASS, `vite build` PASS, `verify-interface-symmetry.mjs` **15/15 PASS**.

### Giai đoạn 4 — Hợp nhất CI & Hậu kiểm (`rev-058`) — ✅ Hoàn thành
- [x] **4.1. Nâng cấp `scripts/verify-ecosystem-ci.mjs`:** hỗ trợ cờ `--with-browser-gate` (và `--require-browser`) chạy tuần tự 3 Geometry Gate (`slidekit`, `mdx-book`, `remotion`), thêm `"verify:ecosystem:browser"` vào `package.json`.
- [x] **4.2. Chạy toàn bộ cổng kiểm định (`npm run verify:ecosystem:browser` — 13/13 PASS)**, xuất báo cáo [rev-058](../reviews/rev-058_2026-12-17_hau-kiem-geometry-gate-slidekit-va-mdx-book-plan-054.md) và đóng `plan-054`.
