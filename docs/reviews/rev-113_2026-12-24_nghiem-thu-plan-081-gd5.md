# Nghiệm thu plan-081 GĐ5: governance, kiểm tra tích hợp và hiệu năng

- **Trạng thái:** ✅ Đạt GĐ5. Phát hành `3.0.0` chưa sẵn sàng (mục 4).
- **Ngày:** 2026-12-24
- **Tiền nhiệm (Trước đó):** [rev-112](rev-112_2026-12-24_nghiem-thu-lai-plan-081-gd1-gd4.md) · [plan-084](../plans/plan-084_2026-12-21_governance-verification-performance-jsatlas.md)
- **Kế nhiệm (Tiếp theo):** [plan-081](../plans/plan-081_2026-12-21_chuong-trinh-chuan-hoa-triet-de-jsatlas-12-goi.md) GĐ6

## 1. Bundle trước và sau

Cùng máy, cùng cách build. Ngân sách theo decision record GĐ1 của plan-081.

| Chỉ số | Trước | Sau | Ngân sách |
| --- | --- | --- | --- |
| Tải ban đầu, thô | khoảng 856 KiB (JS 803 + CSS 52) | 386.7 KiB | 500 KiB |
| Tải ban đầu, gzip | khoảng 162 KiB | 103.8 KiB | 159.93 KiB |
| Chunk `fastcalc`, thô / gzip | 803 / 80 KiB | chia 4 chunk, đều trong ngân sách | 500 / 66.93 KiB |
| Mã tính toán `fastcalc` trong worker, gzip | 120.6 KiB một chunk | chia theo module | 66.93 KiB |
| Mã tính toán `fastgeo` trong worker, gzip | 90.0 KiB một chunk | chia theo module | 66.93 KiB |

Cách đạt: `fastgeo` được nạp lười như 11 gói kia; sync chia catalog lớn hơn 440 KiB thành nhiều phần; worker tách module `compute`/`core` của `fastcalc`, `fastgeo`. Không có ngoại lệ ngân sách.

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

## 2. Tải route

Trung vị 5 lần, không cache, `vite preview` trên localhost (không giả lập mạng chậm), Chromium 159.0.8154.112.

Trước:

| Route | Request | Truyền KiB | Giải nén KiB | ms |
| --- | ---: | ---: | ---: | ---: |
| route / (fastgeo) | 3 | 166.0 | 868.3 | 316 |
| route #/fastcalc | 4 | 246.3 | 1671.3 | 339 |
| chuyển fastgeo → fastcalc | 1 | 80.3 | 802.9 | 62 |
| chuyển fastgeo → fastgraph | 1 | 34.3 | 341.3 | 46 |

Sau:

| Route | Request | Truyền KiB | Giải nén KiB | ms |
| --- | ---: | ---: | ---: | ---: |
| route / (fastgeo) | 6 | 167.2 | 869.6 | 225 |
| route #/fastcalc | 7 | 191.7 | 1203.1 | 219 |
| chuyển fastgeo → fastcalc | 4 | 83.2 | 803.9 | 60 |
| chuyển fastgeo → fastgraph | 1 | 34.3 | 341.3 | 46 |

Route mặc định truyền gần như cùng số byte vì vẫn cần catalog `fastgeo`; lợi ích là khung ứng dụng tải trước và các route khác không còn kéo `fastgeo`. Chia chunk làm tăng số request, không giảm byte của từng gói.

## 3. Gate

Chạy bằng `npm run verify:gates` trong `js-compute-packages` (Node v22.24.0, linux x64). Log và báo cáo theo package nằm ở `artifacts/` (không commit; CI lưu làm artifact).

| Gate | Lệnh | Exit |
| --- | --- | ---: |
| lint | `npm run lint:all` | 0 |
| test | `npm run test:all` | 0 |
| build | `npm run build:all` | 0 |
| runner-smoke | `npm run test:runner-smoke` | 0 |
| api-surface | `npm run api:verify` | 0 |
| sceneir | `npm run verify:sceneir` | 0 |
| catalog-order | `npm run guide:verify-order` | 0 |
| examples | `node JSAtlas/scripts/verify-examples.mjs --json=artifacts/examples.json` | 0 |
| contract-fixtures | `node JSAtlas/scripts/verify-contract-fixtures.mjs` | 0 |
| library-loading | `node JSAtlas/scripts/verify-library-loading.mjs` | 0 |
| atlas-build-and-budget | `npm run atlas:build` | 0 |
| browser | `node JSAtlas/scripts/browser-acceptance.mjs --json=artifacts/browser.json` | 0 |
| structure | `npm run verify:structure` | 0 |
| downstream | `npm run downstream:verify` | 0 |

Fixture âm mới: chunk/tải ban đầu vượt ngân sách; importer chưa đăng ký, sổ cũ, thiếu owner, phát hành khi chưa xác nhận. Thử thêm thư mục `fast*` lạ thì `verify:structure` chặn.

Gate `catalog-order`, `api-surface` và `structure` kiểm tra bản đã sinh (chế độ `--check`), không tự sinh lại.

Kiểm trên bản clone sạch (`npm ci` hai nơi, `build:all`, `verify:gates`): 14/14 đạt. Lần chạy sạch đầu fail ở `api-surface`: manifest của `fastappliedchemistry` và `fastnuclearquantum` chứa đường dẫn tuyệt đối của máy đã sinh (`D:/webdocs/...`), nên gate chỉ đạt trên máy đó. Generator nay ghi đường dẫn tương đối.

## 4. Sổ đăng ký downstream

Nguồn: [`release/downstream-register.json`](../../js-compute-packages/release/downstream-register.json). `npm run downstream:verify` quét lại nguồn; `npm run release:check` là gate phát hành.

| Dự án | File import | Lời gọi sẽ lỗi | Xác nhận phát hành |
| --- | ---: | ---: | --- |
| `js-interface-packages/remotion-studio` | 121 | 0 | pending |
| `js-interface-packages/slidekit-studio` | 21 | 13 | pending |
| `js-interface-packages/mdx-book-studio` | 17 | 0 | pending |
| `js-interface-packages/scene-renderer` | 6 | 0 | pending |

`release:check` hiện **fail** đúng thiết kế: chưa dự án nào xác nhận lịch chuyển đổi. Owner ghi theo xác nhận ở GĐ1; xác nhận phát hành là việc của GĐ7.

## 5. Đóng phát hiện rev-110

| Mã | Bằng chứng |
| --- | --- |
| R110-08 thứ tự guide-006 | Gate `catalog-order` |
| R110-09 manifest 12/12 | Gate `api-surface`, `structure` |
| R110-10 test runner | Gate `test`, `runner-smoke`: 345 test đạt |
| R110-11 bundle | Gate `atlas-build-and-budget` |

## 6. Giới hạn

- Gate bundle không có cơ chế ngoại lệ riêng: muốn vượt ngưỡng phải sửa ngân sách trong `check-bundle-budget.mjs` qua review.
- Sổ downstream dò import tĩnh/động viết bằng chuỗi cố định; lời gọi render qua biến trung gian không bị phát hiện, cần typecheck ở từng dự án.

- Workflow `.github/workflows/js-compute-gates.yml` chưa chạy lần nào trên GitHub Actions.
- Thời gian tải đo trên localhost, không phản ánh mạng thật.
- Chưa thử screen reader.
