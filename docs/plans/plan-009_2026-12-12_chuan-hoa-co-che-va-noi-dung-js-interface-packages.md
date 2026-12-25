# Kế hoạch `plan-009`: Chuẩn hóa Cơ chế & Nội dung Hiển thị trong `js-interface-packages`

**Trạng thái:** 📋 Đề xuất (Chưa thực thi)  
**Ngày lập:** 2026-12-12  
**Tiền nhiệm (Trước đó):** [rev-001](../reviews/rev-001_2026-12-12_danh-gia-thong-nhat-va-lech-pha-js-interface-packages.md) · [plan-007](plan-007_2026-12-12_thong-nhat-hop-dong-hien-thi-sceneir-chung.md) · [plan-008](plan-008_2026-12-12_tich-hop-js-compute-vao-mdx-book-studio.md)  
**Phạm vi:** `js-interface-packages/scene-renderer/`, `js-interface-packages/slidekit-studio/`, `js-interface-packages/remotion-studio/`, `js-interface-packages/mdx-book-studio/` (và đồng bộ sang `fastdocs/`)

---

## 1. Mục tiêu & Nguyên tắc Bảo toàn

Triển khai các hạng mục chuẩn hóa đã xác định trong [rev-001](../reviews/rev-001_2026-12-12_danh-gia-thong-nhat-va-lech-pha-js-interface-packages.md) theo kiến trúc 3 tầng:
1. **Thống nhất các cơ chế & mô hình nội dung dùng chung:** Scripts `package.json`, build `dist/` cho `NodeNext` + `Vite`, `resolve.dedupe`, `InterfaceThemeTokens`, `FastComputeErrorBox`, `VariationTableView`, `FastTableView`, `AlgorithmTraceModel`.
2. **Giữ nguyên tuyệt đối cơ chế & cấu trúc đặc thù của từng studio:**
   - `slidekit-studio`: `1280×720`, 32 Transitions, 42 Animations, `LiveDeck` 4 tab, client MDX compiler.
   - `remotion-studio`: `useSafeFrame()`, `svg-foreign-object` KaTeX, thư viện `@lib/physics`, `@lib/chemistry`, `@lib/code`.
   - `mdx-book-studio`: build-time compiler + `disk-cache`, cổng đọc `reader-gate` (`free`/`paid`), khối sư phạm sách, `paged.css` & `@media print` `fallbackSvg`, đồng bộ `.tgz` sang `fastdocs`.

---

## 2. Lộ trình Triển khai Chi tiết (4 Giai đoạn)

### Giai đoạn 1 — Chuẩn hóa Cơ chế Build, Scripts & React Dedupe (P0)
- [ ] **Bước 1.1:** Bổ sung script `"test"` (chạy `node --import tsx --test` tương thích Windows PowerShell) và `"check"` (`npm run lint && npm run test && npm run build`) vào `slidekit-studio/package.json`.
- [ ] **Bước 1.2:** Bổ sung script `"check"` vào `scene-renderer/package.json` (`npm run lint && npm run build && npm test`) để đảm bảo `dist/*.js` + `dist/*.d.ts` luôn khớp mã nguồn.
- [ ] **Bước 1.3:** Rà soát và kiểm chứng cấu hình `resolve.dedupe: ['react', 'react-dom']` trên `slidekit-studio`, `remotion-studio` và `mdx-book-studio`.

### Giai đoạn 2 — Mở rộng `@webdocs/scene-renderer` Thành Shared Interface Layer (P1a)
- [ ] **Bước 2.1 — Tokens & Error Boundary dùng chung:** Thêm `InterfaceThemeTokens` (ánh xạ từ 8 `InterfaceThemeName`) và `FastComputeErrorBox` (`isAnyFastError`, `formatFastErrorMessage`) vào `scene-renderer/src/`.
- [ ] **Bước 2.2 — `VariationTableModel` & `VariationTableView`:** Chuẩn hóa model bảng biến thiên & bảng xét dấu (tương thích `fromFastCalcVariation` của `remotion-studio`) và component render dùng KaTeX + `InterfaceThemeTokens`.
- [ ] **Bước 2.3 — `FastTableModel`, `FastTableView` & `AlgorithmTraceModel`:** Chuẩn hóa bảng số liệu (`convertFastTableToBlockData`) và hợp đồng `AlgorithmTraceFrame` dùng chung.
- [ ] **Bước 2.4:** Viết unit test trong `scene-renderer/src/*.test.ts`, build `dist/` (`tsconfig.build.json`) và xác minh tương thích `NodeNext` lẫn `Vite`.

### Giai đoạn 3 — Kết nối Ngược vào 3 Studio (Giữ nguyên Đặc thù) (P1b)
- [ ] **Bước 3.1 (`slidekit-studio`):** Chuyển `FastTableView` & `FastComputeErrorBox` sang dùng từ `@webdocs/scene-renderer` (giữ re-export ở `src/slide-kit/compute/index.ts` để không gãy API cũ), bổ sung mẫu `VariationTable` vào Slide Catalog.
- [ ] **Bước 3.2 (`remotion-studio`):** Đồng bộ `fromFastCalcVariation` với `VariationTableModel` & `InterfaceThemeTokens` dùng chung (giữ nguyên toàn bộ animation theo `useSafeFrame()` và `svg-foreign-object`).
- [ ] **Bước 3.3 (`mdx-book-studio` & `fastdocs`):** Hỗ trợ render bảng biến thiên / bảng số liệu tính sẵn ở **build-time** trong `src/reader/` (bảo toàn 100% `reader-gate` và `paged.css`), sau đó chạy `npm.cmd run sync:mdx-books` sang `fastdocs`.

### Giai đoạn 4 — Chuẩn bị Khung Đón Gói Vật lý Mới & Nghiệm thu Toàn hệ thống (P2)
- [ ] **Bước 4.1:** Khai báo khung nhận diện mở rộng cho 4 gói Vật lý mới (`fastmechanicdynamics`, `fastelectromagnetics`, `fastthermodynamics`, `fastnuclearquantum`) ở tầng type/registry dự phòng trong `scene-renderer` (chưa cài package thật cho đến khi hoàn thiện từ Google AI Studio).
- [ ] **Bước 4.2:** Chạy kiểm tra đồng bộ `lint`, `test`, `build` trên cả 4 gói `js-interface-packages/*` và `fastdocs` (`typecheck`, `test`, `build`).
- [ ] **Bước 4.3:** Đánh dấu hoàn thành `plan-009` và cập nhật [docs/plans/README.md](README.md).
