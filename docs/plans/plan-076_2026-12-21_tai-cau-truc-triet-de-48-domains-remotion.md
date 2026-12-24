# Kế hoạch `plan-076`: Tái cấu trúc Triệt để `Domains` của `Remotion Studio` — Đọc Thẳng `DOMAIN_CATALOG_METADATA` (`48/48`), Xóa Sạch Tàn dư `18` Mục Thủ công

- **Trạng thái:** ✅ Hoàn thành (Đủ GĐ 1–4 · `verify:ecosystem:browser` **16/16 PASS** · hậu kiểm [rev-101](../reviews/rev-101_2026-12-21_hau-kiem-tai-cau-truc-48-domains-remotion-plan-076.md))
- **Ngày tạo:** 2026-12-21
- **Phạm vi:** `remotion-studio` (`src/lib/domains/`, `src/app/showcase/registry.tsx`, `src/App.tsx`, `tests/`) · `scripts/verify-interface-symmetry.mjs`
- **Tiền nhiệm (Trước đó):** [rev-100_2026-12-21_giai-thich-vi-sao-remotion-chi-co-18-domains.md](../reviews/rev-100_2026-12-21_giai-thich-vi-sao-remotion-chi-co-18-domains.md) · [rev-099_2026-12-21_danh-gia-toan-dien-chat-luong-domains-mdxbook-va-slidekit.md](../reviews/rev-099_2026-12-21_danh-gia-toan-dien-chat-luong-domains-mdxbook-va-slidekit.md)
- **Kế nhiệm (Tiếp theo):** [rev-101_2026-12-21_hau-kiem-tai-cau-truc-48-domains-remotion-plan-076.md](../reviews/rev-101_2026-12-21_hau-kiem-tai-cau-truc-48-domains-remotion-plan-076.md)

---

## 1. Nguyên tắc Cứng (Không Làm tắt, Không Giữ Tàn dư Lịch sử)

1. **Một Nguồn Chân lý duy nhất (`DOMAIN_CATALOG_METADATA`):** `Remotion Studio` (`App.tsx`) phải duyệt **trực tiếp** `DOMAIN_CATALOG_METADATA` (48 mục) giống hệt `SlideKit Studio` và `MDX-Book Studio`. **Cấm** lọc ngược từ mảng thủ công `SHOWCASE_ITEMS`.
2. **Một vỏ Renderer duy nhất (`VideoCoreRendererShell`):** Cả `48/48` preview canonical trong trụ cột `Components → Domains` dùng chung `VideoCoreRendererShell` (kết nối `@webdocs/domain-visuals/renderers`, hỗ trợ đầy đủ 4 theme × animation frame Remotion).
3. **Xóa sạch tàn dư thủ công cũ:** Gỡ bỏ **18** entry `Video*` canonical viết tay ở cuối `src/app/showcase/registry.tsx:20208-20590` (chúng chỉ còn là bản sao trùng lặp sau khi UI đọc thẳng `DOMAIN_CATALOG_METADATA`), sửa chú thích lỗi thời `"26 Video*"` ở `src/lib/domains/index.ts:1`.
4. **Cổng CI kiểm chứng đúng UI thực tế (không chỉ đếm file trên đĩa):** Khóa cứng `remotion-studio` đọc trực tiếp `DOMAIN_CATALOG_METADATA` để render `Domains`, đảm bảo về sau thêm domain thứ 49 vào `catalog.ts` thì cả **3/3 studio tự động lên 49/49**.

---

## 2. Lộ trình Triển khai 4 Giai đoạn

### Giai đoạn 1 — Xây Module Catalog Canonical Độc lập cho `Remotion` (`src/app/domains/`) ✅
- [x] **1.1** Tạo [canonical-domains.tsx](../../js-interface-packages/remotion-studio/src/app/domains/canonical-domains.tsx):
  - Duyệt trực tiếp `DOMAIN_CATALOG_METADATA` (**48/48**: `math: 12`, `charts: 13`, `physics: 10`, `chemistry: 10`, `code: 3`).
  - Export `CANONICAL_DOMAIN_META_BY_ID`, `CANONICAL_DOMAIN_SUBJECT_CHIPS`, `CANONICAL_DOMAIN_PACKAGE_OPTIONS`, `buildVideoDomainSnippet`, `filterCanonicalDomains`, `toVideoDomainWorkbenchItem` (`syncTier: 'synced-100'`), và `CanonicalVideoDomainPreview` (bọc `VideoThemeProvider` + `StaticFrameProvider` + `VideoCoreRendererShell`).
- [x] **1.2** Tái sử dụng trực tiếp `item.defaultProps` từ `DOMAIN_CATALOG_METADATA` cho cả 48/48 mục (không nhân bản thêm file mẫu).
- **Tiêu chí xong GĐ 1:** ✅ `npx.cmd tsc --noEmit` tại `remotion-studio` **PASS (0 lỗi)**.

### Giai đoạn 2 — Đấu nối Thẳng Vào `remotion-studio/src/App.tsx` & Xóa Cơ chế Lọc Ngược ✅
- [x] **2.1** Thay thế toàn bộ logic `CANONICAL_VIDEO_NAMES` / `allDomainCanonical` lọc ngược từ `SHOWCASE_ITEMS` trong [App.tsx](../../js-interface-packages/remotion-studio/src/App.tsx):
  - Sidebar `componentSlots[domains].count` = `DOMAIN_CATALOG_METADATA.length` (**`48`**).
  - Tab `Components → Domains` (mặc định) render **trực tiếp** từ `canonical-domains.tsx` (**48/48** mục) qua `<StudioComponentWorkbench />` + `<CanonicalVideoDomainPreview />` (`VideoCoreRendererShell`).
  - Bổ sung dropdown **`packageOptions` (`Mọi gói js-compute`)** đồng nhất 100% với `SlideKit` & `MDX-Book`.
- [x] **2.2** Bổ sung đủ **48/48** canonical `Video*` vào `searchItems` (`Ctrl+K` Search) và `inspectorProps` (tab `Props & Đầu vào` / `Cú pháp` / `Schema`).
- **Tiêu chí xong GĐ 2:** ✅ `npx.cmd tsc --noEmit` tại `remotion-studio` **PASS (0 lỗi)**; Sidebar & UI `Domains` đều đọc thẳng **`48/48`**.

### Giai đoạn 3 — Xóa Sạch Tàn dư Thủ công Cũ Trong `registry.tsx` & `domains/index.ts` ✅
- [x] **3.1** Xóa bỏ **18** entry `Video*` canonical viết tay ở [registry.tsx](../../js-interface-packages/remotion-studio/src/app/showcase/registry.tsx) (cùng 18 import dư ở đầu file — **-403 dòng**).
- [x] **3.2** Sửa chú thích cũ `"26 Video*"` tại [domains/index.ts](../../js-interface-packages/remotion-studio/src/lib/domains/index.ts#L1) thành `"48 Video*"`.
- [x] **3.3** Cập nhật 2 test cũ đếm cứng 18 `Video*` trong `SHOWCASE_ITEMS` (`classification.test.ts` & `subgroups.test.ts` → `350` items) và xác nhận toàn bộ **23/23 suites (201/201 tests) PASS**.
- **Tiêu chí xong GĐ 3:** ✅ **0** entry `Video*` canonical viết tay còn sót trong `registry.tsx`; full Vitest `remotion-studio` **PASS 100% (201/201)**.

### Giai đoạn 4 — Khóa CI Mục 29, Chụp Nghiệm thu `1440×900` & Khép Kế hoạch ✅
- [x] **4.1** Bổ sung **Mục 29** vào [verify-interface-symmetry.mjs](../../scripts/verify-interface-symmetry.mjs) (khóa `App.tsx` đọc thẳng `DOMAIN_CATALOG_METADATA`, cấm `CANONICAL_VIDEO_NAMES` & cấm lặp entry `Video*` trong `registry.tsx`).
- [x] **4.2** Chạy **`npm.cmd run verify:ecosystem:browser`** tại `d:\webdocs` — **16/16 cổng PASS** (Mục 1–29 xanh).
- [x] **4.3** Chụp ảnh thực tế `1440×900` tại `http://localhost:3100/` (`Tất cả 48`, `Toán 12`, `Thống kê 13`, `Vật lý 10`, `Hóa học 10`, `Mã nguồn 3`, Stage detail `VideoCodeWindow`).
- [x] **4.4** Lưu hậu kiểm [rev-101_2026-12-21_hau-kiem-tai-cau-truc-48-domains-remotion-plan-076.md](../reviews/rev-101_2026-12-21_hau-kiem-tai-cau-truc-48-domains-remotion-plan-076.md), khép `plan-076` và đồng bộ [docs/plans/README.md](README.md).

---

## 3. Quan hệ với `rev-099` (Chất lượng LaTeX & SVG 48 Renderers)

- **`plan-076`** giải quyết **tận gốc kiến trúc** để `Remotion` lên đủ `48/48` sạch sẽ, không còn nợ đồng bộ hay tàn dư thủ công.
- Việc nâng cấp **chất lượng hiển thị LaTeX/KaTeX & sửa 6 lỗi hình học/cắt chữ SVG** trong `@webdocs/domain-visuals/renderers` (từ [rev-099](../reviews/rev-099_2026-12-21_danh-gia-toan-dien-chat-luong-domains-mdxbook-va-slidekit.md)) sẽ lập thành **`plan-077`** riêng — và nhờ `plan-076` dùng chung 1 nguồn `DOMAIN_CATALOG_METADATA` + renderer, khi `plan-077` hoàn thành thì **cả 3 studio (144/144 wrappers)** cùng đẹp lên đồng loạt.

## 4. Rủi ro & Kiểm soát

- **Ảnh hưởng native components trong `registry.tsx`:** Chỉ xóa đúng 18 entry canonical `Video*` ở cuối `registry.tsx`; giữ nguyên 97 `Examples`, 38 `Primitives`, 12 `Layouts`, 2 `Compute`, 21 `Core` và các component Remotion-native.
- **Test phụ thuộc `SHOWCASE_ITEMS`:** Rà soát các test lọc `SHOWCASE_ITEMS` (ví dụ `catalogFilters.test.ts`, `classification.test.ts`) và cập nhật kỳ vọng nếu có test nào đếm cứng 18 `Video*` trong `SHOWCASE_ITEMS`.
- **Git:** không commit, không push.
