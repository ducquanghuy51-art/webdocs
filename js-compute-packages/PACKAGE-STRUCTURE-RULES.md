# Quy tắc Chuẩn Cấu trúc Thư mục & Đặt Tên (AI & Developer Spec)

> **Hướng dẫn dành cho AI Assistant:** Khi tạo dự án mới, thêm module, thêm tài liệu, thêm ví dụ hoặc tái cấu trúc bất kỳ thư mục nào trong workspace `d:\0. Web Development\`, bạn **BẮT BUỘC** phải đọc và tuân thủ tuyệt đối toàn bộ quy tắc trong tài liệu này, sau đó chạy `node verify-structure.mjs` và `npm run verify:all` để kiểm chứng trước khi báo hoàn thành.

---

## 1. Quy tắc tại Thư mục gốc Workspace (`d:\0. Web Development\`)

### 1.1. Các thành phần được phép ở gốc
- `AGENTS.md` — Quy chuẩn phát triển cho AI Assistant và lập trình viên.
- `README.md` — Trang tổng quan hệ sinh thái.
- `PACKAGE-STRUCTURE-RULES.md` — Tệp quy tắc chuẩn này.
- `llms.txt` — Tóm tắt ngữ cảnh cho AI.
- `package.json` — Workspace điều phối (`verify:structure`, `lint:all`, `test:all`, `build:all`, `verify:all`).
- `tsconfig.base.json` — Cấu hình TypeScript nền dùng chung.
- `verify-structure.mjs` — Script kiểm toán cấu trúc & đặt tên tự động.
- `scripts/` — Script điều phối workspace (`run-all.mjs`).
- `docs-portal/` — Cổng tài liệu VitePress hợp nhất cho toàn bộ các dự án con.
- `docs/` — Nơi duy nhất chứa toàn bộ tài liệu cấp workspace:
  - `docs/plans/` — Kế hoạch và đề xuất thực thi (`plan-*`).
  - `docs/reviews/` — Báo cáo, đánh giá, rà soát, kiểm toán (`rev-*`).
  - `docs/design/` — Thiết kế kiến trúc & giao diện (`design-*`).
- `<project>/` — Các thư mục dự án con (`fastgeo.js`, `fastcalc.js`, `fastgraph.js`, `faststat.js`, ...).

### 1.2. Quy tắc đặt tên tệp trong `docs/` (và thư mục con) cấp Workspace
- **KHÔNG** đặt tệp `.md` báo cáo, đánh giá, thiết kế hay kế hoạch trực tiếp ở thư mục gốc. Tất cả phải đưa vào `docs/` theo đúng phân loại (`docs/plans/`, `docs/reviews/`, `docs/design/`).
- Mọi tệp trong `docs/` và các thư mục con phải tuân thủ:
  `<tiền-tố>-<NNN>_<YYYY-MM-DD>_<kebab-case>.md`
- **Nhóm Đánh giá / Báo cáo / Rà soát / Kiểm toán (`docs/reviews/`):**
  `rev-<NNN>_<YYYY-MM-DD>_<kebab-case>.md`
  *(Ví dụ: `rev-001_2026-12-05_cau-truc-thu-muc-fast-packages.md`)*
- **Nhóm Thiết kế (`docs/design/`):**
  `design-<NNN>_<YYYY-MM-DD>_<kebab-case>.md`
  *(Ví dụ: `design-001_2026-12-05_app-interface-feasibility.md`)*
- **Nhóm Kế hoạch & Đề xuất thực thi (`docs/plans/`):**
  - Nếu kế hoạch lập từ một bản đánh giá `rev-<NNN>`:
    `plan-<NNN>_<YYYY-MM-DD>_from-rev-<MMM>_<kebab-case>.md`
    *(Ví dụ: `plan-006_2026-12-05_from-rev-001_chuan-hoa-cau-truc-thu-muc-va-lenh.md`)*
  - Nếu kế hoạch độc lập:
    `plan-<NNN>_<YYYY-MM-DD>_<kebab-case>.md`

---

## 2. Cấu trúc Chuẩn của Mỗi Dự án Con (`<project>/`)

### 2.1. Cây thư mục bắt buộc

```text
<project>/
├── .changeset/
│   └── config.json
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── release.yml
├── api/                        # Đặc tả API
├── docs/                       # Tài liệu người dùng (8 bài chuẩn + README.md) + docs/plans/
├── examples/                   # Ví dụ (README.md, _shared/, apps/, 01-..0N-)
├── scripts/                    # Script hỗ trợ (<kebab-case>.mjs)
├── src/                        # Mã nguồn chính
│   ├── core/
│   ├── <domain-modules>/
│   ├── drivers/
│   ├── errors/
│   ├── internal/
│   └── index.ts (hoặc index.js)
├── tests/                      # Kiểm thử
│   ├── unit/
│   ├── types/
│   ├── runtime/
│   └── ... (_helpers/, property/, parity/, browser/)
├── .gitignore
├── .size-limit.json
├── CHANGELOG.md
├── LICENSE
├── llms.txt
├── MIGRATION.md
├── package.json
├── README.md
└── tsconfig.json
```

### 2.2. Ràng buộc `package.json` của mỗi dự án
- `"type": "module"` (ESM-only)
- `"sideEffects": false`
- `"engines": { "node": ">=20.11.0" }`
- `"dependencies": {}` (0 runtime dependencies)
- **Scripts tối thiểu:** `lint`, `test`, `verify:pkg`, `typecheck` *(nếu có TS)*, `build` *(hoặc `build:examples`)*.

---

## 3. Quy tắc Chi tiết cho Từng Thư mục Con (Vị trí & Đặt tên)

| Thư mục | Tệp được phép / Bắt buộc | Quy tắc Đặt tên (Regex / Convention) | CẤM (Vi phạm sẽ fail kiểm toán) |
| :--- | :--- | :--- | :--- |
| **`Root <project>/`** | `.gitignore`, `.size-limit.json`, `CHANGELOG.md`, `LICENSE`, `llms.txt`, `MIGRATION.md`, `package.json`, `README.md`, `tsconfig.json` | Tài liệu gốc dùng `UPPER_CASE.md` | Không để `debug.log`, `*.zip`, `qa_preview/`, `.test-dist/`, `design/`, `reviews/` ở gốc |
| **`api/`** | Tài liệu đặc tả API | `^api-\d{3}_\d{4}-\d{2}-\d{2}_[a-z0-9-]+\.md$` (slug thuần `kebab-case`) | Cấm `snake_case`, cấm `UPPER_CASE` (`API_SPECIFICATION.md`) |
| **`docs/plans/`** | Kế hoạch triển khai; nếu có thiết kế/review nội bộ thì đặt trong `docs/plans/design/` hoặc `docs/plans/reviews/` | `^(plan\|design\|rev)-\d{3}_\d{4}-\d{2}-\d{2}_(from-rev-\d{3}_)?[a-z0-9-]+\.md$` (slug thuần `kebab-case`) | Cấm `snake_case`, cấm đặt `plans/`, `design/` hoặc `reviews/` ở gốc dự án |
| **`docs/`** | Bắt buộc đủ **9 tệp**:<br>`01-getting-started.md`<br>`02-core-concepts.md`<br>`03-tutorials.md`<br>`04-recipes-integrations.md`<br>`05-api-reference.md`<br>`06-theming-extensibility.md`<br>`07-errors-troubleshooting.md`<br>`08-performance-security-ssr.md`<br>`README.md`<br>*(Tùy chọn `docs/reference/` cho TypeDoc / JSON map)* | Đúng chính xác 9 tên tệp trên; không có broken markdown links | Cấm `manuals/`, cấm `docs/guides/`, cấm `docs/.vitepress/` cục bộ (dùng `docs-portal/` ở gốc), cấm đặt file `.json` trực tiếp ở gốc `docs/` (đưa vào `docs/reference/`) |
| **`examples/`** | Bắt buộc có: `README.md`, `_shared/`, `apps/`, và các thư mục kịch bản đánh số | `NN-<kebab-case>/` bắt đầu từ `01-` (`01-`, `02-`, ... không trùng số) | Cấm file `.js/.mjs/.html` nằm lẻ ở gốc `examples/` (trừ `README.md`); cấm tiền tố `00-`; cấm `examples/scripts/`; cấm `examples/node_modules/` |
| **`scripts/`** | Ít nhất 1 script tự động hóa | `^[a-z0-9-]+\.mjs$` (`kebab-case` + đuôi `.mjs`) | Cấm đuôi `.js`, cấm `snake_case`, cấm thư mục rỗng |
| **`src/`** | Bắt buộc có: `core/`, `drivers/`, `errors/`, `internal/`, `index.(ts\|js)` *(tùy chọn `themes/`, `types/`, module miền)* | Mọi file và thư mục con trong `src/` phải viết thường `kebab-case`: `^[a-z0-9-]+(\.[a-z0-9-]+)*$` | Cấm `PascalCase` (vd: `FastGraphError.ts`), cấm `snake_case`, cấm `src/renderers/` hay `src/draw/`, cấm lồng thư mục trùng tên (`src/drivers/drivers/`) |
| **`tests/`** | Chỉ dùng các thư mục chuẩn:<br>`_helpers/`, `unit/`, `types/`, `property/`, `parity/`, `runtime/`, `browser/` | `<kebab-case>.test.(ts\|js\|mjs)`, `<kebab-case>.test-d.ts`, `<kebab-case>.spec.ts` | Cấm file `.js/.mjs/.ts` nằm lẻ ở gốc `tests/` (đưa vào `_helpers/`); cấm `tests/runtime/browser/` (dùng `tests/browser/`); cấm tiền tố cũ `renderer-*` |

---

## 4. Quy tắc Đặt tên Toàn diện (File, Code, API & Scripts)

### 4.1. Bảng Quy ước Đặt tên trong Mã nguồn (Code Naming)

| Đối tượng | Quy ước | Ví dụ chuẩn | Cấm |
| :--- | :--- | :--- | :--- |
| **Tên gói (`package.json`)** | `kebab-case` hoặc scope `@fastmath/<name>` | `@fastmath/geo`, `@fastmath/calc`, `fastgraph`, `faststats-js` | `PascalCase`, `snake_case`, khoảng trắng |
| **Script trong `package.json`** | `action` hoặc `domain:action` (`kebab-case`) | `lint`, `test`, `test:types`, `verify:pkg`, `verify:all` | `camelCase`, `snake_case` (`test_unit`) |
| **Thư mục & Tệp trong `src/`** | `kebab-case` (trừ `index.ts` / `index.js`) | `fastgraph-error.ts`, `svg-driver.ts`, `color-utils.js` | `PascalCase` (`FastGraphError.ts`), `snake_case` |
| **Class, Interface, Type, Enum** | `PascalCase` | `FastGeoError`, `SceneIR`, `SvgDriver`, `RenderOptions` | `snake_case`, tiền tố `I` (`IRenderOptions`) |
| **Lớp Lỗi & Type Guards** | `Fast<Lib>Error`, `isFast<Lib>Error`, `isFast<Lib>ErrorCode` | `FastCalcError`, `isFastCalcError`, `isFastGraphErrorCode` | Tên lỗi chung chung không có tiền tố thư viện |
| **Hàm, Phương thức, Biến, Tham số** | `camelCase` | `createGraph`, `buildPlotScene`, `drawFigure`, `renderToSvg` | `snake_case`, `PascalCase` cho hàm thường |
| **Biến/Tham số không dùng** | Tiền tố `_` + `camelCase` | `_unused`, `_full`, `_options` | Bỏ mặc cảnh báo lint |
| **Hằng số toàn cục & Mã lỗi** | `UPPER_SNAKE_CASE` | `EPSILON`, `VERSION`, `FASTGRAPH_ERROR_CODES`, `ERROR_CODE_TO_TEX`, `SLOTS` | `camelCase` cho hằng số cấu hình tĩnh |
| **Theme IDs & Chuỗi định danh công khai** | `kebab-case` | `ams-classic`, `swiss-editorial`, `blueprint-cad`, `exam-universal` | `camelCase` cho theme mới |
| **Entrypoint & Subpath Exports** | `./<kebab-case>` | `.`, `./core`, `./drivers`, `./errors`, `./svg`, `./canvas` | `./CamelCase`, `./snake_case` |

### 4.2. Quy tắc Đồng bộ Code-Level (Themes & Errors)

1. **10 Theme ID chuẩn chung** (khi thư viện hỗ trợ vẽ/theme):
   `ams-classic`, `swiss-editorial`, `cinema-dark`, `blueprint-cad`, `chalkboard-atelier`, `nordic-textbook`, `manuscript-parchment`, `risograph-studio`, `obsidian-glass`, `exam-universal`.
2. **Error Contract (`src/errors/`):**
   - Mỗi thư viện export lớp lỗi chính (`Fast<Lib>Error`) và type guard (`isFast<Lib>Error(value)`).
   - Có mã lỗi ổn định (`code` dạng `UPPER_SNAKE_CASE` hoặc `kebab-case` nhất quán trong thư viện) và `severity` / `message` rõ ràng.
   - Không để logic lỗi trong `src/core/`; mọi lớp lỗi phải đặt trong `src/errors/`.
3. **Biên giới Module (`src/`):**
   - `src/core/` **KHÔNG ĐƯỢC** import từ `src/drivers/` hoặc `src/themes/`.
   - `src/internal/` **KHÔNG ĐƯỢC** export ra ngoài qua `src/index.ts` hoặc `package.json` `exports`.

---

## 5. Checklist Bắt buộc Trước Khi Kết Thúc Mọi Tác vụ

Khi AI hoặc lập trình viên tạo mới hoặc chỉnh sửa cấu trúc tệp/thư mục, **phải** chạy:

```bash
# 1. Kiểm tra toàn bộ quy tắc cấu trúc, tên tệp, metadata, exports và broken links
node verify-structure.mjs

# 2. Chạy kiểm chứng toàn hệ sinh thái (structure + lint + test + build)
npm run verify:all
```

Mọi thay đổi chỉ được coi là đạt chuẩn khi `verify-structure.mjs` báo **`100% ecosystem standard compliant`** cho toàn bộ dự án.
