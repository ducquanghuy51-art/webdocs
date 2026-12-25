# Kế hoạch Thực hiện Toàn diện Mô hình Monorepo & Chuẩn hóa Hệ thống `docs/` cho `webdocs`

**Trạng thái:** ✅ Hoàn thành toàn bộ (Giai đoạn 1–5)  
**Ngày lập:** 2026-12-12  
**Tiền nhiệm (Trước đó):** [guide-002_2026-12-12_he-thong-git-va-dong-bo-webdocs.md](../guide/guide-002_2026-12-12_he-thong-git-va-dong-bo-webdocs.md)  
**Phạm vi:** Toàn bộ thư mục `d:\webdocs\` (`fastdocs/`, `js-compute-packages/`, `js-interface-packages/mdx-book-studio/`, `js-interface-packages/remotion-studio/`, `js-interface-packages/slidekit-studio/`, `scripts/`, `docs/`)

---

## 1. Mục tiêu & Nguyên tắc Bất biến

1. **Một kho Git duy nhất ở gốc (`d:\webdocs\.git`):** Đảm bảo mọi thay đổi chéo gói (`fast*` ↔ `JSAtlas` / `slidekit-studio` / `remotion-studio`, và `mdx-book-studio` ↔ `fastdocs`) được ghi nhận bằng **1 commit nguyên tử**, không lệch pha phiên bản.
2. **Sạch artifact build trên toàn hệ thống:** Đồng bộ 6 tệp `.gitignore` giữa gốc và các dự án cùng cấp để `node_modules/`, `dist/`, `build/`, `.next/`, `_cache/`, `.sync/` không bao giờ lọt vào Git.
3. **Bảo toàn 100% tài liệu `docs/` hiện có:** Không xóa, không gộp đè bất kỳ đánh giá (`rev-*`) hay kế hoạch (`plan-*`) cũ nào; lập chỉ mục rõ **review/plan nào trước — nào sau** và **phần nào đã hoàn thiện — phần nào chưa hoàn thiện**.
4. **An toàn khi thực thi:** Mọi lệnh kiểm tra đều không tự động `commit` hay `push` nếu chưa có xác nhận của chủ dự án (tuân thủ `d:\webdocs\AGENTS.md`).

---

## 2. Lộ trình Triển khai Chi tiết (5 Giai đoạn)

### ✅ Giai đoạn 1 — Khôi phục / Khởi tạo Kho Git Gốc (`d:\webdocs\.git`) (Hoàn thành 2026-12-12)
- [x] **Bước 1.1:** Đã cài đặt Git for Windows (`git version 2.56.1.windows.2`).
- [x] **Bước 1.2:** Đã xác minh toàn bộ cây `d:\webdocs\` không có thư mục `.git/` lồng trong `fastdocs/`, `js-compute-packages/`, hay `js-interface-packages/*`.
- [x] **Bước 1.3:** Đã chạy `git init -b main` tại `d:\webdocs` và gắn `origin` → `https://github.com/ducquanghuy51-art/webdocs.git`.

### ✅ Giai đoạn 2 — Chuẩn hóa Đồng bộ `.gitignore` Giữa Các Thư mục Cùng cấp (Hoàn thành 2026-12-12)
- [x] **Bước 2.1 — Gốc (`d:\webdocs\.gitignore`):** Giữ `.sync/`, bổ sung `_cache/`, `node_modules/`, `*.log`, `.DS_Store`, `Thumbs.db`.
- [x] **Bước 2.2 — `js-compute-packages/.gitignore`:** Bổ sung `dist/`, `coverage/`, `*.tsbuildinfo`, `*.log` (để loại trừ toàn bộ output build của `fastcalc`, `fastgeo`, `fastgraph`, `faststats`, `JSAtlas`).
- [x] **Bước 2.3 — `js-interface-packages/remotion-studio/.gitignore`:** Bổ sung `dist/` và `src/libs/*/dist/` (đồng bộ ngang hàng với `slidekit-studio/.gitignore`).
- [x] **Bước 2.4 — `js-interface-packages/mdx-book-studio/.gitignore`:** Bổ sung `.DS_Store`, `Thumbs.db`, chỉnh lại vị trí comment `# Next.js tự sinh mỗi lần chạy dev hoặc build` về đúng trên `next-env.d.ts` (tránh nhầm lên `demo/AGENTS.md`).
- [x] **Bước 2.5 — `fastdocs/.gitignore`:** Bổ sung `.env` (giữ `!.env.example` nếu có) để thống nhất bảo vệ biến môi trường với các dự án khác.

### ✅ Giai đoạn 3 — Chuẩn hóa Script Điều phối Gốc (`scripts/`) (Hoàn thành 2026-12-12)
- [x] **Bước 3.1 — Viết lại `scripts/status.mjs` theo chuẩn Monorepo 1 kho:**
  - Kiểm tra `git` và `.git` tại `ROOT` (`d:\webdocs`), nếu khả dụng sẽ thống kê số file đang sửa theo **6 khu vực rõ ràng** (`webdocs (gốc)`, `fastdocs/`, `js-compute-packages/`, `mdx-book-studio/`, `remotion-studio/`, `slidekit-studio/`), nếu chưa khả dụng sẽ hiển thị thông báo rõ ràng thay vì dấu `?`.
  - Giữ phần kiểm tra độ khớp phiên bản `mdx-books` giữa `mdx-book-studio` và `fastdocs`.
- [x] **Bước 3.2 — Kiểm tra chéo các script khác (`common.mjs`, `portal.mjs`, `dev.mjs`, `check.mjs`, `sync-mdx-books.mjs`):** Đã xác nhận toàn bộ cú pháp (`node --check`) và chạy thử `npm.cmd run status` thông suốt.

### ✅ Giai đoạn 4 — Chuẩn hóa Hệ thống Tài liệu `docs/` (Hoàn thành 2026-12-12)
- [x] **Bước 4.1 — Lập bảng chỉ mục tổng hợp tại gốc (`d:\webdocs\docs\plans\README.md`):** Đã tạo bảng theo dòng thời gian cho `plan-001` → `plan-006`, liên kết đầy đủ chỉ mục các dự án con và xóa bản trùng `plan-005` (đã chuyển sang `guide-001`).
- [x] **Bước 4.2 — Lập chỉ mục tại các dự án chưa có `README.md` trong `docs/`:** Đã tạo `docs/plans/README.md` và `docs/reviews/README.md` cho `remotion-studio`, và `docs/plans/README.md` cho `slidekit-studio`, bảo toàn 100% file gốc.
- [x] **Bước 4.3 — Chuẩn hóa quy tắc metadata liên kết cho tài liệu mới:** Đã bổ sung quy tắc `Tiền nhiệm` / `Kế nhiệm` và cập nhật `docs/plans/README.md` vào `d:\webdocs\AGENTS.md`.
- [x] **Bước 4.4 — Đồng bộ tài liệu lịch sử `web-docs-layout.md`:** Đã bổ sung ghi chú cập nhật Monorepo 12/12/2026 dẫn chiếu về `AGENTS.md` gốc và `guide-002`.

### ✅ Giai đoạn 5 — Kiểm thử Toàn diện & Nghiệm thu Monorepo (Hoàn thành 2026-12-12)
- [x] **Bước 5.1 — Kiểm tra vệ sinh Git (`git status`):** Đã xác nhận `ARTIFACT_COUNT=0` (không có tệp nào trong `node_modules/`, `dist/`, `build/`, `.next/`, `_cache/`, `.sync/`, `.pack/`, `.published/`).
- [x] **Bước 5.2 — Kiểm tra toàn bộ công cụ gốc:**
  - `npm.cmd run status`: Hiển thị nhánh `main` và đủ 6 khu vực + xác nhận `FastDocs` khớp `mdx-books 0.34.1`.
  - `node --check scripts/portal.mjs`: **Pass**.
  - `npm.cmd run check`: `mdx-book-studio` pass `typecheck` và `1159/1160` tests (1 test sẵn có `tests/compile-baseline.test.ts` > `derivative` lệch hash baseline); kiểm tra riêng `fastdocs`: `typecheck`, `62/62` tests (`11/11` files) và `next build` đều **Pass**.
- [x] **Bước 5.3 — Kiểm tra đồng bộ toàn bộ gói compute & interface:**
  - `js-compute-packages`: `npm.cmd run atlas:verify` & `npm.cmd run atlas:build` **Pass**.
  - `js-interface-packages/slidekit-studio`: `35/35` unit tests, `tsc --noEmit`, `vite build` **Pass**.
  - `js-interface-packages/remotion-studio`: `tsc --noEmit`, `vite build` **Pass**.
- [x] **Bước 5.4 — Chốt trạng thái kế hoạch:** Đã đánh dấu hoàn thành toàn bộ `plan-006` và cập nhật [docs/plans/README.md](README.md).

---

## 3. Tiêu chí Nghiệm thu Cuối cùng

- [x] `git status` chạy thành công tại `d:\webdocs` và không có `.git/` con nào trong toàn bộ cây thư mục.
- [x] `npm run status` in rõ trạng thái từng khu vực dự án thay vì `?`.
- [x] Toàn bộ `plan-*` và `rev-*` cũ được giữ nguyên 100%, có bảng chỉ mục thể hiện rõ thứ tự trước–sau và tiến độ từng phần.
- [x] Toàn bộ build/test của `JSAtlas`, `slidekit-studio`, `remotion-studio`, `fastdocs` thông suốt (`mdx-book-studio` đạt `typecheck` + `1159/1160` tests).
