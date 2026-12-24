# Kế hoạch Dọn sạch Artifact Cục bộ & Tách Test 2 Gói lõi `js-interface-packages` (`plan-021`)

- **Trạng thái:** ✅ Hoàn thành (3/3 GĐ)
- **Ngày tạo:** 2026-12-14
- **Phạm vi:** `js-interface-packages/{scene-renderer, domain-visuals, remotion-studio, mdx-book-studio}`, `scripts/verify-interface-symmetry.mjs`
- **Tiền nhiệm (Trước đó):** [rev-010](../reviews/rev-010_2026-12-14_tai-danh-gia-cau-truc-src-va-thu-muc-goc-js-interface-packages-sau-plan-020.md) · [plan-020](plan-020_2026-12-14_dong-bo-toan-dien-vite-va-cau-truc-thu-muc-js-interface-packages.md)
- **Kế nhiệm (Tiếp theo):** [rev-011](../reviews/rev-011_2026-12-14_tai-danh-gia-cau-truc-src-va-thu-muc-goc-js-interface-packages-sau-plan-021.md)

---

## Mục tiêu

Hoàn thiện nốt các điểm dọn dẹp hình thức được nêu tại Mục 3 của `rev-010`, giúp **5/5 gói** trong `js-interface-packages/` sạch hoàn toàn tệp test trong `src/` và dọn sạch các thư mục artifact/cache cục bộ trên đĩa.

---

## Giai đoạn 1: Tách test ra `tests/` cho 2 gói lõi (`scene-renderer` & `domain-visuals`) ✅
- [x] **1.1.** Trong `js-interface-packages/scene-renderer/`:
  - Di chuyển `src/scene-renderer.test.ts` → `tests/scene-renderer.test.ts`, cập nhật đường dẫn import tương đối (`../src/...`).
  - Cập nhật script `"test"` trong `package.json` và `tsconfig.json`.
- [x] **1.2.** Trong `js-interface-packages/domain-visuals/`:
  - Di chuyển `src/domain-visuals.test.ts` → `tests/domain-visuals.test.ts`, cập nhật đường dẫn import tương đối (`../src/...`).
  - Cập nhật script `"test"` trong `package.json` và `tsconfig.json`.
- [x] **Kiểm chứng GĐ 1:** Chạy `build` (`tsc -p tsconfig.build.json`) và `test` (`scene-renderer`: 9/9 PASS; `domain-visuals`: 8/8 PASS); xác nhận 0 tệp `*.test.*` còn trong `src/`.

## Giai đoạn 2: Dọn thư mục artifact cục bộ & chuẩn hóa tệp cấu hình gốc ở Studio ✅
- [x] **2.1.** Xóa các thư mục artifact/cache cục bộ sinh ra khi chạy dev/pack trên đĩa (giữ nguyên rule `.gitignore`):
  - `js-interface-packages/remotion-studio/out/`
  - `js-interface-packages/mdx-book-studio/.pack/`
  - `js-interface-packages/mdx-book-studio/.mdx-books/`
- [x] **2.2.** Rà soát `.claude/` & `CLAUDE.md` trong `mdx-book-studio`: đã thêm `.claude/` vào `mdx-book-studio/.gitignore` (giữ `launch.json` cục bộ không lọt vào git).
- [x] **Kiểm chứng GĐ 2:** Kiểm tra trên đĩa không còn `out/`, `.pack/`, `.mdx-books/`.

## Giai đoạn 3: Mở rộng `scripts/verify-interface-symmetry.mjs` (5/5 gói) & Tổng nghiệm thu ✅
- [x] **3.1.** Cập nhật `scripts/verify-interface-symmetry.mjs` bổ sung kiểm tra 2 gói lõi (`scene-renderer`, `domain-visuals`): bắt buộc có `tests/` ở gốc và **0** tệp `*.test.*` nằm trong `src/`.
- [x] **3.2.** Chạy `node scripts/verify-interface-symmetry.mjs` đạt 100% PASS.
- [x] **3.3.** Cập nhật trạng thái hoàn thành vào `plan-021` và `docs/plans/README.md`.
