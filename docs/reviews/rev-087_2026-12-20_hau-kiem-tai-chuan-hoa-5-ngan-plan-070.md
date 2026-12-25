# Báo cáo Hậu kiểm `rev-087`: Tái chuẩn hóa Kiến trúc 5 Ngăn `Components` (`plan-070`)

- **Ngày tạo:** 2026-12-20
- **Phạm vi:** `slidekit-studio` · `mdx-book-studio` · `remotion-studio` · `scripts/verify-interface-symmetry.mjs` · `docs/guide/guide-004`
- **Tiền nhiệm (Trước đó):** [rev-086_2026-12-20_kiem-toan-kien-truc-5-ngan-components-ba-studio.md](rev-086_2026-12-20_kiem-toan-kien-truc-5-ngan-components-ba-studio.md) · [plan-070_2026-12-20_tai-chuan-hoa-kien-truc-5-ngan-components-ba-studio.md](../plans/plan-070_2026-12-20_tai-chuan-hoa-kien-truc-5-ngan-components-ba-studio.md)
- **Kế nhiệm (Tiếp theo):** Chưa có

---

## 1. Tóm tắt Kết quả Nghiệm thu (GĐ 1–4)

| Giai đoạn | Hạng mục chính | Kết quả |
| :--- | :--- | :--- |
| **GĐ 1** | Đồng nhất bản đồ 1-1 `src/lib/` ↔ UI & Hồi sinh ngăn 5 `Compute` | ✅ SlideKit `Domains = 48` (bỏ kéo 7 `Diagrams`), `Compute` có Live Preview `FastSceneView` + `FastTableView`. MDX-Book đủ `24` Primitives (thêm 6 component ẩn), `Compute` có Live Preview. Remotion tách `FastSceneView`/`FastTableView` sang `Compute` (bỏ `setSearchQuery('Fast')`), `Domains` mặc định `48` Canonical + nút **`+ Xem Native`**. |
| **GĐ 2** | Zero-Visual-Chrome `core/` & dọn rác build trong `src/lib/` | ✅ `build-libs.mjs` xuất ra `dist-libs/<libName>/` (ngoài `src/lib/`), thêm `dist-libs/` vào `.gitignore`, xóa sạch **9/9 thư mục `src/lib/*/dist/`**. Di chuyển `CameraContext.tsx` sang `core/runtime/CameraContext.tsx`. |
| **GĐ 3** | Dọn ranh giới `Primitives` & Khử trùng lặp kép | ✅ SlideKit gắn nhãn rõ **`Layout Variant`** (`BentoShowcaseGrid`, `MarginaliaLayout`), **`Compound`** (`ArchitectureNodeCanvas`, `LiveFormulaInspector`), và `syncNote` trỏ về canonical. Remotion gắn `syncNote` chỉ đích danh `Video*` canonical và dẫn hướng `TitleCard` → `Templates → Lesson Intro`. |
| **GĐ 4** | Khóa CI Mục 23, `guide-004` v2.1 & Cổng kiểm định 16/16 | ✅ Bổ sung **Mục 23** trong [verify-interface-symmetry.mjs](../../scripts/verify-interface-symmetry.mjs), cập nhật [guide-004](../guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md) lên **v2.1** (Ma trận 5 trục phân loại), sửa 7 sub-`package.json` + 1 assertion test trong `remotion-studio`, và **`verify:ecosystem:browser` PASS 16/16**. |

---

## 2. Xử lý Sự cố Phát sinh ở Giai đoạn 4

Sau khi xóa 9 thư mục `src/lib/*/dist/` ở GĐ 2, cổng `4b. remotion-studio: vitest run` phát hiện 2 điểm tham chiếu cũ còn trỏ tới `./dist/`:

1. **7 tệp `package.json` con trong `remotion-studio/src/lib/`** (`core`, `layouts`, `domains/charts`, `domains/chemistry`, `domains/code`, `domains/math`, `domains/physics`) vẫn cấu hình `"main"`, `"module"`, `"types"`, `"exports"` tới `./dist/index.js` và `./dist/index.d.ts`:
   - **Đã sửa:** chuyển toàn bộ sang trỏ trực tiếp mã nguồn TypeScript (`./index.ts`, cùng các subpath `./tokens`, `./utils`, `./runtime`, `./timeline`, `./motion`, `./types` và `./katex.css` trong `core/package.json`).
   - **Xóa cache cũ:** dọn `node_modules/.vite`, `node_modules/.vite-temp`, `node_modules/.vitest-cache` để Vite/Vitest phân giải lại từ cấu hình mới → 6 bộ test bị lỗi chuyển sang **6/6 PASS (27/27 tests)**.
2. **[contracts.test.tsx](../../js-interface-packages/remotion-studio/tests/lib/contracts.test.tsx#L712)** còn assertion cứng `expect(corePkg.exports?.['./katex.css']).toBe('./dist/katex.css')`:
   - **Đã sửa:** cập nhật thành `'./katex.css'`.

---

## 3. Bằng chứng Kiểm định Hệ sinh thái (`verify:ecosystem:browser`)

Chạy lệnh `npm.cmd run verify:ecosystem:browser` tại `d:\webdocs` — **exit code 0**:

- **Mục 1–23 (`verify-interface-symmetry.mjs`):** ✅ **PASS** — bao gồm **Mục 23 (`plan-070`):**
  - `0` thư mục `dist/` trong `src/lib/` của cả 3 studio.
  - `CameraContext` nằm tại `core/runtime/`.
  - `Compute` tách khỏi `Layouts`, không còn `setSearchQuery('Fast')`.
  - `Domains` mặc định `48` Canonical ở cả 3 studio (`showNativeDomains` tại Remotion, SlideKit không kéo `+7` Diagrams vào `Domains`).
  - `MDX-Book` hiển thị đủ `24` Primitives.
- **`remotion-studio: vitest run`:** ✅ **22/22 test files, 197/197 tests PASS**.
- **`mdx-book-studio: vitest run`:** ✅ **5/5 test files, 7/7 tests PASS**.
- **Static Geometry & Contrast Gates (`slidekit`, `mdx-book`, `remotion`):** ✅ **PASS** (SlideKit 75 items, MDX-Book 86 items, Remotion 8/8 catalog tests).
- **Tổng kết:** **`✔ TOAN BO 16/16 CONG KIEM DINH HE SINH THAI PASS!`**

---

## 4. Ghi chú & Bước tiếp theo (Tùy chọn)

- **Ảnh chụp thực tế `1440×900`:** Chưa chụp lại trong phiên này (Playwright chưa cài trong cổng CLI tự động và chưa mở browser subagent). Nếu cần nghiệm thu trực quan thêm cho `Domains (48)`, `Compute (Live Preview)` và `Primitives (24)` tại MDX-Book trên trình duyệt thật, có thể yêu cầu chụp riêng ở phiên kế tiếp.
- **Tách 15 React UI motion wrappers** khỏi `remotion-studio/src/lib/core/motion/`: đã được ghi nhận rõ ở GĐ 2.3 để thực hiện theo kế hoạch riêng kèm compatibility shim (không làm gãy import `@lib/core` trong `examples/`).
