# Kế hoạch `plan-070`: Tái chuẩn hóa Kiến trúc 5 Ngăn `Components` trên 3 Studio theo Ma trận 5 Trục

- **Trạng thái:** ✅ Hoàn thành (GĐ 1–4)
- **Ngày tạo:** 2026-12-20
- **Phạm vi:** `slidekit-studio` · `mdx-book-studio` · `remotion-studio` · `scripts/verify-interface-symmetry.mjs` · `docs/guide/guide-004`
- **Tiền nhiệm (Trước đó):** [rev-086_2026-12-20_kiem-toan-kien-truc-5-ngan-components-ba-studio.md](../reviews/rev-086_2026-12-20_kiem-toan-kien-truc-5-ngan-components-ba-studio.md) · [plan-069](plan-069_2026-12-20_thong-nhat-giao-dien-layouts-va-live-preview-ba-studio.md) · [guide-004](../guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md)
- **Kế nhiệm (Tiếp theo):** [rev-087_2026-12-20_hau-kiem-tai-chuan-hoa-5-ngan-plan-070.md](../reviews/rev-087_2026-12-20_hau-kiem-tai-chuan-hoa-5-ngan-plan-070.md)

## 1. Mục tiêu & 4 Quyết định chiến lược đã phê chuẩn (Phương án A)

Dựa trên kết quả kiểm toán toàn diện [rev-086](../reviews/rev-086_2026-12-20_kiem-toan-kien-truc-5-ngan-components-ba-studio.md) và phê chuẩn của chủ dự án:
1. **Giữ 5 ngăn chuẩn `guide-004` (`Core`, `Layouts`, `Primitives`, `Domains`, `Compute`)**, nhưng siết chặt 100% **Ma trận 5 trục phân loại** và đồng nhất 1-1 giữa cây mã nguồn `src/lib/` với UI Catalog `src/app/`.
2. **Khóa cứng `Diagrams (7)` ở `Primitives → Diagrams`** trên cả đĩa lẫn UI ở cả 3 studio (bỏ kéo sang `Domains` ở SlideKit); khóa biểu đồ định lượng về `Domains → Charts`; thống nhất ranh giới `code` cơ bản (`Primitives → Code`) vs thuật toán / diff / trace (`Domains → Code`).
3. **Tại `remotion-studio`:** mặc định UI `Domains` chỉ hiện **48 `Video*` Canonical** + công tắc bật **`Xem bản Native (~156)`**; tách sạch rác build `src/lib/*/dist/*.d.ts` ra ngoài `src/`.
4. **Hồi sinh ngăn 5 `Compute`:** chuyển `FastSceneView` & `FastTableView` đúng về `Compute` (gỡ khỏi `Layouts` ở Remotion, bỏ lọc ăn may theo chữ `'Fast'`) và bổ sung **Live Preview `SceneIR` & bảng `faststats` thật** trên cả 3 studio.

---

## 2. Kế hoạch triển khai theo 4 giai đoạn

### Giai đoạn 1 — Đồng nhất Bản đồ 1-1 `src/lib/` ↔ UI & Hồi sinh Ngăn 5 `Compute` (3 Studio) ✅
- [x] **1.1** **SlideKit ([CatalogApp.tsx](../../js-interface-packages/slidekit-studio/src/app/CatalogApp.tsx)):**
  - Bỏ kéo 7 `Diagrams` vào `Domains` (giữ đúng **`48`** ở `Domains`, `Diagrams (7)` ở `Primitives`), bỏ chip `Diagrams` khỏi thanh lọc `Domains`.
  - Bổ sung **Live Preview thật** (`FastSceneView` với SVG `SceneIR` mẫu + `FastTableView` với bảng thống kê `FastTableData` mẫu) cho ngăn `Compute`.
  - `npx.cmd tsc --noEmit` tại `slidekit-studio`: **0 lỗi (PASS)**.
- [x] **1.2** **MDX-Book ([BookStudioApp.tsx](../../js-interface-packages/mdx-book-studio/src/app/BookStudioApp.tsx)):**
  - Bổ sung đủ 6 component bị ẩn trong `src/lib/primitives/` (`CodeView`, `BookImage`, `AudioView`, `SimulationView`, `VideoPlayer`, `VideoView`) vào `PRIMITIVE_ITEMS` (`18 → 24`) kèm tiêu đề & mô tả tiếng Việt riêng (sidebar tự động lên **`24`**).
  - Bổ sung **Live Preview thật** (`FastSceneView` + `FastTableView`) cho ngăn `Compute`.
  - `npx.cmd tsc --noEmit` tại `mdx-book-studio`: **0 lỗi (PASS)**.
- [x] **1.3** **Remotion ([App.tsx](../../js-interface-packages/remotion-studio/src/App.tsx)):**
  - Tách `FastSceneView` & `FastTableView` về đúng ngăn **`Compute`** (gỡ khỏi `Layouts`: `14 → 12`), bỏ lọc ăn may `searchQuery = 'Fast'` (hiện Live Preview `<Player>` thật).
  - Tách 2 lớp UI `Domains`: mặc định chỉ hiện **48 `Video*` Canonical** (sidebar **`48`**) với `StudioFilterRibbon` 2 hàng gọn + nút **`+ Xem Native`** để bật/tắt tầng native mở rộng.
  - `npx.cmd tsc --noEmit` tại `remotion-studio`: **0 lỗi (PASS)**.

### Giai đoạn 2 — Siết chặt "Zero-Visual-Chrome Core" & Dọn rác `.d.ts` trong `remotion-studio/src/lib/` ✅
- [x] **2.1** Chỉnh [build-libs.mjs](../../js-interface-packages/remotion-studio/scripts/build-libs.mjs) xuất declarations ra `dist-libs/<libName>/` ngoài `src/lib/`, thêm `dist-libs/` vào `.gitignore`, xóa sạch toàn bộ **9 thư mục `src/lib/*/dist/`** (`0` còn lại).
- [x] **2.2** Di chuyển `CameraContext.tsx` từ `remotion-studio/src/lib/primitives/effects/camera/` → **`core/runtime/CameraContext.tsx`**, export từ `core/runtime/index.ts` & `core/index.ts`, cập nhật `CameraRig.tsx`, `DepthParallaxStack.tsx` và `primitives/effects/index.ts` import 1 chiều từ `@lib/core`; `tsc --noEmit` **0 lỗi (PASS)**.
- [x] **2.3** Rà soát `AnimationSequence.tsx` (SlideKit) — là Context + scheduler provider headless (không render visual chrome) nên giữ tại `core/animation/` hợp lệ; 15 React UI motion wrappers tại `remotion-studio/src/lib/core/motion/` được **ghi nhận rõ** để tách theo đợt riêng có compatibility shim (tránh gãy import `@lib/core` diện rộng trong `examples/` và 197 tests).

### Giai đoạn 3 — Dọn loạn ranh giới `Primitives` & Khử trùng lặp kép (Single Source of Truth) ✅
- [x] **3.1** **SlideKit ([CatalogApp.tsx](../../js-interface-packages/slidekit-studio/src/app/CatalogApp.tsx)):**
  - Gắn nhãn rõ **`Layout Variant`** cho `BentoShowcaseGrid`, `MarginaliaLayout` (kèm hướng dẫn ưu tiên `GridSlideLayout` / `FocusSlideLayout`).
  - Gắn nhãn rõ **`Compound`** cho `ArchitectureNodeCanvas`, `LiveFormulaInspector`.
  - Gắn `syncNote` chỉ đích danh bản canonical đối với `data` (`Slide*Chart`), `DiffCodeBlock`/`TerminalBlock` (`SlideCodeWindow`/`SlideCodeDiff`), `MathBlock` (`SlideRichMathText`) và `EquationDerivation` (`SlideEquationDerivation`) — giữ 100% tương thích API.
  - `npx.cmd tsc --noEmit` tại `slidekit-studio`: **0 lỗi (PASS)**.
- [x] **3.2** **Remotion ([App.tsx](../../js-interface-packages/remotion-studio/src/App.tsx)):**
  - Gắn `syncNote` chỉ rõ tên canonical tương ứng (`VideoRichMathText`, `VideoScientificNumber`, `VideoAnnotatedEquation`, `VideoEquationDerivation`) cho các cặp trùng `typography/` và dẫn hướng `TitleCard` → `Templates → Lesson Intro`.
  - 12 `charts/general/*` đã được tách hoàn toàn khỏi mặt tiền `Domains (48 Canonical)` (chỉ hiện khi bấm `+ Xem Native`).
  - `npx.cmd tsc --noEmit` tại `remotion-studio`: **0 lỗi (PASS)**.

### Giai đoạn 4 — Khóa CI Mục 23, Cập nhật `guide-004` v2.1 & Hậu kiểm `1440×900` ✅
- [x] **4.1** Bổ sung **Mục 23** trong `scripts/verify-interface-symmetry.mjs`: cấm `dist/` / `.d.ts` trong `src/lib/`, khóa Zero-Visual-Chrome `core/`, khóa `Compute` không rò rỉ sang `Layouts`, kiểm tra khớp bản đồ 5 ngăn.
- [x] **4.2** Cập nhật [docs/guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md](../guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md) lên **v2.1** (bổ sung chuẩn Ma trận 5 trục phân loại).
- [x] **4.3** Sửa 7 sub-`package.json` trong `remotion-studio/src/lib/` trỏ về `./index.ts` (không còn `./dist/`) + cập nhật `contracts.test.tsx:712` (`./katex.css`); chạy `npm.cmd run verify:ecosystem:browser` (**16/16 PASS**, `remotion-studio` 197/197 tests) và lưu hậu kiểm [rev-087](../reviews/rev-087_2026-12-20_hau-kiem-tai-chuan-hoa-5-ngan-plan-070.md). *(Chụp lại ảnh `1440×900` để tùy chọn nếu chủ dự án muốn nghiệm thu trực quan bổ sung.)*

---

## 3. Rủi ro & kiểm soát

- **Bảo toàn tương thích public API:** giữ nguyên barrel exports tương thích khi di chuyển file nội bộ ở GĐ 2–3 để không làm gãy `examples/` hay `tests/`.
- **Môi trường dev:** tắt sạch dev server tạm sau khi chụp ảnh nghiệm thu, tránh gây lỗi `vite:command-lock`.
- **Git:** không commit, không push.
