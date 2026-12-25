# Nghiệm thu plan-081 GĐ6: tích hợp toàn bộ 12 gói

- **Trạng thái:** ✅ Đạt GĐ6. Chương trình còn mở ở GĐ7–GĐ8.
- **Ngày:** 2026-12-24
- **Tiền nhiệm (Trước đó):** [rev-113](rev-113_2026-12-24_nghiem-thu-plan-081-gd5.md) · [rev-110](rev-110_2026-12-21_kiem-toan-chuan-hoa-toan-bo-12-goi-jsatlas.md)
- **Kế nhiệm (Tiếp theo):** [plan-081](../plans/plan-081_2026-12-21_chuong-trinh-chuan-hoa-triet-de-jsatlas-12-goi.md) GĐ7

## 1. Gate theo thứ tự

`npm run verify:gates` trong `js-compute-packages` (Node v22.24.0, linux x64, Chromium 159.0.8154.112). Các tên file bằng chứng dưới đây nằm trong `js-compute-packages/artifacts/`: thư mục này không commit, tạo lại bằng lệnh trên; CI lưu làm artifact.

| # | Gate | Lệnh | Exit |
| ---: | --- | --- | ---: |
| 1 | lint | `npm run lint:all` | 0 |
| 2 | typecheck | `npm run typecheck:all` | 0 |
| 3 | test | `npm run test:all` | 0 |
| 4 | build | `npm run build:all` | 0 |
| 5 | runner-smoke | `npm run test:runner-smoke` | 0 |
| 6 | api-surface | `npm run api:verify` | 0 |
| 7 | sceneir | `npm run verify:sceneir` | 0 |
| 8 | sync | `node scripts/verify-sync.mjs` | 0 |
| 9 | catalog-order | `npm run guide:verify-order` | 0 |
| 10 | examples | `node JSAtlas/scripts/verify-examples.mjs --json=artifacts/examples.json` | 0 |
| 11 | contract-fixtures | `node JSAtlas/scripts/verify-contract-fixtures.mjs` | 0 |
| 12 | library-loading | `node JSAtlas/scripts/verify-library-loading.mjs` | 0 |
| 13 | atlas-build-and-budget | `npm run atlas:build` | 0 |
| 14 | browser | `node JSAtlas/scripts/browser-acceptance.mjs --json=artifacts/browser.json` | 0 |
| 15 | structure | `npm run verify:structure` | 0 |
| 16 | downstream | `npm run downstream:verify` | 0 |
| 17 | acceptance | `node scripts/verify-acceptance.mjs` | 0 |

Chạy lại trên bản clone sạch của nhánh (`npm ci` hai nơi, `build:all`, `verify:gates`): 17/17 đạt, không có cache module từ lần trước.

## 2. Bằng chứng theo phát hiện rev-110

| Mã | Kết quả | Bằng chứng |
| --- | --- | --- |
| R110-01 Một envelope SceneIR, không còn shape cũ | 12/12 gói; dạng cũ của rev-110 bị từ chối ở cả SVG và Canvas | `sceneir.log` |
| R110-02 SVG/Canvas cùng hợp đồng | 12/12 gói; 190 scene render cả hai môi trường | `sceneir.log`, `examples.json` |
| R110-03 Ví dụ đồ họa gọi API thật | 0 ví dụ export-smoke | `examples.json`, `contract-fixtures.log` |
| R110-04 Verifier phủ 12 gói × mọi output kind | 1261/1261 API runtime, 0 skip; 9 biến thể ví dụ thư viện | `examples.json`, `contract-fixtures.log` |
| R110-05 Không còn typeName unknown | 0/2895 mục catalog | `examples.json` |
| R110-06 Nhãn import khớp subpath | nhãn đã quan sát: canvas, ir, package, serialization, svg | `examples.json`, `browser.json` |
| R110-07 Số đếm ở bộ chọn đúng | 12/12 gói, trước và sau khi nạp | `browser.json` |
| R110-08 Thứ tự theo guide-006 | kiểm tra thứ tự đạt; fixture âm chạy khi nạp guide-006-order.mjs | `catalog-order.log` |
| R110-09 Manifest API 12/12, không cũ | 12/12; fixture manifest cũ và thiếu đều bị chặn | `api-surface.log` |
| R110-10 Test chạy thật bằng toolchain của workspace | 12 suite, 345 test đạt, 0 skip | `test.log`, `runner-smoke.log` |
| R110-11 Bundle trong ngân sách | không có ngoại lệ ngân sách | `atlas-build-and-budget.log`, `browser.json` |
| CONTRACT Cùng một phiên bản hợp đồng ở mọi nơi | package 2.0.0, SceneIR schemaVersion 1; guide và README không còn hợp đồng cũ | `sceneir.log`, `api-surface.log`, `browser.json` |

Không có package hay output kind nào bị bỏ qua. Không có ngoại lệ đang mở.

## 3. Trình duyệt

- 30 route của 12 gói đều chạy xong; SceneIR quan sát ở 12/12 gói, Canvas có điểm ảnh, nhãn import khớp snippet, không tràn ngang ở 390px.
- Trạng thái lỗi (SceneIR dạng cũ, sai gói), dữ liệu thuần không có preview hình, và kiểu tĩnh không có runner đều đúng.
- Thao tác: đổi theme, phím mũi tên chuyển tab, fullscreen đóng bằng Escape, tải SVG/PNG.
- axe-core: 28 lượt (7 route × sáng/tối × 1440/390), 0 vi phạm.

## 4. Bundle và tải route so với baseline

```
Tải ban đầu (2 file): raw 386.7 KiB · gzip 103.8 KiB
Chunk tải lười: 150; lớn nhất:
  assets/fastinorganicchemistry-CizYQJ4_.js  raw 386.0 KiB · gzip 40.4 KiB
  assets/fastmechanicdynamics-BJhg08PX.js  raw 362.1 KiB · gzip 34.5 KiB
  assets/fastappliedchemistry-Z62jdAW7.js  raw 343.9 KiB · gzip 38.6 KiB
  assets/fastgraph-a374EzW0.js  raw 341.3 KiB · gzip 34.2 KiB
  assets/fastelectromagnetics-CnXY4n8p.js  raw 339.5 KiB · gzip 33.4 KiB
[PASS] Mọi chunk nằm trong ngân sách.
```

| Route | KiB truyền, trước → sau | ms, trước → sau |
| --- | --- | --- |
| route / (fastgeo) | 166.0 → 167.2 | 316 → 243 |
| route #/fastcalc | 246.3 → 191.7 | 339 → 274 |
| chuyển fastgeo → fastcalc | 80.3 → 83.2 | 62 → 70 |
| chuyển fastgeo → fastgraph | 34.3 → 34.3 | 46 → 55 |

Baseline lấy từ [rev-113](rev-113_2026-12-24_nghiem-thu-plan-081-gd5.md) mục 2. Thời gian đo trên localhost nên dao động giữa các lần chạy.

## 5. Đã sửa trong giai đoạn này

- `typecheck:all` không chạy được vì không gói nào có script `typecheck`; đã thêm cho 12 gói, kiểm cả mã test.
- `guide-002` vẫn mô tả `kind: 'scene'` và tùy chọn render cũ; đã viết lại theo design-003. Trạng thái của design-003 được cập nhật.
- Thêm kiểm tra còn thiếu: 10 dạng SceneIR cũ, render cả SVG và Canvas cho scene trong ví dụ, catalog khớp nguồn và sinh ổn định, số đếm, nhãn import, trạng thái preview.

## 6. Giới hạn

- Workflow CI chưa chạy trên GitHub Actions.
- Chưa thử screen reader; kiểm bàn phím chỉ gồm các thao tác ở mục 3.
- Bốn thiết kế kiến trúc cũ trong `docs/design/lib-ver-2/` và phần cũ của `AGENTS.md` mục 7.5 còn nhắc `kind: 'scene'` như tài liệu lịch sử; `AGENTS.md` đã ghi chú hợp đồng mới thay thế.
- `guide-002` chỉ bao quát 8 gói Toán và Vật lý.
- `verify:pkg:all` vẫn không chạy được (không gói nào có `verify:pkg`); không thuộc bộ gate này.
- Dự án downstream chưa chuyển đổi hay typecheck: thuộc GĐ7.
