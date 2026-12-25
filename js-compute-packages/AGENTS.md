# AGENTS.md — Quy chuẩn Phát triển Workspace JS-Compute Packages

Tài liệu này ghi nhận các quy tắc bắt buộc dành cho AI Assistant và lập trình viên khi làm việc trong workspace `JS-Compute Packages` (bổ sung và đồng hành cùng `PACKAGE-STRUCTURE-RULES.md`).

---

## 1. Quy tắc đặt tên tệp trong `docs/` (và các thư mục con)

Tất cả các tệp tài liệu được tạo mới trong thư mục `docs/` và các thư mục con của `docs/` (ví dụ: `docs/plans/`, `docs/design/`, `docs/design/app-interface/`, `docs/reviews/`, ...) phải tuân thủ quy tắc đặt tên theo cấu trúc:

```text
<tiền-tố>-<stt>_<YYYY-MM-DD>_<nội-dung-kebab-case>.md
```

- **Tiền tố (`<tiền-tố>`):** Phân loại tài liệu, ví dụ:
  - `plan` — Kế hoạch triển khai (đặt trong `docs/plans/`).
  - `rev` — Báo cáo, đánh giá, rà soát, so sánh, kiểm toán (đặt trong `docs/reviews/`).
  - `design` — Thiết kế kiến trúc, đánh giá khả thi, đặc tả giao diện/hệ thống (đặt trong `docs/design/`).
  - `api` — Đặc tả API.
- **Vị trí lưu theo loại tài liệu (BẮT BUỘC cho mọi dự án & workspace):**
  - Mọi **báo cáo, rà soát, đánh giá, so sánh, kiểm toán** (`rev-*`) **BẮT BUỘC** phải lưu thành tệp `.md` vào thư mục `docs/reviews/` (không chỉ trả lời miệng nếu là tài liệu đánh giá/rà soát). Riêng báo cáo thực tế triển khai sau mỗi đợt (Wave) của các thư viện `*-ver-2` **BẮT BUỘC** lưu vào thư mục `docs/reviews/ver2/` theo chuẩn tên `rev-<stt>_<YYYY-MM-DD>_wave-<N>-<noi-dung>.md`.
  - Mọi **lập kế hoạch triển khai, đề xuất thực thi** (`plan-*`) **BẮT BUỘC** phải lưu thành tệp `.md` vào thư mục `docs/plans/`.
  - Mọi **tài liệu thiết kế, đặc tả kiến trúc/giao diện** (`design-*`) **BẮT BUỘC** phải lưu thành tệp `.md` vào thư mục `docs/design/`.
- **Số thứ tự (`<stt>`):** 3 chữ số tăng dần (`001`, `002`, ...).
- **Ngày (`<YYYY-MM-DD>`):** Ngày tạo tệp theo chuẩn ISO.
- **Nội dung (`<nội-dung-kebab-case>`):** Mô tả ngắn gọn bằng chữ thường, nối bằng dấu gạch ngang (`kebab-case`, không dùng `snake_case`, không có khoảng trắng hay dấu tiếng Việt).
  - *Ví dụ:* `design-001_2026-12-05_app-interface-feasibility.md`, `plan-001_2026-11-29_from-rev-001_ke-hoach-chuan-hoa-cau-truc.md`.

*(Lưu ý: Với 9 tệp tài liệu người dùng chuẩn bên trong `<project>/docs/` như `01-getting-started.md` .. `08-performance-security-ssr.md` và `README.md`, giữ nguyên theo quy định của `PACKAGE-STRUCTURE-RULES.md` để tương thích `docs-portal/`.)*

---

## 2. Đồng nhất và chuẩn hóa cấu trúc thư mục & cú pháp các lệnh trong các gói

Khi phát triển, mở rộng hoặc tái cấu trúc các gói trong workspace (`fastgeo.js`, `fastcalc.js`, `fastgraph.js`, `faststat.js`, và các gói mới):

1. **Đồng nhất cấu trúc thư mục:**
   - Tuân thủ nghiêm ngặt cấu trúc chuẩn giữa các gói theo `PACKAGE-STRUCTURE-RULES.md` (cấu trúc `src/`, `exports` trong `package.json`, `docs/`, `examples/`, `tests/`, `verify:pkg`, v.v.).
   - Giữ kiến trúc phân tách rõ ràng giữa lõi tính toán thuần (`core`), cấu trúc trung gian/đồ họa (`ir` / `graphics`), hệ thống lỗi (`errors`), giao diện chuẩn (`themes`), và các driver đầu ra (`svg`, `canvas` — không sinh mã TikZ/LaTeX codegen).
   - Không đưa các phụ thuộc chỉ chạy trên Node.js (`node:*`, `fs`, `path`) vào `src/` để đảm bảo 100% các gói đều zero-dependency và chạy được trực tiếp trên trình duyệt lẫn Node/SSR.

2. **Đồng nhất cú pháp và quy ước API/lệnh giữa các gói:**
   - Thống nhất quy ước đặt tên hàm/class/options, chữ ký tham số, kiểu trả về, và cấu trúc `exports` subpath (ví dụ: `.`, `./errors`, `./svg`, `./canvas`, `./themes`, ...) giữa các gói.
   - Đảm bảo tính nhất quán về cách khởi tạo, cấu hình theme, xử lý lỗi chuẩn hóa (`./errors`), và gọi driver render (`svg` / `canvas`) để dễ dàng tích hợp vào các công cụ dùng chung (như `docs-portal/` hoặc app interface kiểu Atlas).
   - Luôn kiểm tra cấu trúc và build/test toàn workspace bằng `npm run verify:all` (hoặc `node verify-structure.mjs`) sau khi thay đổi.

---

## 3. Quy chuẩn Kiến trúc & Mô hình Lập trình Bắt buộc (`Pure Functional + Thin Context Store`)

Mọi thư viện hiện có (khi tái cấu trúc) và mọi thư viện mới được tạo trong workspace **BẮT BUỘC** tuân thủ mô hình kiến trúc thống nhất **Lựa chọn 1: Pure Functional + Thin Context Store** (chi tiết phân tích tại `docs/reviews/rev-020_2026-12-05_de-xuat-cac-lua-chon-thong-nhat-kien-truc-4-goi.md`):

1. **Nguyên tắc cốt lõi:**
    - **Pure Functional & Immutable-first:** Mọi hàm tạo, biến đổi, tính toán và dựng SVG đều là pure function ở top-level, tree-shakable 100%, không phụ thuộc state ẩn toàn cục, trả về dữ liệu bất biến (`Object.freeze`). Canvas renderer là ngoại lệ side-effect có chủ đích duy nhất: chỉ vẽ lên target/context được truyền vào, không đọc/ghi state toàn cục và trả `CanvasRenderSummary` bất biến.
   - **Thin Context Store (`*Context`):** `createContext(options?)` chỉ đóng vai trò **kho lưu trữ theo `id` và quản lý scope**, với đúng bộ phương thức chuẩn: `set` / `register`, `get(id)`, `has(id)`, `delete(id)`, `clear()`, `list()`, `clone()`. **Không** đặt logic dựng đối tượng hay giải thuật tính toán lên method của `Context`.

2. **Quy chuẩn cú pháp 6 tầng API:**
   - **Cấu hình & Ngữ cảnh:** `VERSION`, `VERSION_DATE`, `requireVersion(min)`, `configureGlobal(opts)`, `getGlobalSetup()`, `createContext(opts?)`, `defaultContext`.
   - **Khởi tạo & Biến đổi:** Mọi thực thể đều tạo qua factory thuần `create<Entity>(...)` (nhận chuẩn `id` khi định danh); biến đổi bất biến qua `transform*`, `filter*`, `sort*`, `derive*`.
   - **Tính toán & Vị từ:** Dùng `compute*`, `solve*`, `analyze*`, `eval*` cho giải thuật/tính toán; chỉ dùng `get*` để đọc thuộc tính có sẵn; dùng `is*` cho hàm trả về `boolean`.
   - **Giao diện & Theme (`./themes`):** Đủ 3 nhóm chuẩn: `THEMES`, `THEME_IDS`, `getTheme` · `defineTheme`, `resolveTheme`, `withTheme` · `relativeLuminance`, `contrastRatio`, `resolveContrastSafeColor`, `toThemeCssVars`.
    - **Render Pipeline (`./svg`, `./canvas`):** Tuân thủ hợp đồng chuẩn tắc tại [`design-003`](docs/design/api/design-003_2026-12-21_sceneir-svg-canvas-contract.md): `buildScene(...) → SceneIR` rồi `renderSvg(scene, options?)` / `renderCanvas(scene, target, options?)`; class façade là `SvgDriver.renderToString()` và `CanvasDriver.render()`. Không duy trì biến thể signature hoặc method theo package.
   - **Lỗi chuẩn hóa (`./errors`):** Export `Fast<Pkg>Error`, `FAST<PKG>_ERROR_CODES`, và `isFast<Pkg>Error(value)`.

3. **Quy chuẩn Phân loại Tài liệu & `JSAtlas` (7 Trụ cột):**
   - **Trụ cột 1 (`1. Cấu hình, Phiên bản & Ngữ cảnh`):** Chỉ liệt kê các **export top-level** (`VERSION`, `VERSION_DATE`, `requireVersion`, `configureGlobal`, `getGlobalSetup`, `createContext`, `defaultContext`, `*Context`, `DEFAULT_META`, `EPSILON`, ...). Không tách các phương thức instance `ctx.*` thành từng mục riêng lẻ trên sidebar (chúng thuộc tài liệu của lớp `Fast*Context`).
   - **Trụ cột 2 (`2. Khởi tạo & Biến đổi Dữ liệu`):** Chỉ chứa **pure functions** (không chứa `ctx.*`):
     - `2a`: Khởi tạo thực thể/dữ liệu lõi (`create*`).
     - `2b`: Dựng hình đặc biệt, hàm dẫn xuất & phân phối xác suất (`create*`, `realizeTriangle`, `addBranch`, `fromPruferCode`, `graphFromPoints`).
     - `2c`: Biến đổi, lọc & cập nhật bất biến (`transform*`, `translate`, `rotate`, `reflect`, `pointReflection`, `homothety`, `invert`, `glideReflect`, `filter*`, `sort*`, `slice*`, `map*`, `merge*`, `setMeta`/`getMeta`).
   - **Trụ cột 3 (`3. Tính toán, Giải thuật & Kiểm tra`):**
     - `3a` (Chỉ số & Đo lường): `computeDistance`, `computeAngle`, `computeArea`, `getValue`, `evalExpr`, các chỉ số thống kê `stat*` (`faststat.js` dùng prefix `stat*` làm chuẩn domain thống kê).
     - `3b` (Giải thuật & Suy diễn): `solve*`, `analyze*`, `integrate`, `dijkstra`, `floydWarshall`, `colorGraph`, hàm hồi quy/kiểm định/xác suất `stat*`.
     - `3c` (Vị từ & Kiểm tra): `is*`, `check*`, `verifyResultGraph`, và các hàm khẳng định hình học `assert*` (`fastgeo.js` trả về `AssertResult`).

---

## 4. Quy tắc Bắt buộc về Tiền tố Lệnh (API Naming Prefix Rules)

Mọi thư viện hiện có (khi phát triển mới hoặc tái cấu trúc) và mọi dự án mới trong workspace (`fastgeo.js`, `fastcalc.js`, `fastgraph.js`, `faststat.js`, `JSAtlas`, v.v.) **BẮT BUỘC** tuân thủ bảng quy ước tiền tố dưới đây. **Không** tạo hàm public sai tiền tố hoặc tách hàm dư thừa theo từng loại hình/biểu đồ.

| Tiền tố | Mục đích & Nhóm sử dụng | Quy tắc & Ví dụ chuẩn | Điều CẤM / Lưu ý |
| :--- | :--- | :--- | :--- |
| **`create*`** | Khởi tạo **thực thể, dữ liệu lõi, workspace/context, hoặc cấu trúc dữ liệu** | Trả về đối tượng/dataset bất biến ở Trụ cột `1` hoặc `2a`/`2b`.<br>VD: `createContext`, `createPoint`, `createGraph`, `createRaw`, `createGrouped`, `createFigure`, `createProjector3D`. | **Không** dùng `build*` hay `make*` để tạo thực thể dữ liệu lõi. |
| **`define*`** | Khai báo **cấu hình/mẫu mở rộng có tính tái sử dụng** (đặc biệt Theme/Schema/Preset) | Dùng cho đăng ký hoặc mở rộng định nghĩa chuẩn.<br>VD: `defineTheme`. | **Không** dùng `define*` cho dữ liệu tính toán hoặc SceneIR. |
| **`configure*` / `require*`** | Thiết lập **cấu hình toàn cục & kiểm tra phiên bản** | Dùng ở Trụ cột `1`.<br>VD: `configureGlobal`, `requireVersion`. | Không trộn với `set*` trên thực thể. |
| **`get*` / `read*`** | Đọc **thuộc tính/cấu hình có sẵn** với chi phí O(1) hoặc tra cứu trực tiếp | Chỉ đọc giá trị sẵn có hoặc cache, không chạy giải thuật nặng.<br>VD: `getGlobalSetup`, `getTheme`, `getMeta`, `getValue`, `readProp`, `statGetMetrics`. | **Không** dùng `get*` cho các phép tính giải thuật (hãy dùng `compute*`/`solve*`/`analyze*`). |
| **`compute*` / `solve*` / `analyze*` / `eval*`** | **Tính toán số học, giải thuật, phân tích cấu trúc** | • `compute*`: tính chỉ số/đại lượng (`computeDistance`, `computeArea`, `computeConvexHull`, `computeGraphAlgebra`).<br>• `solve*`: giải phương trình/bài toán tối ưu/quy hoạch (`solveEuler`, `solveHamilton`, `solveGridTiling`).<br>• `analyze*`: phân tích tổng hợp (`analyzeGraph`, `analyzeExtremal`, `analyzeTournament`).<br>• `eval*`: định giá biểu thức/hàm (`evalExpr`, `evalMathExpr`).<br>*(Ngoại lệ domain: `faststat` dùng `stat*` cho chỉ số & suy diễn thống kê.)* | **Không** đặt tên kiểu `getDistance` hay `exportArea`. |
| **`is*` / `check*` / `assert*` / `verify*`** | **Vị từ boolean & kiểm tra điều kiện** | • `is*`: trả về `boolean` thuần (`isFastGeoError`, `isPrime`, `isConnected`).<br>• `check*` / `verify*`: kiểm tra tính hợp lệ/dãy/kết quả (`checkDegreeSequence`, `verifyResultGraph`).<br>• `assert*`: kiểm định hình học trả về kết quả chi tiết (`AssertResult`). | Không dùng `validate*` lẫn lộn nếu `is*`/`check*` đã bao phủ. |
| **`transform*` / `derive*` / `filter*` / `sort*` / `merge*`** | **Biến đổi bất biến** dữ liệu/đối tượng hiện có (Trụ cột `2c`) | Luôn trả về bản sao mới bất biến (`Object.freeze`), không mutate đầu vào.<br>VD: `transformGraph`, `translate`, `rotate`, `reflect`, `filter*`, `derive*`. | Không đặt tiền tố `update*` hoặc `mutate*` ở public API. |
| **`build*`** | Dựng **cấu trúc trung gian (IR), Scene đồ họa, mô hình bảng/đề thi** trước khi render (Trụ cột `5a`, `5c`) | • `buildScene(target, opts)` là điểm vào chuẩn duy nhất cho SceneIR (`5a`).<br>• `build*Scene(...)` cho builder chuyên biệt nếu cần.<br>• `buildLegend`, `buildVariationModel`, `buildPiecewiseTable`, `buildTrueFalseItems` cho mô hình bảng/đề (`5c`). | **Không** dùng `build*` để tạo thực thể dữ liệu gốc (`create*`) và **không** trả về chuỗi SVG/HTML trực tiếp (`render*`). |
| **`render*`** | Kết xuất **đầu ra hiển thị cuối cùng** (SVG string, Canvas 2D draw, HTML/Markdown bảng) (Trụ cột `5b`, `5c`) | • `renderSvg(sceneOrTarget, opts)` và `renderCanvas(ctx2d, sceneOrTarget, opts)` là bộ đôi render đồ họa chuẩn (`5b`).<br>• `renderLegend`, `renderDegreeTable`, `renderMatrix`, `renderTraceTable`, `renderProofBox` cho bảng biểu (`5c`). | **Cấm** đẻ hàm render/draw riêng cho từng loại hình hoặc từng loại biểu đồ (như `renderGraphSvg`, `drawHullCanvas`, `renderGridSvg`…). |
| **`format*` / `explain*` / `to*`** | Định dạng **chuỗi hiển thị, lời giải từng bước, chuyển đổi đơn vị/biểu diễn** | • `format*`: xuất chuỗi LaTeX/văn bản định dạng (`formatProp`, `formatShortAnswer`, `formatSymbolicSteps`).<br>• `explain*`: sinh lời giải thích (`explainEuler`).<br>• `to*`: chuyển đổi biểu diễn (`toTexMath`, `toThemeCssVars`, `toPt`, `toCssPixels`). | **Không** dùng `export*` cho chuỗi lời giải/LaTeX (VD: phải dùng `formatSymbolicSteps`, không dùng `exportSymbolicSteps`). |
| **`export*`** | Xuất **dữ liệu có cấu trúc / bảng / CSV** ra hệ thống ngoài (Trụ cột `5c`) | Chỉ dùng tối đa **1 hàm điều phối tổng quát theo `kind`** cho dữ liệu đồ họa + hàm xuất bảng/file.<br>VD: `exportForPlotEngine(ds, kind, opts)`, `exportDelimited(ds, opts)`, `exportContingencyMatrix(ds, opts)`, `exportTable(target, opts)`. | **Cấm** tạo nhiều hàm `export*` riêng lẻ cho từng loại biểu đồ (như `exportHistRects`, `exportPieAngles`, `exportBoxSummary`…). |
| **`serialize*` / `deserialize*` / `encode*`** | **Tuần tự hóa** trạng thái/dataset sang JSON hoặc khôi phục lại (Trụ cột `5c`) | • `serializeDataset` / `deserializeDataset`.<br>• `encodeJson`. | Thống nhất cặp đối xứng (`serialize`/`deserialize` hoặc `encode`/`decode`) trong cùng một gói. |

> **Nguyên tắc kiểm tra bắt buộc:** Khi thêm API mới hoặc rà soát lại API cũ, mọi symbol public phải ánh xạ được 1-1 vào đúng nhóm tiền tố trên và khớp với bộ phân loại của `JSAtlas/scripts/sync-js-libraries.mjs`. Mọi vi phạm (tạo thêm `render*Svg`, `draw*Canvas`, `export*` theo từng dạng biểu đồ, hay `exportSymbolic*`) phải được hợp nhất trước khi phát hành.

---

## 5. Quy chuẩn Phân loại Thống nhất cho `JSAtlas` (7 Trụ cột — 17 Nhóm con)

Mọi gói trong workspace khi đồng bộ vào `JSAtlas` (qua `JSAtlas/scripts/sync-js-libraries.mjs`) **BẮT BUỘC** phải phân loại 100% public API theo hệ thống phân loại thống nhất **7 Trụ cột — 17 Nhóm con** dưới đây.

### 5.1. Ba nguyên tắc thiết kế hệ thống phân loại
1. **MECE (Loại trừ lẫn nhau & Bao phủ toàn bộ):** Mỗi public symbol chỉ thuộc **đúng 1 nhóm con duy nhất**; tách biệt dứt khoát giữa *giá trị thực thi (runtime)* (Trụ cột `1–6`) và *hợp đồng kiểu TypeScript* (Trụ cột `7`).
2. **Thác quyết định 1 chiều (Deterministic Waterfall):** Bộ phân loại xét điều kiện theo thứ tự ưu tiên cố định từ hẹp/bất biến → rộng/domain để triệt tiêu mọi nhập nhằng ranh giới.
3. **Tách bạch Public vs Internal:** Chỉ các symbol nằm trong hợp đồng public (`package.json` `exports`) mới hiển thị trong 7 Trụ cột; helper nội bộ gắn nhãn `internal` và không xuất hiện trên danh mục người dùng cuối.

### 5.2. Bản đồ 7 Trụ cột — 17 Nhóm con chuẩn

| Trụ cột | Nhóm con (`groupKey`) | Tiêu chí nhận diện & Quy tắc ranh giới | Ví dụ chuẩn qua 4 gói |
| :--- | :--- | :--- | :--- |
| **1. Cấu hình, Phiên bản & Ngữ cảnh** | `1` (`config-context`) | Hằng phiên bản/cấu hình cốt lõi, factory khởi tạo Context và lớp `*Context` ở top-level (không tách riêng từng method `ctx.*` ra sidebar). | `VERSION`, `VERSION_DATE`, `requireVersion`, `configureGlobal`, `getGlobalSetup`, `createContext`, `defaultContext`, `Fast*Context`, `DEFAULT_META`, `EPSILON` |
| **2. Khởi tạo & Biến đổi Dữ liệu** | `2a` (`data-create`) | Pure factory `create*` dựng thực thể hoặc tập dữ liệu gốc (không phụ thuộc `ctx.*`). | `createPoint`, `createLine`, `createFunction`, `createGraph`, `createRaw`, `createGrouped`, `createEmptyDataset`, `createDataset` |
| | `2b` (`data-special`) | Pure factory dựng đối tượng hình học dẫn xuất chuyên sâu, cấu trúc đặc biệt hoặc phân phối xác suất. | `createCircumcenter`, `createOrthocenter`, `createRealizedTriangle`, `createGraphFromPrufer`, `createGraphFromPoints`, `createTransform`, `createComposite`, `derivePiecewiseBranch`, `createBernoulli`, `createBinomial`, `createRV` |
| | `2c` (`data-transform`) | Biến đổi bất biến (`transform*`, `derive*`, phép đẳng cự/vị tự), lọc/sắp xếp/cắt/gộp dữ liệu và quản lý metadata thuần. | `transformGeo`, `transformGraph`, `transformSpiral`, `deriveParams`, `translate`, `rotate`, `reflect`, `homothety`, `invert`, `toPruferCode`, `filterDataset`, `sortDataset`, `sliceDataset`, `mergeDatasets`, `setMeta`, `getMeta`, `center`, `standardize` |
| **3. Tính toán, Giải thuật & Kiểm tra** | `3a` (`compute-metrics`) | Tính chỉ số cơ bản, thống kê mô tả, khảo sát hàm sơ cấp, định giá biểu thức, đọc thuộc tính `get*`/`read*` và xuất công thức/bước giải biểu tượng. | `computeDistance`, `computeAngle`, `computeArea`, `computeDomain`, `computeSummary`, `computeDeterminant`, `computeCyclotomic`, `evalExpr`, `evalMathExpr`, `getValue`, `readProp`, `statMean`, `statMedian`, `statSDPop`, `formatSymbolicExpr`, `formatSymbolicSteps` |
| | `3b` (`compute-algorithms`) | Giải thuật đồ thị, giải tích nâng cao (tích phân, ODE, giới hạn, Taylor), giải phương trình/tối ưu và suy diễn xác suất/hồi quy. | `solveGeo`, `solveOptimization`, `solveEuler`, `solveHamilton`, `solveMST`, `solveBipartiteMatching`, `solveGridTiling`, `dijkstra`, `floydWarshall`, `colorGraph`, `computeIntegral`, `solveOde`, `computeLimit`, `computeTaylor`, `statChiSquare`, `statPearsonR`, `analyzeGraph` |
| | `3c` (`compute-predicates`) | Vị từ trả về `boolean` (`is*`), kiểm tra dãy/kết quả (`check*`, `verify*`) và khẳng định hình học (`assert*`). | `isParallel`, `isCollinear`, `isConcyclic`, `isDefined`, `checkDegreeSequence`, `checkLandauSequence`, `verifyResultGraph`, `assertCollinear`, `assertOrthogonal` |
| **4. Giao diện, Theme & Màu sắc** | `4a` (`themes-presets`) | Danh sách theme tích hợp, bộ preset và hàm tra cứu theme mặc định. | `THEMES`, `THEME_IDS`, `getTheme` |
| | `4b` (`themes-scope`) | Đăng ký/tùy biến theme mở rộng và áp dụng phạm vi theme. | `defineTheme`, `resolveTheme`, `withTheme` |
| | `4c` (`themes-color-wcag`) | Tính độ sáng, độ tương phản WCAG, chọn màu an toàn tương phản và xuất CSS variables. | `relativeLuminance`, `contrastRatio`, `resolveContrastSafeColor`, `toThemeCssVars` |
| **5. Đồ họa, Bảng biểu & Tuần tự hóa** | `5a` (`graphics-scene`) | Dựng SceneIR trung gian, mọi hàm `*Layer`, viewport/tọa độ, projector 3D, figure builder và hit-testing. | `buildScene`, `buildPlotScene`, `buildGraphScene`, `buildSubplotsScene`, `pointLayer`, `curveLayer`, `markLayer`, `GeoFigure`, `createFigure`, `fitViewport`, `niceTicks`, `project3D`, `hitTest`, `hitTestScene`, `getSceneLatexLabels` |
| | `5b` (`graphics-render`) | Kết xuất đồ họa cuối cùng ra SVG hoặc Canvas 2D (tối giản quanh bộ 4 chuẩn). | `SvgDriver`, `CanvasDriver`, `renderSvg`, `renderCanvas`, `renderLatexOverlayHtml` |
| | `5c` (`graphics-tables-exports`) | Dựng mô hình/render bảng biểu, sinh câu hỏi/đáp án đề thi, tuần tự hóa JSON và xuất dữ liệu cấu trúc/CSV. | `buildLegend`, `renderLegend`, `buildVariationModel`, `buildPiecewiseTable`, `buildSignTable`, `renderDegreeTable`, `renderMatrix`, `renderProofBox`, `explainEuler`, `buildTrueFalseItems`, `renderTrueFalseItems`, `formatShortAnswer`, `toTexMath`, `encodeJson`, `exportTable`, `exportForPlotEngine`, `exportDelimited`, `exportContingencyMatrix`, `serializeDataset`, `deserializeDataset` |
| **6. Lỗi, Kiểm định & Chẩn đoán** | `6` (`errors-serialization`) | Lớp lỗi chuẩn, mã lỗi, vị từ nhận diện lỗi, kiểm định toàn vẹn dataset/cấu trúc và định dạng số liệu cơ bản. | `Fast*Error`, `FAST*_ERROR_CODES`, `isFast*Error`, `isFast*ErrorCode`, `isValidDataset`, `isDatasetType`, `isCompatible`, `checkValue`, `formatNumber`, `formatGeo`, `formatProp` |
| **7. Hợp đồng TypeScript** | `7a` (`types-options`) | Kiểu tham số đầu vào (`*Options`, `*Input`, `*Config`, `*Spec`, `*Params`, `*Policy`, `*Mode`, `*Rule`). | `CreateGraphOptions`, `PlotOptions`, `SvgRenderOptions`, `QueryOptions`, `GlobalSetupOptions` |
| | `7b` (`types-models-results`) | Kiểu thực thể dữ liệu lõi và kết quả đầu ra (`*Result`, `*Payload`, `*Summary`, `*Report`, `Graph`, `Dataset`, `Domain`). | `Graph`, `Dataset`, `DijkstraResult`, `Domain`, `VariationTable`, `CalcEntity` |
| | `7c` (`types-graphics-theme`) | Kiểu SceneIR, Layer, Driver/Handle SVG & Canvas, Viewport và hợp đồng Theme. | `Scene`, `RenderScene`, `SceneIR`, `ThemeSpec`, `ThemeId`, `Canvas2DContextLike`, `GeoFigure` *(type)* |

### 5.3. Thác quyết định phân loại (Decision Waterfall) & Luật chống xung đột ranh giới
Khi `sync-js-libraries.mjs` phân loại một symbol `(name, kind, subpath)`, thứ tự xét **BẮT BUỘC** đi qua 9 tầng sau:
1. **Tầng 1 (`1`):** Khớp `CANONICAL_CONFIG_SET`, `ctx.*`, hoặc hằng hệ thống (`DEFAULT_META`, `EPSILON`, ...).
2. **Tầng 2 (`4a/4b/4c`):** Khớp 1 trong 3 tập `THEME_PRESETS_SET`, `THEME_SCOPE_SET`, `THEME_COLOR_WCAG_SET`.
3. **Tầng 3 (`6`):** Lỗi (`*error*`, `subpath` `/errors`), kiểm định dataset/giá trị (`isValid*`, `isCompatible`, `checkValue`) và định dạng số/chuỗi cơ bản (`formatNumber`, `formatGeo`, `formatProp`). **Lưu ý:** không dùng regex tiền tố `format` trần không neo vì sẽ nuốt nhầm `formatShortAnswer` (`5c`) và `formatSymbolicExpr`/`formatSymbolicSteps` (`3a`).
4. **Tầng 4 (`5c`):** Tuần tự hóa (`encodeJson`, `serialize*`, `deserialize*`), xuất bảng/dữ liệu (`export*`), dựng/render bảng và đề thi (`buildVariationModel`, `buildSignTable`, `renderDegreeTable`, `buildTrueFalseItems`, `formatShortAnswer`, `toTexMath`).
5. **Tầng 5 (`5a` trước `5b`):** Mọi symbol hậu tố `*Layer` (kể cả `markLayer`), `build*Scene`, `buildScene`, `hitTest*`, `fitViewport`, `project3D`, `GeoFigure` đi vào `5a` **trước khi** xét quy tắc `5b`.
6. **Tầng 6 (`5b`):** `SvgDriver`, `CanvasDriver`, `renderSvg`, `renderCanvas`, `renderLatexOverlayHtml`.
7. **Tầng 7 (`7a/7b/7c`):** Mọi biểu tượng `kind === 'type'` (trừ `SvgDriver`/`CanvasDriver`/`GeoFigure` giữ ở nhóm chức năng tương ứng để người dùng tra cứu trực tiếp).
8. **Tầng 8 (`2a/2b/2c`):** Pure factory khởi tạo (`2a`), đối tượng/phân phối đặc biệt (`2b`), biến đổi bất biến (`2c`).
9. **Tầng 9 (`3c` → `3a` → `3b`):** Vị từ `is*`/`check*`/`assert*`/`verify*` (`3c`) → chỉ số/thuộc tính/khảo sát cơ bản/công thức biểu tượng (`3a`) → giải thuật & suy diễn nâng cao (`3b`).

> **Quy trình kiểm chứng bắt buộc:** Sau mỗi lần thay đổi public API ở bất kỳ gói nào, phải cập nhật `docs/reference/api-surface.json` của gói đó và chạy `npm run atlas:verify` + `npm run atlas:build` để bảo đảm 100% symbol được phân loại đúng nhóm, không sinh stub và không có MWE lỗi.

---

## 6. Quy tắc Bắt buộc về Ví dụ Minh họa (MWE) cho Từng Lệnh trong `JSAtlas`

Mọi ví dụ minh họa (`exampleCode` trong `JSAtlas/scripts/mwe-registry/` và `JSAtlas/scripts/mwe-generator.mjs`) **BẮT BUỘC** tuân thủ 3 nguyên tắc sau:

1. **Làm nổi bật lệnh mục tiêu làm trung tâm (Command-First Prominence):**
   - Ví dụ phải `import` trực tiếp và **gọi thực thi chính lệnh đang minh họa** làm bước trọng tâm (`const result = <targetCommand>(...)`), tuyệt đối không chỉ kiểm tra `typeof <targetCommand>` hay gọi qua loa rồi bỏ qua kết quả.
   - Giá trị `return` phải phơi bày **đầu ra đặc trưng của chính lệnh đó** (giá trị tính toán, cấu trúc bảng, chuỗi định dạng, lỗi bắt được, v.v.).
   - Nếu ví dụ có xuất hình SVG minh họa, đối tượng/kết quả do **lệnh mục tiêu tạo ra** phải được vẽ rõ ràng và **làm nổi bật** (màu nhấn, nét đậm, nhãn, điểm đánh dấu) so với các phần tử nền phụ trợ.

2. **Cấm sử dụng lại cùng một ví dụ cho nhiều lệnh (Zero Duplicate / Zero Boilerplate Reuse):**
   - Mỗi lệnh phải có **ngữ cảnh bài toán, dữ liệu đầu vào (tọa độ, biểu thức, đồ thị, bộ số liệu) và kịch bản kiểm chứng riêng**, phản ánh đúng bản chất toán học/kỹ thuật của riêng lệnh đó.
   - **Cấm** dùng chung một template/ví dụ khuôn mẫu giống hệt nhau cho hàng loạt lệnh khác nhau (chỉ thay mỗi trường `api: '${name}'` hoặc dùng cùng một hình/hàm số lặp đi lặp lại không liên quan trực tiếp đến tác dụng của lệnh).

3. **Tối giản, tự chạy & kiểm chứng tự động:**
   - Ví dụ phải ngắn gọn, rõ ràng, tự đủ để người đọc hiểu ngay công dụng và cú pháp chuẩn của lệnh trong 5–15 dòng code.
   - 100% ví dụ phải chạy pass qua `npm run atlas:verify` (`verify-examples.mjs`) trước khi kết thúc tác vụ.

---

## 7. Mẫu hình Kiến trúc Chuẩn mực để Xây dựng & Tái cấu trúc Thư viện JS/TS (Gold Standard Blueprint)

Mục này tổng hợp các tinh hoa kiến trúc đã kiểm chứng từ 4 thư viện trong workspace (`fastcalc.js`, `fastgraph.js`, `fastgeo.js`, `faststat.js`) thành một **khuôn mẫu kỹ thuật bắt buộc** cho mọi thư viện mới hoặc khi tái cấu trúc thư viện hiện có từ đầu. AI **BẮT BUỘC** tuân thủ nghiêm ngặt từng mục con dưới đây; không được tự ý lược bỏ tầng kiểm tra hay phát sinh ngoại lệ không có lý do kiến trúc.

### 7.1. Ràng buộc cứng về Công nghệ, Đóng gói & Ngân sách API (Hard Constraints)

1. **100% TypeScript Strict:** Toàn bộ mã nguồn trong `src/` **phải** là `.ts` với `"strict": true`, `"noUncheckedIndexedAccess": true`, `"exactOptionalPropertyTypes": true` (khi khả thi). **Cấm** trộn file `.js` viết tay trong `src/`.
2. **Zero-Dependency & Runtime-Agnostic:**
   - `dependencies` trong `package.json` phải rỗng (`{}` hoặc bỏ qua).
   - Bắt buộc khai báo `"type": "module"` và `"sideEffects": false` để tối ưu tree-shaking.
   - **Cấm** import bất kỳ module Node-only nào (`node:fs`, `node:path`, `node:crypto`, `process`, `Buffer`) trong `src/`. Mọi API phải chạy đồng nhất trên Browser, Web Worker, Node.js và SSR.
3. **Ngân sách bề mặt Public API (API Surface Budget):**
   - Giữ tổng số **public runtime symbols** trong khoảng **60–110** (ngưỡng lý tưởng: `~80–100`).
   - Nếu vượt quá **120** runtime symbols, **bắt buộc** tái cấu trúc bằng cách gom nhóm theo tham số phân biệt `kind` / `op` / `options` thay vì tiếp tục đẻ hàm rời rạc.
4. **Cách ly tuyệt đối `src/internal/`:**
   - Mọi bộ phân tích cú pháp (`lexer`, `parser`, `ast`), lõi đại số/số học (`symbolic`, `solver`, `integrator`, `numeric`), bộ đệm (`lru-cache`), tiện ích đóng băng (`freeze`), và bộ kiểm tra (`validation`) **phải** nằm trong `src/internal/`.
   - **Cấm** re-export bất kỳ symbol nào từ `src/internal/` ra `src/index.ts` hoặc `package.json` `"exports"`.

### 7.2. Cây thư mục chuẩn & Bản đồ Subpath Exports

Mọi thư viện mới phải tổ chức theo cây thư mục chuẩn sau (lấy lõi phân lớp từ `fastcalc`, tách tầng `ir` từ `faststat`, đa driver từ `fastgraph` và fluent builder tùy chọn từ `fastgeo`):

```text
<pkg>.js/
├── package.json              # ESM-only, sideEffects: false, subpath exports chuẩn
├── tsconfig.json             # strict: true, declaration: true
├── src/
│   ├── index.ts              # Pure barrel cho "." — CHỈ re-export, không chứa logic
│   ├── core/                 # Context store, global setup, factories create*, transforms, exact scalar
│   ├── compute/              # (hoặc algorithms/) metrics compute*, solvers solve*, analyzers analyze*, predicates is*/check*
│   ├── ir/                   # SceneIR bất biến, viewport, niceTicks, layer builders (*Layer), buildScene
│   ├── drivers/
│   │   ├── svg/              # SvgDriver, renderSvg (thuần chuỗi, không phụ thuộc DOM)
│   │   ├── canvas/           # CanvasDriver, renderCanvas (CanvasLike | Canvas2DContextLike)
│   │   ├── table/            # (tùy miền) renderTable, buildVariationModel, renderMatrix, ...
│   │   ├── exam/             # (tùy miền) buildTrueFalseItems, formatShortAnswer, explain*
│   │   └── draw/             # (tùy miền) Fluent imperative builder bọc trên SceneIR (VD: createFigure)
│   ├── themes/               # 1 bảng THEMES duy nhất, defineTheme, resolveTheme, withTheme, WCAG helpers
│   ├── errors/               # Fast<Pkg>Error, FAST<PKG>_ERROR_CODES, isFast<Pkg>Error, isFast<Pkg>ErrorCode
│   ├── serialization/        # encodeJson / serialize* / deserialize*, exportTable, exportDelimited
│   ├── types/                # Toàn bộ public TypeScript interfaces & discriminated unions
│   └── internal/             # Tầng lõi kín (parser, solver, validation, freeze, numeric) — CẤM export
├── tests/                    # Unit, error-contract, immutability, IR/SVG/Canvas snapshot tests (.ts)
├── docs/                     # 9 tài liệu chuẩn + docs/reference/api-surface.json
└── examples/                 # Ví dụ tự chạy
```

**Bản đồ `"exports"` chuẩn trong `package.json`:**

```json
{
  "exports": {
    ".":              { "types": "./dist/index.d.ts",               "import": "./dist/index.js" },
    "./ir":           { "types": "./dist/ir/index.d.ts",            "import": "./dist/ir/index.js" },
    "./svg":          { "types": "./dist/drivers/svg/index.d.ts",   "import": "./dist/drivers/svg/index.js" },
    "./canvas":       { "types": "./dist/drivers/canvas/index.d.ts","import": "./dist/drivers/canvas/index.js" },
    "./themes":       { "types": "./dist/themes/index.d.ts",        "import": "./dist/themes/index.js" },
    "./errors":       { "types": "./dist/errors/index.d.ts",        "import": "./dist/errors/index.js" },
    "./serialization":{ "types": "./dist/serialization/index.d.ts", "import": "./dist/serialization/index.js" },
    "./types":        { "types": "./dist/types/index.d.ts",         "import": "./dist/types/index.js" }
  }
}
```
*(Bổ sung `./table`, `./exam`, hoặc `./draw` khi miền nghiệp vụ có driver tương ứng; không tách subpath theo từng bài toán lẻ.)*

### 7.3. Hợp đồng Dữ liệu Bất biến, Thin Context & Số học Chính xác

1. **Discriminated Immutable Payload (`Payload<Kind, Data>`):**
   - Mọi thực thể (`create*`), kết quả phân tích (`compute*`/`solve*`/`analyze*`), và `SceneIR` (`buildScene`) **bắt buộc** là plain object bất biến (`Object.freeze` / `deepFreeze`) mang trường nhận dạng `readonly kind: string`:
     ```ts
     export type Payload<K extends string, T extends Record<string, unknown>> = Readonly<
       { readonly kind: K } & T
     >;
     ```
   - Mọi mảng và object lồng bên trong kết quả public phải được đóng băng (`Object.freeze`), tuyệt đối không trả về tham chiếu mảng nội bộ có thể bị người gọi mutate.
2. **Thin Context Store (`Fast<Pkg>Context`):**
   - `createContext(options?)` trả về instance `Fast<Pkg>Context` chỉ gồm đúng bộ quản lý kho theo `id`: `register(entity)` (hoặc `set`), `get(id)`, `has(id)`, `delete(id)`, `clear()`, `list()`, `clone()`.
   - Mọi hàm `create*`, `compute*`, `buildScene` nhận `ctx: Fast<Pkg>Context = defaultContext` ở **tham số cuối cùng** để hỗ trợ cả dùng nhanh không cần context lẫn chạy cô lập đa phiên (SSR / Worker / Test).
3. **Số học Chính xác (Exact Arithmetic Kernel — khi miền bài toán yêu cầu):**
   - Với các miền nhạy cảm với sai số dấu phẩy động (đồ thị trọng số hữu tỷ, hình học giải tích, đại số, tổ hợp), tích hợp nhân số học chính xác bất biến (kiểu `BigRat = Readonly<{ num: bigint; den: bigint }>` + helper `BigRatMath.parse / add / sub / mul / div / toNumber / toString`).
   - Khi tuần tự hóa JSON (`./serialization`) hoặc trả về hiển thị, cung cấp sẵn chuỗi định dạng (`display` / `toString`) hoặc số quy đổi (`toNumber`) để tránh lỗi `JSON.stringify` không serialize được `BigInt`.

### 7.4. Hợp đồng Validation Fail-Fast & Xử lý Lỗi Chuẩn hóa

1. **Kiểm tra đầu vào Fail-Fast (học từ `fastcalc`):**
   - Mọi public API nhận tham số `options` **bắt buộc** chạy qua 2 lớp kiểm tra ngay dòng đầu hàm:
     1. `assertPlainObject(options, operation)` — từ chối `null`, mảng, primitive, hoặc class instance lạ.
     2. `rejectUnknownKeys(options, ALLOWED_KEYS, operation)` — ném `INVALID_OPTION` ngay khi gặp bất kỳ key nào không được khai báo. **Cấm** âm thầm bỏ qua option sai chính tả.
   - Mọi số đầu vào phải kiểm tra `Number.isFinite` (và biên hợp lệ như `>= 0`, `min < max`, `Number.isSafeInteger` cho kích thước/số bước).
   - Mọi `id` định danh phải kiểm tra regex chuẩn (`/^[A-Za-z][A-Za-z0-9_-]*$/`) và tránh từ khóa dành riêng.
2. **Hợp đồng Lỗi (`./errors`):**
   - Export đủ 4 thành phần chuẩn:
     - `FAST<PKG>_ERROR_CODES`: object đóng băng ánh xạ `CODE -> CODE` (VD: `INVALID_OPTION`, `INVALID_PAYLOAD`, `INVALID_ID`, `NOT_FOUND`, `WRONG_KIND`, `DOMAIN_EMPTY`, `LIMIT_EXCEEDED`).
     - `Fast<Pkg>Error extends Error`: chứa `readonly code`, `readonly operation`, `readonly details?`, và thông điệp rõ ngữ cảnh (`[<CODE>] <operation>: <nguyên nhân>. <gợi ý sửa>.`).
     - `isFast<Pkg>Error(value): value is Fast<Pkg>Error`.
     - `isFast<Pkg>ErrorCode(value): value is ErrorCode`.

### 7.5. Kiến trúc Đồ họa 2 Tầng trên cùng một `Scene IR` & Đa Driver

> **Hợp đồng đích mới:** Các mô tả cũ trong mục này về `kind: 'scene'`, `renderCanvas(ctx2d, scene)`, `SvgDriver.render()` và hỗ trợ shape linh hoạt đã được thay thế. Hợp đồng duy nhất là [`design-003`](docs/design/api/design-003_2026-12-21_sceneir-svg-canvas-contract.md): SceneIR envelope version 1, scene-first signatures, không legacy adapters/aliases/fallbacks.

1. **Tầng 1 — Pure Pipeline (`Compute → IR → Driver`):**
   - **Bước 1 (Compute):** Các hàm `create*` / `compute*` / `solve*` tạo ra các `Payload` toán học thuần, hoàn toàn không biết đến pixel, SVG hay Canvas.
    - **Bước 2 (Scene IR — `./ir`):**
      - `./ir` là module/subpath, không phải runtime object hay schema. `buildScene(...)` và mọi domain builder trả về đúng canonical SceneIR `{ kind: 'scene-ir', schemaVersion: 1, packageId, width, height, themeId, viewport, layers, title, metadata }` được định nghĩa tại design-003.
     - Cung cấp các hàm ghép tầng độc lập (`*Layer`: `axesLayer`, `gridLayer`, `curveLayer`, `pointLayer`, `labelLayer`, `legendLayer`, ...) và tiện ích tọa độ (`fitViewport`, `niceTicks`, `toViewportPoint`, `hitTest`).
    - **Bước 3 (Drivers độc lập — `./svg`, `./canvas`, `./table`, `./exam`):**
      - `renderSvg(scene, options?)` & `new SvgDriver(defaultOpts?).renderToString(scene, options?)`: sinh chuỗi SVG thuần; chạy được trong SSR/Node không cần DOM.
      - `renderCanvas(scene, target, options?)` & `new CanvasDriver(defaultOpts?).render(scene, target, options?)`: nhận `CanvasLike` hoặc `Canvas2DContextLike`; chỉ thay đổi target được truyền vào và trả `CanvasRenderSummary` chuẩn.
     - `TableDriver` / `ExamDriver` (nếu có): chuyển đổi cùng `Payload` thành bảng Markdown/CSV/HTML hoặc câu hỏi/lời giải từng bước.
2. **Tầng 2 — Fluent Builder tiện dụng (tùy chọn ở `./draw`):**
   - Nếu miền thư viện thường xuyên dựng hình theo nhiều bước tuần tự (như hình học, sơ đồ), cung cấp thêm `createFigure(ctx, opts)` ở subpath `./draw` chỉ đóng vai trò tích lũy lệnh rồi ủy quyền toàn bộ xuống cùng `SceneIR` + `SvgDriver`/`CanvasDriver` ở Tầng 1. **Cấm** viết lại logic vẽ SVG/Canvas riêng trong builder.

### 7.6. Hợp đồng Theme Hợp nhất & Chuẩn Tương phản WCAG

1. **Một nguồn chân lý duy nhất (Single Theme Registry):**
   - Chỉ tồn tại **1** cấu trúc `ThemeSpec` và **1** bảng `THEMES` duy nhất trong `./themes` (cấm duy trì 2 hệ theme song song có schema khác nhau).
   - Mọi preset tích hợp (`THEME_IDS`) phải là `deepFreeze`, tách rõ `meta` (tên, chế độ sáng/tối, printSafe, colorblindSafe) và `slots` / `palette` (canvas, grid, axis, primary, secondary, accent, highlight, ink).
2. **Đủ bộ 10 API chuẩn ở `./themes`:**
   - Nhóm `4a` (Presets): `THEMES`, `THEME_IDS`, `getTheme(id)`.
   - Nhóm `4b` (Scope & Custom): `defineTheme(id, spec)`, `resolveTheme(themeOrId, overrides?)`, `withTheme(themeOrId, fn)`.
   - Nhóm `4c` (WCAG & CSS): `relativeLuminance(hex)`, `contrastRatio(fg, bg)`, `resolveContrastSafeColor(preferred, fallback, bg, minRatio = 4.5)`, `toThemeCssVars(themeOrId)`.
3. **Kiểm định tương phản tự động:** Mọi preset tích hợp phải có test kiểm tra `contrastRatio(ink, canvas) >= 4.5` (WCAG AA).

### 7.7. Quy chuẩn JSDoc, Kiểm thử & Đồng bộ `JSAtlas` (Docs-as-Tests)

1. **JSDoc đầy đủ cho 100% Public Exports:** Mỗi hàm/class/const export ra public phải có JSDoc ghi rõ công dụng, `@param`, `@returns`, và `@throws {Fast<Pkg>Error}` với các mã lỗi có thể xảy ra.
2. **Bộ kiểm thử 4 lớp trong `tests/` (viết bằng `.ts`):**
   - *Unit & Mathematical Accuracy:* kiểm tra giá trị đúng, trường hợp biên (rỗng, vô nghiệm, tiệm cận, điểm kỳ dị, số lớn).
   - *Fail-Fast & Error Contract:* kiểm tra option lạ (`INVALID_OPTION`), sai kiểu (`WRONG_KIND`), miền rỗng — xác nhận `isFast<Pkg>Error(err) === true` và đúng `err.code`.
   - *Immutability:* kiểm tra `Object.isFrozen(result)` và mọi mảng/object con của kết quả public.
   - *IR & Multi-Driver:* kiểm tra `buildScene`, chuỗi SVG hợp lệ (`<svg ...></svg>`), và `renderCanvas` chạy sạch trên mock `Canvas2DContextLike` (gồm `save`, `restore`, `setTransform`, `scale`, `translate`, `clearRect`, `clip`, `beginPath`, `moveTo`, `lineTo`, `arc`, `stroke`, `fill`, `fillText`).
3. **Quy tắc "1 Public API = 1 MWE chuẩn Mục 6":**
   - Ngay khi thêm hoặc sửa một public runtime symbol, AI **bắt buộc** viết đồng thời 1 MWE độc nhất cho symbol đó trong `JSAtlas/scripts/mwe-registry/<pkg>-all.mjs` tuân thủ tuyệt đối Mục 6 (gọi trực tiếp target symbol, kịch bản toán học riêng, ưu tiên có output SVG khi liên quan đến hình/đồ thị, 0 trùng lặp, 0 `typeof` stub).

### 7.8. Checklist Nghiệm thu Bắt buộc cho AI (Definition of Done)

Trước khi báo cáo hoàn thành việc xây dựng hoặc tái cấu trúc một thư viện, AI **BẮT BUỘC** tự kiểm tra và xác nhận đạt **100%** các mục sau:

- [ ] **Mã nguồn & Build:** `src/` 100% `.ts` strict, `0` file `.js` trong `src/`, `0` runtime dependencies, `"sideEffects": false`, `0` import `node:*` trong `src/`, `tsc --noEmit` và build `dist/` exit code `0`.
- [ ] **Phân lớp & Ngân sách API:** Toàn bộ lõi nội bộ nằm trong `src/internal/` (không lộ ra `exports`); public runtime symbols tuân thủ tiền tố Mục 4 và phân loại 7 Trụ cột Mục 5.
- [ ] **Bất biến & Fail-fast:** Mọi output public đều đóng băng (`Object.freeze`); mọi hàm nhận `options` đều từ chối key lạ bằng `Fast<Pkg>Error` với `ERROR_CODES` chuẩn.
- [ ] **Đa Driver & Theme:** `buildScene` → `renderSvg` + `renderCanvas` chạy độc lập không cần DOM; `./themes` đủ 10 API và vượt kiểm định tương phản WCAG AA.
- [ ] **Kiểm thử & Tài liệu:** Test suite nội bộ đạt 100% pass; `docs/reference/api-surface.json` đã cập nhật; `npm run verify:all` pass.
- [ ] **JSAtlas & Mục 6:** `npm run atlas:verify` đạt **0 failed**, audit Mục 6 đạt **0 trùng lặp / 0 `typeof` stub / 0 uncalled symbol**, và `npm run atlas:build` exit code `0`.

---

## 8. Quy tắc Cập nhật Tài liệu Bao phủ & Kiểm kê (`docs/reviews/ver2/`)

1. **Đánh dấu đồng bộ ngay khi hoàn thành (BẮT BUỘC):** Mỗi khi hoàn thành một đợt phát triển, sửa lỗi hoặc bổ sung tính năng mới cho các thư viện (`fastcalc-ver-2`, `fastgraph` v2, v.v.), **BẮT BUỘC** cập nhật đồng bộ trạng thái (`✅` / `🟡` / `❌`), bảng tóm tắt số lượng/tỉ lệ và cột ghi chú API trong tài liệu kiểm kê tương ứng tại `docs/reviews/ver2/`:
   - **Giải tích (`fastcalc-ver-2`):** [docs/reviews/ver2/giai-tich-coverage-review.md](docs/reviews/ver2/giai-tich-coverage-review.md)
   - **Lý thuyết đồ thị (`fastgraph` v2):** [docs/reviews/ver2/graph-theory-objects.md](docs/reviews/ver2/graph-theory-objects.md)
   - **Xác suất & Thống kê (`faststats` v2):** [docs/reviews/ver2/xac-suat-thong-ke-objects.md](docs/reviews/ver2/xac-suat-thong-ke-objects.md)
2. **Đính chính trạng thái Mục 9 (`giai-tich-coverage-review.md`):** Mục **9 — Số phức, Hình học Giải tích phẳng & Xác suất liên tục (THPT)** (STT 81–90) trong `giai-tich-coverage-review.md` thực tế **đã hoàn thành** (đã triển khai đầy đủ ở Wave 16 trong `fastcalc-ver-2` và vượt qua toàn bộ test + MWE), nhưng trong bản ghi hiện tại của file vẫn chưa được đánh dấu hoàn thành (✅). Khi cập nhật file, phải đồng bộ và đánh dấu hoàn thành cho mục này.

---

## Làm việc cùng các dự án khác trong Web Docs

Cả bốn dự án trong Web Docs (`mdx-book`, `fastdocs`, `js-compute-packages`, `js-interface-packages`) đều được sửa. Khi chuyển từ dự án này sang dự án khác, hỏi chủ dự án có cần chỉnh phần tích hợp ở dự án kia không (nêu cụ thể: sửa gì, ở file nào, vì sao); không tự sửa dự án kia khi chưa được đồng ý, và khi sửa thì theo `AGENTS.md` của dự án đó.

---

## 9. Quy tắc Thứ tự Hiển thị Phân nhóm trong `JSAtlas`

- Toàn bộ cấu trúc 3 Khối (`Compute` / `Graphics & Output` / `SDK & Types`), tên nhóm đối tượng và **thứ tự hiển thị các nhóm trong `JSAtlas`** (`JSAtlas/scripts/sync-js-libraries.mjs` → `JSAtlas/src/data/libraries/*.ts`) **bắt buộc phải tuân theo đúng thứ tự sắp xếp đã quy định trong `../docs/guide/guide-006_2026-12-16_cac-phuong-an-phan-nhom-api-public-jsatlas.md`** (không tự ý sort A–Z làm xáo trộn thứ tự sư phạm/kỹ thuật của `guide-006`).
