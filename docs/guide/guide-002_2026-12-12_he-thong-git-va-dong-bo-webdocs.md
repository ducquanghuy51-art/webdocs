# Hệ thống Git & Cơ chế Đồng bộ Toàn bộ `webdocs`

**Trạng thái:** ✅ Đã cập nhật theo thực trạng (2026-12-16)  
**Ngày lập:** 2026-12-12 · **Cập nhật:** 2026-12-16  
**Phạm vi:** Thư mục gốc `d:\webdocs\` và toàn bộ các khu vực (`fastdocs/`, `js-compute-packages/`, `js-interface-packages/{scene-renderer,domain-visuals,slidekit-studio,remotion-studio,mdx-book-studio}/`)

---

## 1. Tóm tắt Hiện trạng Git & Kiểm soát Kho

| Hạng mục | Trạng thái thực tế (2026-12-16) | Đánh giá |
| :--- | :--- | :---: |
| **Kho Git tại gốc `d:\webdocs\.git`** | **Đã tồn tại**, đang ở nhánh `main` *(chưa tạo commit đầu tiên)* | ✅ Đạt chuẩn Monorepo |
| **`.git/` lồng trong dự án con** | **0** thư mục `.git` con trong `fastdocs/`, `js-compute-packages/`, `js-interface-packages/` | ✅ Sạch (không lỗi nested git) |
| **Công cụ `git` CLI trên máy** | `git version 2.56.1.windows.2` đã sẵn sàng trong `PATH` | ✅ Đạt |
| **Trạng thái qua `npm.cmd run status`** | Phân loại đủ **6 khu vực** (`webdocs (gốc)`, `fastdocs`, `js-compute-packages`, `mdx-book-studio`, `remotion-studio`, `slidekit-studio`) và kiểm tra độ khớp `mdx-books` | ✅ Đạt |
| **Tệp `.gitignore`** | Đã phủ gốc `d:\webdocs\`, `fastdocs/`, `js-compute-packages/` (+ 4 gói Hóa), `scene-renderer/`, `mdx-book-studio/`, `remotion-studio/`, `slidekit-studio/` | ✅ Cơ bản đầy đủ *(còn 2 điểm dọn nhỏ ở Mục 3)* |

---

## 2. Kiến trúc Monorepo 1 Kho Git & Lệnh Điều phối Gốc

Toàn bộ `d:\webdocs` vận hành theo mô hình **Monorepo 1 kho Git duy nhất** tại `d:\webdocs\.git`, không dùng submodules và không lồng `.git/` con.

### Các lệnh điều phối tại `d:\webdocs` ([package.json](../../package.json))

| Lệnh | Tệp thực thi | Chức năng hiện tại |
| :--- | :--- | :--- |
| `npm.cmd run portal` | [scripts/portal.mjs](../../scripts/portal.mjs) | Đồng bộ `mdx-books` vào `FastDocs`, mở Portal tại `http://localhost:3300` và khởi động đồng thời 5 ứng dụng (`JSAtlas` `3000`, `remotion-studio` `3100`, `slidekit-studio` `3101`, `mdx-book-studio` `3102`, `FastDocs` `3200`) |
| `npm.cmd run dev` | [scripts/dev.mjs](../../scripts/dev.mjs) | Đồng bộ `mdx-books`, mở song song `FastDocs` (`3200`) và `mdx-book-studio` (`3102`) |
| `npm.cmd run sync:mdx-books` | [scripts/sync-mdx-books.mjs](../../scripts/sync-mdx-books.mjs) | Đóng gói `mdx-book-studio` (`npm run pack:lib`) → chép `.tgz` sang `fastdocs/vendor/` → giải nén `dist/` vào `fastdocs/node_modules/mdx-books` và lưu dấu vân SHA-256 vào `.sync/mdx-books.json` |
| `npm.cmd run check` | [scripts/check.mjs](../../scripts/check.mjs) | Đồng bộ `mdx-books` rồi chạy `check` của `mdx-book-studio` và `typecheck`, `test`, `build` của `fastdocs` |
| `npm.cmd run status` | [scripts/status.mjs](../../scripts/status.mjs) | Thống kê số thay đổi theo 6 khu vực trên nhánh `main` và kiểm tra độ khớp phiên bản `mdx-books` giữa `mdx-book-studio` và `fastdocs` |
| `node scripts/verify-interface-symmetry.mjs` | [scripts/verify-interface-symmetry.mjs](../../scripts/verify-interface-symmetry.mjs) | Kiểm định tự động **13 mục** đối xứng cấu trúc 5 gói `js-interface-packages` & quy chuẩn `COMPUTE_VISUAL_CONTRACT v3` |

---

## 3. Hiện trạng `.gitignore` Giữa Các Thư mục

| Thư mục | Đã bỏ qua (ignore) | Ghi chú nhỏ còn lại |
| :--- | :--- | :--- |
| **`d:\webdocs\.gitignore`** | `.sync/`, `_cache/`, `node_modules/`, `.DS_Store`, `Thumbs.db`, `*.log`, `npm-debug.log*` | Đầy đủ |
| **`fastdocs/.gitignore`** | `node_modules/`, `.next/`, `out/`, `tsconfig.tsbuildinfo`, `.local-data/`, `.env`, `.env.local`, `.env.*.local`, `!.env.example`, `.DS_Store`, `Thumbs.db`, `*.log`, `npm-debug.log*`, `.published/` | Đầy đủ |
| **`js-compute-packages/.gitignore`** | `node_modules/`, `dist/`, `coverage/`, `*.tsbuildinfo`, `*.log`, `.env*`, `.DS_Store`, `Thumbs.db` *(4 gói Hóa có `.gitignore` riêng)* | Đầy đủ |
| **`js-interface-packages/scene-renderer/.gitignore`** | `node_modules/`, `dist/`, `*.tsbuildinfo`, `*.log`, `.DS_Store`, `Thumbs.db` | Đầy đủ *(gói chị em `domain-visuals` dùng `.gitignore` kế thừa hoặc có thể thêm `.gitignore` riêng tương tự)* |
| **`js-interface-packages/mdx-book-studio/.gitignore`** | `node_modules/`, `dist/`, `dist-app/`, `.pack/`, `.published/`, `*.tsbuildinfo`, `*.log`, `.env*`, `.claude/`, `.DS_Store`, `Thumbs.db` | Còn 3 dòng kế thừa từ Next.js cũ (`.next/`, `.mdx-books/`, `next-env.d.ts`), vô hại nhưng có thể dọn gọn nếu muốn |
| **`js-interface-packages/remotion-studio/.gitignore`** | `node_modules/`, `build/`, `dist/`, `src/lib/core/dist/`, `src/lib/layouts/dist/`, `src/lib/domains/*/dist/`, `out/`, `coverage/`, `.DS_Store`, `*.log`, `.env*`, `!.env.example` | Khi chạy `npm run build:libs`, `remotion-studio` sinh thêm `src/lib/primitives/dist/` và `src/lib/video/dist/` — nên bổ sung 2 mẫu này nếu build libs |
| **`js-interface-packages/slidekit-studio/.gitignore`** | `node_modules/`, `build/`, `dist/`, `coverage/`, `.DS_Store`, `*.log`, `.env*`, `!.env.example` | Đầy đủ |

---

## 4. Cơ chế Đồng bộ Liên gói Thực tế

1. **12 gói `js-compute-packages` (`fast*`) → 3 Studio & `JSAtlas`:**
   - Gắn trực tiếp qua tham chiếu cục bộ (`file:../../js-compute-packages/fast*`) và Vite alias trỏ thẳng tới `dist/` của từng gói `fast*`.
   - `JSAtlas` đồng bộ tài liệu/ví dụ qua `npm.cmd run sync:libraries --prefix js-compute-packages/JSAtlas`.
2. **2 gói lõi dùng chung (`@webdocs/scene-renderer`, `@webdocs/domain-visuals`) → 3 Studio & `FastDocs`:**
   - 3 Studio tham chiếu trực tiếp qua `file:../scene-renderer` và `file:../domain-visuals`.
   - `FastDocs` dùng `overrides` trong `fastdocs/package.json` trỏ về `file:../js-interface-packages/scene-renderer` và `file:../js-interface-packages/domain-visuals`.
3. **`mdx-book-studio` → `FastDocs`:**
   - Đồng bộ tự động qua `scripts/sync-mdx-books.mjs` dựa trên SHA-256 fingerprint của `src/`, `package.json`, `tsconfig.build.json` lưu ở `.sync/mdx-books.json`.
   - Khi mã `mdx-book-studio` thay đổi (như sửa `src/` hoặc `package.json`), chạy `npm.cmd run sync:mdx-books` (hoặc mở `portal`/`dev`/`check`) để cập nhật bản `mdx-books` gắn trong `fastdocs/vendor/` và `fastdocs/node_modules/mdx-books`.

---

## 5. Quy chuẩn Hệ thống Tài liệu `docs/` Đang Vận hành

- **Quy ước đặt tên tại gốc (`docs/plans/`, `docs/reviews/`, `docs/guide/`):** `<tiền-tố>-<stt>_<YYYY-MM-DD>_<nội-dung-kebab-case>.md` (theo [AGENTS.md](../../AGENTS.md)).
- **Chuỗi liên kết nhân–quả:** Mọi `plan-*` và `rev-*` ghi rõ `Tiền nhiệm (Trước đó)` / `Kế nhiệm (Tiếp theo)` ở đầu tệp và đồng bộ bảng tiến độ tại [docs/plans/README.md](../plans/README.md).
- **Trạng thái hiện tại:** Chuỗi `plan-001` → `plan-032` và `rev-001` → `rev-018` đã được lập chỉ mục đầy đủ; kiểm định kiến trúc `verify-interface-symmetry.mjs` đạt **13/13 PASS**.
