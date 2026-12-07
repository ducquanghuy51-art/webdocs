# Chuyển sang `fastgeo`, `fastcalc` trong `JS Packages`

## 1. Đánh giá

### Yêu cầu
Chủ dự án yêu cầu (07/12/2026) để `mdx-book` dùng `fastgeo` và `fastcalc` của thư mục `JS Packages` và luôn dùng bản mới nhất ở đó. Đây là bước 1 của M9 nhóm 4: so từng chỗ sách mẫu dùng thư viện cũ với bản mới, thử dựng vài hình trong thư mục tạm, cho biết chuyển được không và tốn bao nhiêu. Không sửa mã, không sửa sách, không sửa `JS Packages`.

### Kết luận
**Chưa chuyển được bằng cách thay gói.** Bản trong `JS Packages` (`fastgeo-ver-2` 2.0.0, `fastcalc-ver-2` 2.0.0) là thư viện viết lại theo kiến trúc khác. Nó **không có** chức năng mà hình và mô phỏng của sách mẫu đang dùng: vẽ đồ thị hàm số (`plot`) cùng nghiệm, tiếp tuyến, điểm rỗng tại chỗ khuyết, và vẽ khối 3D có nét đứt cho cạnh khuất. Thử bằng tay cho thấy gọi theo cách mới chỉ ra một chấm có nhãn, không ra đồ thị (xem F2).

Chuyển nghĩa là: (a) viết lại mười file hình và mô phỏng trong sách mẫu, tự lấy mẫu đường cong và tự vẽ nghiệm, tiếp tuyến, điểm rỗng, cạnh nét đứt; hoặc (b) bổ sung các chức năng đó vào `JS Packages` (nay được phép sửa, nhưng cần bạn duyệt riêng). Cả hai đều là việc lớn, và hình trong sách sẽ đổi diện mạo.

**Khuyến nghị:** chưa chuyển. Trước hết bạn cho biết kế hoạch của `JS Packages` có thêm lớp vẽ đồ thị hàm số cho bản 2.0.0 hay không (tôi chưa đọc hết kế hoạch ở đó, xem "Chưa kiểm"). Có thì chờ và chuyển một lần; không thì chọn giữa (a) và (b). Trong lúc chờ, hai file `.tgz` hiện có tiếp tục dùng, không ảnh hưởng gì đang chạy.

### Phát hiện và bằng chứng
| Mã | Phát hiện | Bằng chứng | Đã thấy hay nhận định |
|---|---|---|---|
| F1 | Tên gói và cổng nhập khác: `fastcalc.js` thành `fastcalc`; bản cũ có cổng `./graphics`, bản mới không. `fastgeo` 2.0.0 không có cổng `./core`, `./drivers`, `./draw` như bản 2.4.0 | `package.json` của `fastcalc-ver-2`, `fastgeo-ver-2` so với `package.json` bên trong hai file `.tgz` ở `mdx-book/vendor/` | Đã thấy |
| F2 | Bản mới không có `FastCalc` và `plot`. Gọi `buildScene([createFunction("x^2 - 2*x - 1")])` rồi `renderSvg` ra **một chấm nhãn "f (function)" ở gốc tọa độ, không có đường cong**. Tương tự hàm từng khúc. Muốn có đường cong phải tự lấy mẫu rồi thêm `addPolyline`; nghiệm, tiếp tuyến, điểm rỗng phải tự thêm `addCircle`, `addLine` | Ảnh so sánh bản cũ và bản mới do tôi dựng trong thư mục tạm (trái: đủ parabol, nghiệm, tiếp tuyến; phải: chỉ có chấm); `fastcalc-ver-2/src/ir/index.ts` hàm `entityPreviewLayer` (chỉ vẽ chấm xem trước); `index.d.ts` không có `FastCalc` | Đã thấy |
| F3 | Các tùy chọn sách mẫu đang dùng bị bản mới từ chối: `viewport`, `idPrefix`, `openMarkerFill` báo `INVALID_OPTION`. Không có `yClip`, `zeros`, `tangents`, `endpoints`, `labels` | Lỗi in ra khi chạy thử: `buildScene: Unexpected option "viewport"`; `SvgDriver.renderToString: Unexpected option "idPrefix"` | Đã thấy |
| F4 | Bảng màu khác: bản cũ nhận 9 vai (`canvas`, `grid`, `axis`, `curvePrimary`, `curveSecondary`, `asymptote`, `point`, `region`, `label`, mỗi vai một đối tượng nét/tô); bản mới nhận chuỗi màu theo vai `canvas`, `grid`, `axis`, `ink`, `primary`, `secondary`, `accent`, `highlight`, `muted` và mảng `series`. Hợp đồng `FigureContext.fastcalcTheme` của thư viện mdx-books (công khai cho người soạn sách) và `figure-palette.ts` phải đổi theo | `fastcalc-ver-2/src/types/index.ts` dòng 130 đến 148; `mdx-book/src/compiler/figure-palette.ts` dòng 29 đến 45; `src/core/figure-context.ts` | Đã thấy |
| F5 | `fastgeo` 2.0.0 không có `createWorkspace`, `drawSolid`, `drawPolygon`, `drawPoint`, tùy chọn `projection`, `view`. `createFigure()` trả về bộ dựng cảnh có `addLine`, `addPolyline`, `addCircle`, `addText`... Có `createProjector3D`, `project3D` để chiếu điểm 3D. Hình lập phương (hai file `cube-figure.ts`) phải tự chiếu 8 đỉnh, tự xác định cạnh khuất để vẽ nét đứt, tự vẽ mặt cắt và nhãn | Chạy thử `createFigure()` in ra danh sách hàm; `typeof createWorkspace` là `undefined`; `fastgeo-ver-2/src/ir/*.ts` dòng 587, 618; `cube-figure.ts` dòng 1 đến 40 | Đã thấy (chưa dựng thử hình lập phương) |
| F6 | Số lượng chỗ phải sửa: **10 file nội dung sách** (`parabola.fig.ts`, `terms.fig.ts`, `hole.fig.ts`, `bisect.fig.ts`, `tangent.fig.ts`, `secant.fig.ts`, hai `parabola.sim.ts`, hai `cube-figure.ts`); **7 file mã thư viện** nhắc `fastcalc`, `fastgeo` (`check-svg.ts`, `figure-palette.ts`, `run-figure.ts`, `figure-context.ts` và ba test `figures.test.ts`, `solid.test.ts`, `simulation-ts.test.ts`); `docs/authoring/syntax.md` (12 chỗ) cùng các tài liệu liên quan. Đổi `FigureContext` là đổi giao diện công khai nên theo `versioning.md` có thể cần nâng phiên bản lớn | `grep -c` trên các file trên | Đã thấy (số liệu); mức công sức là nhận định |
| F7 | Số phiên bản dễ gây nhầm: bản mới là 2.0.0, thấp hơn 2.4.0 đang dùng, nhưng là bản viết lại, không phải bản cũ hơn; `fastcalc.js` 1.0.0 và `fastcalc` 2.0.0 khác tên gói. Gắn tự động "bản mới nhất" theo số phiên bản sẽ sai | So số phiên bản và tên gói ở F1 | Nhận định |
| F8 | Điều kiện dựng của `JS Packages`: `JS-Compute Packages/node_modules` đang **trống**, nên không dựng lại thư viện được nếu chưa cài; hiện chỉ dùng được thư mục `dist` có sẵn. `npm run verify:structure` báo lỗi vì còn tên cũ `fastgeo.js` (ghi ở `web-docs-layout.md`). Hai `package.json` không có trường `files`, nên `npm pack` sẽ đóng cả `src` lẫn `dist` | `ls node_modules`; `package.json` hai thư viện | Đã thấy (trạng thái); hệ quả của `npm pack` là nhận định |

### Đã kiểm bằng cách nào
- Đọc `package.json`, `index.d.ts`, `src/ir/index.ts`, `src/core/factories.ts`, `src/types/index.ts` của `fastcalc-ver-2`; `index.d.ts` và phần chiếu 3D của `fastgeo-ver-2`.
- Đọc `package.json` bên trong hai file `.tgz` của `mdx-book/vendor/`.
- Đọc năm file hình, mô phỏng trong sách mẫu (`parabola.fig.ts`, `terms.fig.ts`, `hole.fig.ts`, `cube-figure.ts`, `parabola.sim.ts`) và liệt kê toàn bộ file dùng thư viện bằng `grep`.
- Chạy thử trong thư mục tạm (ngoài dự án): dựng cùng hình bằng bản cũ và bản mới, chụp bằng Chrome không giao diện để so; kiểm hàm nào có, hàm nào báo lỗi. `git status` của `mdx-book` sau thử: sạch.

### Chưa kiểm
- Chưa đọc kế hoạch, thiết kế của `JS Packages` (`docs/design/lib-ver-2`, `docs/plans`) để biết có dự định thêm lớp vẽ đồ thị hàm số hay không.
- Chưa dựng thử hình lập phương, mô phỏng, hình có tiếp tuyến bằng thư viện mới (chỉ dựng parabol và hàm từng khúc, đủ cho kết luận F2).
- Chưa thử cài lại `node_modules` và dựng lại `JS Packages`.
- Chưa đo công sức viết lại; chỉ ước theo số file.
- Chưa xem `fastgraph`, `faststats`, `Remotion-Components` (`mdx-book` không dùng).

### Người đánh giá
Claude (Sonnet 5.5), 07/12/2026, mốc git `mdx-book` `514fc6b`.

## 2. Kế hoạch sửa

Chưa viết (chỉ viết khi chủ dự án yêu cầu).

## 3. Quyết định của chủ dự án

| Ngày | Quyết định |
|---|---|
| 07/12/2026 | Không chuyển sang `fast*` mới lúc này. **Gỡ hẳn tích hợp `fast*` cũ** khỏi `mdx-book`; chủ dự án sẽ tự phát triển phần `plot`/`draw` của `JS Packages` rồi mới gắn lại (mốc riêng). Với 10 file sách mẫu: bỏ các khối dùng `fast*` (không viết lại bằng SVG tay). Tiêu chí viết ở `plan.md`, M9 nhóm 4 bước 2 |
| 07/12/2026 | Xác nhận Đạt việc gỡ (gói 0.33.0) và đóng M9 |
