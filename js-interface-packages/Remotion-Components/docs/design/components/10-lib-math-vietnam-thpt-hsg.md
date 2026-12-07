# 10. Thiết kế Cải tiến Toàn diện `@lib/math` cho Toán THPT & HSG Việt Nam

Tài liệu này đánh giá thực trạng `@lib/math` hiện tại và đề xuất kiến trúc mở rộng toàn diện nhằm phục vụ sản xuất video giảng dạy **Toán THPT (chương trình GDPT 2018: Lớp 10–12, ôn thi Tốt nghiệp THPT)** và **Bồi dưỡng Học sinh giỏi (HSG Tỉnh, HSG Quốc gia VMO)** trên Remotion, đồng thời vẫn tương thích chế độ render web tĩnh (`useSafeFrame()` / `StaticFrameProvider`).

---

## 1. Đánh giá thẳng thắn hiện trạng `@lib/math`

### 1.1. Quy mô hiện tại quá mỏng
Hiện tại `src/libs/math/` mới có **5 component** (`CoordinatePlane`, `AnimatedCurve`, `ShadedArea`, `VectorArrow`, `FormulaReveal`) và `CoordinateContext`. Bộ này mới chỉ đủ cho một bài minh họa tích phân đơn giản (`DefiniteIntegral.tsx` — tính $\int_0^2 x^2\,dx$), chưa đáp ứng được phần lớn cấu trúc bài giảng Toán phổ thông và HSG.

### 1.2. Các hạn chế kỹ thuật ngay trong 5 component hiện có

| Component hiện tại | Giới hạn thực tế khi làm video Toán THPT / HSG |
| :--- | :--- |
| `CoordinatePlane` | • Không có mũi tên ở đầu dương trục $Ox, Oy$ và nhãn gốc tọa độ $O$ chuẩn SGK Việt Nam.<br>• `buildAutoTicks()` chỉ sinh bước nguyên `1` (`Math.ceil` → `Math.floor`): gãy hoàn toàn khi miền giá trị là `[0, 100]`, `[-0.2, 0.2]` hoặc lượng giác `[-\pi, 2\pi]`.<br>• Thiếu `clipPath` cho vùng vẽ `plotBounds`: đồ thị có tiệm cận đứng hoặc hàm bậc cao dễ vẽ tràn ra ngoài khung trục.<br>• Chưa có tùy chọn khóa tỷ lệ đơn vị `1:1` (`aspectRatio="equal"`): đường tròn $(x-a)^2+(y-b)^2=R^2$ bị méo thành elip khi `width` và `height` khác tỷ lệ domain. |
| `AnimatedCurve` | • Chỉ vẽ được hàm liên tục đơn nhánh $y = f(x)$. Gặp hàm phân thức (như $y = \frac{2x-1}{x-1}$) hoặc $\tan x$ sẽ nối một đường chéo xấu xí xuyên qua tiệm cận đứng hoặc lỗi `NaN`.<br>• Chưa hỗ trợ đồ thị tham số $(x(t), y(t))$, hàm ẩn/conic, hay nét đứt (cho tiệm cận, đường phụ). |
| `ShadedArea` | • Chỉ tô một chiều theo `fn(x)` và `lowerFn(x)` với wipe trái-phải; chưa hỗ trợ họa tiết gạch chéo (`hatch`) chuẩn SGK cho **miền nghiệm bất phương trình**, chưa tự xử lý hai đường cong cắt nhau đổi vị trí trên/dưới, và chưa minh họa được **tổng Riemann** hay **khối tròn xoay**. |
| `VectorArrow` | • Chỉ vẽ mũi tên thẳng với offset nhãn cố định `28px` (dễ đè lên trục hoặc đường cong khác).<br>• Thiếu component đi kèm để đánh dấu điểm $M(x_0, y_0)$ cùng 2 đường gióng nét đứt vuông góc xuống $Ox, Oy$ — thao tác xuất hiện trong hầu hết mọi bài đồ thị THPT. |
| `FormulaReveal` | • Chỉ hiện **1 công thức tĩnh** bằng `Fade` + `SpringSlide`. Chưa có cơ chế biến đổi đại số nhiều dòng (căn thẳng dấu `=`, `\Leftrightarrow`, `\Rightarrow`), highlight phần tử đang biến đổi, gạch chéo triệt tiêu, hay ghi chú giải thích phép biến đổi bằng tiếng Việt bên cạnh. |

### 1.3. Các mảng chuyên đề Toán THPT & HSG hoàn toàn bị bỏ trống
- **Khảo sát hàm số (THPT trọng tâm)**: Không có **Bảng biến thiên (BBT)**, **Bảng xét dấu**, **Đường tiệm cận**, **Tiếp tuyến trượt tại điểm**, **Cực trị**.
- **Đại số & Bất đẳng thức**: Không có **Trục số biểu diễn tập hợp/nghiệm** (ký hiệu `( )`, `[ ]` chuẩn SGK VN), không có **Biến đổi từng bước** hay **Ghép cặp đánh giá BĐT** (AM-GM/Cô-si, Cauchy-Schwarz, điểm rơi).
- **Hình học phẳng (Oxy & HSG Hình học)**: Không có hệ dựng hình Euclid (điểm, đoạn thẳng kèm ký hiệu bằng nhau `|`, `||`, cung góc, góc vuông, đường tròn, tiếp tuyến, dựng hình phụ từng bước), không có **Đường tròn lượng giác**.
- **Hình học không gian & $Oxyz$ (Lớp 11–12)**: Không có công cụ vẽ hình chóp, lăng trụ, hình hộp, nón, trụ, mặt cầu theo phép chiếu chuẩn SGK (phân biệt nét thấy liền / nét khuất đứt), thiết diện, góc phẳng nhị diện, hệ trục $Oxyz$.
- **Tổ hợp, Xác suất & Dãy số (GDPT 2018 & HSG)**: Không có **Cây xác suất có điều kiện / Bayes**, **Sơ đồ Ven**, **Lưới ô vuông / Bàn cờ**, **Đồ thị mạng nhện dãy số (Cobweb plot)** hay **Vòng đồng dư**.

---

## 2. Bản đồ nhu cầu theo Chương trình Toán Việt Nam (THPT & HSG)

| Mảng kiến thức | Nội dung giảng dạy trọng tâm | Thành phần trực quan đặc thù cần có |
| :--- | :--- | :--- |
| **Giải tích 11–12** | Đơn điệu, cực trị, GTLN-GTNN, tiệm cận, tương giao, khảo sát hàm bậc 3 / phân thức, tiếp tuyến, tích phân, thể tích tròn xoay | `VariationTable`, `SignTable`, `CoordinatePlane` (v2), `AnimatedCurve` (đa nhánh/tiệm cận), `AsymptoteLine`, `TangentLine`, `PointMarker`, `RiemannSum`, `SolidOfRevolution` |
| **Đại số 10–12 & BĐT HSG** | Tập hợp số, bất phương trình bậc nhất/hai ẩn, biến đổi tương đương, định lý Vi-ét, BĐT Cô-si/Cauchy-Schwarz/Schur | `NumberLine`, `HalfPlaneRegion`, `StepDerivation`, `TermGrouping` |
| **Lượng giác & Số phức** | Đường tròn lượng giác, phương trình lượng giác, biểu diễn hình học số phức $z = a + bi$ | `UnitCircle`, `GeoAngle`, `VectorArrow` (v2) |
| **Hình học phẳng & HSG** | Tam giác, đường tròn nội/ngoại tiếp, tứ giác nội tiếp, đường thẳng Euler, dựng đường phụ | `GeometryCanvas`, `GeoPoint`, `GeoSegment`, `GeoLine`, `GeoCircle`, `GeoPolygon`, `GeoAngle` |
| **Hình học không gian & $Oxyz$** | Hình chóp `S.ABCD`, lăng trụ, thiết diện, đường cao, khoảng cách, **góc phẳng nhị diện** (GDPT 2018), tọa độ $Oxyz$ | `Space3DCanvas`, `Polyhedron3D`, `SpaceSegment`, `SpacePlaneSlice`, `DihedralAngleMarker`, `OxyzAxes` |
| **Tổ hợp, Xác suất & Dãy số** | **Xác suất có điều kiện & Bayes** (Lớp 12 mới), đếm lưới/tô màu, **dãy số truy hồi $u_{n+1}=f(u_n)$**, đồng dư số học | `ProbabilityTree`, `VennDiagram`, `CombinatorialGrid`, `CobwebPlot`, `ModularCircle` |

---

## 3. Kiến trúc Mở rộng & Thay đổi tại `@lib/core`

Theo quy tắc DAG bắt buộc trong `AGENTS.md` và `docs/design/components/README.md`, `@lib/math` **chỉ được import từ `@lib/core`**, tuyệt đối không import chéo từ `@lib/physics`, `@lib/charts` hay `@lib/general`. Vì vậy, một số primitive dùng chung hoặc lõi LaTeX/geometry cần bổ sung gọn tại `@lib/core`.

### 3.1. Cấu trúc thư mục đề xuất trong `src/libs/math/`

Chia nhóm theo domain bên trong `src/libs/math/` để dễ bảo trì khi số lượng component tăng lên `25–30` file, nhưng vẫn re-export thống nhất qua `src/libs/math/index.ts`:

```text
src/libs/math/
├── index.ts                      # Public API export toàn bộ @lib/math
├── package.json
├── core/                         # Hệ trục & lớp vẽ hàm số cơ bản (nâng cấp từ bản hiện tại)
│   ├── CoordinateContext.tsx     # Bổ sung aspectMode, plotClipId, tickFormatters
│   ├── CoordinatePlane.tsx       # Nâng cấp mũi tên, gốc O, tick thông minh, clipPlot
│   ├── AnimatedCurve.tsx         # Nâng cấp xử lý tiệm cận/gián đoạn + tham số
│   ├── ShadedArea.tsx            # Nâng cấp pattern gạch chéo + vùng giao 2 đường
│   ├── VectorArrow.tsx           # Nâng cấp style nét đứt + định vị nhãn thông minh
│   ├── PointMarker.tsx           # Điểm (x0, y0) + đường gióng nét đứt xuống Ox, Oy
│   └── FormulaReveal.tsx         # Giữ API cũ + thêm đóng khung/highlight
├── calculus/                     # Giải tích & Khảo sát hàm số (THPT trọng tâm)
│   ├── VariationTable.tsx        # Bảng biến thiên (BBT) động từng bước
│   ├── SignTable.tsx             # Bảng xét dấu đa dòng
│   ├── AsymptoteLine.tsx         # Tiệm cận đứng, ngang, xiên kèm nhãn
│   ├── TangentLine.tsx           # Tiếp tuyến tại x0 (hỗ trợ điểm trượt động)
│   ├── RiemannSum.tsx            # Hình chữ nhật xấp xỉ tích phân
│   └── SolidOfRevolution.tsx     # Mô phỏng khối tròn xoay 2.5D quanh Ox
├── algebra/                      # Đại số, Tập hợp & Chứng minh từng bước
│   ├── StepDerivation.tsx        # Chuỗi biến đổi nhiều dòng có căn dấu & chú thích
│   ├── NumberLine.tsx            # Trục số 1D, khoảng/đoạn chuẩn ngoặc VN, hợp/giao
│   ├── HalfPlaneRegion.tsx       # Miền nghiệm bất phương trình bậc nhất 2 ẩn
│   └── TermGrouping.tsx          # Ngoặc nhọn SVG chú thích/ghép cặp hạng tử BĐT
├── geometry2d/                   # Hình học phẳng Euclid & Lượng giác
│   ├── GeometryCanvas.tsx        # Canvas 2D khóa tỷ lệ 1:1 mặc định
│   ├── GeoPrimitives.tsx         # GeoPoint, GeoSegment (tick marks), GeoLine, GeoPolygon
│   ├── GeoCircle.tsx             # Đường tròn, cung tròn, tiếp tuyến
│   ├── GeoAngle.tsx              # Cung góc, ký hiệu góc vuông, góc nhiều cung
│   └── UnitCircle.tsx            # Đường tròn lượng giác (sin, cos, tan, cot)
├── spatial3d/                    # Hình học không gian SGK & Hệ Oxyz (SVG thuần)
│   ├── Space3DContext.tsx        # Camera/phép chiếu Cavalier & Perspective
│   ├── Space3DCanvas.tsx         # Khung <svg> 3D→2D deterministic
│   ├── Polyhedron3D.tsx          # Chóp, lăng trụ, hình hộp + tự động nét khuất/thấy
│   ├── SpacePrimitives.tsx       # SpacePoint, SpaceSegment, SpacePlaneSlice, DihedralAngleMarker
│   └── OxyzAxes.tsx              # Hệ trục tọa độ không gian Oxyz
└── discrete/                     # Tổ hợp, Xác suất, Dãy số & Số học (HSG + GDPT 2018)
    ├── ProbabilityTree.tsx       # Cây xác suất có điều kiện & công thức Bayes
    ├── VennDiagram.tsx           # Sơ đồ Ven 2–3 tập hợp
    ├── CobwebPlot.tsx            # Mạng nhện dãy truy hồi trong CoordinatePlane
    ├── CombinatorialGrid.tsx     # Lưới ô vuông / bàn cờ / đường đi
    └── ModularCircle.tsx         # Vòng tròn đồng dư mod m
```

### 3.2. Nâng cấp cần thiết tại `@lib/core`

1. **Hàm toán học thuần trong `src/libs/core/geometry.ts`**:
   - `niceTickValues(domain, targetCount)`: Sinh mốc chia đẹp (`0.5`, `1`, `2`, `5`, `10`...) thay cho bước cố định `1`.
   - `sampleCurveSegments(fn, fromX, toX, samples, yBounds, jumpThreshold)`: Chia đồ thị thành **nhiều đoạn polyline** (`Point2D[][]`), tự động ngắt đoạn khi gặp `NaN`, `Infinity`, hoặc bước nhảy dọc vượt ngưỡng (để vẽ đúng tiệm cận đứng của phân thức hữu tỉ và $\tan x$).
   - `projectCavalier3D(p, angleRad, foreshortening)` & `projectOrbit3D(p, yaw, pitch, perspective)`: Phép chiếu 3D → 2D thuần túy không phụ thuộc Three.js, dùng cho `spatial3d/`.
   - `intersectLines2D`, `pointToLineDistance`, `angleBetweenVectors`: Dùng cho dựng hình phẳng và tự động đặt nhãn tránh đè cạnh.

2. **Nâng cấp `SvgLatex` và giải quyết lỗi Tiếng Việt trong KaTeX (`src/libs/core/Latex.tsx` & `katex.css`)**:
   - Như đã phân tích tại `docs/reviews/typography-review.md`, KaTeX mặc định không chứa glyph tiếng Việt có dấu trong `KaTeX_Main`, dẫn đến lỗi nhảy font `Times New Roman` khi viết `\text{Tiếng Việt}`.
   - **Quy tắc bắt buộc cho `@lib/math` mới**:
     - Tách riêng phần **công thức toán** (render qua `<Latex>` / `<SvgLatex>`) và phần **chú thích tiếng Việt** (render bằng `theme.typography.fontFamily` thông qua HTML/SVG `<text>`, ví dụ cột giải thích trong `StepDerivation` hoặc nhãn `"Không xác định"`).
     - Bổ sung rule trong `@lib/core/katex.css` cho `.katex .text` sử dụng font dự phòng hỗ trợ tiếng Việt tốt hơn trong trường hợp buộc phải chèn chữ Việt ngắn trong biểu thức (như `\text{ với } x > 0`).
   - Nâng cấp `SvgLatex` thêm:
     - `vAnchor?: 'top' | 'center' | 'bottom'` (hiện tại cố định `center`).
     - `halo?: boolean | string` (vẽ lớp nền/viền mờ màu `theme.colors.background` phía sau chữ để nhãn điểm $A, B$ hay số trên trục không bị đường lưới cắt ngang).
     - `rotation?: number` (xoay nhãn song song cạnh nghiêng trong hình học).

3. **Mở rộng `VideoTheme` trong `src/libs/core/tokens.ts`**:
   - Bổ sung nhóm màu ngữ nghĩa toán học tùy chọn `mathColors` (hỗ trợ cả `DARK_THEME` bảng đen/3Blue1Brown lẫn `LIGHT_THEME` bảng trắng/SGK Việt Nam):
     - `curvePrimary`, `curveSecondary`, `curveTertiary` (khi vẽ nhiều đồ thị tương giao $f(x)$ và $g(x)$)
     - `asymptote` (tiệm cận), `tangent` (tiếp tuyến), `hiddenEdge` (nét khuất hình không gian), `positiveSign` / `negativeSign` (dấu `+`/`-` trong BBT).

---

## 4. Đặc tả Chi tiết Các Component Trọng tâm

### Nhóm A — Nâng cấp 5 Component hiện có (Tương thích ngược 100%)

#### A.1. `CoordinatePlane` (v2)
Bổ sung props tùy chọn (giữ nguyên mặc định an toàn):
```ts
export type TickFormatPreset = 'number' | 'pi' | ((value: number) => string);

export interface CoordinatePlaneV2Props extends CoordinatePlaneProps {
  aspectRatio?: 'auto' | 'equal';         // 'equal' ép tỷ lệ px/đơn vị Ox = Oy
  showArrows?: boolean;                   // Mặc định true: mũi tên đầu dương Ox, Oy
  originLabel?: string | false;           // Mặc định 'O' khi có gốc (0,0)
  xStep?: number;                         // Bước chia tùy chỉnh (hoặc tự động niceTick)
  yStep?: number;
  xTickFormat?: TickFormatPreset;         // 'pi' tự format -pi/2, pi, 3pi/2 thành LaTeX
  yTickFormat?: TickFormatPreset;
  showMinorGrid?: boolean;
  clipPlot?: boolean;                     // Mặc định true: cắt mọi layer con trong plotBounds
}
```
- **Lưu ý triển khai**: Khi `aspectRatio === 'equal'`, `CoordinatePlane` tự điều chỉnh `yDomain` (hoặc thu hẹp `plotBounds`) sao cho $1$ đơn vị theo $Ox$ bằng đúng $1$ đơn vị theo $Oy$ tính theo pixel.

#### A.2. `AnimatedCurve` (v2)
```ts
export interface AnimatedCurveV2Props extends AnimatedCurveProps {
  parametric?: (t: number) => [number, number]; // Vẽ đường cong tham số (elip, cycloid...)
  tDomain?: [number, number];
  discontinuityThreshold?: number;        // Mặc định: 0.7 * (yDomain[1] - yDomain[0])
  asymptotes?: number[];                  // Hoành độ tiệm cận đứng biết trước để tách nhánh chính xác
  dashed?: boolean;
  strokeDasharray?: string;
}
```
- **Cơ chế**: Khi dùng `fn(x)`, tách thành mảng nhiều nhánh `segments: Point2D[][]` tại các điểm tiệm cận/gián đoạn. Animation `progress` phân bổ theo tỷ lệ độ dài từng nhánh để nét vẽ chạy liên tục từ trái sang phải qua các nhánh một cách mượt mà.

#### A.3. `ShadedArea` (v2)
```ts
export interface ShadedAreaV2Props extends ShadedAreaProps {
  pattern?: 'solid' | 'hatch' | 'crosshatch'; // 'hatch' cho miền nghiệm BPT
  hatchAngle?: number;                        // Mặc định 45 độ
  hatchSpacing?: number;
}
```
- Dùng `<pattern id={patternId}>` kết hợp `React.useId()` để gạch chéo chuẩn sách giáo khoa khi minh họa miền nghiệm hoặc phân biệt 2 miền tích phân $S_1, S_2$.

#### A.4. `PointMarker` (Mới — Bổ sung vào bộ lõi tọa độ)
Thành phần cực kỳ thiết yếu để đánh dấu cực trị, giao điểm, tọa độ điểm trên đồ thị:
```ts
export interface PointMarkerProps {
  x: number;
  y: number;
  label?: string;                  // LaTeX, vd: "A(1; 2)" hoặc "M"
  labelPosition?: 'top' | 'bottom' | 'left' | 'right' | 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
  color?: string;
  radius?: number;                 // Mặc định 7
  filled?: boolean;                // false cho điểm rỗng (hàm gián đoạn)
  projectToAxes?: boolean;         // Vẽ 2 đường gióng nét đứt vuông góc xuống Ox và Oy
  xTickLabel?: string;             // Nhãn LaTeX tại chân gióng trên Ox (vd: "x_0")
  yTickLabel?: string;             // Nhãn LaTeX tại chân gióng trên Oy (vd: "y_{CĐ}")
  delayFrames?: number;
  durationFrames?: number;
}
```
- **Cơ chế animation**: Đường gióng nét đứt mọc từ điểm $(x, y)$ chiếu về hai trục, rồi điểm tròn nảy lên (`spring`) và nhãn xuất hiện với `halo` tránh đè lưới.

---

### Nhóm B — Giải tích & Khảo sát hàm số (`calculus/`)

#### B.1. `VariationTable` (Bảng biến thiên — Ưu tiên P0)
Đây là component đặc trưng nhất của Toán THPT Việt Nam (cả trong khảo sát hàm số lớp 12, tìm $m$ đơn điệu/cực trị, và chứng minh BĐT bằng khảo sát hàm).

```ts
export type DerivativeCellMark =
  | '+'
  | '-'
  | '0'
  | 'undefined'      // Một gạch hoặc chữ không xác định
  | 'double-bar';    // Hai gạch đứng || (điểm gián đoạn của hàm phân thức, căn thức)

export interface VariationColumnNode {
  x: string;                         // LaTeX: '-\\infty', '0', '1', '+\\infty'
  derivativeMark?: '0' | 'double-bar' | 'none'; // Ký hiệu tại cột x trên dòng y'
  yPosition?: 'top' | 'middle' | 'bottom';      // Vị trí thẳng đứng của giá trị y
  yValue?: string;                   // Giá trị khi liên tục: '4', '0', 'y_{CĐ}'
  yLeft?: string;                    // Giới hạn trái khi là 'double-bar': '+\\infty'
  yRight?: string;                   // Giới hạn phải khi là 'double-bar': '-\\infty'
  yDoubleBar?: boolean;              // Vẽ vạch || xuyên xuống dòng y
}

export interface VariationInterval {
  sign: '+' | '-' | 'none';          // Dấu trên khoảng (cột i -> i+1)
  trend: 'up' | 'down' | 'flat';     // Chiều mũi tên trên dòng y
  shadeForbidden?: boolean;          // Gạch chéo vùng hàm không xác định (như \sqrt{x^2-1})
}

export interface VariationTableProps {
  variableLabel?: string;            // Mặc định 'x'
  derivativeLabel?: string;          // Mặc định "y'" (hoặc "f'(x)")
  functionLabel?: string;            // Mặc định 'y' (hoặc "f(x)")
  nodes: VariationColumnNode[];      // n mốc trên dòng x
  intervals: VariationInterval[];    // n - 1 khoảng giữa các mốc
  width?: number;                    // Mặc định 980
  rowHeights?: [number, number, number]; // [64, 64, 150]
  highlightColumn?: number;          // Tô sáng cột cực trị
  revealMode?: 'all' | 'sequential'; // 'sequential': khung → x → 0/|| → dấu y' → mũi tên + cực trị
  delayFrames?: number;
  stepFrames?: number;               // Số frame cho mỗi pha trong chế độ sequential
}
```

- **Cơ chế dựng SVG**:
  - Vẽ toàn bộ bằng `<svg>` inline để các mũi tên chéo (`↗`, `↘`) nối **chính xác** từ tọa độ hộp giá trị `y` bên trái sang hộp giá trị `y` bên phải mà không bị lệch khi đổi cỡ chữ hoặc đổi số cột.
  - Vạch không xác định `||` vẽ bằng 2 `<line>` song song cách nhau `6px` xuyên qua dòng $y'$ (và xuống dòng $y$ nếu `yDoubleBar = true`).
  - Mũi tên biến thiên animate bằng `strokeDashoffset` theo từng khoảng từ trái sang phải, kết hợp đầu mũi tên `<polygon>` trượt theo đầu nét vẽ.

#### B.2. `SignTable` (Bảng xét dấu — Ưu tiên P0)
Phục vụ xét dấu nhị thức bậc nhất, tam thức bậc hai, phân thức và phương pháp khoảng:
```ts
export interface SignTableRow {
  label: string;                     // LaTeX: "x - 1", "x^2 - 4", "f(x)"
  marks: Array<'0' | 'double-bar' | '|'>; // Tại từng mốc x (| là đường gióng không phải nghiệm)
  signs: Array<'+' | '-' | 'forbidden'>;  // Trên từng khoảng
}

export interface SignTableProps {
  variableLabel?: string;
  xValues: string[];                 // ['-\\infty', '-2', '1', '2', '+\\infty']
  rows: SignTableRow[];              // Dòng cuối thường là tích/thương kết quả
  highlightRow?: number;
  highlightSigns?: '+' | '-';        // Tô nền nhẹ các khoảng nghiệm thỏa mãn
  width?: number;
  delayFrames?: number;
  rowStaggerFrames?: number;
}
```

#### B.3. `AsymptoteLine` & `TangentLine` (Ưu tiên P1)
- **`AsymptoteLine`**:
  ```ts
  export interface AsymptoteLineProps {
    type: 'vertical' | 'horizontal' | 'oblique';
    value?: number;          // Cho vertical (x = a) hoặc horizontal (y = b)
    slope?: number;          // Cho oblique (y = ax + b)
    intercept?: number;
    label?: string;          // LaTeX: "x = 1", "y = x + 1"
    color?: string;
    delayFrames?: number;
    durationFrames?: number;
  }
  ```
- **`TangentLine`**:
  ```ts
  export interface TangentLineProps {
    fn: (x: number) => number;
    derivativeFn?: (x: number) => number; // Tự tính sai phân trung tâm nếu không truyền
    x0: number | ((progress: number) => number); // Tĩnh tại x0 hoặc trượt theo animation!
    span?: number;                        // Độ dài đoạn tiếp tuyến quanh (x0, f(x0))
    showPoint?: boolean;
    showSlopeTriangle?: boolean;          // Vẽ tam giác vuông minh họa hệ số góc k = f'(x0)
    label?: string;
    delayFrames?: number;
    durationFrames?: number;
  }
  ```

#### B.4. `RiemannSum` & `SolidOfRevolution` (Ưu tiên P1–P2)
- **`RiemannSum`**: Hỗ trợ `method: 'left' | 'right' | 'midpoint' | 'trapezoid'`, và `subdivisions: number | number[]` (animate chia nhỏ dần $n = 4 \to 8 \to 16 \to 32$ bằng `<Sequence>` hoặc nội suy mượt trong cùng một component để minh họa $\lim_{n\to\infty} S_n = \int_a^b f(x)\,dx$).
- **`SolidOfRevolution`**: Nhận `fn(x)` trên `[fromX, toX]` trong `CoordinatePlane`, vẽ đường bao đối xứng qua $Ox$ (`-fn(x)`), các vòng elip tiết diện tạo cảm giác 3D quay quanh $Ox$, và tô nổi bật một lát cắt đĩa `sliceAtX` có bán kính $R = f(x)$ và bề dày $dx$.

---

### Nhóm C — Đại số, Tập hợp & Chứng minh từng bước (`algebra/`)

#### C.1. `StepDerivation` (Biến đổi công thức từng bước — Ưu tiên P0)
Trong video giải toán THPT và HSG, phần lớn thời lượng là **trình bày các bước biến đổi biểu thức**, không chỉ hiện 1 công thức đơn lẻ.

```ts
export interface DerivationStep {
  id: string;
  left?: string;            // Vế trái (có thể bỏ trống nếu viết nối dấu '=')
  relation?: string;        // LaTeX dấu quan hệ: '=', '\\Leftrightarrow', '\\Rightarrow', '\\le', '\\ge'
  right: string;            // Vế phải LaTeX (hỗ trợ \cancel{}, \color{}, \boxed{})
  note?: string;            // Chú thích tiếng Việt thuần (render bằng UI font, KHÔNG dùng \text{})
  noteMath?: string;        // Công thức phụ trong chú thích (nếu có), vd: "t = \\sqrt{x}"
  accent?: 'default' | 'highlight' | 'result'; // 'result' tự đóng khung kết luận
  delayFrames?: number;     // Tự động tính theo stepStaggerFrames nếu bỏ trống
}

export interface StepDerivationProps {
  steps: DerivationStep[];
  alignRelations?: boolean; // Căn thẳng hàng cột dấu quan hệ (=, <=>, =>)
  focusMode?: 'all' | 'active-bright'; // Làm mờ các bước đã qua, làm nổi bước mới nhất
  inactiveOpacity?: number; // Mặc định 0.45 khi dùng 'active-bright'
  fontSize?: number;        // Mặc định 34
  stepStaggerFrames?: number;
  width?: number;
}
```
- **Điểm đắt giá cho Tiếng Việt**: Cột `note` bên phải render bằng Flexbox + `theme.typography.fontFamily` (có thể kết hợp inline `<Latex>` nếu có `noteMath`), tránh triệt để lỗi rơi font `Times New Roman` của KaTeX `\text{...}` mà vẫn đặt chú thích thẳng hàng từng bước biến đổi (ví dụ: *"Áp dụng BĐT Cô-si cho 2 số dương"*, *"Nhân liên hợp"*, *"Thỏa mãn điều kiện"*).

#### C.2. `NumberLine` (Trục số & Tập hợp — Ưu tiên P0)
```ts
export interface NumberInterval {
  from: number | '-inf';
  to: number | '+inf';
  leftBracket?: '(' | '[' | 'open' | 'closed';  // Hỗ trợ cả ngoặc SGK VN lẫn chấm tròn
  rightBracket?: ')' | ']' | 'open' | 'closed';
  color?: string;
  mode?: 'keep' | 'exclude'; // 'exclude' vẽ gạch chéo phần bị loại bỏ (rất quen thuộc khi giải BPT!)
  label?: string;
}

export interface NumberLineProps {
  domain: [number, number];
  ticks: Array<{ value: number; latex: string }>;
  intervals: NumberInterval[];
  bracketStyle?: 'vn' | 'dot'; // Mặc định 'vn': dùng ngoặc ( ) [ ] chuẩn SGK Việt Nam
  width?: number;
  height?: number;
  delayFrames?: number;
  staggerFrames?: number;
}
```

#### C.3. `HalfPlaneRegion` (Miền nghiệm hệ BPT bậc nhất hai ẩn — Ưu tiên P1)
Dùng bên trong `<CoordinatePlane>`:
```ts
export interface HalfPlaneRegionProps {
  a: number;                // ax + by <= c (hoặc >=, <, >)
  b: number;
  c: number;
  operator: '<=' | '>=' | '<' | '>';
  shadeTarget?: 'solution' | 'excluded'; // Chuẩn SGK VN hay gạch bỏ phần KHÔNG phải miền nghiệm!
  color?: string;
  label?: string;           // Phương trình bờ d: ax + by = c
  delayFrames?: number;
  durationFrames?: number;
}
```
- **Chú ý chuẩn sư phạm VN**: Trong SGK Toán 10, khi tìm miền nghiệm **hệ** bất phương trình, học sinh thường **gạch bỏ phần không thuộc miền nghiệm** để phần trắng còn lại là đa giác nghiệm. Prop `shadeTarget="excluded"` giúp tái hiện chính xác cách trình bày trên lớp!

#### C.4. `TermGrouping` (Ngoặc nhọn SVG giải thích/ghép cặp BĐT — Ưu tiên P2)
Render dấu ngoặc nhọn ngang/dọc mượt bằng Bezier path SVG kèm nhãn giải thích (dùng cho giải thích biến đổi BĐT AM-GM, đặt nhân tử chung, nhóm hạng tử).

---

### Nhóm D — Hình học phẳng Euclid & Lượng giác (`geometry2d/`)

#### D.1. `GeometryCanvas` & Bộ dựng hình Euclid
Khác với `CoordinatePlane` (tập trung vào lưới số và đồ thị hàm), `GeometryCanvas` tối ưu cho **chứng minh hình học phẳng**:
- Mặc định khóa tỷ lệ `1:1` (`scale` đồng nhất theo $X$ và $Y$), ẩn lưới/trục số (tùy chọn bật nhẹ khi dạy Oxy).
- Cung cấp `GeometryContext` chia sẻ hàm quy đổi tọa độ toán học → SVG `(toSvgX, toSvgY)`.

Các component con trong `GeometryCanvas`:
- **`GeoPoint`**: Chấm điểm + nhãn đặt theo góc `labelAngle` (đơn vị độ, tính từ tâm điểm ra ngoài để tránh đè cạnh tam giác/tứ giác!).
- **`GeoSegment`**: Đoạn thẳng animate vẽ bằng `strokeDashoffset`, hỗ trợ `dashed`, và **`equalMarks?: 1 | 2 | 3`** (tự động vẽ 1, 2 hoặc 3 gạch ngắn vuông góc ở trung điểm để ký hiệu các cạnh bằng nhau!), `midpointMark`.
- **`GeoLine` / `GeoRay`**: Đường thẳng kéo dài tới mép canvas (dùng cho đường cao, trung trực, phân giác, tiếp tuyến).
- **`GeoPolygon`**: Đa giác (`points: [number, number][]`) với tùy chọn tô mờ diện tích (`fill`) và vẽ viền từng cạnh theo thứ tự.
- **`GeoCircle`**: Đường tròn tâm $(x, y)$, bán kính $R$ (animate quay compa từ góc `startAngle` quét $360^\circ$ bằng `strokeDashoffset`, tùy chọn hiện nét bút compa hoặc chỉ nét mực!).
- **`GeoAngle`**:
  ```ts
  export interface GeoAngleProps {
    vertex: [number, number];
    rayA: [number, number];
    rayB: [number, number];
    isRightAngle?: boolean; // Tự vẽ ô vuông góc vuông cạnh rightAngleSize
    arcs?: 1 | 2 | 3;       // Số cung bằng nhau để đánh dấu góc bằng nhau
    radius?: number;
    fill?: string;
    label?: string;         // LaTeX: "\\alpha", "60^\\circ"
    delayFrames?: number;
  }
  ```

#### D.2. `UnitCircle` (Đường tròn lượng giác — Ưu tiên P1)
Component chuyên dụng cho Lượng giác Lớp 11 (và pha dao động / số phức):
- Vẽ đường tròn $(O; 1)$, trục $\cos$ (hoành), trục $\sin$ (tung), tùy chọn hiện trục $\tan$ (tiếp tuyến tại $A(1;0)$) và trục $\cot$ (tiếp tuyến tại $B(0;1)$).
- Animate góc quét $\alpha$ từ `fromAngle` đến `toAngle` (hỗ trợ quay nhiều vòng $> 2\pi$ để minh họa góc lượng giác $\alpha + k2\pi$!).
- Vẽ các mốc đặc biệt $\frac{\pi}{6}, \frac{\pi}{4}, \frac{\pi}{3}, \frac{\pi}{2}...$ và đường gióng nét đứt tới giá trị $\sin\alpha, \cos\alpha$.

---

### Nhóm E — Hình học không gian SGK & Hệ $Oxyz$ (`spatial3d/`)

#### E.1. Tại sao dùng Inline SVG Projection thay vì WebGL/Three.js?
1. Tuân thủ 100% hợp đồng `@lib/math`: **inline SVG thuần, deterministic, render vector sắc nét, không phụ thuộc GPU/WebGL headless khi xuất MP4**.
2. Có thể vẽ hoạt họa **từng nét dựng hình** (`strokeDashoffset`), hiển thị **nét đứt cho cạnh khuất** chuẩn SGK Việt Nam, và gắn `<SvgLatex>` tại mọi đỉnh $S, A, B, C, H$ mà không bị răng cưa.
*(Với bài toán cần xoay mesh 3D phức tạp dạng tự do, ứng dụng video vẫn có thể dùng Three.js ở tầng composition ngoài `@lib/math`).*

#### E.2. `Space3DCanvas` & `Space3DContext`
```ts
export type ProjectionMode = 'cavalier' | 'orbit';

export interface Space3DCanvasProps {
  children?: React.ReactNode;
  projection?: ProjectionMode;
  // Chế độ Cavalier chuẩn vẽ bảng/SGK VN: mặt (Oyz) trực diện, trục Ox chéo 45° thu gọn 0.5
  cavalierAngleDeg?: number;        // Mặc định 135 (hướng xuống trái)
  cavalierScale?: number;           // Mặc định 0.5
  // Chế độ Orbit: có thể animate yaw(frame) để xoay nhẹ khối hình!
  yawDeg?: number;                  // Mặc định -32
  pitchDeg?: number;                // Mặc định 22
  focalLength?: number;             // undefined = song song; >0 = phối cảnh nhẹ
  scale?: number;                   // Pixel trên 1 đơn vị không gian
  origin?: [number, number];        // Tọa độ gốc O trên SVG
  width?: number;
  height?: number;
}
```

#### E.3. `Polyhedron3D` & Các đối tượng không gian
- **`Polyhedron3D`**:
  - Cung cấp sẵn các preset phổ biến nhất trong đề thi THPTQG: `'pyramid-quad'` ($S.ABCD$), `'pyramid-tri'` ($S.ABC$), `'prism-tri'` ($ABC.A'B'C'$), `'box'` ($ABCD.A'B'C'D'$), hoặc nhận danh sách `vertices` + `faces` tùy ý.
  - **Tự động phân biệt nét khuất / nét thấy (Hidden-line detection)**: Với mỗi cạnh chung của 2 mặt của đa diện lồi, tính pháp tuyến 2D sau phép chiếu (tích có hướng $z$ của 2 cạnh mặt). Nếu **cả 2 mặt kề đều quay ra sau** (hoặc người dùng ghi đè `hiddenEdges`), cạnh tự động render nét đứt (`strokeDasharray="8 6"`), ngược lại render nét liền!
- **`SpaceSegment`**: Vẽ đoạn phụ trong không gian (như đường cao $SH \perp (ABCD)$, trung tuyến, đường nối tâm) với `visibility?: 'visible' | 'hidden'` và animation vẽ từ điểm đầu tới điểm cuối.
- **`SpacePlaneSlice`**: Tô màu bán trong suốt mặt phẳng thiết diện cắt qua danh sách đỉnh 3D.
- **`DihedralAngleMarker`**: Vẽ cung góc và hai tia vuông góc chung tại giao tuyến $d$ để minh họa **góc phẳng nhị diện $[P, d, Q]$** (chuyên đề trọng tâm mới của GDPT 2018).
- **`PerpendicularFoot3D`**: Vẽ ký hiệu góc vuông dạng hình bình hành đúng theo phép chiếu không gian (không vẽ vuông phẳng 2D gây ảo giác sai hình).
- **`OxyzAxes`**: Vẽ hệ trục tọa độ không gian $Oxyz$ kèm vector đơn vị $\vec{i}, \vec{j}, \vec{k}$ và điểm/mặt phẳng/mặt cầu trong $Oxyz$.

---

### Nhóm F — Tổ hợp, Xác suất & Dãy số / Số học (`discrete/`)

#### F.1. `ProbabilityTree` (Cây xác suất có điều kiện & Bayes — Ưu tiên P1)
Chương trình GDPT 2018 Lớp 12 đưa **Xác suất có điều kiện** và **Công thức Bayes** thành trọng tâm thi THPTQG.
```ts
export interface ProbabilityNode {
  id: string;
  label: string;              // LaTeX: "A", "\\overline{A}", "B"
  edgeLabel?: string;         // LaTeX trên nhánh: "0{,}6" hoặc "P(B|A) = 0{,}8"
  highlight?: boolean;        // Tô sáng nhánh thuận lợi của biến cố cần tính
  children?: ProbabilityNode[];
}

export interface ProbabilityTreeProps {
  rootLabel?: string;
  branches: ProbabilityNode[];
  orientation?: 'horizontal' | 'vertical';
  width?: number;
  height?: number;
  levelStaggerFrames?: number; // Nở từng tầng từ gốc ra lá
}
```

#### F.2. `VennDiagram` (Sơ đồ Ven 2–3 tập hợp — Ưu tiên P2)
Hỗ trợ 2 hoặc 3 vòng tròn $A, B, C$, ghi nhãn số phần tử hoặc xác suất vào từng vùng, và prop `highlightRegion` (ví dụ `'A_AND_B'`, `'A_OR_B'`, `'A_MINUS_B'`) dùng `<clipPath>`/`<mask>` SVG để tô đúng vùng giao/hợp/hiệu khi giảng công thức cộng xác suất hay nguyên lý bù trừ (HSG Tổ hợp).

#### F.3. `CobwebPlot` (Đồ thị mạng nhện dãy số HSG — Ưu tiên P2)
Hoạt động bên trong `<CoordinatePlane>`:
```ts
export interface CobwebPlotProps {
  fn: (x: number) => number;  // Hàm truy hồi u_{n+1} = f(u_n)
  u0: number;                 // Số hạng đầu u_0
  steps: number;              // Số bước nhảy mạng nhện
  showDiagonal?: boolean;     // Vẽ đường phân giác y = x (mặc định true)
  showStepLabels?: boolean;   // Hiện u_0, u_1, u_2... trên Ox
  delayFrames?: number;
  framesPerStep?: number;     // Tốc độ chạy từng cặp đoạn đứng-ngang
}
```
- **Giá trị sư phạm**: Biến bài toán dãy số truy hồi $u_{n+1} = f(u_n)$ vốn rất trừu tượng trong đề HSG trở thành hình ảnh hội tụ/tuần hoàn trực quan ngay trên đồ thị.

#### F.4. `CombinatorialGrid` & `ModularCircle` (Ưu tiên P3)
- **`CombinatorialGrid`**: Lưới $m \times n$ có tọa độ ô, chế độ tô màu xen kẽ bàn cờ (`checkerboard`), tô màu từng ô theo step, và vẽ đường đi (path) trên lưới cạnh/đỉnh.
- **`ModularCircle`**: Vẽ $m$ điểm cách đều trên đường tròn biểu diễn các lớp đồng dư $0, 1, \dots, m-1 \pmod m$ cùng các dây cung bước nhảy $+k \pmod m$ hoặc $a^n \pmod m$.

---

## 5. Ví dụ Kịch bản Ghép nối Thực tế (End-to-End Composition)

### Kịch bản 1: Khảo sát hàm số & Cực trị chứa tham số $m$ (Toán 12 THPTQG)
```tsx
<SplitFrame leftFlex={1.15} rightFlex={0.95} gap={36}>
  {/* Cột trái: Bảng biến thiên + Biến đổi điều kiện */}
  <div style={{display: 'flex', flexDirection: 'column', gap: 28}}>
    <VariationTable
      revealMode="sequential"
      stepFrames={18}
      nodes={[
        {x: '-\\infty', yPosition: 'bottom', yValue: '-\\infty'},
        {x: '0', derivativeMark: '0', yPosition: 'top', yValue: '4'},
        {x: '2', derivativeMark: '0', yPosition: 'bottom', yValue: '0'},
        {x: '+\\infty', yPosition: 'top', yValue: '+\\infty'},
      ]}
      intervals={[
        {sign: '+', trend: 'up'},
        {sign: '-', trend: 'down'},
        {sign: '+', trend: 'up'},
      ]}
    />
    <StepDerivation
      focusMode="active-bright"
      steps={[
        {id: 's1', left: "y'", relation: '=', right: '3x^2 - 6x = 0', note: 'Tính đạo hàm và giải nghiệm'},
        {id: 's2', relation: '\\Leftrightarrow', right: 'x = 0 \\text{ hoặc } x = 2', note: 'Hai điểm cực trị phân biệt'},
        {id: 's3', left: 'y_{CĐ}', relation: '=', right: '4', accent: 'result', note: 'Đạt cực đại tại x = 0'},
      ]}
    />
  </div>

  {/* Cột phải: Đồ thị hàm bậc 3 + Điểm cực trị + Tiếp tuyến */}
  <CoordinatePlane xDomain={[-1.5, 3.5]} yDomain={[-2, 6]} width={820} height={680} originLabel="O">
    <AnimatedCurve fn={(x) => x ** 3 - 3 * x ** 2 + 4} durationFrames={36} label="y = x^3 - 3x^2 + 4" />
    <PointMarker x={0} y={4} label="A(0;4)" labelPosition="top-left" projectToAxes delayFrames={40} />
    <PointMarker x={2} y={0} label="B(2;0)" labelPosition="bottom" delayFrames={55} />
    <TangentLine fn={(x) => x ** 3 - 3 * x ** 2 + 4} x0={0} span={1.6} delayFrames={70} />
  </CoordinatePlane>
</SplitFrame>
```

### Kịch bản 2: Hình học không gian lớp 11–12 — Góc nhị diện trong chóp `S.ABCD`
```tsx
<Space3DCanvas projection="cavalier" width={880} height={700} scale={90}>
  <Polyhedron3D
    preset="pyramid-quad"
    params={{a: 3.2, b: 2.2, h: 3.4, apexAt: 'A'}}
    labels={{apex: 'S', base: ['A', 'B', 'C', 'D']}}
    delayFrames={0}
    durationFrames={45}
  />
  <SpaceSegment from="S" to="A" kind="altitude" delayFrames={45} />
  <SpaceSegment from="A" to="H" dashed label="AK" delayFrames={60} />
  <DihedralAngleMarker
    edge={['B', 'C']}
    ray1="S"
    ray2="A"
    apex="B"
    label="\\varphi"
    delayFrames={80}
  />
</Space3DCanvas>
```

---

## 6. Lộ trình Triển khai & Kiểm thử Đề xuất

Để tối ưu hiệu quả làm video mà không làm phình codebase cùng lúc, đề xuất chia thành 4 giai đoạn:

| Giai đoạn | Hạng mục triển khai | Giá trị mở khóa ngay |
| :--- | :--- | :--- |
| **P0 — Cốt lõi Toán THPT** | 1. Bổ sung `niceTickValues`, `sampleCurveSegments` ở `@lib/core/geometry.ts` + `halo`, `vAnchor` ở `SvgLatex`.<br>2. Nâng cấp `CoordinatePlane`, `AnimatedCurve`, `ShadedArea`, `VectorArrow` + thêm `PointMarker`.<br>3. Xây mới: **`VariationTable`**, **`SignTable`**, **`NumberLine`**, **`StepDerivation`**. | Làm trọn vẹn **~80% video Toán 10–12 & Ôn thi THPTQG** (Hàm số, PT/BPT, Tích phân, Tương giao). |
| **P1 — Đồ thị nâng cao & Hình học 2D/Xác suất** | `AsymptoteLine`, `TangentLine`, `HalfPlaneRegion`, `UnitCircle`, `GeometryCanvas` + `GeoPrimitives`/`GeoCircle`/`GeoAngle`, **`ProbabilityTree`**. | Phủ đủ **Lượng giác, Miền nghiệm 10, Xác suất có điều kiện/Bayes 12, Hình phẳng Oxy**. |
| **P2 — Hình không gian SGK & BĐT/Dãy số HSG** | `Space3DCanvas`, `Polyhedron3D`, `SpaceSegment`, `DihedralAngleMarker`, `OxyzAxes`, `RiemannSum`, **`CobwebPlot`**, `VennDiagram`, `TermGrouping`. | Phủ **Hình học không gian $S.ABCD$ / $Oxyz$** và các chuyên đề **Dãy số / BĐT HSG**. |
| **P3 — Chuyên đề HSG sâu** | `SolidOfRevolution`, `CombinatorialGrid`, `ModularCircle`. | Phủ **HSG Tổ hợp, Số học và minh họa Tích phân thể tích**. |

### Quy chuẩn bắt buộc khi hiện thực hóa từng component
1. **Contract `@lib/core`**: Chỉ dùng `useSafeFrame()`, `useSafeVideoConfig()`, `useVideoTheme()`, `React.useId()` cho mọi `<clipPath>`/`<pattern>`/`<mask>`, không dùng `Math.random()` hay CSS animation.
2. **Tách riêng văn bản Tiếng Việt & LaTeX**: Nhãn giải thích tiếng Việt trong `StepDerivation`, `VariationTable`, `ProbabilityTree` dùng font UI (`theme.typography.fontFamily`); công thức/ký hiệu toán dùng `<Latex>`/`<SvgLatex>` với `trust: false`.
3. **Hỗ trợ cả Light & Dark Theme**: Toàn bộ màu bảng, nét vẽ, gạch chéo và `halo` phải đọc từ `useVideoTheme()` để giáo viên dễ dàng chọn nền bảng đen (Dark) hoặc nền sách trắng (Light).
4. **Cập nhật liên tục Showcase & Contract Tests**: Mỗi component mới sau khi viết tại `src/libs/math/` phải đăng ký ngay vào `src/showcase/registry.tsx` (chạy được cả chế độ Player lẫn Static) và bổ sung kiểm thử trong `src/libs/__tests__/contracts.test.tsx`.
