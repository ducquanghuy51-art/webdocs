# Kiến trúc dự án

Phần **cấu trúc dự án** đã được chủ dự án duyệt ngày 01/12/2026. Định dạng JSON và cách thêm một loại khối sẽ được viết trong M0.

File nào đã có thật, bước nào đã xong: xem [progress.md](../project/progress.md).

## 1. Cây thư mục

Nhãn `[B1]` đến `[B4]` là bước của M0 tạo ra thành phần đó; `[M1]`, `[M3]` là mốc.

```
mdx-book/
  README.md             bản đồ tài liệu
  AGENTS.md             quy tắc làm việc
  CLAUDE.md             nạp AGENTS.md

  package.json          [B1]  khai báo gói, thư viện, lệnh chạy
  package-lock.json     [B1]  khóa phiên bản thư viện (npm tự tạo)
  .gitignore            [B1]  những thứ không đưa vào git
  .claude/launch.json   [B1]  để ứng dụng Claude chạy trang xem trước

  demo/                 [B1]  web xem trước (dự án Next.js)
    tsconfig.json
    next.config.ts
    app/
      layout.tsx              khung chung
      page.tsx                trang đầu

  src/                        mã thư viện
    core/               [B1]  quy ước các loại khối (B1 chỉ có file thử)
    compiler/           [B2]  đọc bài, báo lỗi, đánh số, tạo JSON; lệnh CLI
    reader/             [B2]  hiển thị JSON thành trang
      themes/classic/   [M1]
    server/             [M3]  nguồn sách, quyền đọc, tìm kiếm

  books/                [B2]  sách mẫu và sách thử, mỗi cuốn một thư mục
                              (trang chọn sách trên demo: B3)
  tests/                [B2]  kiểm tra tự động
  vendor/               [B4]  gói fast*.tgz
  dist/                 [B4]  bản dựng để đóng gói

  docs/
    project/                  quản lý dự án
      plan.md                 kế hoạch, tiêu chí nghiệm thu
      progress.md             tiến độ
    authoring/                soạn sách
      syntax.md               cú pháp soạn bài
      book-structure.md       cấu trúc một cuốn sách
    technical/                phát triển, vận hành
      architecture.md         file này
      theme.md          [M1]
      ui-choices.md           khi có lựa chọn nhỏ đầu tiên
      operations.md           trước M3
    reviews/                  đánh giá và kế hoạch sửa, mỗi chủ đề một file
      README.md               danh sách và mẫu
```

**Không đưa vào git:** `node_modules/` (thư viện tải về), `.next/` và `demo/next-env.d.ts` (Next.js tạo), `*.tsbuildinfo`, `*.log`, `.env*`, `dist/`. Công cụ có thể tự tạo thêm vài file phụ; bước nào phát sinh thì ghi trong báo cáo và cập nhật file này.

Thư mục web xem trước tên là `demo/` vì Next.js đã dùng tên `app/` cho thư mục chứa các trang.

## 2. Bốn phần mã

| Phần | Việc | Được phụ thuộc vào |
|---|---|---|
| `core` | Quy ước: có những loại khối nào, mỗi khối gồm gì | Không phần nào |
| `compiler` | Đọc bài, kiểm lỗi, đánh số, tạo JSON; lệnh CLI | `core` |
| `reader` | Biến JSON thành trang sách; component, theme | `core` |
| `server` | Đọc sách, kiểm tra quyền, tìm kiếm | `core` |

- `compiler`, `reader`, `server` không gọi lẫn nhau.
- `demo/` được dùng mã trong `src/`; `src/` **không** được dùng mã trong `demo/`.
- Mỗi loại khối gồm 4 phần: khai báo (`core`), xử lý lúc build (`compiler`), vẽ ra trang (`reader`), kiểu dáng (theme).

Chỉ có một `package.json` ở gốc, dùng npm, không dùng workspaces (ổ D là exFAT, không tạo được liên kết).

## 3. Chưa xác định

| Phần | Khi nào quyết |
|---|---|
| Tên từng file trong `core`, `compiler`, `reader` | File của bước 2 đã đề xuất trong `plan.md` mục 5, chờ duyệt |
| Công cụ đọc MDX, hiển thị công thức, chạy test (cần duyệt) | Trước M0 bước 2 |
| Định dạng JSON; cách thêm một loại khối | Trong M0 |
| Cách dựng và xuất gói trong `dist/` | Trước M0 bước 4 |
| File trong `server/` | Trước M3 |

## 4. Chưa kiểm chứng

Đã thử ở M0 bước 1 (chủ dự án xác nhận đạt ngày 01/12/2026), với dự án tối giản:

- Next.js 16.4.6 chạy, tự cập nhật và build được trên ổ exFAT.
- `demo/` dùng được mã TypeScript trong `src/`, không cần cấu hình thêm.

Còn chưa kiểm chứng:

- Chạy ổn định trên exFAT khi dự án lớn dần.
- Mã trong `src/` dùng thư viện ngoài.
- Đóng gói và cài `.tgz` (M0 bước 4).

Thay đổi cấu trúc lớn phải được chủ dự án duyệt.
