# Nghiệm thu runtime SceneIR và SVG/Canvas của plan-082

- **Trạng thái:** Đạt ở phạm vi 12 gói `fast*`.
- **Tiền nhiệm (Trước đó):** [rev-110](rev-110_2026-12-21_kiem-toan-chuan-hoa-toan-bo-12-goi-jsatlas.md) · [plan-082](../plans/plan-082_2026-12-21_cutover-sceneir-svg-canvas-12-package.md).
- **Kế nhiệm (Tiếp theo):** [plan-081](../plans/plan-081_2026-12-21_chuong-trinh-chuan-hoa-triet-de-jsatlas-12-goi.md) GĐ4 và [plan-083](../plans/plan-083_2026-12-21_chuan-hoa-catalog-mwe-outputcontract-jsatlas.md).

## Kết quả

SceneIR v1 dùng chung một bộ trường, với `packageId` được kiểm tra theo gói ở runtime. SVG và Canvas nhận scene trước, dùng chung quy tắc tùy chọn, trả kết quả theo hợp đồng design-003. Các builder chuyển nhãn vào lớp; phương thức `SvgDriver.render` và tên kiểu tùy chọn cũ đã được loại bỏ.

| Gói | Lint | Test đạt | Build |
| --- | --- | ---: | --- |
| fastgeo | Đạt | 80 | Đạt |
| fastcalc | Đạt | 106 | Đạt |
| fastgraph | Đạt | 30 | Đạt |
| faststats | Đạt | 23 | Đạt |
| fastmechanicdynamics | Đạt | 15 | Đạt |
| fastthermodynamics | Đạt | 12 | Đạt |
| fastelectromagnetics | Đạt | 12 | Đạt |
| fastnuclearquantum | Đạt | 14 | Đạt |
| fastgeneralchemistry | Đạt | 15 | Đạt |
| fastinorganicchemistry | Đạt | 11 | Đạt |
| fastorganicchemistry | Đạt | 10 | Đạt |
| fastappliedchemistry | Đạt | 16 | Đạt |
| **Tổng** | **12/12** | **344/344** | **12/12** |

## Bằng chứng và cách tái chạy

Trong `js-compute-packages`, chạy `npm run lint`, `npm run test` và `npm run build` với `--prefix <tên-gói>` cho từng gói trong bảng. Cả 12 lượt đều trả mã 0. Chạy tiếp `npm run verify:sceneir` và `npm run api:verify`. Hai lệnh đạt 12/12.

`verify:sceneir` kiểm tra khai báo SceneIR và Canvas summary, nguồn không còn các tên cũ đã liệt kê, đầu ra builder, tính bất biến sâu, SVG/Canvas trên lớp hiện và ẩn, Canvas host, tùy chọn, mã lỗi schema/gói/lớp/target và khôi phục trạng thái khi vẽ lỗi. Bộ test của từng gói kiểm tra thêm các builder và primitive theo miền.

`npm run verify:structure` còn trả mã 1 ở bước kiểm tra JSAtlas. Các tệp catalog sinh tự động đã cũ so với API mới. Bước đồng bộ và nghiệm thu catalog thuộc plan-083; chưa chạy `atlas:sync` trong phạm vi plan-082. Gate cấu trúc toàn workspace vẫn mở.

## Trạng thái phát hiện

R110-01 và R110-02 đóng ở runtime của 12 gói. R110-03 trở đi tiếp tục theo các giai đoạn còn lại của plan-081. Việc bàn giao này chưa xác nhận ví dụ, worker hoặc giao diện JSAtlas đã tương thích với hợp đồng mới.
