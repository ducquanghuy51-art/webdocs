# 03. Thư viện Toán & Khoa học — `@lib/math`

Thư viện chuyên biệt cho video giải thích toán học, vật lý và dữ liệu khoa học, sử dụng **100% inline SVG thuần**.

## Danh sách file đề xuất trong code

```text
src/libs/math/
├── CoordinateContext.tsx   # Chia sẻ toSvgX, toSvgY, domain và bounds SVG
├── CoordinatePlane.tsx     # Vẽ trục Ox, Oy, lưới, vạch chia và nhãn số
├── AnimatedCurve.tsx       # Vẽ đường cong y = f(x) bằng strokeDashoffset
├── ShadedArea.tsx          # Tô vùng dưới/giữa đường cong với clipPath quét trái-phải
├── VectorArrow.tsx         # Mũi tên vector giữa 2 điểm toán học (x1,y1) -> (x2,y2)
└── FormulaReveal.tsx       # Hiển thị công thức + hiệu ứng spring
```

## Cơ chế chia sẻ hệ quy chiếu (`CoordinateContext`)

Điểm dễ lỗi nhất khi tách file đồ thị là **lệch tọa độ giữa trục, đường cong và vùng tô màu**. Giải pháp là `CoordinatePlane` tính một lần hàm ánh xạ `(x, y) -> (svgX, svgY)` rồi cung cấp qua Context cho các layer con:

```ts
export interface CoordinateContextValue {
  xDomain: [number, number];
  yDomain: [number, number];
  viewBoxWidth: number;
  viewBoxHeight: number;
  toSvgX: (x: number) => number;
  toSvgY: (y: number) => number;
}
```

Cách ghép các component trong JSX giống như xếp các lớp trong một `<svg>`:

```tsx
<CoordinatePlane xDomain={[-0.5, 2.5]} yDomain={[-0.5, 4.5]} width={920} height={680}>
  <ShadedArea fn={(x) => x * x} fromX={0} toX={2} delayFrames={35} durationFrames={38} />
  <AnimatedCurve fn={(x) => x * x} fromX={-0.2} toX={2.2} durationFrames={32} />
</CoordinatePlane>
```

## Đặc tả Component chính

### 1. `CoordinatePlane`
- **Props**: `xDomain`, `yDomain`, `width`, `height`, `padding`, `showGrid`, `xTicks`, `yTicks`, `xLabel`, `yLabel`.
- **Trách nhiệm**: Tạo thẻ `<svg viewBox="0 0 W H">`, vẽ lưới, trục tọa độ, nhãn trục và cung cấp `CoordinateContext` cho `children`.

### 2. `AnimatedCurve`
- **Props**: `fn: (x: number) => number`, `fromX`, `toX`, `samples?: number` (mặc định `80`), `stroke?: string`, `strokeWidth?: number`, `delayFrames?: number`, `durationFrames?: number`.
- **Cơ chế**:
  1. Lấy mẫu deterministic theo `samples` bước đều từ `fromX` đến `toX`.
  2. Tính tổng độ dài `curveLength` bằng `Math.hypot(dx, dy)` trên các đoạn thẳng.
  3. Animate `strokeDasharray={curveLength}` và `strokeDashoffset={curveLength * (1 - progress)}`.

### 3. `ShadedArea`
- **Props**: `fn: (x: number) => number`, `lowerFn?: (x: number) => number` (mặc định `0`), `fromX`, `toX`, `fill?: string`, `delayFrames?: number`, `durationFrames?: number`.
- **Cơ chế**:
  - Tạo `<clipPath id={uniqueClipId}>` chứa `<rect x={toSvgX(fromX)} y={0} width={wipeWidth} height={viewBoxHeight} />`.
  - **Lưu ý quan trọng khi có nhiều `ShadedArea`**: Truyền prop `id` hoặc dùng `React.useId()` (loại bỏ dấu `:`) để tránh trùng `#clip-id` trong cùng một frame SVG.

### 4. `FormulaReveal`
- **Props**: `latex: string`, `displayMode?: boolean` (mặc định `true`), `caption?: string`, `delayFrames?: number`, `accentColor?: string`.
- **Cơ chế**: Kết hợp `Fade` + `SpringSlide` + `Latex` từ `@lib/core` với static inline style. Các nhãn toán học trong `CoordinatePlane`, `AnimatedCurve`, `VectorArrow` cũng render chuỗi LaTeX qua `<SvgLatex>` (`<foreignObject>` + `<Latex />`).

## Checklist debug riêng cho `@lib/math`
- Nếu đường cong bị lệch khỏi trục: kiểm tra `CoordinatePlane` có đang truyền đúng `padding` vào `toSvgX`/`toSvgY` không.
- Nếu nét vẽ dừng nửa chừng: kiểm tra `samples` đủ mịn chưa và `curveLength` có tính trên đúng tọa độ SVG (sau khi nhân scale) không.
- Nếu vùng tô màu không hiện: kiểm tra trùng `clipPath id` giữa nhiều `<ShadedArea>`.
