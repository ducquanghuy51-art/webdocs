# Getting Started with `fastappliedchemistry`

`fastappliedchemistry` (`v2.0.0`) là thư viện TypeScript thuần (zero-dependency, ESM, `deepFreeze`) cho Hóa học ứng dụng: An toàn cháy nổ, Phân bón NPK, Chế biến dầu mỏ, Cơ chế phản ứng hữu cơ, Phức chất VB/CFT & Hóa tin học phòng thí nghiệm kèm `SceneIR`.

## Cài đặt & Import chuẩn

```ts
import { formulateNpkBlend, simulateOrganicMechanism, balanceChemicalEquation } from 'fastappliedchemistry';
import { createSceneBuilder, buildFireTriangleScene, buildCrystalFieldScene } from 'fastappliedchemistry/ir';
import { renderSvg } from 'fastappliedchemistry/svg';
```

8 subpath chuẩn: `.`, `./ir`, `./svg`, `./canvas`, `./themes`, `./errors`, `./serialization`, `./types`.

## Ví dụ nhanh

```ts
const scene = createSceneBuilder({ width: 520, height: 300, theme: 'sgk-vietnam' })
  .setViewport({ x: [0, 10], y: [0, 100] })
  .addPolyline({ id: 'curve', points: [[0, 10], [5, 60], [10, 95]] })
  .build();
const svg = renderSvg(scene, { themeId: 'blueprint-cad' });
```
