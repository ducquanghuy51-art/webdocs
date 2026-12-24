# Báo cáo: Hệ thống Remotion Components cần thiết để khai thác tối đa sức mạnh của `fastgeo`

Tài liệu này đối chiếu toàn bộ năng lực tính toán của [fastgeo-ver-2](file:///d:/Course%20Business/JS%20Packages/JS-Compute%20Packages/fastgeo-ver-2/src/index.ts) với tập component hiện có trong [@lib/math](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/libs/math/index.ts) và [jsCompute.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/adapters/jsCompute.tsx), từ đó đề xuất danh sách **Remotion Components & Adapters** cần xây dựng để khai thác tối đa sức mạnh của `fastgeo` mà không phải viết helper thủ công trong `src/examples/`.

---

## 1. Đối chiếu hiện trạng: `fastgeo` đã có gì vs `@lib/math` đã phủ tới đâu?

| Nhóm chức năng của `fastgeo` | Hàm tiêu biểu trong `fastgeo-ver-2` | Hiện có ở `@lib/math` / `adapters` | Mức độ bao phủ |
| :--- | :--- | :--- | :--- |
| **Hình học phẳng cơ bản** | `createPoint`, `createLine`, `createTriangle`, `createCircle`, `createVector`, `createMidpoint`, `createAltitude`, `createTriangleCenter` | `GeometryCanvas`, `GeoPoint`, `GeoSegment`, `GeoLine`, `GeoPolygon`, `GeoCircle`, `GeoAngle`, `GeoVector` | **Tốt (~85%)** |
| **Cung, Quạt, Dây cung, Vành khăn** | `createArc`, `createSector`, `createArcMidpoint`, `createChordOfLength`, `createSecant`, `computeCircularSegmentArea`, `computeAnnulusArea` | *Chưa có* (`GeoCircle` chỉ vẽ tròn kín) | **Thiếu (0%)** |
| **Đường Conic (Ellipse, Hyperbol, Parabol)** | `createConic`, `computeConicFoci`, `computeConicAsymptotes`, `computeConicDirectrices`, `computeFocalRadii`, `intersectLineConic` | *Chưa có* (hiện phải tự lấy mẫu đường cong) | **Thiếu (0%)** |
| **Quỹ tích & Cực trị hình học** | `computeLocusSamples`, `computeSweep`, `computeDistanceExtrema`, `solveOptimization` | *Chưa có* | **Thiếu (0%)** |
| **Phép biến hình & Nghịch đảo** | `translate`, `rotate`, `reflect`, `homothety`, `invert`, `transformGeo`, `createSimilarityCenter` | *Chưa có* (ví dụ phải tự tính/vẽ từng ảnh) | **Thiếu (0%)** |
| **Ký hiệu hình học & Kiểm chứng định lý** | `isCollinear`, `isConcurrent`, `isConcyclic`, `isTangent`, `isParallel`, `isPerpendicular`, `assertRelation`, `computeRadicalAxis`, `computeBitangents` | Mới có `GeoAngle` (góc/góc vuông); thiếu ký hiệu đoạn bằng nhau, song song, badge kiểm chứng | **Mới 20%** |
| **Hình học 3D & Oxyz nâng cao** | `createLine3D`, `createPlane`, `createSphere`, `intersectSpherePlane`, `intersectLinePlane`, `intersectPlanes`, `projectPointOnPlane`, `solveLinePlaneExtrema` | `Space3DCanvas`, `Polyhedron3D`, `SpaceSegment`, `SpacePlaneSlice`, `DihedralAngleMarker`, `OxyzAxes` | **Trung bình (~50%)** |
| **SceneIR & Adapter dữ liệu** | `buildScene`, `createSceneBuilder`, `createFigure`, `project3D` | `SceneIRCanvas` (mới hỗ trợ `line`, `polyline`, `circle`, `rect`, `text`) | **Cơ bản (~45%)** |

---

## 2. Danh sách các Remotion Component cần xây dựng (chia theo mức ưu tiên)

### Nhóm P0 — Bổ sung nền tảng Hình học phẳng 2D (Dùng ngay cho THCS, THPT, HSG)

#### 1. `GeoArc` & `GeoSector` (`@lib/math`)
- **Khai thác API `fastgeo`:** `createArc`, `createSector`, `createArcMidpoint`, `computeCircularSegmentArea`, `computeAnnulusArea`.
- **Vai trò:** Vẽ cung tròn mở (`startAngle` $\rightarrow$ `endAngle`), hình quạt tô màu, hình viên phân hoặc hình vành khăn giữa hai đường tròn đồng tâm.
- **Props cốt lõi:**
  - `center: GeoPointInput`, `radius: number`, `startAngleDeg: number`, `endAngleDeg: number` (hoặc nhận trực tiếp object `Arc` / `Sector` từ `fastgeo`).
  - `variant?: 'arc' | 'sector' | 'segment' | 'annulus'`, `innerRadius?: number` (cho vành khăn).
  - `showMidpoint?: boolean`, `arrowEnd?: boolean` (minh họa chiều quay / số đo cung).
- **Chuyển động:** Quét cung mượt theo `frame` (`startAngle` $\rightarrow$ `endAngle`) và fill mờ dần (`fillOpacity`).
- **Hưởng lợi trực tiếp:** Các bài Đường tròn THCS (`FastGeo_THCS_02a` đến `02f`), góc nội tiếp/góc tạo bởi tiếp tuyến và dây cung, tính diện tích quạt/viên phân.

#### 2. `GeoSegmentMark` / `GeoRelationMarks` (`@lib/math`)
- **Khai thác API `fastgeo`:** `computeDistance`, `isParallel`, `isPerpendicular`, `computeSegmentRatio`.
- **Vai trò:** Vẽ ký hiệu chuẩn sách giáo khoa trên hình học phẳng mà hiện tại phải vẽ tay bằng `<line>`/`<path>`:
  - **Đánh dấu đoạn bằng nhau:** 1 gạch, 2 gạch, 3 gạch chéo tại trung điểm đoạn thẳng (`tickCount: 1 | 2 | 3`).
  - **Đánh dấu song song:** 1 hoặc 2 mũi tên nhỏ nằm trên đoạn/đường thẳng (`parallelMark: 1 | 2`).
  - **Ký hiệu đường tròn phụ trợ / tiếp tuyến:** Nhấn mạnh điểm tiếp xúc (`tangentDot`) tại tiếp điểm của `computeTangentPoints` / `computeBitangents`.
- **Chuyển động:** Hiện nét đánh dấu sau khi các đoạn thẳng tương ứng đã vẽ xong (`delayFrames`).

#### 3. `TheoremAssertionBadge` (`@lib/math` hoặc `@lib/general`)
- **Khai thác API `fastgeo`:** `isCollinear`, `isConcurrent`, `isConcyclic`, `isTangent`, `isParallel`, `isPerpendicular`, `assertRelation`, `computePower`.
- **Vai trò:** Biến kết quả kiểm chứng toán học thực tế của `fastgeo` (trả về `boolean` hoặc giá trị sai số/phương tích) thành thẻ xác nhận trực quan trong video (ví dụ: `"✓ Thẳng hàng (Euler Line)"`, `"✓ 4 điểm đồng viên"`, `"P(M/(O)) = R² - OM²"`).
- **Lợi ích:** Tận dụng nhóm hàm **Predicates & Theorem Assertions** rất mạnh của `fastgeo` để chứng minh trực tiếp ngay trên khung hình, thay vì chỉ viết chữ tĩnh.

---

### Nhóm P1 — Khai thác Hình học THPT, HSG & Olympiad (Conic, Biến hình, Quỹ tích)

#### 4. `GeoConic` (`@lib/math`)
- **Khai thác API `fastgeo`:** `createConic`, `computeConicFoci`, `computeConicAsymptotes`, `computeConicDirectrices`, `computeFocalRadii`, `intersectLineConic`.
- **Vai trò:** Vẽ chính xác và có animation cho cả 3 đường Conic (**Ellipse**, **Hyperbol**, **Parabol**) trực tiếp từ tham số hoặc entity `Conic` của `fastgeo`.
- **Props cốt lõi:**
  - `conic` (entity từ `fastgeo` hoặc `{ kind: 'ellipse' | 'hyperbola' | 'parabola', center, a, b, p, rotationDeg }`).
  - `showFoci?: boolean` (tự chấm $F_1, F_2$ từ `computeConicFoci`), `showAsymptotes?: boolean` (2 đường tiệm cận nét đứt cho Hyperbol), `showDirectrices?: boolean` (đường chuẩn).
  - `focalPoint?: GeoPointInput` (vẽ 2 bán kính qua tiêu $MF_1, MF_2$ từ `computeFocalRadii` để minh họa tính chất $MF_1 + MF_2 = 2a$ hoặc $|MF_1 - MF_2| = 2a$).
- **Hưởng lợi trực tiếp:** `FastGeo_THPT_02f_BaDuongConic.tsx` và các bài quỹ tích Conic.

#### 5. `GeoTransformMorph` (`@lib/math`)
- **Khai thác API `fastgeo`:** `translate`, `rotate`, `reflect`, `homothety`, `invert`, `transformGeo`, `createSimilarityCenter`.
- **Vai trò:** Diễn hoạt quá trình biến hình từ **Hình gốc ($F$)** sang **Hình ảnh ($F'$)** một cách trực quan theo `frame`:
  - **Tịnh tiến (`translate`):** Vẽ vector tịnh tiến $\vec{v}$ + hình gốc trượt mượt tới vị trí ảnh.
  - **Quay (`rotate`):** Vẽ tâm quay $O$ + cung góc quay $\alpha$ + hình quay theo cung.
  - **Đối xứng trục/tâm (`reflect`):** Vẽ trục đối xứng $d$ (hoặc tâm $I$) + các đường gióng vuông góc nét đứt nối cặp điểm đối xứng.
  - **Vị tự (`homothety`):** Vẽ tâm vị tự $O$ + các tia $O \rightarrow A \rightarrow A'$ + hình phóng to/thu nhỏ theo tỷ số $k$.
  - **Nghịch đảo (`invert`):** Vẽ đường tròn nghịch đảo $(O, R)$ + tia nối $O - M - M'$ thỏa $OM \cdot OM' = R^2$, hỗ trợ biến đường thẳng thành đường tròn qua $O$ và ngược lại.
- **Hưởng lợi trực tiếp:** `FastGeo_THPT_02e_PhepBienHinhPhang.tsx`, `FastGeo_Oly_03a_PhepNghichDao.tsx`, `03b_NghichDaoDoiXung.tsx`, `03c_PhepViTuQuay.tsx`.

#### 6. `GeoLocus` & `GeoSweep` (`@lib/math`)
- **Khai thác API `fastgeo`:** `computeLocusSamples`, `computeSweep`, `computeDistanceExtrema`, `solveOptimization`.
- **Vai trò:**
  - `GeoLocus`: Nhận mảng điểm mẫu từ `computeLocusSamples`, vẽ đường quỹ tích xuất hiện dần theo chuyển động của **điểm điều khiển $M(t)$** và **điểm phụ thuộc $N(t)$** (có thể hiển thị đồng thời đoạn nối $MN$ và vết quỹ tích để học sinh thấy rõ "khi $M$ chạy trên đường tròn thì $N$ vạch ra đường gì").
  - `GeoSweep`: Nhận kết quả từ `computeSweep` / `computeDistanceExtrema`, tô vùng quét hoặc hiển thị thanh trượt giá trị $d(t)$ chạm cực tiểu/cực đại (min/max).

---

### Nhóm P2 — Hình học Không gian 3D & Oxyz (`@lib/math`)

#### 7. `SpaceSphere` (`@lib/math`)
- **Khai thác API `fastgeo`:** `createSphere`, `intersectSpherePlane`, `intersectLineSphere`, `computeSphereSectionRadius`, `computeSolidMetrics`.
- **Vai trò:** Vẽ mặt cầu 3D trong `Space3DCanvas` (với vòng xích đạo 3D, nét khuất đứt/nét thấy liền) và tự động vẽ **đường tròn thiết diện** khi cắt bởi mặt phẳng (`intersectSpherePlane`) kèm bán kính thiết diện $r = \sqrt{R^2 - d^2}$.

#### 8. `SpacePlane` & `SpaceVector3D` (`@lib/math`)
- **Khai thác API `fastgeo`:** `createPlane`, `createLine3D`, `intersectLinePlane`, `intersectPlanes`, `projectPointOnPlane`, `solveLinePlaneExtrema`, `computeCrossProduct`.
- **Vai trò:**
  - `SpacePlane`: Vẽ lát cắt mặt phẳng hình bình hành trong không gian 3D (có lưới nhẹ bên trong, vector pháp tuyến $\vec{n}$ và giao tuyến với mặt phẳng khác từ `intersectPlanes`).
  - `SpaceVector3D`: Vẽ vector 3D trong `Space3DCanvas` / `OxyzAxes` kèm đường gióng tọa độ $(x, y, z)$ và hình chiếu vuông góc xuống mặt phẳng $(Oxy)$ hoặc mặt phẳng bất kỳ (`projectPointOnPlane`).
- **Hưởng lợi trực tiếp:** `FastGeo_THPT_03a` đến `03f` (`GiaoTuyenSongSong`, `BaMatPhangCatNhau`, `ThalesKhongGian`, `BaDuongVuongGoc`, `GiaiTichOxyz`).

---

## 3. Nâng cấp Cầu nối (`GeometryContext` & `adapters/jsCompute.tsx`)

Để lập trình viên viết bài giảng bằng `fastgeo` **trực tiếp truyền entity vào component mà không cần tự bóc tách tọa độ**:

1. **Mở rộng `GeometryContext` (`src/libs/math/GeometryContext.tsx`):**
   - Hỗ trợ trực tiếp `Arc`, `Sector`, `Conic` trong `computeGeoDomains(...)` để khung hình tự động căn lề (auto-fit viewport) chính xác cho cả đường tròn, cung tròn và đường Conic.
2. **Nâng cấp `SceneIRCanvas` (`src/adapters/jsCompute.tsx`):**
   - Bổ sung render cho các primitive hình học nâng cao nếu `fastgeo/ir` xuất ra (`arc`, `sector`, `polygon` tô bóng, `dashed` stroke, và `latex` text thông qua `<foreignObject><Latex /></foreignObject>` thay vì `<text>` thuần để đồng bộ chuẩn KaTeX của `AGENTS.md`).
   - Hỗ trợ ánh xạ màu tự động từ `useVideoTheme()` khi `SceneIR` không chỉ định màu cứng, giúp `SceneIRCanvas` đổi theme `Dark / Light / Paper / High Contrast` mượt mà.
3. **Helper chuyển đổi `fromFastGeo*` trong `src/adapters/jsCompute.tsx`:**
   - `fromFastGeoScene(scene, theme)` — tự gán màu theo theme và tách layer animation tuần tự (`axes` $\rightarrow$ `shapes` $\rightarrow$ `marks` $\rightarrow$ `labels`).
   - `fromFastGeoPoints(pointsRecord)` — chuyển nhanh tập điểm từ `fastgeo` sang mảng `GeoBoundableInput` cho `GeometryCanvas`.

---

## 4. Lộ trình triển khai đề xuất (3 Wave)

| Wave | Phạm vi | Mục tiêu chính |
| :--- | :--- | :--- |
| **Wave 1 (Nền tảng 2D)** | `GeoArc`, `GeoSector`, `GeoSegmentMark`, `TheoremAssertionBadge` | Phủ 100% hình học đường tròn THCS & ký hiệu chứng minh định lý HSG |
| **Wave 2 (Chuyển động & Hình học cao cấp)** | `GeoConic`, `GeoTransformMorph`, `GeoLocus`, `GeoSweep` | Khai thác trọn vẹn Conic, Phép biến hình, Nghịch đảo & Quỹ tích Olympiad |
| **Wave 3 (3D & Adapter)** | `SpaceSphere`, `SpacePlane`, `SpaceVector3D`, nâng cấp `SceneIRCanvas` & `GeometryContext` | Phủ hình học không gian THPT/Oxyz và đồng bộ theme/LaTeX cho `fastgeo/ir` |

> **Kết luận:** Nếu hoàn thiện **8 nhóm component/adapter** trên (ưu tiên Wave 1 và Wave 2 trước), bộ thư viện `@lib/math` sẽ khai thác được **~95% sức mạnh tính toán của `fastgeo-ver-2`**, giúp mọi bài giảng từ THCS đến Olympiad chỉ cần lắp ghép component thuần túy mà không cần viết thêm helper vẽ tay.
