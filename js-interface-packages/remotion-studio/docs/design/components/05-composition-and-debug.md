# 05. Ghép nối nhiều Thư viện & Quy trình Debug

Tài liệu này hướng dẫn cách lắp ghép `@lib/core`, `@lib/math`, `@lib/general` thành một video hoàn chỉnh và cách cô lập lỗi nhanh khi tách nhiều file.

## 1. Ghép vào Composition bằng `<Sequence>`

Ví dụ tái tạo video `DefiniteIntegral` (180 frames) bằng các component tách rời:

```tsx
import React from 'react';
import {Sequence} from 'remotion';
import {StageLayout} from '../libs/core/StageLayout';
import {TitleCard} from '../libs/general/TitleCard';
import {SplitFrame} from '../libs/general/SplitFrame';
import {CoordinatePlane} from '../libs/math/CoordinatePlane';
import {AnimatedCurve} from '../libs/math/AnimatedCurve';
import {ShadedArea} from '../libs/math/ShadedArea';
import {FormulaReveal} from '../libs/math/FormulaReveal';

export const DefiniteIntegral: React.FC = () => {
  return (
    <StageLayout>
      {/* Scene 1: 0-59 */}
      <Sequence from={0} durationInFrames={60}>
        <TitleCard title="Definite Integral" fadeOutEndFrames={11} />
      </Sequence>

      {/* Scene 2: 60-179 (mọi component con nhận frame từ 0) */}
      <Sequence from={60} durationInFrames={120}>
        <SplitFrame
          left={
            <CoordinatePlane xDomain={[-0.3, 2.4]} yDomain={[-0.3, 4.5]} width={920} height={680}>
              <ShadedArea fn={(x) => x * x} fromX={0} toX={2} delayFrames={40} durationFrames={38} />
              <AnimatedCurve fn={(x) => x * x} fromX={-0.2} toX={2.2} delayFrames={8} durationFrames={32} />
            </CoordinatePlane>
          }
          right={
            <FormulaReveal
              caption="Area under f(x) = x² on [0, 2]"
              expression="∫₀² x² dx = 8/3"
              delayFrames={78}
            />
          }
        />
      </Sequence>
    </StageLayout>
  );
};
```

## 2. Quy trình Debug theo 3 lớp cô lập

Khi một scene bị lỗi hiển thị hoặc sai timing, kiểm tra lần lượt từ ngoài vào trong:

1. **Lớp Timeline (`<Sequence>`)**:
   - Lỗi phổ biến: Animation không chạy hoặc kết thúc ngay khi vừa hiện.
   - Kiểm tra: Component con có đang đọc frame tuyệt đối thay vì frame `0`-based không? `durationInFrames` của `<Sequence>` có lớn hơn `delayFrames + durationFrames` bên trong không?
2. **Lớp Bố cục (`@lib/general` / `StageLayout`)**:
   - Lỗi phổ biến: Tràn khung, chữ đè lên đồ thị.
   - Kiểm tra: Mount riêng `SplitFrame` với khối màu tĩnh (chưa gắn animation) để xác nhận tỉ lệ `left`/`right`.
3. **Lớp Vector (`@lib/math` SVG)**:
   - Lỗi phổ biến: Lệch điểm, mất nét vẽ, mất vùng tô.
   - Cách debug nhanh: Đăng ký tạm một `<Composition id="Debug-Math">` trong `Root.tsx` chỉ render `<CoordinatePlane>` đứng yên ở frame cố định để soi tọa độ trước khi bật animation.

## 3. Quy tắc thêm một thư viện mới

Khi tạo thêm thư viện mới (ví dụ `@lib/code` cho code walkthrough hoặc `@lib/physics` cho mô phỏng vật lý):
1. Tạo thư mục `src/libs/<domain>/`.
2. Chỉ import primitive và token từ `src/libs/core/`.
3. Viết thêm 1 file spec `docs/design/components/0x-lib-<domain>.md` theo đúng mẫu: danh sách file → interface props → cơ chế frame/SVG → checklist debug.
