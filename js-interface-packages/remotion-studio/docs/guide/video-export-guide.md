# Hướng dẫn xuất video từ Remotion Studio

Tài liệu này hướng dẫn xuất tệp `.mp4` và ảnh từ các `<Composition>` khai báo trong `src/Root.tsx`. Mọi lệnh chạy tại thư mục `js-interface-packages/remotion-studio`.

## 1. Chuẩn bị

`@remotion/cli` đã nằm trong `devDependencies`, không cần cài thêm. Các gói dùng chung phải được xây dựng trước (có thư mục `dist`); trong checkout mới, chạy `npm run cloud:setup` ở gốc kho.

**Trình duyệt:** trên máy cá nhân, Remotion tự tải Chrome Headless Shell ở lần chạy đầu. Trên máy không tải được, chỉ tới bản có sẵn bằng biến môi trường:

```bash
export REMOTION_BROWSER_EXECUTABLE=/đường/dẫn/tới/chrome-headless-shell
```

Trong phiên Claude Code cloud, bản có sẵn là `/opt/pw-browsers/chromium_headless_shell`. Cũng có thể truyền `--browser-executable=<đường dẫn>` cho từng lệnh.

## 2. Các lệnh

```bash
# Liệt kê id, fps, kích thước và độ dài của mọi composition
npx remotion compositions src/index.ts

# Xuất video: npm run render -- <id> <tệp ra>
npm run render -- VerticalPythagoreShorts out/VerticalPythagoreShorts.mp4

# Xuất một ảnh: npm run still -- <id> <tệp ra> --frame=<số khung>
npm run still -- VariationTablePolyFastCalc out/bang-bien-thien.png --frame=200

# Bản nháp Full HD, xuất nhanh hơn
npm run render -- DefiniteIntegral out/nhap.mp4 --scale=1 --image-format=jpeg --crf=20 --x264-preset=fast

# Chỉ xuất một đoạn khung hình
npm run render -- DefiniteIntegral out/doan.mp4 --frames=50-80

# Mở Remotion Studio để xem trước và xuất bằng giao diện
npm run studio
```

Thư mục `out/` được git bỏ qua. Mọi tùy chọn của Remotion CLI đặt sau `--` đều ghi đè cấu hình mặc định.

Kiểm tra tệp vừa xuất:

```bash
npx remotion ffprobe -v error -count_frames -show_entries stream=codec_name,width,height,r_frame_rate,nb_read_frames,duration -of default=nw=1 out/VerticalPythagoreShorts.mp4
```

Kết quả đúng của ví dụ trên: `h264`, 2160×3840, `30/1`, 180 khung hình, 6 giây.

## 3. Chất lượng mặc định

Đặt trong `remotion.config.js`:

| Thiết lập | Giá trị | Ý nghĩa |
|---|---|---|
| `setVideoImageFormat` | `png` | Chụp khung hình không mất chi tiết, giữ nét chữ và công thức |
| `setScale` | `2` | Nhân đôi kích thước: 1920×1080 thành 3840×2160, 1080×1920 thành 2160×3840. Áp dụng cả cho ảnh |
| `setCrf` | `14` | Mức nén H.264; càng thấp càng nét và tệp càng lớn |
| `setX264Preset` | `slow` | Nén kỹ hơn, xuất chậm hơn |
| `setPixelFormat` | `yuv420p` | Phát được trên hầu hết trình phát và trình duyệt |

Bản nháp dùng `--image-format=jpeg` cho định dạng điểm ảnh `yuvj420p`. Bản phát hành nên dùng mặc định.

## 4. Hai đường gộp mã, một nguồn alias

| Mục đích | Điểm vào | Công cụ gộp |
|---|---|---|
| Ứng dụng trình diễn (`npm run dev`) | `src/main.tsx` | Vite (`vite.config.ts`) |
| Xuất video, Remotion Studio | `src/index.ts` → `src/Root.tsx` | webpack của Remotion (`remotion.config.js`) |

Cả hai, cùng Vitest, lấy alias từ `scripts/module-aliases.mjs`:

- `@/*` và `@lib/*` đọc từ `compilerOptions.paths` trong `tsconfig.json`. Thêm thư viện mới thì chỉ khai báo ở đó.
- 12 gói `fast*` và 3 gói `@webdocs/*` đọc từ các phụ thuộc `file:` trong `package.json` và trường `exports` của từng gói.

## 5. Đăng ký composition mới

1. Viết cảnh trong `examples/`, export hằng số độ dài tính bằng khung hình.
2. Khai báo `<Composition id="..." component={...} durationInFrames={...} fps={30} width={1920} height={1080} />` trong `src/Root.tsx`.
3. Chạy `npm run still` để xem một khung hình, rồi `npm run render`.

Dùng `style` và token từ `useVideoTheme()`, không dùng class Tailwind: đường xuất video không nạp `src/index.css`.

## 6. Cổng kiểm tra

```bash
npm run verify:export
```

Cổng gộp mã, xuất một khung hình của ba composition đại diện (toán, vật lý, khung dọc 9:16), kiểm kích thước và kiểm khung hình không trống. Bước nào hỏng thì lệnh thoát với mã khác 0. Thêm `-- <thư mục>` để giữ lại ảnh. Cổng không so nội dung hình với ảnh mẫu, nên vẫn cần mở ảnh để nhìn khi sửa giao diện.

## 7. Phông chữ

- **Công thức:** phông KaTeX nằm trong kho và được gộp cùng video.
- **Chữ thường:** phông của bốn theme nằm trong kho (gói `@fontsource`), khai báo ở `src/lib/core/tokens/fonts.css`. Ứng dụng trình diễn và đường xuất video cùng nạp tệp này, nên không cần mạng và không cần cài phông vào máy.
- **Chờ phông:** `src/index.ts` gọi `holdRenderForThemeFonts()`. Thiếu phông thì lệnh xuất dừng và báo tên phông, không xuất bằng phông thay thế.

## 8. Lỗi thường gặp

| Hiện tượng | Nguyên nhân và cách xử lý |
|---|---|
| `Can't resolve '@lib/...'` | Tên chưa có trong `paths` của `tsconfig.json` |
| `export '...' was not found in '@webdocs/...'` hoặc không tìm thấy `dist` | Gói dùng chung chưa được xây dựng, hoặc import trong gói thiếu đuôi `.js`. Xây dựng lại gói, sửa ở mã nguồn của gói |
| Công thức hiện hai lần | `src/index.ts` thiếu `@lib/core/katex.css` |
| Nhãn công thức trong hình chuyên ngành sai cỡ | `src/index.ts` thiếu `@webdocs/domain-visuals/styles/dv-katex.css` |
| `Không nạp được phông: …` | Theme cần một kiểu chữ chưa có trong `src/lib/core/tokens/fonts.css` hoặc gói `@fontsource` chưa được cài |
| Không tải được trình duyệt | Đặt `REMOTION_BROWSER_EXECUTABLE` như mục 1 |

## 9. Giấy phép Remotion

Mã nguồn Remotion mở để đọc nhưng không phải giấy phép nguồn mở thông thường. Theo tệp giấy phép đi kèm bản 4.0.548:

- Dùng miễn phí, kể cả cho mục đích thương mại: cá nhân, tổ chức phi lợi nhuận và doanh nghiệp có tối đa 3 nhân viên.
- Các doanh nghiệp còn lại cần mua Company License.
- Không được bán, cho thuê hay cấp phép lại một sản phẩm phái sinh từ mã Remotion.
- Bản 5.0 sẽ thay đổi giấy phép.

Điều kiện có thể đổi theo phiên bản. Trước khi dùng thương mại, đọc bản hiện hành tại [remotion.dev/license](https://www.remotion.dev/license) và `node_modules/remotion/LICENSE.md`. Mục này chỉ tóm tắt, không phải tư vấn pháp lý.
