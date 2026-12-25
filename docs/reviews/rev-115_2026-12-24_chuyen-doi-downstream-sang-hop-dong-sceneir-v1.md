# rev-115 — Chuyển bốn dự án downstream sang SceneIR v1 (2026-12-24)

**Phạm vi:** `scene-renderer`, `remotion-studio`, `slidekit-studio`, `mdx-book-studio` theo [plan-081](../plans/plan-081_2026-12-21_chuong-trinh-chuan-hoa-triet-de-jsatlas-12-goi.md) Giai đoạn 7. Chủ dự án cho phép sửa bốn dự án này trong hội thoại. Không publish, không đổi phiên bản gói.

## Đã sửa

- `scene-renderer`: nhận SceneIR v1 của cả 12 gói; bỏ qua lớp `visible: false`; chỉ còn padding dạng bộ bốn số. Thêm `src/primitive.ts` để đọc đúng cách khai primitive của từng gói.
- `remotion-studio`, `slidekit-studio`: dùng kiểu `SceneIR` chung; đổi tùy chọn `theme`/`includeBackground` thành `themeId`/`background`; bỏ các ép kiểu `as unknown as`.
- `mdx-book-studio`: dựng SVG bằng đúng gói sinh ra SceneIR; kiểu `FastScenePayload` theo SceneIR v1; sửa hình demo và một file hình thiếu `kind: "layer"`.

## Lỗi hiển thị phát hiện khi xem hình

Trước khi sửa, `scene-renderer` vẽ sai các gói khai primitive khác dạng phẳng: nhiệt động lực học vỡ hình, cơ học có lưới đen, trường tinh thể bị lật trục dọc. Test tự động không phát hiện. Lỗi có từ trước đợt cutover.

## Thay đổi ở test và bản ghi

- `domain-figure.test.tsx`: dữ liệu thử dùng `symbol`, trong khi hợp đồng của gói và adapter là `element`. Đã sửa dữ liệu thử, giữ nguyên khẳng định.
- `fast-scene-view.test.tsx`, `compute-adapters.test.ts`: đổi dữ liệu và hàm chiếu sang hợp đồng mới.
- `compile-baseline.json`: ghi lại riêng `fast-compute-showcase` vì SceneIR nhúng trong sách đổi định dạng; 7 cuốn còn lại không đổi.

## Kết quả kiểm tra

| Dự án | Kết quả |
|---|---|
| scene-renderer, domain-visuals, studio-shell | lint, build, test đạt |
| remotion-studio | lint, test 201/201, build đạt |
| slidekit-studio | lint, test 127/127, build, verify:lib, verify:geometry đạt |
| mdx-book-studio | typecheck, build, verify:geometry đạt; test 1196/1196 |
| Gốc | `verify:interface-symmetry` đạt; `downstream:verify` đạt |

## Còn mở

1. Test chalkboard đã đạt: khung bảng phấn tự đặt `--surface` rồi vẽ nền bằng biến đó; ảnh trước và sau trùng từng điểm ảnh ở ba chế độ đọc. Lỗi có sẵn khó đọc ở chế độ giấy trắng và ngà cũng đã sửa: khung đặt trọn bộ biến màu của bảng; số đoạn chữ dưới 4,5:1 trong 28 mục giảm từ 168/657 còn 3/657 (số màu cam 4,4:1 của bảng theo dõi thuật toán trong `domain-visuals`, chưa sửa).
2. `remotion-studio`: `npm run build:libs` lỗi 321 dòng TS (TS2307, TS6059), số lỗi giống hệt khi chạy không có thay đổi này.
3. `npm ci` ở `remotion-studio` và `slidekit-studio` lỗi ERESOLVE (xung đột peer esbuild/vite); kiểm tra ở đây cài bằng `--legacy-peer-deps`.
4. Nhãn công thức còn chồng nhau ở sơ đồ Bohr (`fastnuclearquantum` sinh cả nhãn chữ lẫn nhãn công thức) và chồng nhẹ ở hai sơ đồ khác.
5. Đã xem hình của hai studio (24/12/2026): 8 bộ slide `slidekit-studio` và 8 video `remotion-studio` dùng SceneIR, cùng `JsComputeShowcase`. Đã sửa và chụp lại: hình video co còn 300 px, `CFSE = NaN`, nhãn trục không xoay, tiêu đề sơ đồ Bohr bị cắt. Nhãn bước sóng ở sơ đồ Bohr đã sửa trong `fastnuclearquantum` (một nhãn dọc mỗi mũi tên, thêm `rotationDeg` cho chữ). Phức chất bát diện đã sửa (25/12/2026). `scene-renderer` nay căn trái chữ không khai báo `align`, như trình vẽ SVG của cả 12 gói; so ảnh trước sau 28 hình (studio và 12 hình sách mẫu) chỉ 2 hình sóng điện từ đổi vài điểm ảnh. Carnot và trường tinh thể đã sửa (25/12/2026). Khi chụp lại đã đổi trang vẽ sách mẫu sang `svg-foreign-object` để có nhãn công thức: với mặc định căn lề mới, 4/28 hình đổi (đồ thị tích phân và sóng điện từ), đều thoáng hơn. Còn mở: đồ thị trong `JsComputeShowcase` không có nhãn đỉnh; khi vẽ bằng `scene-renderer` ở bề rộng 700 px, dòng `A = …, η = …` của Carnot xuống dòng và chạm nhãn (1).
6. `releaseAcknowledgement` trong sổ downstream vẫn là `pending`, chờ chủ dự án xác nhận trước khi phát hành.
