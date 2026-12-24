# Getting Started with `fastthermodynamics`

`fastthermodynamics` (`v2.0.0`) là thư viện TypeScript thuần (zero-dependency, ESM, `deepFreeze`) cho Nhiệt học, Khí lý tưởng, Chu trình Nhiệt động lực học và Chuyển thể kèm `SceneIR`.

## Cài đặt & Import chuẩn

```ts
import { createGasState, createCarnotCycle, solveThermoCycle } from 'fastthermodynamics';
import { buildPVDiagramScene } from 'fastthermodynamics/ir';
import { renderSvg } from 'fastthermodynamics/svg';
```

8 subpath chuẩn: `.`, `./ir`, `./svg`, `./canvas`, `./themes`, `./errors`, `./serialization`, `./types`.

## Ví dụ nhanh

```ts
const carnot = createCarnotCycle('c1', { Th: 600, Tc: 300, V1: 0.005, V2: 0.01 });
const sol = solveThermoCycle(carnot);
const scene = buildPVDiagramScene(carnot, { theme: 'sgk-vietnam' });
const svg = renderSvg(scene, { background: null });
```
