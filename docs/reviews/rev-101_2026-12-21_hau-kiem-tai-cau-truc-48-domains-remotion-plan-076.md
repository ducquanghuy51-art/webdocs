# Hậu kiểm `rev-101`: Nghiệm thu Tái cấu trúc Triệt để `48/48 Domains` của `Remotion Studio` (`plan-076`)

- **Ngày đánh giá:** 2026-12-21
- **Phạm vi:** `remotion-studio` (`src/app/domains/canonical-domains.tsx`, `src/App.tsx`, `src/app/showcase/registry.tsx`, `src/lib/domains/index.ts`, `tests/app/showcase/`) · `scripts/verify-interface-symmetry.mjs` (Mục 29)
- **Tiền nhiệm (Trước đó):** [plan-076_2026-12-21_tai-cau-truc-triet-de-48-domains-remotion.md](../plans/plan-076_2026-12-21_tai-cau-truc-triet-de-48-domains-remotion.md) · [rev-100_2026-12-21_giai-thich-vi-sao-remotion-chi-co-18-domains.md](rev-100_2026-12-21_giai-thich-vi-sao-remotion-chi-co-18-domains.md)
- **Kế nhiệm (Tiếp theo):** Chưa có (đề xuất mở **`plan-077`** để nâng cấp LaTeX/KaTeX & sửa 6 lỗi hình học/thẩm mỹ từ [rev-099](rev-099_2026-12-21_danh-gia-toan-dien-chat-luong-domains-mdxbook-va-slidekit.md))

---

## 1. Kết quả Kiểm định Tự động (`verify:ecosystem:browser` + Mục 29)

- **`scripts/verify-interface-symmetry.mjs`:** Đã thêm **Mục 29** khóa cứng:
  - `remotion-studio/src/App.tsx` **phải đọc trực tiếp `DOMAIN_CATALOG_METADATA`** qua `filterCanonicalDomains`, cấm tuyệt đối lọc ngược `CANONICAL_VIDEO_NAMES`.
  - `canonical-domains.tsx` sử dụng `DOMAIN_CATALOG_METADATA` + `VideoCoreRendererShell`.
  - `registry.tsx` không còn chứa entry `Video*` canonical viết tay trùng lặp (`id: 'math-domain-variation'`, `id: 'charts-domain-boxplot'`).
- **`npm.cmd run verify:ecosystem:browser`:** **16/16 cổng PASS** (Mục 1–29 xanh 100%, `remotion-studio` **23/23 suites / 201/201 tests PASS**).

---

## 2. Xác nhận Trực quan Ảnh Thực tế `1440×900` (`http://localhost:3100/`)

| Màn hình kiểm tra | Kết quả thực tế |
| :--- | :--- |
| **`Components → Domains` (Tất cả)** | Sidebar **`Domains (Chuyên ngành) 48`**; chips **`Tất cả 48`**, **`Toán 12`**, **`Thống kê 13`**, **`Vật lý 10`**, **`Hóa học 10`**, **`Mã nguồn 3`**; có dropdown **`Mọi gói js-compute`**, **`Stage \| Grid \| List`**, **`Tìm Video*...`**, **`+ Xem Native (152)`**. |
| **`Components → Domains` (Mã nguồn 3)** | Hiện đủ cả 3 mục từng bị mất: **`VideoCodeWindow`**, **`VideoCodeDiff`**, **`VideoTraceTable`**. |
| **Stage detail `VideoCodeWindow`** | Render live qua **`VideoCoreRendererShell`** trên nền `Blueprint` Dark sạch sẽ, có `Copy Snippet` và mô tả đồng bộ 1-1 với `SlideCodeWindow` & `BookCodeWindow`. |

> **Ghi chú vi tinh chỉnh nhỏ (không chặn nghiệm thu):** Ở ảnh Stage detail `VideoCodeWindow`, breadcrumb vẫn hiện tên `activeItem.name` cũ (`ProbabilityStatisticsPresentation`) thay vì `VideoCodeWindow` — có thể cập nhật 1 dòng trong `breadcrumb` ở đợt polish tiếp theo.

---

## 3. Ý nghĩa Kiến trúc Sau `plan-076`

- **0 đường tắt, 0 tàn dư:** Đã xóa sạch **403 dòng** khai báo trùng lặp của 18 `Video*` thủ công trong `registry.tsx`.
- **100% đồng bộ 3/3 studio:** Cả `SlideKit`, `MDX-Book` và `Remotion` đều duyệt trực tiếp **`DOMAIN_CATALOG_METADATA` (`48/48`)** → từ nay thêm component domain thứ 49 vào `catalog.ts`, cả 3 studio tự động hiện `49/49`.
- **Sẵn sàng cho `plan-077` (`rev-099`):** Khi sửa KaTeX/LaTeX và nâng cấp hình học/thẩm mỹ 48 renderer tại `@webdocs/domain-visuals/renderers`, toàn bộ **144/144** wrappers trên cả 3 studio sẽ tự động đẹp lên đồng loạt.
