# Báo cáo Đánh giá & Phân loại lại Nhóm 7 (`types-contracts`)

- **Ngày:** 2026-12-05
- **Phạm vi:** `JSAtlas/scripts/sync-js-libraries.mjs`, 365 TypeScript contracts trên 4 thư viện
- **Trạng thái:** Đã triển khai `7a / 7b / 7c`

---

## 1. Thực trạng trước khi tách

- Nhóm 7 là nhóm lớn nhất toàn Atlas (`fastgeo: 70`, `fastcalc: 97`, `fastgraph: 91`, `faststat: 107` — tổng `365` items, 100% là `kind: "type"`).
- Việc gộp chung Options đầu vào, Result/Payload đầu ra, thực thể miền và kiểu SceneIR/Theme vào một danh sách phẳng gây khó tra cứu.

---

## 2. Phân loại mới `7a / 7b / 7c`

- **7a (`types-options`) — Tham số đầu vào, Tùy chọn & Cấu hình:** `*Options`, `*Input`, `*Config`, `*Settings`, `*Policy`, `*Params`, `*Spec`, `*Rule`, `*Convention`, `*Method`, `*Direction`, `*Criterion`, `*Mode`, `AbortSignalLike`, `CompatVersion`, `DeepPartial`, `WorkspaceHooks`, `TransformTarget`, `TransformOp`, `Locale`, `FileSink`.
- **7b (`types-models-results`) — Mô hình Lõi, Kết quả & Payload:** thực thể miền (`Graph`, `Dataset`, `BigRat`, `Domain`, `Conic`, `Expr`, `TraceStep`, `LegendRow`, `DiagnosticEvent`), `*Cache`, và đầu ra (`*Result`, `*Payload`, `*Summary`, `*Report`, `*Metrics`, `*Table`, `*Bounds`).
- **7c (`types-graphics-theme`) — Hợp đồng Đồ họa, SceneIR & Theme:** node SceneIR, driver/handle SVG & Canvas (`Canvas2DContextLike`, `GeoRenderDriver`, `GeoHandle`, `MountedSvg`), viewport/projection, và cấu trúc con của Theme (`BuiltinThemeName`, `GeoTheme*`, `StrokeStyle`, `FillStyle`, `DrawStyle`).

---

## 3. Kết quả sau đồng bộ

- `fastgeo.ts`: `7a:35 | 7b:20 | 7c:15`
- `fastcalc.ts`: `7a:25 | 7b:54 | 7c:18`
- `fastgraph.ts`: `7a:35 | 7b:47 | 7c:9`
- `faststat.ts`: `7a:22 | 7b:32 | 7c:53`
- `npm run atlas:verify`: `8 passed, 0 failed`; `npm run atlas:build`: `built in 2.21s`.
