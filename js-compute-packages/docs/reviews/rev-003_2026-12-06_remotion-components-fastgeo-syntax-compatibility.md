# Đánh giá Tương thích Cú pháp Lệnh giữa `Remotion-Components` và `fastgeo` (`fastgeo-ver-2`)

- **Ngày lập:** 2026-12-06
- **Đối tượng đối chiếu:**
  - `JS-Interface Packages/Remotion-Components` (`@lib/math` Geometry Canvas, `Space3D`, `src/adapters/jsCompute.tsx`, các ví dụ `SimsonLine.tsx`, `EulerLine.tsx`, `MiquelPoint.tsx`)
  - `JS-Compute Packages/fastgeo-ver-2` (`src/types/index.ts`, `src/core/entities.ts`, `src/compute/index.ts`)
- **Mục tiêu:** Đánh giá mức độ tương thích giữa **đầu ra của `fastgeo`** và **cú pháp props đầu vào của `Remotion-Components`**, đồng thời chỉ ra các điểm cần cải thiện ở phía `Remotion-Components` để việc kết nối hai bên tự nhiên, ít boilerplate hơn.

---

## 1. Tổng quan Mức độ Tương thích Hiện tại

Về mặt kiến trúc (pure data từ `fastgeo` → declarative SVG/React theo frame ở `Remotion-Components`), hai dự án **phối hợp rất tốt**. Tuy nhiên, về **cú pháp kiểu dữ liệu (ergonomics & type compatibility)**, hiện tại hai bên đang có một lớp "ma sát" (*impedance mismatch*) khiến code ví dụ phải viết nhiều hàm chuyển đổi thủ công.

| Khía cạnh | Đầu ra của `fastgeo` | Đầu vào của `Remotion-Components` | Mức độ tương thích |
| :--- | :--- | :--- | :---: |
| **Điểm 2D** | `PointEntity`: `{ kind: 'point', id, x, y, coords }` | `Pt2 = [number, number]` (mutable tuple) | 🟡 Phải convert `toPt2(p)` mọi chỗ |
| **Điểm 3D** | `PointEntity` (`z?: number`) hoặc `readonly [x, y, z]` | `Point3D \| [number, number, number]` (`SpaceSegment`) | 🟡 Khác `readonly` & thiếu `PointEntity` |
| **Đường thẳng / Đoạn** | `LineEntity`: `{ p1, p2, a, b, c, segment? }` | `GeoLine({ through: [Pt2, Pt2] })`, `GeoSegment({ from, to })` | 🟡 Phải tự bóc `[toPt2(l.p1), toPt2(l.p2)]` |
| **Đường tròn** | `CircleEntity`: `{ center: PointEntity, radius }` | `GeoCircle({ center: Pt2, radius })` | 🟡 Phải tự bóc `center` |
| **Tam giác** | `TriangleEntity`: `{ vertices: readonly [P, P, P] }` | `GeoPolygon({ points: Array<Pt2> })` (mutable array) | 🟡 Phải map từng đỉnh & bỏ `readonly` |
| **Cung tròn / Góc** | `ArcEntity` / `computeAngle`: dùng **radian** + `anticlockwise` | `GeoCircle`: dùng **độ** (`startAngleDeg`, `endAngleDeg`), không có `anticlockwise` | ❌ Lệch đơn vị & thiếu flag |
| **Vector 2D trên GeometryCanvas** | `VectorEntity`: `{ dx, dy, origin? }` | `VectorArrow` chỉ chạy trong `CoordinatePlane`, chưa có trên `GeometryCanvas` | ❌ Thiếu component tương ứng |
| **Conic / Đường cong** | `ConicEntity` (`ellipse`, `hyperbola`, `parabola`, `general`) | Chưa có `GeoConic` trên `GeometryCanvas` | ❌ Chưa có component tương ứng |
| **Bounds / Viewport** | `fitViewport` / `bounds: { x: [min, max], y: [min, max] }` | `GeometryCanvas` bắt buộc truyền cứng `xDomain`, `yDomain` | 🟡 Phải tự tính tay |
| **`SceneIR` adapter** | `fastgeo/types` (`SceneIR`, `Viewport`) | `src/adapters/jsCompute.tsx` đang import type từ `'fastcalc/types'` | 🟡 Phụ thuộc chéo sang `fastcalc` |

---

## 2. Các Vấn đề Cụ thể Quan sát được từ Mã nguồn

### 2.1. Bắt buộc tuple mutable `[number, number]` thay vì object `{ x, y }` hoặc `readonly`
Trong [GeoPoint.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/libs/math/GeoPoint.tsx), [GeoSegment.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/libs/math/GeoSegment.tsx), [GeoLine.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/libs/math/GeoLine.tsx), [GeoPolygon.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/libs/math/GeoPolygon.tsx), [GeoCircle.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/libs/math/GeoCircle.tsx) và [GeoAngle.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/libs/math/GeoAngle.tsx):
- Tất cả đều khai báo cứng `[number, number]` (hoặc `Array<[number, number]>`).
- Trong khi đó, `fastgeo` trả về `PointEntity` (`{ x: number; y: number; coords: readonly [number, number] | readonly [number, number, number] }`) được đóng băng (`deepFreeze`, nên mang kiểu `readonly`).
- **Hệ quả:** Ở cả 3 ví dụ [SimsonLine.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/examples/SimsonLine.tsx), [EulerLine.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/examples/EulerLine.tsx) và [MiquelPoint.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/examples/MiquelPoint.tsx), mọi file đều phải tự viết lại helper `toPt2 = (p: PointEntity): Pt2 => [p.x, p.y]`. Thậm chí `pt.coords` của `fastgeo` cũng không truyền thẳng vào được vì là `readonly`.

### 2.2. Thiếu Props nhận Entity bậc cao (`LineEntity`, `CircleEntity`, `TriangleEntity`)
Khi người dùng dựng hình bằng `fastgeo`, họ thao tác với `LineEntity`, `CircleEntity`, `TriangleEntity`:
- Muốn vẽ đường tròn ngoại tiếp `circum = createSpecialCircle('circum', tri, 'circumcircle')`, người dùng phải viết:
  ```tsx
  <GeoCircle center={[circum.center.x, circum.center.y]} radius={circum.radius} />
  ```
  thay vì viết gọn `<GeoCircle circle={circum} />`.
- Muốn vẽ đường thẳng `simson = createTheoremLine('simson', ...)`, phải viết:
  ```tsx
  <GeoLine through={[[simson.p1.x, simson.p1.y], [simson.p2.x, simson.p2.y]]} />
  ```
  thay vì `<GeoLine line={simson} />`.
- Muốn vẽ tam giác `tri = createTriangle('ABC', A, B, C)`, phải tách mảng đỉnh `[A, B, C].map(toPt2)` thay vì `<GeoPolygon points={tri.vertices} />` hoặc `<GeoPolygon triangle={tri} />`.
- Với `GeoPoint`, `PointEntity` đã có sẵn `id` (ví dụ `'A'`, `'M'`), nhưng `<GeoPoint at={A} />` không tự lấy `id` làm `label` khi không truyền `label`.

### 2.3. Lệch đơn vị góc (`rad` vs `deg`) và thiếu `anticlockwise` trên `GeoCircle`
- Trong [types/index.ts](file:///d:/Course%20Business/JS%20Packages/JS-Compute%20Packages/fastgeo-ver-2/src/types/index.ts#L438-L456), `ArcEntity` và `SectorEntity` của `fastgeo` dùng `startAngle`, `endAngle` theo **radian** và có thuộc tính `anticlockwise?: boolean`.
- Trong [GeoCircle.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/libs/math/GeoCircle.tsx#L6-L18), `GeoCircle` chỉ có `startAngleDeg` và `endAngleDeg` (đơn vị **độ**) và mặc định nội suy tuyến tính từ `startAngleDeg` đến `endAngleDeg` mà chưa hỗ trợ góc radian hay chiều `anticlockwise`. Nếu vẽ trực tiếp kết quả `createArc(...)` hoặc `createSector(...)` từ `fastgeo`, người dùng phải tự quy đổi sang độ và tự xử lý đảo góc khi `anticlockwise` khác chiều.

### 2.4. `SceneIRCanvas` trong `adapters/jsCompute.tsx` gắn với `fastcalc/types`
- Trong [jsCompute.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/adapters/jsCompute.tsx#L18), `SceneIRCanvas` đang khai báo:
  ```ts
  import type {Point2D, SceneIR, ScenePrimitive, Viewport} from 'fastcalc/types';
  ```
- Dù `fastgeo/ir` cũng xuất `SceneIR` với cấu trúc tương tự, việc gắn type vào `fastcalc/types` dễ gây sai kiểu hoặc lỗi biên dịch khi truyền `SceneIR` từ `fastgeo` nếu hai thư viện tiến hóa lệch nhau một trường nhỏ. Ngoài ra [jsCompute.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/adapters/jsCompute.tsx) hiện đã có helper cho `fastcalc` và `faststats`, nhưng **chưa có helper/adapter nào dành riêng cho `fastgeo`**.

### 2.5. Thiếu component `GeometryCanvas` cho một số thực thể `fastgeo`
- `fastgeo` hỗ trợ dựng `VectorEntity`, `ConicEntity`, `SectorEntity`, nhưng phía `@lib/math` trên `GeometryCanvas` chưa có `GeoVector` (hiện `VectorArrow` phụ thuộc `CoordinateContext` chứ không dùng `GeometryContext`), `GeoConic` hay `GeoSector`.
- Trong `GeometryCanvas`, người dùng luôn phải tự ước lượng `xDomain` và `yDomain` thủ công, dù `fastgeo/ir` (`fitViewport`) có thể suy ra `bounds` tự động từ các đối tượng hình học.

---

## 3. Đề xuất Cải thiện & Sửa đổi phía `Remotion-Components`

Các đề xuất dưới đây đều **giữ tương thích ngược 100%** với code cũ đang dùng `[number, number]`:

### Ưu tiên 1 — Mở rộng kiểu điểm (`PointLike2D` / `PointLike3D`) tại `@lib/math` (Không phụ thuộc `fastgeo`)
Trong `@lib/core` hoặc `@lib/math/GeometryContext.tsx`, định nghĩa kiểu linh hoạt theo **structural typing**:
```ts
export type GeoPointInput =
  | readonly [number, number]
  | { readonly x: number; readonly y: number };

export function normalizeGeoPoint(pt: GeoPointInput): [number, number] {
  return Array.isArray(pt) ? [pt[0], pt[1]] : [(pt as { x: number }).x, (pt as { y: number }).y];
}
```
- **Lợi ích:** `@lib/math` không cần import `fastgeo` (giữ được tính độc lập của package), nhưng mọi `PointEntity` từ `fastgeo` (cũng như `readonly [number, number]`) truyền trực tiếp được vào `GeoPoint.at`, `GeoSegment.from/to`, `GeoLine.through`, `GeoPolygon.points` (`ReadonlyArray<GeoPointInput>`), `GeoCircle.center`, `GeoAngle.vertex/rayA/rayB`.
- Tương tự ở `Space3DContext` / `SpaceSegment`: hỗ trợ thêm `{ x, y, z?: number }` và `readonly [number, number, number]`.

### Ưu tiên 2 — Hỗ trợ nhận Entity trực tiếp (Props tùy chọn hoặc Adapter `src/adapters/fastgeo.tsx`)
Có hai hướng bổ sung (có thể làm song song):
1. **Thêm props structural trên component `@lib/math`** (ưu tiên cao cho trải nghiệm mượt):
   - `<GeoCircle circle={circum} />` (nhận `{ center: GeoPointInput; radius: number }`) thay cho `center` + `radius` rời.
   - `<GeoLine line={simson} />` (nhận `{ p1: GeoPointInput; p2: GeoPointInput }`) — thậm chí có thể tự nhận biết `line.segment === true` để vẽ như đoạn thẳng!
   - `<GeoPolygon points={tri.vertices} />` (chỉ cần đổi `points: ReadonlyArray<GeoPointInput>`).
2. **Bổ sung adapter `fastgeo` trong `src/adapters/jsCompute.tsx` (hoặc `src/adapters/fastgeo.tsx`):**
   - Các hàm helper gọn: `fromFastGeoPoint`, `fromFastGeoLine`, `fromFastGeoCircle`, `fromFastGeoArc` (tự đổi rad → deg và chuẩn hóa `anticlockwise`), `computeGeoDomains(entities, padding?)` để tính sẵn `xDomain`/`yDomain` cho `GeometryCanvas`.
   - Tách `SceneIRCanvas` dùng interface structural chung (không trói chặt vào `fastcalc/types`) để nhận mượt cả `SceneIR` của `fastgeo`, `fastcalc`, `fastgraph`, `faststats`.

### Ưu tiên 3 — Đồng bộ các hình học còn thiếu trên `GeometryCanvas`
- **Hỗ trợ cung tròn `ArcEntity` trên `GeoCircle` (hoặc thêm `GeoArc`):** Thêm `startAngleRad`, `endAngleRad`, `anticlockwise` (hoặc quy đổi trong adapter) để khớp trực tiếp với `createArc` / `createSector` của `fastgeo`.
- **Cho phép `VectorArrow` (hoặc `GeoVector`) hoạt động trên `GeometryCanvas`:** Hỗ trợ vẽ `VectorEntity` (`{ origin, dx, dy }`) ngay trong hệ tọa độ Euclid không trục số của `GeometryCanvas`.
- **Cân nhắc thêm `GeoConic`:** Vẽ đường ellipse/hyperbola/parabola từ kết quả `createConic` / `computeConic` của `fastgeo`.

---

## 4. Tóm tắt Tác động Sau khi Cải thiện

Nếu áp dụng **Ưu tiên 1 & 2**, mã nguồn trong các ví dụ như `SimsonLine.tsx`, `EulerLine.tsx`, `MiquelPoint.tsx` sẽ rút gọn đáng kể và đọc tự nhiên như viết toán:

```tsx
// Hiện tại:
<GeoCircle center={[circum.center.x, circum.center.y]} radius={circum.radius} />
<GeoPolygon points={[[ptA.x, ptA.y], [ptB.x, ptB.y], [ptC.x, ptC.y]]} />
<GeoLine through={[[simson.p1.x, simson.p1.y], [simson.p2.x, simson.p2.y]]} />
<GeoSegment from={[ptP.x, ptP.y]} to={[ptD.x, ptD.y]} dashed />

// Sau khi cải thiện Remotion-Components:
<GeoCircle circle={circum} />
<GeoPolygon points={tri.vertices} />
<GeoLine line={simson} />
<GeoSegment from={ptP} to={ptD} dashed />
```
