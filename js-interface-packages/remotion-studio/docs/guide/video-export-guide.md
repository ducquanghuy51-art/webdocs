# Hướng dẫn Xuất Video Remotion & Các Vấn đề Liên quan

Tài liệu này hướng dẫn cách xuất video `.mp4` từ các `<Composition>` trong dự án `Remotion-Components`, cấu hình chất lượng cao (4K), và các vấn đề kỹ thuật cần lưu ý khi render bằng Remotion CLI.

---

## 1. Kiến trúc Entry Point: Showcase Web vs. Remotion CLI

Dự án có **2 entry point tách biệt**:

| Mục đích | Entry Point | Bundler | CSS / Alias |
|---|---|---|---|
| **Showcase Web App** (`npm run dev`) | `src/main.tsx` | Vite (`vite.config.ts`) | Import `@lib/core/katex.css` và `src/index.css` (Tailwind v4) |
| **Xuất Video / Studio** (Remotion CLI) | `src/index.ts` → `src/Root.tsx` | Webpack (`remotion.config.js`) | Dùng cấu hình Webpack override trong `remotion.config.js` |

> **Lưu ý:** Giao diện Showcase (`http://localhost:3000/`) dùng `@remotion/player` để xem trước, hiện không có nút Export MP4 trực tiếp trên UI. Việc xuất video được thực hiện qua **Remotion CLI**.

---

## 2. Cấu hình hiện tại (`remotion.config.js`)

Vì Remotion CLI dùng **Webpack** (`@remotion/bundler`) thay vì Vite, dự án đã có file `remotion.config.js` ở thư mục gốc để:

1. **Ánh xạ đầy đủ alias sang Webpack:**
   - `@` → thư mục gốc dự án
   - `@lib/core/katex.css` → `src/libs/core/katex.css`
   - `@lib/core/{kernel,runtime,timeline,stage,surfaces,typography,motion,effects}`
   - `@lib/<tên-thư-viện>` (tự động quét các thư mục trong `src/libs/`)
   - `fastcalc`, `fastgeo`, `fastgraph`, `faststats` và các subpath (`/ir`, `/svg`, `/canvas`, `/themes`, `/errors`, `/serialization`, `/types`) trỏ sang `../../JS-Compute Packages/fast*-ver-2/dist/...`
2. **Thiết lập thông số xuất video mặc định chất lượng cao (4K):**
   - `Config.setVideoImageFormat('png')` — chụp từng frame không nén (giữ sắc nét chữ, KaTeX, SVG)
   - `Config.setCrf(14)` — mức nén H.264 chất lượng cao (CRF càng thấp càng nét)
   - `Config.setScale(2)` — nhân đôi độ phân giải (`1920x1080` → `3840x2160` 4K)
   - `Config.setX264Preset('slow')` — tối ưu chất lượng nén
   - `Config.setPixelFormat('yuv420p')` — tương thích rộng rãi với các trình phát video & trình duyệt

---

## 3. Cách xuất video

Chạy lệnh tại thư mục `d:\Course Business\JS Packages\JS-Interface Packages\Remotion-Components`.

### 3.1. Xuất video bằng lệnh (khuyên dùng)

Do `@remotion/cli` không được cài cứng trong `package.json` (để tránh xung đột peer dependency giữa `vite@8.4.1` và `esbuild`), hãy chạy qua `npm exec`:

```powershell
npm exec --yes --package=@remotion/cli@4.0.548 -- remotion render src/index.ts <CompositionId> out/<TenFile>.mp4
```

**Ví dụ:**
```powershell
npm exec --yes --package=@remotion/cli@4.0.548 -- remotion render src/index.ts VariationTablePolyFastCalc out/VariationTablePolyFastCalc-4k.mp4
```

> Lần chạy đầu tiên `@remotion/cli` sẽ tải Chrome Headless Shell (~131 MB) vào cache của npm/Remotion. Các lần sau sẽ dùng lại cache và render nhanh hơn nhiều.

### 3.2. Mở Remotion Studio (giao diện trực quan)

```powershell
npm exec --yes --package=@remotion/cli@4.0.548 -- remotion studio src/index.ts
```

### 3.3. Tùy chỉnh chất lượng nhanh qua CLI flag (ghi đè `remotion.config.js`)

| Mục tiêu | Flag gợi ý |
|---|---|
| Render nhanh để kiểm tra nháp (Full HD, JPEG) | `--scale=1 --image-format=jpeg --crf=20 --x264-preset=fast` |
| Render 4K sắc nét chuẩn phát hành | Đã là mặc định trong `remotion.config.js` (`--scale=2 --image-format=png --crf=14`) |
| Xuất video dọc Shorts (`1080x1920` thành `2160x3840`) | Chọn `<Composition>` dọc như `VerticalPythagoreShorts` |
| Xuất 1 đoạn frame cụ thể | `--frames=50-150` |

---

## 4. Cách xuất một component lẻ trong `@lib/*`

`src/Root.tsx` hiện mới đăng ký `<Composition>` cho các bài giảng/Example trong `src/examples/`. Nếu muốn xuất **một component riêng lẻ** (ví dụ các component mới của `faststats`):

1. Tạo một scene/wrapper bọc component đó trong `<StageLayout>` (hoặc `<AbsoluteFill>`), truyền đầy đủ props và định nghĩa `DURATION_FRAMES`.
2. Khai báo thêm `<Composition id="..." component={...} durationInFrames={...} fps={30} width={1920} height={1080} />` trong `src/Root.tsx`.
3. Chạy lệnh `remotion render src/index.ts <CompositionId> out/<TenFile>.mp4`.

---

## 5. Các vấn đề thường gặp & Cách xử lý

### Vấn đề 1: Công thức toán KaTeX bị nhân đôi ký tự (`xx`, `-3-3`, `++`, `00`)
- **Nguyên nhân:** `src/index.ts` không import `@lib/core/katex.css` (chỉ `src/main.tsx` của Vite mới import). Khi thiếu CSS của KaTeX, cả phần `.katex-mathml` (vốn phải ẩn) và `.katex-html` đều hiển thị.
- **Cách khắc phục:** Thêm `import '@lib/core/katex.css';` vào đầu `src/index.ts` (hoặc `src/Root.tsx`). *(Xem phân tích chi tiết tại `docs/reviews/video-export-katex-doubling-review.md`.)*

### Vấn đề 2: `Can't resolve 'faststats'` / `'@lib/...'` khi chạy `remotion render`
- **Nguyên nhân:** Remotion dùng Webpack chứ không đọc `vite.config.ts`.
- **Cách khắc phục:** Đảm bảo `remotion.config.js` tồn tại ở thư mục gốc và dùng `process.cwd()` (không dùng `__dirname` vì CLI thực thi config từ thư mục cache).

### Vấn đề 3: `npm install -D @remotion/cli@4.0.548` báo lỗi `ERESOLVE`
- **Nguyên nhân:** Xung đột `peerOptional` của `vite@8.4.1` với `esbuild@^0.25.0` trong `package.json`.
- **Cách khắc phục:** Không cần cài vào `package.json`; dùng `npm exec --yes --package=@remotion/cli@4.0.548 -- remotion ...`.

### Vấn đề 4: Class Tailwind CSS không có tác dụng khi render qua Remotion CLI
- **Nguyên nhân:** `src/index.ts` không import `src/index.css` và Webpack mặc định của Remotion không chạy `@tailwindcss/vite`.
- **Khuyến nghị:** Các component dùng cho video nên ưu tiên inline `style={{...}}` và tokens từ `useVideoTheme()` (như quy chuẩn của `@lib/*`), hoặc cấu hình `@remotion/tailwind-v4` nếu cần dùng class Tailwind trong composition.

### Vấn đề 5: Video xuất ra bị mờ chữ/đường nét mảnh
- **Nguyên nhân:** Mặc định Remotion chụp frame dạng JPEG (`quality 80`) ở scale `1x`.
- **Cách khắc phục:** Dùng `--image-format=png`, `--crf=14` (hoặc thấp hơn), và `--scale=2` (đã lưu sẵn trong `remotion.config.js`).
