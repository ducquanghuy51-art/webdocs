# Đánh giá Độ chuẩn chỉnh Cấu trúc `src/` & Thư mục gốc `js-interface-packages` sau `plan-019` (`rev-009`)

- **Ngày:** 2026-12-14
- **Phạm vi:** `js-interface-packages/slidekit-studio`, `js-interface-packages/remotion-studio`, `js-interface-packages/mdx-book-studio`
- **Tiền nhiệm (Trước đó):** [rev-008](rev-008_2026-12-14_danh-gia-chuyen-han-cau-truc-src-lib-khong-giu-duong-dan-cu.md) · [plan-019](../plans/plan-019_2026-12-14_chuyen-han-cau-truc-src-lib-va-ngan-dac-thu-slide-video-book.md)
- **Kế nhiệm (Tiếp theo):** [plan-020](../plans/plan-020_2026-12-14_dong-bo-toan-dien-vite-va-cau-truc-thu-muc-js-interface-packages.md)

---

## 1. Cấu trúc thực tế bên trong `src/` của từng thư viện

Sau `plan-019`, cả 3 studio đã đồng nhất gốc thư viện tại `src/lib/` và tên 6 ngăn ở tầng mặt ngoài (`core`, `layouts`, `primitives`, `domains`, `compute`, `slide`/`video`/`book`), nhưng **cấu trúc bên trong `src/`** vẫn còn những điểm lệch chuẩn khác nhau:

### 1.1. `slidekit-studio/src/` — Sát chuẩn nhất (~95%)
```text
src/
├── App.tsx, main.tsx, index.css
├── app/                         # Ứng dụng Catalog & dữ liệu mẫu
│   ├── CatalogApp.tsx
│   ├── components/
│   └── data/
└── lib/                         # Đúng 6 ngăn + 1 entry duy nhất
    ├── index.ts
    ├── core/                    # Stage, Deck, StepContext, animations/, transitions/
    ├── layouts/                 # ⚠ Chỉ là barrel index.ts re-export từ ../slide/templates & ../primitives
    ├── primitives/              # 36 primitives thật
    ├── domains/                 # 5 miền thật (math, physics, chemistry, charts, code)
    ├── compute/                 # Compute adapters thật
    └── slide/                   # mdx/, templates/ (26×3 slides), registry*.ts
```
- **Điểm còn lệch nhẹ:** `layouts/` chưa chứa mã layout độc lập mà chỉ re-export từ `slide/templates/`; 16 tệp `*.test.ts` nằm rải rác cạnh mã nguồn thay vì tập trung.

### 1.2. `remotion-studio/src/` — Khá sát chuẩn (~85%)
```text
src/
├── App.tsx, main.tsx, index.css, Root.tsx, index.ts
├── app/
│   ├── examples/                # 98 video composition mẫu
│   └── showcase/                # Web App Showcase
└── lib/
    ├── __tests__/               # ❌ Phá vỡ quy tắc "src/lib/ chỉ gồm 6 ngăn + index.ts"
    ├── core/                    # @lib/core (kernel, runtime, timeline, stage, surfaces, typography, motion, effects)
    ├── layouts/                 # @lib/general (TitleCard, SplitFrame...)
    ├── primitives/              # ⚠ Chỉ là barrel re-export từ ../core/{typography,motion,surfaces,effects}
    ├── domains/                 # domainVisuals.tsx + 5 workspace math/physics/chemistry/charts/code
    ├── compute/                 # jsCompute.tsx + index.ts
    └── video/                   # ⚠ Chỉ là barrel re-export từ ../core/* VÀ ngược từ ../../app/examples
```
- **3 điểm chưa chuẩn chỉnh:**
  1. **Thiếu `src/lib/index.ts`** (trong khi `slidekit-studio` và `mdx-book-studio` đều có).
  2. **`src/lib/__tests__/`** nằm lẫn trong `src/lib/` (cùng với `domainVisuals.test.tsx`, `jsCompute.test.tsx`).
  3. **`src/lib/video/index.ts` import ngược từ `../../app/examples/index`** (vi phạm nguyên tắc `lib` không phụ thuộc `app`).

### 1.3. `mdx-book-studio/src/` — Lệch chuẩn nhiều nhất (~60%)
```text
src/
├── core/                        # ❌ Trùng tên "core" với src/lib/core/ (chứa schema/model dùng chung cho compiler/server/lib)
├── compiler/                    # Toolchain biên dịch MDX/CLI (22 file)
├── server/                      # Cổng đọc, publish, store, Supabase (8 file)
└── lib/                         # ❌ KHÔNG có src/app/; bên trong còn 36 file dàn phẳng ở gốc src/lib/
    ├── index.ts
    ├── audio-view.tsx, block-view.tsx, book-page.tsx, book-toc.tsx,
    │   lesson-view.tsx, search.tsx, progress.tsx, ... (36 file phẳng!)
    ├── core/                    # ⚠ Chỉ là barrel mỏng re-export từ 36 file phẳng trên
    ├── layouts/                 # ⚠ Chỉ là barrel mỏng re-export từ 36 file phẳng trên
    ├── primitives/              # ⚠ Chỉ là barrel mỏng re-export từ 36 file phẳng trên
    ├── compute/                 # ⚠ Chỉ là barrel mỏng re-export ../fast-scene-view.tsx
    ├── domains/                 # Chứa file thật (domain-figure-view.tsx + 5 miền)
    └── book/                    # Chứa themes/{classic,modern,notebook} thật + index.ts barrel mỏng
```
- **3 điểm bất nhất lớn:**
  1. **36 tệp `.ts`/`.tsx` vẫn nằm dàn phẳng ngay dưới `src/lib/`**, khiến 4/6 ngăn (`core`, `layouts`, `primitives`, `compute`) và `book/index.ts` chỉ là vỏ barrel chứ chưa thực sự phân ngăn mã nguồn.
  2. **Trùng khái niệm `core`**: vừa có `src/core/` (domain schema/IR thuần của hệ thống sách), vừa có `src/lib/core/` (UI shell trình đọc).
  3. **Không có `src/app/`**: ứng dụng xem trước nằm ngoài `src/` ở thư mục `demo/`.

---

## 2. Các thư mục NGOÀI `src/` — Ý nghĩa và sự khác nhau

(Không tính `node_modules/`, `dist/`, `.git/`).

| Thư mục ngoài `src/` | `slidekit-studio` | `remotion-studio` | `mdx-book-studio` | Ý nghĩa & Nguyên nhân khác biệt |
| --- | :---: | :---: | :---: | --- |
| `docs/` | ✔ | ✔ | ✔ | Tài liệu thiết kế, kế hoạch, hướng dẫn nội bộ của từng studio (**đồng nhất**). |
| `scripts/` | — | ✔ | — | Chứa `build-libs.mjs` để build 7 workspace `@lib/*`. Hai gói kia không dùng workspaces nên chưa có `scripts/`. |
| `demo/` | — | — | ✔ | Ứng dụng **Next.js 16** xem trước sách (vai trò tương đương `src/app/` của 2 studio kia). Vì Next.js App Router cần cây thư mục + `tsconfig.json` riêng khỏi build thư viện (`tsconfig.build.json`), nó nằm tách ở `demo/` thay vì `src/app/`. |
| `books/` | — | — | ✔ | Dữ liệu sách mẫu/thử nghiệm (`.mdx`, `book.yaml`, ảnh). Tương đương `src/app/data/examples/` ở `slidekit-studio` và `src/app/examples/` ở `remotion-studio`, nhưng được tách ra ngoài `src/` vì CLI `book:build` đọc trực tiếp từ đĩa. |
| `examples/` | — | — | ✔ | Chứa `host-next/` — dự án Next.js tối giản dùng cho `npm run test:host` để kiểm chứng cài gói `mdx-books` từ bên ngoài. Khác hoàn toàn ý nghĩa với `examples/` (video mẫu) trước đây của `remotion-studio`. |
| `tests/` | — | — | ✔ | Toàn bộ 49 file test Vitest đặt tập trung ở gốc. Ngược lại, `slidekit-studio` đặt test cạnh từng file nguồn, còn `remotion-studio` đặt nửa ở `src/lib/__tests__/` nửa rải rác. |
| `designs/` | — | ✔ | — | Lưu tài liệu/bản nháp thiết kế cũ — **dư thừa**, nên gom vào `docs/`. |
| `out/` | — | ✔ | — | Thư mục xuất file render video Remotion (`.mp4`/`.png`) — là output artifact, không phải mã nguồn. |
| `.mdx-books/`, `.pack/`, `.claude/` | — | — | ✔ | Thư mục runtime/công cụ cục bộ (cache CLI, gói `.tgz` từ `pack:lib`, cấu hình Claude Code) — không thuộc cấu trúc mã nguồn. |

**Khác biệt về tệp cấu hình ở gốc:**
- `slidekit-studio` và `remotion-studio` cùng xuất phát từ template **Vite SPA** (`index.html`, `vite.config.ts`, `tsconfig.json`, `metadata.json`, `bun.lock`, `.env.example`; riêng `remotion-studio` thêm `remotion.config.js`).
- `mdx-book-studio` là **thư viện Node/React xuất bản gói (`exports` + CLI)** kèm demo Next.js (`tsconfig.build.json`, `vitest.config.ts`, `README.md`, `CLAUDE.md`, không có `index.html`/`vite.config.ts`).

---

## 3. Đề xuất 4 việc nếu chuẩn hóa sâu (`plan-020`)

1. **`mdx-book-studio/src/lib/`:** Phân bổ thật 36 file phẳng vào đúng 6 ngăn (`core/`, `layouts/`, `primitives/`, `compute/`, `book/`), không để file lẻ ở gốc `src/lib/` ngoài `index.ts`; đổi `src/core/` → `src/schema/` (hoặc `src/model/`) để hết trùng tên với `src/lib/core/`.
2. **`remotion-studio/src/lib/`:** Thêm `src/lib/index.ts`, bỏ mũi tên ngược `src/lib/video/index.ts` → `../../app/examples`, di chuyển `src/lib/__tests__/` ra `tests/`, gom `designs/` vào `docs/`.
3. **Thống nhất vị trí test cho cả 3 studio:** Chọn 1 chuẩn duy nhất (đặt tập trung trong `tests/` ở gốc mỗi studio như `mdx-book-studio`, hoặc colocate cạnh file nguồn).
4. **Dọn tệp dư thừa ở gốc:** Xóa/chuẩn hóa các file tàn dư template (`bun.lock`, `metadata.json` nếu không còn dùng) và đưa `out/`, `.pack/`, `.mdx-books/` vào `.gitignore`.
