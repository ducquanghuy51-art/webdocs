# 07. Thư viện Hóa học — `@lib/chemistry`

Thư viện phục vụ minh họa cấu trúc phân tử, mô hình nguyên tử, phương trình phản ứng và giản đồ năng lượng bằng **inline SVG thuần** + **inline style tĩnh**.

## Danh sách file đề xuất trong code

```text
src/libs/chemistry/
├── MoleculeDiagram.tsx     # Công thức cấu tạo 2D (nguyên tử + liên kết đơn/đôi/ba)
├── BohrAtom.tsx            # Mô hình lớp vỏ electron quay deterministic quanh hạt nhân
├── ReactionEquation.tsx    # Phương trình phản ứng (chất đầu → điều kiện → sản phẩm)
├── EnergyProfile.tsx       # Giản đồ năng lượng hoạt hóa Ea & biến thiên ΔH
└── BeakerVessel.tsx        # Bình thí nghiệm với mực chất lỏng và đổi màu phản ứng
```

## Đặc tả Component chính

### 1. `MoleculeDiagram`
- **Props**:
  - `atoms: Array<{id: string; symbol: string; x: number; y: number; color?: string; highlight?: boolean}>`
  - `bonds: Array<{from: string; to: string; order?: 1 | 2 | 3}>`
  - `width`, `height`, `delayFrames?: number`, `staggerFrames?: number`
- **Cơ chế**:
  - Vẽ liên kết trước (z-order dưới), nguyên tử sau (z-order trên) để chữ ký hiệu nguyên tử không bị gạch đè.
  - Liên kết đôi/ba tính offset song song theo vector pháp tuyến vuông góc với đoạn nối 2 nguyên tử.
  - Hỗ trợ `highlight` bằng vòng tròn phát sáng tĩnh / scale nhẹ bằng `spring()`.

### 2. `BohrAtom`
- **Props**: `symbol: string`, `protons?: number`, `shells: number[]` (ví dụ `[2, 8, 1]` cho Na), `angularSpeed?: number`, `size?: number`.
- **Cơ chế**:
  - Vẽ từng vòng quỹ đạo đồng tâm `<circle fill="none" />`.
  - Electron phân bố đều `2 * Math.PI / count` trên mỗi lớp và quay theo `angle = baseAngle + (frame / fps) * angularSpeed`.

### 3. `ReactionEquation`
- **Props**: `reactants: Array<{coeff?: string; formula: string}>`, `products: Array<{coeff?: string; formula: string}>`, `condition?: string`, `showBalancing?: boolean`.
- **Cơ chế**:
  - Render công thức hóa học bằng inline `<span>` + `<sub>` / `<sup>` (hệ số cân bằng tách riêng để animate nổi bật khi `showBalancing = true`).
  - Mũi tên phản ứng vẽ bằng inline SVG quét trái-phải qua `ClipWipe` từ `@lib/core`.

### 4. `EnergyProfile`
- **Props**: `reactantEnergy: number`, `activationPeak: number`, `productEnergy: number`, `width`, `height`, `drawDuration?: number`, `showLabels?: boolean`.
- **Cơ chế**:
  - Vẽ đường cong mượt qua Cubic Bézier (`C`) từ mức chất tham gia → đỉnh hoạt hóa $E_a$ → mức sản phẩm.
  - Dùng `strokeDashoffset` vẽ đường cong trước, sau đó hiện mũi tên 2 chiều đánh dấu $E_a$ và $\Delta H$.

### 5. `BeakerVessel`
- **Props**: `fillLevel: number` (`0..1`), `startColor: string`, `endColor: string`, `colorTransitionFrames?: [number, number]`, `label?: string`.
- **Cơ chế**:
  - Vẽ thân bình thủy tinh bằng inline SVG + `<clipPath>` bên trong lòng bình.
  - Dùng `interpolateColors(frame, colorTransitionFrames, [startColor, endColor])` của Remotion để mô phỏng đổi màu dung dịch (ví dụ chuẩn độ).

## Checklist debug riêng cho `@lib/chemistry`
- **Đoạn liên kết đâm xuyên chữ `O`, `N`, `H`**: Thêm một `<circle>` nền trùng màu background phía sau `<text>` ký hiệu nguyên tử.
- **Liên kết đôi bị lệch tâm**: Kiểm tra vector pháp tuyến chuẩn hóa `(-dy / len, dx / len)` để offset đối xứng `±offset`.
- **Subscript/superscript làm lệch hàng ngang trong `ReactionEquation`**: Đặt `lineHeight: 1` và `verticalAlign: 'baseline'` với `position: 'relative', top: '0.25em'` cho chỉ số dưới.
