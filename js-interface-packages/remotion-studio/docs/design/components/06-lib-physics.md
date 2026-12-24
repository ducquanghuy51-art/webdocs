# 06. Thư viện Vật lý — `@lib/physics`

Thư viện phục vụ mô phỏng và minh họa các hiện tượng vật lý (cơ học, dao động, sóng, điện từ) bằng **inline SVG thuần** và hàm chuyển động deterministic theo `frame / fps`.

## Danh sách file đề xuất trong code

```text
src/libs/physics/
├── PhysicsStage.tsx       # Hệ quy chiếu mét ↔ pixel (pixelsPerMeter, gốc tọa độ, lưới)
├── ForceVector.tsx        # Mũi tên vector lực + phân tích thành phần Fx, Fy
├── TrajectoryMotion.tsx   # Quỹ đạo chuyển động x(t), y(t) theo thời gian video
├── SpringOscillator.tsx   # Hệ lò xo – vật nặng dao động điều hòa
├── PendulumRig.tsx        # Con lắc đơn / vật lý dao động theo góc θ(t)
└── WaveVisualizer.tsx     # Sóng cơ / sóng điện từ y(x, t)
```

## Nguyên tắc cốt lõi cho mô phỏng Vật lý

- **Thời gian thực deterministic**: Tính thời gian vật lý `const t = (Math.max(0, frame - delayFrames) / fps) * timeScale;` — không dùng tích lũy trạng thái (`useState`) hay physics engine ngẫu nhiên giữa các frame.
- **Quy đổi đơn vị tập trung**: `PhysicsStage` cung cấp `pixelsPerMeter` và `(originX, originY)` qua Context để mọi vật thể và vector lực dùng đúng tỉ lệ thực.
- **Helper hình học dùng từ `@lib/core`**: Dùng `computePolylineLength` và `mapDomainToSvg` từ `@lib/core/geometry` (không import từ `@lib/math`).

## Đặc tả Component chính

### 1. `PhysicsStage`
- **Props**: `width`, `height`, `pixelsPerMeter?: number`, `origin?: [number, number]`, `showGrid?: boolean`, `timeScale?: number`.
- **Trách nhiệm**: Tạo `<svg viewBox="0 0 W H">` và cung cấp `PhysicsContext` cho các đối tượng bên trong.

### 2. `ForceVector`
- **Props**: `origin: [number, number]`, `fx: number`, `fy: number`, `label?: string`, `color?: string`, `showComponents?: boolean`, `delayFrames?: number`, `durationFrames?: number`.
- **Cơ chế**:
  - Vẽ mũi tên bằng `<line>` + `<polygon>` đầu mũi tên tính theo góc `Math.atan2(fy, fx)`.
  - Nếu `showComponents = true`, vẽ thêm 2 đường nét đứt `Fx`, `Fy`.
  - Độ dài vector nội suy bằng `spring()` từ `0` đến độ dài thực.

### 3. `TrajectoryMotion`
- **Props**: `positionAt: (t: number) => [number, number]`, `maxTime: number`, `showTrail?: boolean`, `objectRadius?: number`, `color?: string`.
- **Cơ chế**:
  - Lấy mẫu quỹ đạo từ `0` đến `t` hiện tại để vẽ vệt chuyển động (`strokeDasharray` hoặc tập điểm theo `t`).
  - Vẽ vật thể `<circle>` đúng tại `positionAt(t)`.

### 4. `SpringOscillator`
- **Props**: `anchor: [number, number]`, `restLength: number`, `amplitude: number`, `omega: number`, `phase?: number`, `coils?: number`, `direction?: 'horizontal' | 'vertical'`.
- **Cơ chế**:
  - Tính độ biến dạng `dx = amplitude * Math.cos(omega * t + phase)`.
  - Sinh chuỗi điểm zig-zag SVG của lò xo co giãn đúng giữa `anchor` và vị trí vật nặng tại `t`.

### 5. `WaveVisualizer`
- **Props**: `amplitude: number`, `wavelength: number`, `frequency: number`, `xRange: [number, number]`, `samples?: number`, `showParticles?: boolean`.
- **Cơ chế**: Tính `y(x, t) = amplitude * Math.sin((2 * Math.PI / wavelength) * x - 2 * Math.PI * frequency * t)` trên các điểm mẫu đều nhau.

## Checklist debug riêng cho `@lib/physics`
- **Vật chuyển động quá nhanh/chậm**: Kiểm tra `timeScale` và đơn vị `omega` (rad/s) theo `fps`.
- **Chiều trục Y bị ngược**: Trong SVG `y` tăng xuống dưới; `PhysicsStage` cần đảo dấu `y` khi quy đổi từ tọa độ vật lý hướng lên trên.
- **Nhãn vector bị đè lên thân mũi tên**: Dịch nhãn theo vector pháp tuyến đơn vị vuông góc với hướng lực.
