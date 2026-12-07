# Đề xuất Thực thi: Chuẩn hóa Toàn bộ Cấu trúc Thư mục & Quy chuẩn Lệnh về Một Mẫu Chuẩn

**Mã tài liệu:** `plan-006`  
**Ngày lập:** 2026-12-05  
**Căn cứ:** [rev-001_2026-12-05_cau-truc-thu-muc-fast-packages.md](../reviews/rev-001_2026-12-05_cau-truc-thu-muc-fast-packages.md)

---

## 1. Mục tiêu

Đưa toàn bộ workspace `JS-Compute Packages` và 4 thư viện con (`fastgeo.js`, `fastcalc.js`, `fastgraph.js`, `faststat.js`) về **một cấu trúc thư mục chuẩn duy nhất**, đồng nhất công cụ build/lint/test, đồng nhất quy ước `exports` & API/lệnh giữa các gói, và cập nhật `verify-structure.mjs` để kiểm chứng tự động 100%.

---

## 2. Cấu trúc Thư mục Chuẩn Đề xuất

### 2.1. Cấp Workspace (`JS-Compute Packages/`)
```text
JS-Compute Packages/
├── AGENTS.md                     # Quy chuẩn bắt buộc cho AI & Developer
├── PACKAGE-STRUCTURE-RULES.md    # Đặc tả chi tiết cấu trúc & đặt tên
├── verify-structure.mjs          # Script kiểm toán cấu trúc cấp workspace + package
├── package.json                  # npm workspaces + scripts điều phối (*:all)
├── tsconfig.base.json            # Cấu hình TypeScript nền dùng chung
├── llms.txt & README.md
├── docs/
│   ├── plans/                    # Kế hoạch & đề xuất thực thi (plan-NNN_YYYY-MM-DD_*.md)
│   ├── reviews/                  # Báo cáo, đánh giá, kiểm toán (rev-NNN_YYYY-MM-DD_*.md)
│   └── design/                   # Thiết kế kiến trúc & UI (design-NNN_YYYY-MM-DD_*.md)
├── docs-portal/                  # VitePress tổng hợp docs/01..08 của các gói
├── scripts/                      # run-all.mjs và script điều phối chung
└── <package>/                    # fastgeo.js, fastcalc.js, fastgraph.js, faststat.js
```

### 2.2. Cấp Mỗi Gói (`<package>/`)
```text
<package>/
├── .changeset/config.json
├── .github/workflows/
├── api/                          # Đặc tả API gốc (api-NNN_YYYY-MM-DD_*.md)
├── docs/
│   ├── 01-getting-started.md .. 08-performance-security-ssr.md
│   ├── README.md
│   ├── reference/                # TypeDoc hoặc JSON API map dùng cho Atlas/Docs
│   └── plans/                    # (Chuẩn hóa từ <package>/plans/ về docs/plans/)
├── examples/
│   ├── _shared/
│   ├── 01-*/ ..
│   ├── apps/                     # Ít nhất 1 app Vite/Next demo chạy được
│   └── README.md
├── scripts/
├── src/
│   ├── core/                     # Lõi tính toán thuần (0 phụ thuộc Node)
│   ├── ir/ (hoặc graphics/)      # Cấu trúc trung gian SceneIR / Graphics (nếu có render)
│   ├── errors/                   # Mã lỗi chuẩn hóa & error classes
│   ├── themes/                   # Bộ theme chuẩn dùng chung cho các driver
│   ├── drivers/                  # Đầu ra svg, canvas, tikz/codegen...
│   ├── internal/                 # Tiện ích nội bộ (không export ra ngoài)
│   └── index.ts                  # Entry point chuẩn TypeScript
├── tests/
│   ├── unit/
│   ├── runtime/
│   ├── types/
│   └── browser/ (hoặc property/)
├── .gitignore, .size-limit.json, CHANGELOG.md, LICENSE, llms.txt, MIGRATION.md
├── package.json, README.md, tsconfig.json, tsup.config.ts, vitest.config.ts
└── eslint.config.js (thống nhất 1 linter)
```

---

## 3. Các Hạng mục Chuẩn hóa Cần Thực hiện

### Giai đoạn 1 — Đồng bộ Tài liệu & Quy tắc Cấp Workspace
1. **Chuẩn hóa tên tệp hiện có trong `docs/`:**
   - Đổi tên `docs/design/app-interface/feasibility-assessment.md` thành `docs/design/app-interface/design-001_2026-12-05_app-interface-feasibility.md` để khớp 100% quy tắc `<tiền-tố>-<stt>_<YYYY-MM-DD>_<nội-dung>.md` trong `AGENTS.md`.
2. **Cập nhật `PACKAGE-STRUCTURE-RULES.md` và `verify-structure.mjs`:**
   - Cập nhật đường dẫn `plans/` cấp workspace thành `docs/plans/`, bổ sung kiểm tra `docs/reviews/` và `docs/design/`.
   - Bổ sung kiểm tra định dạng tên tệp trong toàn bộ `docs/` (trừ 9 tệp `01..08` + `README.md` và `docs/reference/` trong từng package).

### Giai đoạn 2 — Chuẩn hóa Cấu trúc & Công cụ Các Gói
3. **Thống nhất thư mục `plans/` trong từng gói:**
   - Di chuyển `<package>/plans/` -> `<package>/docs/plans/` ở cả 4 gói (`fastgeo.js`, `fastcalc.js`, `fastgraph.js`, `faststat.js`), đồng thời cập nhật `verify-structure.mjs`.
4. **Thống nhất Toolchain (Build, Lint, Lockfile):**
   - **Build:** Bổ sung `tsup.config.ts` và script `build` cho `fastgeo.js` (hoặc chuẩn hóa `exports` trỏ `dist/` đồng nhất với `fastcalc.js`, `fastgraph.js`, `faststat.js`).
   - **Linter:** Chọn một chuẩn duy nhất cho cả workspace (khuyến nghị `eslint.config.js` vì `fastgraph.js` và `faststat.js` đã dùng, chuyển `fastcalc.js` từ `biome.json` sang hoặc dùng chung ESLint ở root).
   - **Lockfile & Thư mục tạm:** Giữ lockfile thống nhất ở cấp workspace, xóa bỏ lockfile rời ở từng gói nếu dùng npm workspaces; thêm `.test-dist/` của `fastcalc.js` vào `.gitignore` và dọn sau khi test.

### Giai đoạn 3 — Chuẩn hóa `exports`, API & Tài liệu Tham chiếu
5. **Đồng nhất subpath `exports` giữa 4 gói:**
   - Mọi gói có đồ họa đều cung cấp cùng tập subpath chuẩn: `.`, `./errors`, `./themes`, `./svg`, `./canvas` (cộng thêm subpath đặc thù như `./ir`, `./codegen`, `./tikz`, `./core` khi cần).
6. **Hoàn thiện `docs/reference/` và `examples/apps/`:**
   - Bổ sung `docs/reference/` (TypeDoc / JSON API surface) cho `fastgraph.js` và `faststat.js` để phục vụ tra cứu tự động (và làm đầu vào cho Atlas app).
   - Bổ sung ít nhất 1 app Vite demo chạy trực tiếp trong `fastgeo.js/examples/apps/`.

---

## 4. Tiêu chí Nghiệm thu (Definition of Done)

- `node verify-structure.mjs` trả về `0` lỗi ở cả cấp workspace lẫn 4 gói con.
- `npm run verify:all` (`verify:structure` + `lint:all` + `test:all` + `build:all`) pass 100%.
- Toàn bộ tệp trong `docs/` (và thư mục con) tuân thủ đúng quy tắc đặt tên trong `AGENTS.md`.
