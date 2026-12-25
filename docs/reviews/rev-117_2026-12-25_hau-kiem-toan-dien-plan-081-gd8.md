# rev-117 — Hậu kiểm toàn diện plan-081 (Giai đoạn 8, 2026-12-25)

**Kế hoạch:** [plan-081](../plans/plan-081_2026-12-21_chuong-trinh-chuan-hoa-triet-de-jsatlas-12-goi.md) · **Rà soát trước đó:** [rev-116](rev-116_2026-12-25_ra-soat-plan-081-gd0-gd7.md)

**Kết luận:** 10/11 dòng R110 đóng bằng bằng chứng. **R110-08 chỉ đạt một phần**, nên chương trình chưa đóng.

## 1. Cách kiểm

Chạy `build:all` và `verify:gates` (17/17 đạt, sau các sửa ở mục 3). Ngoài cổng, quét axe-core trên 30 route của 12 gói ở 2 giao diện × 2 bề rộng (120 trang), và so catalog đã sinh trực tiếp với guide-006, không qua bộ sinh.

## 2. Scorecard

### Theo gói

| Gói | Test đạt | API runtime có kiểm | Kiểu | Scene render SVG + Canvas | Manifest API | Thứ tự guide-006 | Route trình duyệt |
|---|---|---|---|---|---|---|---|
| `fastgeo` | 80 | 160/160 | 132 | 4 | có | khớp | 3/3 |
| `fastcalc` | 107 | 175/175 | 371 | 4 | có | khớp | 3/3 |
| `fastgraph` | 30 | 94/94 | 131 | 4 | có | khớp | 3/3 |
| `faststats` | 23 | 110/110 | 119 | 8 | có | khớp | 3/3 |
| `fastmechanicdynamics` | 15 | 93/93 | 137 | 20 | có | khớp | 2/2 |
| `fastthermodynamics` | 13 | 93/93 | 96 | 18 | có | khớp | 2/2 |
| `fastelectromagnetics` | 12 | 100/100 | 106 | 16 | có | ⚠️ 3 nhóm chưa khóa | 2/2 |
| `fastnuclearquantum` | 16 | 90/90 | 106 | 13 | có | khớp | 3/3 |
| `fastgeneralchemistry` | 15 | 86/86 | 94 | 34 | có | khớp | 2/2 |
| `fastinorganicchemistry` | 12 | 95/95 | 119 | 22 | có | khớp | 3/3 |
| `fastorganicchemistry` | 10 | 86/86 | 116 | 23 | có | khớp | 2/2 |
| `fastappliedchemistry` | 17 | 79/79 | 107 | 24 | có | khớp | 2/2 |

Test: 350 đạt, 0 lỗi, 0 bỏ qua. SceneIR v1: 12/12. Ví dụ thư viện: 9/9.

### Theo dòng R110

| Mã | Nội dung | Kết quả | Bằng chứng |
|---|---|---|---|
| R110-01 | Một envelope SceneIR, không còn shape cũ | ✅ Đóng | 12/12 gói; dạng cũ của rev-110 bị từ chối ở cả SVG và Canvas |
| R110-02 | SVG/Canvas cùng hợp đồng | ✅ Đóng | 12/12 gói; 190 scene render cả hai môi trường |
| R110-03 | Ví dụ đồ họa gọi API thật | ✅ Đóng | 0 ví dụ export-smoke |
| R110-04 | Verifier phủ 12 gói × mọi output kind | ✅ Đóng | 1261/1261 API runtime, 0 skip; 9 biến thể ví dụ thư viện |
| R110-05 | Không còn typeName unknown | ✅ Đóng | 0/2895 mục catalog |
| R110-06 | Nhãn import khớp subpath | ✅ Đóng | nhãn đã quan sát: canvas, ir, package, serialization, svg |
| R110-07 | Số đếm ở bộ chọn đúng | ✅ Đóng | 12/12 gói, trước và sau khi nạp |
| R110-08 | Thứ tự theo guide-006 | ⚠️ Đạt một phần | Cổng đạt, nhưng 3 nhóm không được kiểm (mục 3) |
| R110-09 | Manifest API 12/12, không cũ | ✅ Đóng | 12/12; fixture manifest cũ và thiếu đều bị chặn |
| R110-10 | Test chạy thật bằng toolchain của workspace | ✅ Đóng | 12 suite, 350 test đạt, 0 skip |
| R110-11 | Bundle trong ngân sách | ✅ Đóng | không có ngoại lệ ngân sách |

### Trình duyệt và accessibility

- Route 30/30, số đếm 12/12, trạng thái lỗi 4/4, thao tác 6/6.
- axe-core (WCAG 2.x A/AA, best-practice): cổng 58/58 trang sạch; lượt quét riêng 120/120 sạch sau khi sửa. Không tràn ngang ở 390px.

### Hiệu năng

- Tải ban đầu (2 file): raw 386.6 KiB · gzip 103.8 KiB
- assets/fastinorganicchemistry-CizYQJ4_.js  raw 386.0 KiB · gzip 40.4 KiB
- Ngân sách: tải ban đầu ≤500 KiB raw / ≤159,93 KiB gzip; mỗi chunk ≤500 KiB raw / ≤66,93 KiB gzip. Không có ngoại lệ.

| Đo (trung vị 5 lần) | Request | KiB truyền | KiB giải nén | ms |
|---|---|---|---|---|
| route / (fastgeo) | 6 | 167.2 | 869.5 | 299 |
| route #/fastcalc | 7 | 191.7 | 1203 | 251 |
| chuyển fastgeo → fastcalc | 4 | 83.2 | 803.9 | 62 |
| chuyển fastgeo → fastgraph | 1 | 34.3 | 341.3 | 51 |

### Hạ tầng test

Toolchain thuộc workspace, chạy tuần tự; `runner-smoke` đạt. CI `js-compute gates` chạy trên [PR #1](https://github.com/ducquanghuy51-art/webdocs/pull/1).

## 3. Phát hiện của đợt hậu kiểm

| # | Phát hiện | Vì sao cổng bỏ lọt | Xử lý |
|---|---|---|---|
| 1 | Độ tương phản màu không đạt ở 14/120 trang (số trong mã, nhãn `TYPE`, nhãn kịch bản đang chọn) | axe chỉ quét 7 route mẫu của 4 gói | Đã sửa; cổng `browser` nay quét mọi route của 12 gói |
| 2 | `downstream:verify` trượt trên máy đã chạy `build:libs`, vì quét cả `dist-libs/` | CI dùng bản checkout sạch | Đã sửa: bộ quét bỏ qua `dist-libs/` |
| 3 | **Còn mở.** Ở `fastelectromagnetics`, ba nhóm (Tĩnh điện học, Từ trường & Lực Lorentz, Xoay chiều & Sóng ĐT) không theo thứ tự guide-006 | guide-006 chỉ liệt kê ký hiệu tiêu biểu (26/41), nên bộ kiểm coi nhóm là không đầy đủ và bỏ qua thứ tự | Chờ chủ dự án chốt thứ tự |

Cách đóng phát hiện 3 được đề xuất: bổ sung đủ ký hiệu vào guide-006 theo đúng thứ tự JSAtlas đang hiển thị. Giao diện không đổi và cổng sẽ khóa được thứ tự.

## 4. Giới hạn đo

- Thời gian đo trên máy chủ cục bộ trong container, không phản ánh mạng thật.
- axe-core không thay cho thử tay bằng trình đọc màn hình hoặc bàn phím trên mọi route.
- Cổng kiểm ví dụ có vẽ ra đúng loại đầu ra, không chấm hình đúng về chuyên môn.
- Quét trình duyệt chỉ dùng Chromium.
- Theo quyết định chỉ dùng trong kho, không kiểm việc đóng gói và phát hành.
