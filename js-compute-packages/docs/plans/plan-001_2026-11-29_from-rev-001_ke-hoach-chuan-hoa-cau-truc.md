# Kế hoạch Chuẩn hóa Cấu trúc Thư mục Hệ sinh thái `fast*.js`

Tài liệu này đề xuất kế hoạch chuẩn hóa toàn diện cho 4 dự án trong `d:\0. Web Development`:
- `fastgeo.js` (`fastgeo` v2.4.0)
- `fastcalc.js` (`fastcalc.js` v1.0.0)
- `fastgraph.js` (`@fastgraph/core` v2.1.0)
- `faststat.js` (`faststats-js` v1.0.0)

Dựa trên kết quả đối chiếu tại [rev-001_2026-11-29_so-sanh-cau-truc-thu-muc.md](file:///d:/0.%20Web%20Development/rev-001_2026-11-29_so-sanh-cau-truc-thu-muc.md), kế hoạch này hướng tới việc đồng bộ kiến trúc, quy ước đặt tên, công cụ phát triển (DX), tài liệu và quy trình phát hành (CI/CD) mà vẫn giữ nguyên tính độc lập và đặc thù của từng thư viện.

---

## 1. Mục tiêu & Nguyên tắc Chuẩn hóa

### 1.1. Mục tiêu
1. **Nhất quán về cấu trúc:** Bất kỳ lập trình viên hoặc AI agent nào khi mở 1 trong 4 dự án đều thấy cùng một bố cục thư mục gốc, cùng bộ script `package.json`, cùng cách tổ chức tài liệu và kiểm thử.
2. **Sẵn sàng phát hành đồng bộ:** Cả 4 gói đều có quy trình CI (`ci.yml`), Release (`release.yml`), quản lý phiên bản (`.changeset/`), kiểm soát dung lượng (`.size-limit.json`) và tài liệu cho LLM (`llms.txt`).
3. **Sạch sẽ & An toàn:** Loại bỏ tệp tạm, tệp log, thư mục rỗng và các sản phẩm build thừa khỏi cây làm việc/kho mã nguồn.

### 1.2. Nguyên tắc thực hiện
- **Không phá vỡ Public API:** Giữ nguyên các đường dẫn `exports` đang hoạt động trong `package.json` của từng gói.
- **Bảo toàn lịch sử Git:** Khi đổi tên hoặc di chuyển thư mục (ví dụ `manuals/` → `docs/`), ưu tiên dùng `git mv` và cập nhật toàn bộ liên kết nội bộ.
- **Thực hiện theo từng giai đoạn (Phased Rollout):** Hoàn thành và kiểm chứng xong từng giai đoạn (lint, typecheck, test, build) trước khi sang giai đoạn tiếp theo.

---

## 2. Kiến trúc Chuẩn Mục tiêu (Target Blueprint)

Cấu trúc thư mục gốc chuẩn cho mỗi dự án trong hệ sinh thái `fast*.js`:

```text
<project>/
├── .changeset/                 # Quản lý version & changelog (Changesets)
├── .github/
│   └── workflows/
│       ├── ci.yml              # Lint, typecheck, test, build, size-limit
│       └── release.yml         # Tự động publish qua changesets
├── api/                        # Đặc tả API chính thức (api-001_YYYY-MM-DD_*.md)
├── docs/                       # Tài liệu người dùng chuẩn 8 phần (01-*.md .. 08-*.md)
├── examples/                   # Dự án & kịch bản mẫu (01-*, 02-*, ..., README.md)
├── plans/                      # Kế hoạch triển khai (plan-001_YYYY-MM-DD_*.md)
├── scripts/                    # Script nội bộ (audit, build examples, v.v. nếu có)
├── src/                        # Mã nguồn chính
│   ├── core/                   # Logic lõi
│   ├── <domain-modules>/       # Module chuyên ngành (analysis, algorithms, geometry, ir...)
│   ├── drivers/                # Bộ kết xuất đầu ra (svg, canvas, tikz...)
│   ├── themes/                 # Bộ giao diện/phong cách (nếu thư viện hỗ trợ vẽ)
│   ├── errors/                 # Hệ thống mã lỗi & lớp Error chuẩn hóa
│   ├── internal/               # Tiện ích nội bộ (không export ra public API)
│   └── index.ts                # Entrypoint chính (hoặc index.js + types.d.ts với pure JS)
├── tests/                      # Bộ kiểm thử
│   ├── unit/                   # Unit tests
│   ├── types/                  # Kiểm tra kiểu TypeScript
│   ├── property/               # Property-based tests (nếu có)
│   ├── runtime/                # Kiểm thử môi trường Node/SSR/ESM
│   └── browser/                # Kiểm thử trình duyệt Playwright (nếu có UI/Canvas/SVG)
├── dist/                       # Đầu ra build (được liệt kê trong .gitignore)
├── .gitignore                  # Chuẩn chung cho Node/TS/build/logs/test-results
├── .size-limit.json            # Ngưỡng kích thước bundle
├── CHANGELOG.md                # Lịch sử phiên bản
├── LICENSE                     # Giấy phép mã nguồn mở thống nhất
├── llms.txt                    # Ngữ cảnh tóm tắt cho AI/LLM
├── package.json                # Khai báo ESM, exports, engines >=20, scripts chuẩn
├── README.md                   # Tổng quan, cài đặt, quickstart, liên kết docs
├── tsconfig.json               # Cấu hình TypeScript (với dự án TS)
├── tsup.config.ts              # Cấu hình build ESM + d.ts (với dự án TS)
└── vitest.config.ts            # Cấu hình test runner
```

---

## 3. Các Quyết định Chuẩn hóa Cốt lõi

Để tránh tình trạng mỗi dự án dùng một công cụ khác nhau như hiện tại, cần chốt thống nhất 6 tiêu chuẩn sau:

| Hạng mục | Hiện trạng phân mảnh | Quyết định chuẩn hóa đề xuất |
| :--- | :--- | :--- |
| **1. Package Manager** | `fastcalc.js` dùng `pnpm`; `fastgraph.js` & `faststat.js` dùng `npm`; `fastgeo.js` chưa khóa | Thống nhất **1 package manager** cho cả 4 dự án:<br>- *Phương án A (Khuyên dùng):* **pnpm** (`pnpm-lock.yaml` + `"packageManager": "pnpm@10.x.x"`) để tối ưu tốc độ và hỗ trợ workspace nếu sau này gộp monorepo.<br>- *Phương án B:* **npm** (`package-lock.json`) nếu ưu tiên không cần cài thêm công cụ ngoài Node. |
| **2. Linter & Formatter** | `fastcalc.js` dùng `biome.json`; `fastgraph.js` & `faststat.js` dùng `eslint.config.js`; `fastgeo.js` dùng script tự viết | Thống nhất dùng **ESLint** (`eslint.config.js`) hoặc **Biome** (`biome.json`) trên cả 4 repo. Khuyên dùng **Biome** (1 file cấu hình duy nhất cho cả lint + format, tốc độ rất nhanh) hoặc giữ **ESLint** nếu cần rule tùy biến sâu. |
| **3. Thư mục Tài liệu** | `fastgraph.js` dùng `docs/` (8 bài); `faststat.js` dùng `manuals/` (8 bài); `fastcalc.js` dùng `docs/guides/` + `docs/reference/`; `fastgeo.js` chỉ có `ADAPTER_MAP.json` | Thống nhất dùng **`docs/`** làm thư mục tài liệu chính với cấu trúc 8 bài đánh số:<br>`01-getting-started.md` → `08-performance-security-ssr.md` (giữ `docs/reference/` nếu dùng TypeDoc). Đổi `faststat.js/manuals/` → `faststat.js/docs/`. |
| **4. Quy ước tên `api/` & `plans/`** | `fastgeo.js`, `fastcalc.js`, `fastgraph.js` dùng `plan-001_...`; `faststat.js` dùng `plan_001_...` và `api_001_...` | Thống nhất dùng dấu gạch ngang cho tiền tố: **`api-001_YYYY-MM-DD_<slug>.md`** và **`plan-001_YYYY-MM-DD_<slug>.md`**. |
| **5. Tầng xuất đồ họa** | `fastgeo.js` dùng `draw/`; `fastcalc.js` dùng `renderers/`; `fastgraph.js` & `faststat.js` dùng `drivers/` | Thống nhất tên **`drivers/`** cho tầng kết xuất ra SVG/Canvas/TikZ (với `fastcalc.js`, có thể giữ alias export `./svg`, `./canvas` trong `package.json` và chuyển dần `renderers/` → `drivers/`). |
| **6. Bộ `scripts` tối thiểu** | Tên script lệch nhau (`test` vs `test:unit`, `verify:pkg` vs `audit:pkg` vs `test:pkg`) | Mọi dự án phải có cùng bộ script chuẩn trong `package.json`:<br>`build`, `lint`, `typecheck`, `test`, `test:types`, `test:browser` *(nếu có)*, `size`, `verify:pkg`. |

---

## 4. Lộ trình Triển khai Chi tiết (5 Giai đoạn)

### Giai đoạn 1: Dọn dẹp Tệp thừa, Thư mục rỗng & Chuẩn hóa `.gitignore`
**Mục tiêu:** Làm sạch cây thư mục của cả 4 dự án trước khi tái cấu trúc.

1. **`fastcalc.js`:**
   - Xóa các tệp/thư mục sinh ra khi debug/test cục bộ: `debug.log`, `.test-dist/`, `.audit-bundles/`, `test-results/`, `coverage/`, `examples/.output/`.
   - Đảm bảo `.gitignore` chặn toàn bộ các mục trên (`debug.log`, `.test-dist/`, `.audit-bundles/`, `test-results/`, `coverage/`, `dist/`, `.output/`).
2. **`faststat.js`:**
   - Xóa 2 thư mục rỗng `design/` và `reviews/` (hoặc bổ sung tài liệu nếu có nhu cầu sử dụng; không để thư mục rỗng trong repo).
   - Xóa `test-results/` và `examples/node_modules/` khỏi git tracking nếu đang bị track, đảm bảo `.gitignore` bao phủ `**/node_modules/`, `test-results/`, `dist/`.
3. **`fastgeo.js`:**
   - Tạo mới `.gitignore` chuẩn (chặn `node_modules/`, `dist/`, `coverage/`, `qa_preview/`, `*.log`).
   - Di chuyển hoặc loại bỏ `fastgeo-imo-2009-2010.zip` khỏi thư mục gốc (đưa vào `examples/assets/` hoặc lưu trữ ngoài repo nếu là artifact nén).
   - Quy hoạch lại `qa_preview/` (chuyển thành đầu ra tạm bị ignore, không lưu cứng ở gốc).
4. **`fastgraph.js`:**
   - Kiểm tra `.gitignore` đã chặn `coverage/`, `dist/`, `.vitepress/cache/`, `.vitepress/dist/`.

**Tiêu chí hoàn thành Giai đoạn 1:** Không còn tệp log, tệp nén artifact hoặc thư mục rỗng vô nghĩa ở cấp gốc của cả 4 dự án.

---

### Giai đoạn 2: Chuẩn hóa Tệp gốc, Công cụ & CI/CD
**Mục tiêu:** Đưa cả 4 dự án về cùng chuẩn gói thư viện Node/ESM chuyên nghiệp.

1. **Bổ sung tệp chuẩn còn thiếu cho `fastgeo.js`:**
   - Tạo `README.md`, `LICENSE` (đồng bộ giấy phép với 3 dự án còn lại), `CHANGELOG.md`, `llms.txt`.
   - Thiết lập `.changeset/`, `.size-limit.json`, `.github/workflows/ci.yml` và `.github/workflows/release.yml`.
2. **Đồng bộ CI/CD cho `faststat.js`:**
   - Bổ sung `.github/workflows/release.yml` (hiện mới có `ci.yml`).
   - Bổ sung `CHANGELOG.md` ở gốc.
3. **Đồng bộ `fastgraph.js`:**
   - Bổ sung `CHANGELOG.md` ở gốc (tương tự `fastcalc.js`).
4. **Thống nhất Package Manager & Linter:**
   - Chuẩn hóa lockfile trên cả 4 dự án theo lựa chọn đã chốt ở Mục 3.
   - Đồng bộ cấu hình linter (`eslint.config.js` hoặc `biome.json`) và formatter trên cả 4 dự án.
5. **Chuẩn hóa `package.json`:**
   - Thống nhất `engines.node`: `">=20.11.0"` (hoặc `">=20.0.0"`).
   - Đồng bộ tên các script cơ bản:
     - `build`: build `dist/`
     - `lint`: chạy linter (và `lint:boundary` nếu có)
     - `typecheck`: chạy `tsc --noEmit`
     - `test`: chạy unit + property + runtime tests
     - `test:types`: chạy kiểm thử kiểu
     - `verify:pkg`: kiểm tra tính hợp lệ của `exports` và gói trước khi publish
     - `size`: chạy `size-limit`

**Tiêu chí hoàn thành Giai đoạn 2:** Cả 4 dự án đều chạy thành công cùng bộ lệnh `lint`, `test`, `verify:pkg` và có đầy đủ `ci.yml` / `release.yml`.

---

### Giai đoạn 3: Chuẩn hóa Tài liệu (`docs/`, `api/`, `plans/`) & `examples/`
**Mục tiêu:** Thống nhất cấu trúc tra cứu cho cả con người và AI agent.

1. **Chuẩn hóa thư mục tài liệu người dùng (`docs/`):**
   - **`faststat.js`:** Đổi tên `manuals/` → `docs/` (giữ nguyên bộ 8 tệp `01-getting-started.md` … `08-performance-security-ssr.md`). Cập nhật mọi liên kết trong `README.md` và `llms.txt`.
   - **`fastgraph.js`:** Giữ `docs/` với 8 bài hiện có; đảm bảo tên tệp đồng nhất với `faststat.js` (ví dụ mục `06-*` và `08-*`).
   - **`fastcalc.js`:** Tổ chức lại `docs/` theo 8 bài chuẩn ở gốc `docs/` (kết nối từ `guides/`) và giữ `docs/reference/` cho đầu ra TypeDoc. Bổ sung `llms.txt` ở gốc.
   - **`fastgeo.js`:** Giữ `ADAPTER_MAP.json` trong `docs/` (hoặc đưa vào `docs/reference/`), bổ sung bộ tài liệu hướng dẫn cơ bản `01-getting-started.md`, `02-core-concepts.md`, `05-api-reference.md` và `llms.txt`.
2. **Chuẩn hóa quy ước tên trong `api/` và `plans/`:**
   - Đổi tên các tệp trong `faststat.js/api/` và `faststat.js/plans/` từ `api_001_...`, `plan_001_...` sang `api-001_...`, `plan-001_...` để đồng bộ với 3 dự án còn lại.
3. **Chuẩn hóa `examples/`:**
   - Đảm bảo mọi dự án đều có `examples/README.md` mô tả danh sách ví dụ và cách chạy.
   - Quy hoạch các ví dụ theo tiền tố đánh số `01-...`, `02-...` và tách riêng các app tích hợp (`nextjs-ssr/`, `vite-*`) theo cùng một quy ước (tham khảo cấu trúc của `faststat.js/examples/` và `fastcalc.js/examples/`).

**Tiêu chí hoàn thành Giai đoạn 3:** Hệ thống tài liệu `docs/`, `api/`, `plans/`, `llms.txt` và `examples/README.md` đồng nhất trên cả 4 dự án.

---

### Giai đoạn 4: Chuẩn hóa Kiến trúc `src/` và `tests/`
**Mục tiêu:** Đảm bảo ranh giới module rõ ràng, dễ bảo trì và mở rộng.

1. **Chuẩn hóa `src/`:**
   - **`fastgeo.js`:**
     - Tách các hàm tiện ích nội bộ không thuộc public API vào `src/internal/`.
     - Bổ sung `src/errors/` để chuẩn hóa thông báo lỗi giống 3 dự án còn lại.
     - Giữ `src/index.js` + `src/types.d.ts` (hoặc lên lộ trình chuyển sang TypeScript + `tsup` nếu muốn đồng bộ hoàn toàn pipeline build với 3 dự án kia).
     - Giữ `scripts/lint-boundary.js` để kiểm soát phụ thuộc giữa `core/`, `draw/`, `themes/`.
   - **`fastcalc.js`:**
     - Đánh giá đổi tên `src/renderers/` → `src/drivers/` (không làm thay đổi public `exports` `./svg` và `./canvas` trong `package.json`).
   - **`fastgraph.js` & `faststat.js`:**
     - Cấu trúc `src/` hiện đã rất sát chuẩn (`core/`, `drivers/`, `errors/`, `internal/`, `index.ts`); chỉ cần kiểm tra ranh giới import không vòng lặp (có thể áp dụng script kiểm tra cycle như `check:cycles` của `fastcalc.js` cho cả 4 dự án).
2. **Chuẩn hóa `tests/`:**
   - Thống nhất phân loại thư mục cấp 1 trong `tests/`:
     - `tests/unit/` (bắt buộc ở cả 4 dự án)
     - `tests/types/` (bắt buộc ở các dự án có `.ts` / `.d.ts`)
     - `tests/runtime/` (cho các test SSR/ESM/Node)
     - `tests/browser/` (cho các test Playwright nếu có)
     - `tests/property/` (nếu dùng property-based testing)
   - **`fastgeo.js`:** Gom `tests/core/`, `tests/draw/`, `tests/themes/` vào dưới `tests/unit/{core,draw,themes}/`, chuyển `tests/integration/` thành `tests/runtime/` hoặc `tests/integration/`, và bổ sung `tests/types/` để kiểm tra `src/types.d.ts`.

**Tiêu chí hoàn thành Giai đoạn 4:** Cả 4 dự án tuân thủ cùng mô hình phân tầng `src/` và phân loại `tests/`.

---

### Giai đoạn 5: Kiểm tra chéo & Nghiệm thu
Thực hiện chạy kiểm tra độc lập trên từng dự án sau khi hoàn tất các giai đoạn trên:
1. Chạy `lint` và `check:cycles` trên cả 4 dự án — **0 lỗi**.
2. Chạy `typecheck` và `test:types` — **0 lỗi**.
3. Chạy `test` (và `test:browser` nếu có) — **100% pass**.
4. Chạy `build`, `size`, `verify:pkg` — gói build sạch, đúng `exports`, đạt ngưỡng `.size-limit.json`.
5. Kiểm tra `git status` — không còn tệp rác hoặc thư mục rỗng.

---

## 5. Bảng Check-list Hành động theo Từng Dự án

| Dự án | Đầu việc trọng tâm cần thực hiện |
| :--- | :--- |
| **`fastgeo.js`** | - [ ] Thêm `.gitignore`, `README.md`, `LICENSE`, `CHANGELOG.md`, `llms.txt`<br>- [ ] Thêm `.changeset/`, `.size-limit.json`, `.github/workflows/{ci.yml,release.yml}`<br>- [ ] Dọn `fastgeo-imo-2009-2010.zip` và `qa_preview/` khỏi gốc<br>- [ ] Bổ sung `src/errors/`, `src/internal/`<br>- [ ] Tái cấu trúc `tests/` sang `tests/unit/` và thêm `tests/types/`<br>- [ ] Bổ sung tài liệu hướng dẫn trong `docs/` và `examples/README.md` |
| **`fastcalc.js`** | - [ ] Xóa `debug.log`, `.test-dist/`, `.audit-bundles/`, `test-results/`, `examples/.output/` và cập nhật `.gitignore`<br>- [ ] Bổ sung `llms.txt` ở gốc<br>- [ ] Chuẩn hóa tên script trong `package.json` (`verify:pkg`, `size`, `test:types`)<br>- [ ] Đồng bộ linter với nhóm (ESLint hoặc giữ Biome làm chuẩn chung cho cả 4)<br>- [ ] Chuẩn hóa `docs/` theo cấu trúc 8 bài + `reference/`<br>- [ ] Cân nhắc đổi `src/renderers/` → `src/drivers/` |
| **`fastgraph.js`** | - [ ] Bổ sung `CHANGELOG.md` ở gốc<br>- [ ] Đồng bộ package manager & linter theo chuẩn chung<br>- [ ] Chuẩn hóa tên các bài `docs/06-*`, `docs/08-*` khớp hoàn toàn với `faststat.js`<br>- [ ] Bổ sung `examples/README.md` và `check:cycles` |
| **`faststat.js`** | - [ ] Xóa 2 thư mục rỗng `design/` và `reviews/`<br>- [ ] Chặn `test-results/` và `examples/node_modules/` trong `.gitignore`<br>- [ ] Đổi tên `manuals/` → `docs/`<br>- [ ] Đổi tên `api/api_*` → `api/api-*` và `plans/plan_*` → `plans/plan-*`<br>- [ ] Bổ sung `.github/workflows/release.yml` và `CHANGELOG.md`<br>- [ ] Đồng bộ tên script `test` (thay/alias cho `test:unit`) |

---

## 6. Rủi ro & Lưu ý Triển khai

1. **Rủi ro hỏng đường dẫn import nội bộ/ví dụ:** Khi đổi `manuals/` → `docs/` (ở `faststat.js`) hoặc `src/renderers/` → `src/drivers/` (ở `fastcalc.js`), cần tìm và thay thế toàn bộ tham chiếu trong `README.md`, `package.json`, `tsconfig.json`, `vitest.config.ts`, `examples/` và `tests/`.
2. **Rủi ro phức tạp hóa `fastgeo.js`:** `fastgeo.js` hiện đang chạy 0 devDependencies rất gọn nhẹ. Nếu giữ nguyên pure JS, chỉ nên bổ sung cấu trúc thư mục (`errors/`, `internal/`, `docs/`, `tests/unit/`, `.gitignore`, `README.md`, `LICENSE`) và CI chạy `node --test`, chưa cần ép chuyển sang `tsup`/TypeScript nếu chưa có nhu cầu biên dịch.
3. **Thống nhất công cụ trước khi code:** Cần chốt dứt điểm 2 lựa chọn **Package Manager (`pnpm` vs `npm`)** và **Linter (`Biome` vs `ESLint`)** ngay trước Giai đoạn 2 để tránh phải cấu hình lại CI hai lần.
