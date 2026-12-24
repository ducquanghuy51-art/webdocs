# Kế hoạch: Showcase / Catalog UI Component Miền cho `slidekit-studio` & `mdx-book-studio` (`plan-055`)

- **Ngày lập:** 2026-12-17
- **Trạng thái:** ✅ Hoàn thành *(4/4 Giai đoạn · Hậu kiểm tại [rev-059](../reviews/rev-059_2026-12-18_hau-kiem-showcase-catalog-slidekit-va-mdx-book-plan-055.md))*
- **Phạm vi:** `@webdocs/domain-visuals`, `slidekit-studio/src/app/`, `mdx-book-studio/src/app/`
- **Tiền nhiệm (Trước đó):** [rev-057](../reviews/rev-057_2026-12-17_tai-danh-gia-doi-chieu-component-sau-plan-051-052-053.md) · [plan-052](plan-052_2026-12-17_mo-rong-trung-han-primitives-diagrams-va-40-domain-visuals-js-interface.md) · [plan-053](plan-053_2026-12-17_kien-truc-dai-han-mot-nguon-chan-ly-ba-hinh-thai-js-interface.md) · [guide-004 v2.0](../guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md)
- **Kế nhiệm (Tiếp theo):** *(Hậu kiểm tại `rev-059` sau khi hoàn thành)*

---

## 1. Mục tiêu
Xây dựng giao diện Showcase / Catalog tương tác cho **40 Canonical Domain Visuals**, **7 sơ đồ `diagrams/`** và các `primitives/` trên `slidekit-studio` và `mdx-book-studio`, ngang tầm trải nghiệm tra cứu/xem trước của `remotion-studio` (368 mục) nhưng dùng chung 1 nguồn metadata từ `@webdocs/domain-visuals`.

---

## 2. Lộ trình 4 Giai đoạn Triển khai

### Giai đoạn 1 — Chuẩn hóa Metadata Registry Dùng chung (`@webdocs/domain-visuals`) — ✅ Hoàn thành
- [x] **1.1. Tạo `DOMAIN_CATALOG_METADATA` (`domain-visuals/src/catalog.ts`):**
  - Đặc tả đầy đủ **40 component** chia theo 5 môn học (`math` 10, `charts` 10, `physics` 8, `chemistry` 9, `code` 3), gắn `baseName`, gói `js-compute-packages` tương thích, mô tả tiếng Việt, `defaultProps` an toàn để render demo, và bảng `props` rút gọn; export qua `@webdocs/domain-visuals/catalog` và root index.
- [x] **1.2. Viết unit test (`tests/catalog-metadata.test.ts`) xác nhận `DOMAIN_CATALOG_METADATA.length === 40`**, khớp 100% với `CORE_RENDERER_REGISTRY` & `DOMAIN_VISUAL_SCHEMAS`, `defaultProps` qua `validateDomainVisualData()` và render SSR sạch (**25/25 PASS**); `slidekit` & `mdx-book` `tsc` PASS; `verify-interface-symmetry.mjs` **15/15 PASS**.

### Giai đoạn 2 — Xây dựng `DomainCatalog` trong `slidekit-studio` (`src/app/`) — ✅ Hoàn thành
- [x] **2.1. Bổ sung mục/tab "Domain Visuals (40)" & "Diagrams (7)" vào `CatalogApp.tsx` & `CatalogSidebar.tsx`:**
  - Tạo `DomainCatalogStudio.tsx` & `domainCatalogUtils.ts`, lọc theo 5 môn học, 12 gói `fast*`, tìm kiếm tiếng Việt không dấu.
- [x] **2.2. Tích hợp Inspector tương tác cho Slide:**
  - Xem trước `SlideCoreRendererShell` & 7 `primitives/diagrams/` trong `<SlideThemeProvider>`, chuyển 4 `CanonicalThemeId`, bật/tắt `animateOnStep` + chọn `step`, chỉnh JSON props, bảng tham chiếu props, copy snippet JSX/Shell; kiểm chứng `tests/app/components/DomainCatalog/domainCatalog.test.tsx` (**125/125 PASS**), `tsc`, `vite build`, `verify-interface-symmetry.mjs` **15/15 PASS**.

### Giai đoạn 3 — Xây dựng `BookComponentShowcase` trong `mdx-book-studio` (`src/app/`) — ✅ Hoàn thành
- [x] **3.1. Mở rộng `BookStudioApp.tsx` & tạo `book-component-showcase.tsx`:**
  - Thêm route `#/catalog` ("Catalog Thư viện Sách") duyệt đủ **40 `Book*`** (lọc theo 5 môn học, 12 gói `fast*`, tìm kiếm), **18 `primitives/` & `Book*` diagrams**, **28 `Book*Section`**, qua `BookCoreRendererShell` & `BookStyleProvider`.
- [x] **3.2. Tích hợp xem trước Đọc dài & In ấn:**
  - Chuyển đổi 4 theme sách (`editorial`, `modern`, `blueprint`, `chalkboard`), bật/tắt mô phỏng khổ in A4 (794px), hiển thị `progress = 1`, copy snippet MDX `<DomainFigure>` hợp lệ; kiểm chứng `tests/book-component-showcase.test.tsx` PASS, `tsc --noEmit` PASS, `vite build` PASS, `verify-interface-symmetry.mjs` **15/15 PASS**.

### Giai đoạn 4 — Kiểm chứng Tích hợp & Hậu kiểm (`rev-059`) — ✅ Hoàn thành
- [x] **4.1. Viết test render 40/40 mục Showcase** trên `slidekit-studio` (`tests/app/components/DomainCatalog/domainCatalog.test.tsx` — 126/126 PASS) và `mdx-book-studio` (`tests/book-component-showcase.test.tsx` — 2/2 PASS), tích hợp vào `scripts/verify-ecosystem-ci.mjs`.
- [x] **4.2. Chạy `tsc --noEmit`, `vite build`, `npm run verify:ecosystem:browser` (13/13 PASS)**, xuất [rev-059](../reviews/rev-059_2026-12-18_hau-kiem-showcase-catalog-slidekit-va-mdx-book-plan-055.md) và đóng `plan-055`.
