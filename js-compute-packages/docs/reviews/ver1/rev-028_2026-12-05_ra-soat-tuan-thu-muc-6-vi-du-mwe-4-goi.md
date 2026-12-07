# rev-028: Kiểm toán tuân thủ Mục 6 (`AGENTS.md`) — Ví dụ minh họa (MWE) trên cả 4 gói

- **Ngày:** `2026-12-05`
- **Phạm vi:** Toàn bộ **600 runtime items** (Trụ cột `1–6`) trong `JSAtlas/src/data/libraries/{fastgeo,fastcalc,fastgraph,faststat}.ts`, sinh bởi `JSAtlas/scripts/mwe-generator.mjs` và `JSAtlas/scripts/mwe-registry/*.mjs`.
- **Căn cứ đối chiếu:** [AGENTS.md](../../AGENTS.md) — **Mục 6** (*Command-First Prominence*, *Zero Duplicate / Zero Boilerplate Reuse*, *Tối giản & kiểm chứng*).

---

## 1. Bảng tổng hợp kết quả kiểm toán

| Gói (`v3.0.0`) | Tổng runtime items | Số MWE thực sự duy nhất | Items dùng chung template trùng lặp | Items **không hề gọi/dùng lệnh mục tiêu** | `typeof` stubs | Mức độ tuân thủ Mục 6 |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **`fastgeo`** | 164 | 36 | **133** (81.1% — 5 cụm trùng) | **120** (73.2%) | 12 | **Không đạt** |
| **`fastcalc`** | 127 | 56 | **75** (59.1% — 4 cụm trùng) | **68** (53.5%) | 0 | **Không đạt** |
| **`fastgraph`** | 88 | 56 | **36** (40.9% — 4 cụm trùng) | **33** (37.5%) | 1 | **Không đạt** |
| **`faststat`** | 221 | 127 | **99** (44.8% — 5 cụm trùng) | **95** (43.0%) | 3 | **Không đạt** |
| **Tổng cộng** | **600** | **275** | **343 (57.2%)** | **316 (52.7%)** | **16** | **Không đạt** |

---

## 2. Phân tích chi tiết các vi phạm theo từng quy tắc của Mục 6

### 2.1. Vi phạm Quy tắc 1 — Không gọi & không làm nổi bật lệnh mục tiêu (**316 / 600 items**)
- Trong `JSAtlas/scripts/mwe-generator.mjs`, nhiều nhánh `if` dùng regex rộng (ví dụ `/^(create|compute|...)/`) rồi trả về một đoạn code cứng chỉ có `createPoint` / `createFunction` / `createGraph` / `createRaw` kèm `return { api: '${name}', ... }`, **hoàn toàn không import và không gọi chính lệnh đang xem**:
  - `fastgeo`: `120` lệnh (VD: `createArc`, `createCircle`, `createConic`, `createEllipse`, `createHyperbola`, `createLine`, `createParabola`, `createPlane`... đều chạy chung một khung dựng điểm/đoạn mẫu).
  - `fastcalc`: `68` lệnh (VD: `createConic`, `createImplicit`, `createParametric`, `createPiecewise`, `createPolar`, `createPolyline`, `createSpline`...).
  - `fastgraph`: `33` lệnh (VD: `DisjointSet`, `MinHeap`, `MinstdPrng`, `createGraphFromPoints`, `createGraphFromPrufer`, `toPruferCode`, `transformGraph`...).
  - `faststat`: `95` lệnh (VD: `createBivariate*`, `createCategorical*`, `createContingency`, `appendItems`, `center`, `cloneDataset`...).
- Ngoài ra vẫn còn **16 `typeof` stubs** (`fastgeo`: 12, `fastgraph`: 1, `faststat`: 3).

### 2.2. Vi phạm Quy tắc 2 — Sử dụng lại cùng một ví dụ / boilerplate (**343 / 600 items**)
Các cụm template bị dùng chung hàng loạt nhiều nhất:
- **`fastgeo`:**
  - Cụm #1 (**107 lệnh** dùng chung 1 template chỉ đổi `api: '${name}'`).
  - Cụm #2 (**19 lệnh** `arcLayer`, `circleLayer`, `conicLayer`, `fitViewport`, `gridLayer`, `labelLayer`... dùng chung 1 template).
  - Cụm #3 (`buildScene`, `renderCanvas`, `renderSvg` — 3 lệnh), Cụm #4 (`configureGlobal`, `getGlobalSetup` — 2 lệnh), Cụm #5 (`buildLegend`, `renderLegend` — 2 lệnh).
- **`fastcalc`:**
  - Cụm #1 (**48 lệnh** dùng chung 1 template).
  - Cụm #2 (**21 lệnh** `*Layer`, `fitViewport`, `niceTicks`... dùng chung 1 template).
  - Cụm #3 (`buildScene`, `CanvasDriver`, `renderCanvas`, `SvgDriver` — 4 lệnh), Cụm #4 (`configureGlobal`, `getGlobalSetup` — 2 lệnh).
- **`fastgraph`:**
  - Cụm #1 (**20 lệnh**), Cụm #2 (**9 lệnh** `build*Scene`, `getSceneLatexLabels`, `hitTestScene`...), Cụm #3 (`buildGraphScene`, `buildScene`, `renderCanvas`, `renderSvg`, `SvgDriver` — 5 lệnh), Cụm #4 (`configureGlobal`, `getGlobalSetup` — 2 lệnh).
- **`faststat`:**
  - Cụm #1 (**46 lệnh** `createBivariate*`, `createCategorical*`...), Cụm #2 (**43 lệnh** `appendItems`, `center`, `cloneDataset`...), Cụm #3 (**5 lệnh** `buildScene`, `CanvasDriver`, `renderCanvas`, `renderSvg`, `SvgDriver`), Cụm #4 (`createHeuristicTextMeasurer`, `hitTest`, `toPt` — 3 lệnh), Cụm #5 (`configureGlobal`, `getGlobalSetup` — 2 lệnh).

---

## 3. Đề xuất giải quyết triệt để

1. **Loại bỏ hoàn toàn regex catch-all dùng chung template trong `JSAtlas/scripts/mwe-generator.mjs`:**
   - Thay thế từng nhánh catch-all bằng **map MWE đặc trưng theo từng lệnh** (hoặc các generator chuyên biệt theo từng nhóm nhỏ nơi mỗi lệnh nhận tham số, đầu vào, và style highlight SVG riêng).
2. **Làm nổi bật lệnh mục tiêu (đặc biệt trên SVG):**
   - Với `fastgeo` / `fastcalc` / `fastgraph` / `faststat`, mọi lệnh có đầu ra trực quan phải vẽ phần tử nền bằng nét mảnh/mờ (xám/nhạt) và **tô màu nhấn + nhãn/điểm đánh dấu đậm** cho đúng đối tượng do lệnh mục tiêu sinh ra (VD: `createCircumcenter` vẽ tam giác nhạt + đường tròn ngoại tiếp & tâm O nổi bật; `createIncenterAndContacts` vẽ tam giác + đường tròn nội tiếp & 3 tiếp điểm nổi bật; `computeAsymptotes` vẽ đồ thị + đường tiệm cận đứt nét màu nhấn...).
3. **Bổ sung kiểm tra tự động Mục 6 vào `JSAtlas/scripts/verify-examples.mjs`:**
   - Kiểm tra 2 bất biến bắt buộc ngay khi chạy `npm run atlas:verify`:
     1. `exampleCode` **phải** gọi/tham chiếu trực tiếp symbol mục tiêu (không phải chỉ nằm trong chuỗi `'name'` và không có `typeof` stub).
     2. **0 cặp lệnh khác nhau** được phép có `exampleCode` chuẩn hóa giống hệt nhau.
