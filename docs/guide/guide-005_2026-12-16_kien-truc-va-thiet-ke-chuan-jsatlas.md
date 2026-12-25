# Kiến trúc & Thiết kế Chuẩn Toàn diện cho `JSAtlas` (`guide-005`)

- **Ngày:** 2026-12-16
- **Phạm vi:** `js-compute-packages/JSAtlas/` (kiến trúc mã nguồn, hợp đồng dữ liệu, cơ chế sinh ví dụ MWE, giao diện UI/UX và quy trình kiểm định)
- **Tiền nhiệm (Trước đó):** [guide-003](guide-003_2026-12-12_thiet-ke-chuan-cac-goi-js-compute-va-jsatlas.md) · [rev-023](../reviews/rev-023_2026-12-16_danh-gia-cau-truc-va-hien-thi-jsatlas.md)
- **Kế nhiệm (Tiếp theo):** [plan-035](../plans/plan-035_2026-12-16_nang-cap-toan-dien-jsatlas-theo-guide-005-va-rev-023.md) · [guide-006](guide-006_2026-12-16_cac-phuong-an-phan-nhom-api-public-jsatlas.md) · [plan-036](../plans/plan-036_2026-12-16_tai-cau-truc-phan-nhom-api-public-jsatlas-phuong-an-c.md) · [plan-037](../plans/plan-037_2026-12-16_bo-sung-muc-examples-da-goc-nhin-cho-jsatlas.md)

> [!NOTE]
> Từ `plan-036` (2026-12-16), phân nhóm API `public` của `JSAtlas` chuyển từ hệ 7 trụ cột / 17 tiểu nhóm cũ sang **Kiến trúc 3 Khối (`Compute theo Đối tượng` / `Graphics & Output` / `SDK & Types`)** theo Phương án C của [guide-006](guide-006_2026-12-16_cac-phuong-an-phan-nhom-api-public-jsatlas.md).

> Tài liệu này định nghĩa **chuẩn thiết kế chính thức** cho `JSAtlas` (cổng `3000`) — biến `JSAtlas` từ một "từ điển tra cứu API" thành **Studio Kiểm soát Năng lực, Trình diễn Đồ họa & Kiểm chứng Sandbox** cho toàn bộ **12 gói `js-compute-packages`**.

---

## 1. Sứ mệnh & 3 Đối tượng Phục vụ

1. **Người dùng cuối / Tác giả nội dung:** Nhìn vào từng gói là biết ngay gói **đã tính toán & vẽ được những dạng bài nào**, **giới hạn hiện tại là gì**, **chưa hỗ trợ gì**, và chạy thử trực tiếp ví dụ với mô tả *Đầu vào → Đầu ra mong đợi*.
2. **Thư viện tiêu thụ (`slidekit-studio`, `remotion-studio`, `mdx-book-studio`, `fastdocs`):** Với **từng API**, nhìn thấy ngay **Hợp đồng Dữ liệu Đầu ra (`OutputContract`)** — kiểu trả về, cấu trúc từng trường dữ liệu (field/type), mẫu JSON đầu ra thực tế và gợi ý adapter/component nhận dữ liệu đó làm đầu vào (`UnifiedSceneView`, `adapt*ToProps`, `FastTableView`), kèm kiểm chứng `SceneIR`, `SVG`, `Canvas`, `TableData` và `12 ThemeId`.
3. **Chủ dự án / Đội phát triển:** Kiểm soát sức khỏe toàn hệ sinh thái 12 gói qua Dashboard Ma trận (tách rạch ròi hàm tính toán thật vs `type`/`internal`, tỷ lệ ví dụ vẽ hình, tỷ lệ MWE viết tay vs tự sinh, trạng thái `verify:structure` & `verify:examples`).

---

## 2. Cấu trúc Thư mục & Mô-đun Chuẩn (`JSAtlas/`)

```text
js-compute-packages/JSAtlas/
├── index.html
├── package.json                      # vite --port=3000 --host=0.0.0.0
├── tsconfig.json
├── vite.config.ts                    # Alias 8 subpath cho đủ 12 gói fast*
├── scripts/
│   ├── sync-js-libraries.mjs         # Quét .d.ts -> sinh src/data/libraries/<pkg>.ts (12 gói)
│   ├── mwe-generator.mjs             # Sinh fallback đa dạng (ưu tiên renderSvg + caption)
│   ├── verify-examples.mjs           # Kiểm định 100% MWE & scenarios trên Node thật
│   ├── capabilities/                 # Metadata năng lực, giới hạn, khoảng trống của 12 gói
│   │   └── <pkg>.mjs                 # { supported, constraints, gaps, roadmap }
│   ├── library-examples/             # Kho ví dụ ứng dụng đa góc nhìn theo yêu cầu cho từng gói
│   │   └── <pkg>.mjs                 # JsLibraryExample[] (full, with-lib, without-lib, render-browser)
│   └── mwe-registry/                 # Đúng 12 tệp <pkg>.mjs (0 tệp thừa kiểu faststat.ts)
└── src/
    ├── main.tsx & App.tsx            # Điều phối 4 màn hình: Ecosystem / Library / Examples / ApiDetail
    ├── types/atlas.ts                # Hợp đồng dữ liệu nâng cấp (Scenario, Example, Capability, Stats)
    ├── hooks/
    │   ├── useLibraryExplorer.ts     # Hash routing (#/<pkg>[/examples[/<id>]|/<item>]), chế độ Public/Dev, filter
    │   └── useTheme.ts               # Light/Dark app theme
    ├── data/libraries/               # Tự sinh bởi sync:libraries (đúng 12 tệp + index.ts)
    ├── runtime/
    │   ├── sandboxWorker.ts          # Web Worker hỗ trợ cả renderSvg, CanvasDriver, SceneIR & JS thuần
    │   └── workerRunner.ts
    └── components/
        ├── layout/TopBar.tsx         # Breadcrumb + nút chuyển Public/Dev + Ecosystem Home
        ├── sidebar/
        │   ├── LibrarySwitcher.tsx   # Nhóm 3 cụm: Toán học (4), Vật lý (4), Hóa học (4)
        │   └── Sidebar.tsx           # Mục Examples + Filter (All/SVG/Table/Compute), badge loại, 0 "fast*.js"
        ├── ecosystem/
        │   └── EcosystemDashboard.tsx# Bảng Ma trận 12 gói (Năng lực, SVG, MWE, Gaps)
        ├── overview/
        │   └── LibraryOverview.tsx   # Chỉ số thực chất + Capabilities & Gaps + Lối tắt Examples + Visual Featured
        ├── examples/
        │   └── LibraryExamplesView.tsx # Trình diễn Examples: 4 góc nhìn code + So sánh + Live Preview
        ├── detail/
        │   └── ApiDetail.tsx         # Split-view 2 cột, Expected Output, Multi-Scenario Tabs
        └── ui/
            ├── JsCodeBlock.tsx       # Highlight + dòng số + copy
            └── JsLiveRunner.tsx      # Theme switcher 12 ThemeId, Zoom/Fullscreen SVG, Download SVG/PNG, Ctrl+Enter, CanvasDriver thật, tab SceneIR
```

---

## 3. Hợp đồng Dữ liệu Nâng cấp (`src/types/atlas.ts`)

1. **Hợp đồng Đầu ra Dữ liệu cho từng API (`JsOutputContract`) — BẮT BUỘC cho mọi API:**
   ```ts
   export type OutputDataKind =
     | 'scene-ir'
     | 'table'
     | 'math-value'
     | 'entity'
     | 'metrics'
     | 'svg'
     | 'canvas'
     | 'theme'
     | 'error'
     | 'boolean'
     | 'json'
     | 'void';

   export interface JsOutputField {
     name: string;
     type: string;
     optional?: boolean;
     description?: string;
   }

   export interface JsOutputContract {
     kind: OutputDataKind;
     typeName: string;           // Kiểu TypeScript trả về (vd: "SceneIR", "VariationTableModel")
     fields: JsOutputField[];    // Cấu trúc trường dữ liệu đầu ra trích từ .d.ts / runtime
     consumerHint: string;       // Gợi ý component/adapter tiêu thụ ở js-interface (vd: UnifiedSceneView, adapt*ToProps)
     sampleJson?: string;        // Mẫu JSON đầu ra thực tế (rút gọn, có nút Copy)
   }
   ```
   - `JsApiItem` bắt buộc gắn thêm trường `outputContract: JsOutputContract` để mọi thư viện khác biết chính xác đầu ra của API gồm những trường gì, kiểu gì, dùng làm đầu vào cho thành phần nào.

2. **Hỗ trợ nhiều kịch bản ví dụ cho 1 API (`JsExampleScenario`):**
   ```ts
   export type ExampleScenarioKind = 'compute' | 'visual' | 'table' | 'edge';

   export interface JsExampleScenario {
     id: string;
     label: string;              // VD: "Tính toán cơ bản", "Vẽ hình SceneIR/SVG", "Trường hợp biên"
     kind: ExampleScenarioKind;
     code: string;
     expectedOutput: string;     // Bắt buộc mô tả rõ: Đầu vào -> Đầu ra mong đợi
   }
   ```
   - `JsApiItem` giữ `exampleCode` + `exampleCaption` (tương thích ngược) và bổ sung `scenarios?: JsExampleScenario[]` + `outputCapabilities?: ('svg' | 'canvas' | 'table' | 'metrics' | 'scene-ir')[]`.
2. **Hợp đồng Bản đồ Năng lực & Khoảng trống (`JsCapabilitySpec`):**
   ```ts
   export interface JsCapabilityTopic {
     id: string;
     title: string;              // VD: "Khảo sát hàm số & Cực trị"
     summary: string;
     apiIds: string[];           // Liên kết thẳng tới các API trong gói
     outputs: ('number' | 'table' | 'svg' | 'scene-ir')[];
   }

   export interface JsLibraryCapabilities {
     supported: JsCapabilityTopic[];
     constraints: string[];      // Giới hạn kỹ thuật hiện tại
     gaps: string[];             // Phần chưa hỗ trợ
     roadmap: string[];          // Hướng phát triển tiếp theo
   }
   ```
3. **Thống kê Thực chất (`JsLibraryStats`):**
   - Tách 4 chỉ số độc lập thay vì gộp chung vào `itemCount`: `computeCount` (Trụ cột `3a`/`3b`/`3c`), `sceneBuilderCount` (Trụ cột `5a`/`5b`), `typeCount` (Trụ cột `7`), `internalCount` (`Internal`), kèm `visualExampleCount` (số ví dụ có `renderSvg`/`SceneIR`) và `handwrittenMweCount`.

4. **Hợp đồng Ví dụ Ứng dụng Theo Thư viện (`JsLibraryExample`):**
   ```ts
   export type LibraryExampleCodeTab =
     | 'full'
     | 'with-lib'
     | 'without-lib'
     | 'render-browser';

   export interface JsLibraryExampleSections {
     importsLib: string;         // Khối import từ các gói fast*
     computeWithLib: string;     // Code tính toán sử dụng API của thư viện
     computeWithoutLib: string;  // Code tính toán bằng JS thuần (không dùng thư viện)
     renderBrowser: string;      // Code dựng SceneIR & vẽ lên trình duyệt (SVG/Canvas/Table)
     fullCode?: string;          // Tùy chọn: ghi đè toàn bộ code; nếu bỏ trống sẽ tự ghép chuẩn
   }

   export interface JsLibraryExample {
     id: string;
     title: string;
     summary: string;
     expectedOutput: string;     // Đầu vào -> Đầu ra mong đợi
     tags?: string[];
     relatedApiIds?: string[];
     sections: JsLibraryExampleSections;
   }
   ```
   - `JsLibrary` bổ sung trường tùy chọn `examples?: JsLibraryExample[]`.

---

## 4. Chuẩn Hóa Cơ chế Tạo Ví dụ & Kiểm định (`mwe-registry` + `mwe-generator`)

1. **Bắt buộc mô tả đầu ra (`expectedOutput` / `exampleCaption`):** 100% ví dụ phải có dòng mô tả ngắn gọn *"Đầu vào → Đầu ra mong đợi"*. Không để trống `captions = 0`.
2. **Ưu tiên ví dụ vẽ hình (`renderSvg` / `buildScene`):**
   - Mọi API dựng hình (`build*Scene`, `createSceneBuilder`, `buildScene`) và các API tính toán trọng tâm ở nhóm Toán (`fastcalc`, `faststats`, `fastgraph`) & 4 gói Vật lý (`fastmechanicdynamics`, `fastthermodynamics`, `fastelectromagnetics`, `fastnuclearquantum`) phải có kịch bản vẽ hình `SceneIR` + `renderSvg(scene)`.
3. **Đa dạng hóa kịch bản (`scenarios`):**
   - Các hàm giải thuật/đồ họa chính có ít nhất 2 kịch bản (VD: *Tính số liệu/Bảng* + *Minh họa SVG/SceneIR*), giúp người dùng thấy đủ cả năng lực tính toán lẫn khả năng trực quan hóa.
4. **Hỗ trợ đổi `ThemeId` động trong Sandbox:**
   - Sandbox truyền biến toàn cục `__atlasTheme` (mặc định `'sgk-vietnam'`) hoặc cho phép `JsLiveRunner` thay thế theme trong code ví dụ khi người dùng đổi theme trên thanh công cụ.

---

## 5. Quy chuẩn UI/UX Cho Trải nghiệm Chuyên nghiệp

1. **Hash Routing (`#/...`):**
   - `#/` hoặc `#/ecosystem`: Trang chủ Ma trận 12 Gói.
   - `#/<pkg>`: Trang Tổng quan Năng lực của gói (`LibraryOverview`).
   - `#/<pkg>/<apiId>`: Trang Chi tiết & Sandbox của API (`ApiDetail`).
   - Reload (`F5`) hoặc chia sẻ URL giữ nguyên đúng vị trí đang xem.
2. **Chế độ hiển thị 2 tầng (`Public API` mặc định vs `Dev / Quản trị`):**
   - Mặc định ở `Public API`: ẩn mục `Internal` và thu gọn Trụ cột 7 (`Types`), giúp người dùng cuối tập trung ngay vào hàm tính toán & vẽ hình.
   - Bật `Dev / Quản trị`: hiện đầy đủ `7 Trụ cột`, `Internal`, nguồn MWE (`Registry` vs `Auto`), và chỉ số `verify:structure`.
3. **Split-View 2 cột ở `ApiDetail` (`>= 1280px`):**
   - Cột trái: Header + Mô tả Đầu vào/Tham số + **Khối "Dữ liệu Đầu ra & Hợp đồng Tích hợp (`OutputContract`)"** (hiển thị `outputKind`, tên kiểu TS, bảng cấu trúc các trường dữ liệu đầu ra, `consumerHint` trỏ tới `@webdocs/scene-renderer`/`@webdocs/domain-visuals`, nút Copy Type/Sample JSON) + Kịch bản ví dụ + Code Editor (có nút Reset, Copy, phím tắt `Ctrl+Enter`).
   - Cột phải: `JsLiveRunner` bám dính (sticky) hiển thị ngay kết quả **SVG / Canvas / Bảng / Chỉ số / SceneIR JSON / Data JSON** kèm thanh công cụ: **Chọn 12 `ThemeId`**, **Phóng to Toàn màn hình**, **Tải `.svg` / `.png`**, **Copy JSON**.
4. **CanvasDriver thật (không rasterize SVG):**
   - Khi chạy kịch bản có `scene` (`SceneIR`), Sandbox có thể chạy trực tiếp hoặc cho phép `JsLiveRunner` gọi `renderCanvas(scene, ctx)` lên `<canvas>` thật của trình duyệt.

---

## 6. Thiết kế Mục `Examples` Đa Góc nhìn Theo Yêu cầu Cho Từng Thư viện

Khác với MWE 1-1 gắn trên từng API đơn lẻ ở `ApiDetail`, mỗi thư viện có thêm một mục **`Examples` (Ví dụ ứng dụng)** riêng để trình diễn các bài toán tổng hợp theo yêu cầu từ chủ dự án.

### 6.1. Điều hướng & Bố cục UI
- **Hash Routing:**
  - `#/<pkg>/examples`: Mở màn hình `LibraryExamplesView` cho thư viện `<pkg>` (tự động chọn ví dụ đầu tiên nếu có, hoặc hiển thị trạng thái trống sẵn sàng nhận bài toán mới).
  - `#/<pkg>/examples/<exampleId>`: Trỏ thẳng tới một ví dụ cụ thể (hỗ trợ `F5` và chia sẻ liên kết).
- **Sidebar & LibraryOverview:**
  - Trên `Sidebar`: Đặt mục **`Examples (Ví dụ ứng dụng)`** nổi bật ngay phía trên 3 khối API (`Compute` / `Graphics` / `SDK`), kèm badge số lượng ví dụ hiện có của thư viện.
  - Trên `LibraryOverview`: Hiển thị thẻ/nút truy cập nhanh sang `#/<pkg>/examples`.
  - Trên `TopBar`: Breadcrumb hỗ trợ đầy đủ `12 gói / <Thư viện> / Examples [/ <Tiêu đề ví dụ>]`.

### 6.2. Cơ chế 4 Góc nhìn Code & So sánh Song song (`LibraryExamplesView`)
Mỗi `JsLibraryExample` sử dụng cơ chế **Single Source of Truth** (`sections`: `importsLib`, `computeWithLib`, `computeWithoutLib`, `renderBrowser`, `fullCode?`) để hiển thị đồng bộ **4 góc nhìn**:

1. **`Toàn bộ code` (`full`):** Ghép chuẩn từ `importsLib` + `computeWithLib` + `renderBrowser` (hoặc dùng `fullCode` nếu khai báo tường minh), giúp sao chép hoặc chạy trọn vẹn cả tính toán lẫn vẽ hình.
2. **`Tính toán (Dùng thư viện)` (`with-lib`):** Chỉ hiển thị phần import & tính toán bằng các hàm `fast*` — thể hiện độ gọn, tính bất biến và chuẩn dữ liệu của thư viện.
3. **`Tính toán (Không dùng thư viện)` (`without-lib`):** Hiển thị code **JavaScript thuần** tự cài đặt thuật toán/công thức tương đương (0 `import`), giúp đối chiếu trực tiếp chi phí tự viết tay so với dùng thư viện.
4. **`Vẽ lên trình duyệt` (`render-browser`):** Chỉ hiển thị phần code chuyển kết quả tính toán thành `SceneIR` và kết xuất ra trình duyệt (`renderSvg`, `CanvasDriver`, bảng dữ liệu).

- **Chế độ So sánh Song song (`Compare: Dùng thư viện vs Không dùng thư viện`):** Bật/tắt chế độ chia đôi khung code giữa `with-lib` và `without-lib`, kèm bộ đếm số dòng code (`LOC`) và kiểm chứng kết quả đầu ra tương đương.

### 6.3. Thực thi Trực tiếp trên Trình duyệt (`JsLiveRunner` + `sandboxWorker.ts`)
- **Chạy được cả JS thuần:** `sandboxWorker.ts` chạy trơn tru cả đoạn code không có `import` (tab `without-lib`) để đối chiếu kết quả JSON/Metrics ngay trong trình duyệt.
- **Giữ ngữ cảnh vẽ khi xem tab `render-browser`:** Khi người dùng xem tab `render-browser` hoặc `full`, `JsLiveRunner` thực thi mã nguồn đầy đủ (`fullCode`) để hiển thị bản vẽ SVG/Canvas/SceneIR hoàn chỉnh ở cột phải, đồng thời hỗ trợ đổi `12 ThemeId`, Zoom/Fullscreen và tải `.svg` / `.png`.
- **Kiểm định tự động:** `scripts/verify-examples.mjs` kiểm định trên Node thật cả `fullCode`, `computeWithLib` và `computeWithoutLib` cho toàn bộ ví dụ trong `scripts/library-examples/<pkg>.mjs` (yêu cầu `0 failed`).
