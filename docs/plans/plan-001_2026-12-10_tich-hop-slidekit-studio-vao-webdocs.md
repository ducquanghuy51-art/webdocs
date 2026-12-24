# Kế hoạch Tích hợp `Slidekit-Studio` vào Hệ sinh thái `webdocs`

- **Mã kế hoạch:** `plan-001`
- **Ngày lập:** `2026-12-10`
- **Trạng thái:** Đang thực hiện — **Đã chọn Phương án A**, **đã hoàn thành Giai đoạn 1** và phần liên kết `js-compute-packages` của **Giai đoạn 2**; Giai đoạn 3–4 (`mdx-book`, `fastdocs`) **tạm hoãn**; Giai đoạn 5 tách thành kế hoạch riêng tại [`plan-002`](plan-002_2026-12-10_tich-hop-slidekit-studio-voi-js-compute-packages.md).
- **Nguồn tích hợp:** `https://github.com/ducquanghuy51-art/Slidekit-Studio` (nhánh `main`)

---

## 1. Mục tiêu & Hiện trạng

### 1.1. Đặc điểm của `Slidekit-Studio`
Qua khảo sát `package.json`, `AGENTS.md` và cấu trúc thư mục trên kho `Slidekit-Studio`:
- **Công nghệ:** TypeScript, React 19 (`^19.0.1`), `motion` (`^12.23.24`), Tailwind CSS v4 (`@tailwindcss/vite`), KaTeX (`katex`, `rehype-katex`, `remark-math`, `remark-gfm`), `@mdx-js/mdx` (`^3.1.1`), `lucide-react`, Vite (`^8.3.0`).
- **Kiến trúc 2 phần tách biệt:**
  - `src/slide-kit/`: Thư viện slide độc lập theo từng cặp `(purpose, style)`, khung hình chuẩn cố định `1280×720` (`SlideStage`, `Deck`, `StepContext`, `Transitions`), hỗ trợ MDX (`src/slide-kit/mdx/mdx-components.tsx`), sẵn `'use client';` để chạy trong Next.js App Router và không phụ thuộc API Node.js.
  - `src/catalog/`: Ứng dụng web catalog trình diễn các slide (chạy `vite --port=3000 --host=0.0.0.0`).
  - Có sẵn tài liệu `docs/nextjs-adapter/README.md`.

### 1.2. Hiện trạng `webdocs`
`webdocs` hiện gồm 4 dự án chung một kho git ở gốc:
- `mdx-book/`: Thư viện `mdx-books` (biên dịch MDX, trình đọc, theme) & web xem trước (`demo/`).
- `fastdocs/`: Web bán sách & trình đọc Next.js 15 App Router (dùng `mdx-books` qua `vendor/*.tgz`, UI `Editorial Spark`).
- `js-compute-packages/`: Bộ thư viện `fastgeo`, `fastcalc`, `fastgraph`, `faststats` & `JSAtlas` (cổng `3001`).
- `js-interface-packages/`: Chứa `Remotion-Studio` (cổng `3000`).

---

## 2. Phương án Bố trí trong `webdocs` (Cần chốt trước khi làm)

| Phương án | Vị trí thư mục | Ưu điểm | Nhược điểm / Lưu ý |
|---|---|---|---|
| **Phương án A (Khuyến nghị — ✅ Đã chọn)** | `js-interface-packages/Slidekit-Studio/` | Gom chung nhóm giao diện React/STEM cùng `Remotion-Studio`; giữ nguyên cấu trúc 4 dự án ở gốc như `AGENTS.md` | Cần quy định rõ cách đóng gói/chia sẻ `slide-kit` sang `mdx-book` hoặc `fastdocs` |
| **Phương án B** | `slidekit-studio/` (ngang hàng ở gốc `d:\webdocs\`) | Tách bạch hẳn thành dự án thứ 5 | Phải cập nhật `AGENTS.md` gốc, `README.md` và các script ở gốc |

---

## 3. Lộ trình Triển khai Dự kiến (5 Giai đoạn)

### Giai đoạn 1 — Tiếp nhận mã nguồn & Chuẩn hóa môi trường *(✅ Hoàn thành — 2026-12-10)*
- [x] Đưa `Slidekit-Studio` vào vị trí đã chọn: `js-interface-packages/Slidekit-Studio/`.
- [x] **Đổi cổng dev mặc định của Catalog** từ `3000` sang `3002` trong `js-interface-packages/Slidekit-Studio/package.json` (đã mở thử nghiệm thành công tại `http://localhost:3002/`).
- [x] Cài đặt dependencies (`npm install --legacy-peer-deps`) và xác nhận `npm run lint` (`tsc --noEmit`) + `npm run build` (`vite build`) chạy sạch.

### Giai đoạn 2 — Đóng gói `src/slide-kit/` & Liên kết gói *(🟡 Đang làm — Xong phần liên kết `js-compute-packages`)*
- [x] Build `dist/` cho 4 gói `fastcalc`, `fastgeo`, `fastgraph`, `faststats` trong `js-compute-packages` và khai báo liên kết (`file:../../js-compute-packages/*-ver-2`) vào `js-interface-packages/Slidekit-Studio/package.json` (xác nhận ESM import thành công).
- [ ] Tách cấu hình build thư viện (`tsconfig.build.json` và `exports` trong `package.json`) chỉ xuất `src/slide-kit/` — *tạm hoãn do chưa tích hợp vào `mdx-book`/`fastdocs`*.
- [ ] Kiểm tra tương thích peer dependencies & thêm lệnh đóng gói vào `scripts/` ở gốc `webdocs` — *tạm hoãn*.

### Giai đoạn 3 — Tích hợp với `mdx-book` *(⏸️ Tạm hoãn theo yêu cầu chủ dự án — 2026-12-10)*
- [ ] Bổ sung adapter hoặc block hỗ trợ nhúng/trình chiếu slide từ `slide-kit` (`SlideStage`, `Deck`, `slideMdxComponents`) trong `mdx-book` theo đúng `mdx-book/AGENTS.md` (giữ tài liệu kỹ thuật độc lập với web bán hàng).
- [ ] Kiểm tra xung đột CSS (Tailwind v4 trong `slide-kit` vs 3 theme `classic`, `modern`, `notebook` của `mdx-book`) và cách nạp stylesheet KaTeX.
- [ ] Chạy `npm run check` trong `mdx-book`.

### Giai đoạn 4 — Tích hợp với `fastdocs` *(⏸️ Tạm hoãn theo yêu cầu chủ dự án — 2026-12-10)*
- [ ] Kết nối `slide-kit` vào `fastdocs` (trực tiếp qua gói đóng gói `.tgz` trong `fastdocs/vendor/` hoặc gián tiếp qua `mdx-books` đã tích hợp ở Giai đoạn 3), tham khảo `Slidekit-Studio/docs/nextjs-adapter/README.md`.
- [ ] Đảm bảo tuân thủ tuyệt đối `fastdocs/AGENTS.md`:
  - Giữ nguyên Design System **`Editorial Spark`** cho toàn bộ vỏ ứng dụng `fastdocs`.
  - Mọi nội dung slide thuộc bài khóa trả phí phải đi qua kiểm tra quyền `canRead()` ở Server (`force-dynamic`, `private, no-store`), không lộ RSC payload cho khách chưa mua.
- [ ] Chạy đủ 4 cổng kiểm tra của `fastdocs`: `npm run typecheck`, `npm test`, `npm run test:style`, `npm run build`.

### Giai đoạn 5 — Kết nối với `js-compute-packages` *(➡️ Tách sang [`plan-002`](plan-002_2026-12-10_tich-hop-slidekit-studio-voi-js-compute-packages.md))*
- Kế hoạch triển khai chi tiết (4 gói `fastcalc`, `fastgeo`, `fastgraph`, `faststats`, theme mapper, `<FastSceneSvg />` / `<FastSceneCanvas />`) được ghi riêng tại [`plan-002_2026-12-10_tich-hop-slidekit-studio-voi-js-compute-packages.md`](plan-002_2026-12-10_tich-hop-slidekit-studio-voi-js-compute-packages.md).

---

## 4. Rủi ro & Lưu ý Kỹ thuật

- **Xung đột cổng `3000`:** `fastdocs`, `mdx-book`, `Remotion-Studio` và `Slidekit-Studio` đều mặc định cổng `3000`; bắt buộc đổi cổng riêng cho `Slidekit-Studio` Catalog trước khi chạy song song.
- **Peer dependency `vite@8.x` & `esbuild@0.25.0`:** `Slidekit-Studio/package.json` có cấu hình tương tự `Remotion-Studio`; cần giữ `package-lock.json` đồng bộ và dùng `npm ci` khi cài mới.
- **Cô lập CSS / Tailwind:** Cần kiểm tra tiền tố/scope CSS khi nhúng component Tailwind v4 của `slide-kit` vào `mdx-book` (không dùng Tailwind) hoặc `fastdocs` (có bảng token `--store-*` / `--book-*` riêng).
- **Quy tắc liên dự án (`d:\webdocs\AGENTS.md`):** Khi chuyển sang sửa `mdx-book` hay `fastdocs`, phải xin phép chủ dự án trước và nêu rõ file cần sửa.

---

## 5. Các điểm cần chủ dự án xác nhận trước khi thực thi

1. **Vị trí đặt thư mục:** Chọn Phương án A (`js-interface-packages/Slidekit-Studio/`) hay Phương án B (ngang hàng ở gốc)?
2. **Phạm vi bước 1:** Chỉ đưa `Slidekit-Studio` vào `webdocs` và chạy Catalog độc lập trước, hay tích hợp luôn vào `mdx-book` và `fastdocs`?
3. **Cổng dev cho `Slidekit-Studio` Catalog:** Có đồng ý đặt cổng `3002` (để `3000` cho `fastdocs`/`Remotion-Studio`, `3001` cho `JSAtlas`, `3100` cho `mdx-book`) không?
