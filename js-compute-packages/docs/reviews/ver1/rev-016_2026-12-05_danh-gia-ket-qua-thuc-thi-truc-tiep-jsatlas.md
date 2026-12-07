# Đánh giá Toàn diện Kết quả Thực thi Trực tiếp (`JsLiveRunner`) & Đề xuất Giải pháp

- **Ngày:** 2026-12-05
- **Phạm vi:** `JSAtlas/src/components/ui/JsLiveRunner.tsx`, `JSAtlas/src/runtime/sandboxWorker.ts`, `JSAtlas/src/components/overview/LibraryOverview.tsx`, `JSAtlas/scripts/mwe-registry/*.mjs`, `JSAtlas/scripts/sync-js-libraries.mjs`
- **Trạng thái:** Đề xuất giải pháp 4 bước

---

## 1. Kết quả kiểm toán thực tế (1,084 mục API)

Qua kiểm tra toàn bộ `exampleCode` trong `JSAtlas/src/data/libraries/*.ts`:

| Thư viện | Tổng API | Stub `typeof` (chỉ ra JSON vô nghĩa) | MWE SVG thật | MWE Tính toán thật | Comment-only (`internal`) |
|---|---:|---:|---:|---:|---:|
| `fastgeo.ts` | 267 | 264 | 1 (`createFigure`) | 1 (`createContext`) | 1 |
| `fastcalc.ts` | 242 | 212 | 1 (`renderSvgString`) | 1 (`FastCalcContext`) | 28 |
| `fastgraph.ts` | 197 | 186 | 1 (`dijkstra`) | 1 (`colorGraph`) | 9 |
| `faststat.ts` | 378 | 371 | 1 (`buildPlotScene`) | 1 (`createRaw`) | 5 |
| **Tổng** | **1,084** | **1,033 (95.3%)** | **4 (0.37%)** | **4 (0.37%)** | **43 (3.96%)** |

---

## 2. Ba nguyên nhân gốc rễ

1. **99.2% Public API (`1,033 / 1,041`) là stub `return { exported: typeof ... }`:** Mỗi gói trong `mwe-registry/` mới có đúng 2 MWE thật; phần còn lại do `sync-js-libraries.mjs` sinh tự động bằng template `typeof`, nên khi chạy chỉ trả về `{ "exported": "function" }`.
2. **Thiếu Visual/Numeric Presenter trong `JsLiveRunner.tsx` & `sandboxWorker.ts`:**
   - Hiện chỉ có 3 tab `SVG`, `Canvas`, `Data / JSON`.
   - Các kết quả tính toán (con số, phân số, thống kê), bảng biểu (`renderDegreeTable`, `renderMatrix`, `renderLegend`, `signTable`), và bảng màu Theme (`THEMES`, `contrastRatio`) đều bị đổ thô vào `<pre>{result.json}</pre>` thay vì hiển thị thành thẻ KPI số liệu, bảng HTML/Markdown, hoặc swatch màu.
   - `ApiDetail.tsx` vẫn gắn `JsLiveRunner` cho `kind === 'type'` (chạy ra `undefined`).
3. **`LibraryOverview.tsx` chọn nhầm ví dụ nổi bật:** `pickFeaturedItem()` lấy mục đầu tiên của nhóm 1 (`configureGlobal` — stub `typeof`), làm trang tổng quan của từng gói cũng hiển thị JSON stub.

---

## 3. Đề xuất giải pháp từng bước (4 Bước)

1. **Bước 1 — Nâng cấp Presenter (`sandboxWorker.ts` & `JsLiveRunner.tsx` + `LibraryOverview.tsx`):**
   - Bổ sung chế độ hiển thị **Metrics / Số liệu tính toán** (KPI cards), **Bảng biểu (HTML/Markdown)**, và **Theme Swatches** (ô màu + tỷ lệ WCAG), giữ `Data / JSON` làm tab phụ.
   - Tự động ẩn/thay thế runner ở `kind === 'type'`.
   - Sửa `pickFeaturedItem()` ưu tiên MWE có `svg` hoặc tính toán thật.
2. **Bước 2 — Phủ MWE thực thi thật theo từng nhóm chức năng:**
   - **Nhóm 5 (`5a/5b`) & `fig.*`:** Sinh hình vẽ SVG thật (`{ svg: ... }`) cho toàn bộ API đồ họa.
   - **Nhóm 2 & 3 (`2a/2b/2c`, `3a/3b/3c`):** Sinh ví dụ tính toán thật (kèm SVG minh họa với hình học/đồ thị/biểu đồ) thông qua `mwe-registry/*.mjs` và bộ sinh theo nhóm trong `sync-js-libraries.mjs`.
   - **Nhóm 4 (`4a/4b/4c`) & `5c`:** Sinh dữ liệu màu/WCAG và bảng biểu thật để Presenter render trực quan.
3. **Bước 3 — Mở rộng `verify-examples.mjs`:** Kiểm chứng tự động toàn bộ MWE thật (đảm bảo không còn stub `typeof` ở các lệnh thực thi chính, SVG hợp lệ, không lỗi runtime).
4. **Bước 4 — Đồng bộ & Kiểm thử trực quan:** Chạy `atlas:verify`, `atlas:build` và kiểm tra hiển thị trực tiếp trên giao diện web.
