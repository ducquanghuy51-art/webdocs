# Getting Started with `fastmechanicdynamics`

`fastmechanicdynamics` (`v2.0.0`) là thư viện TypeScript thuần (zero-dependency, ESM, `deepFreeze`) cho Cơ học, Động lực học, Bảo toàn, Dao động & Sóng cơ kèm `SceneIR`, `SvgDriver` và `CanvasDriver`.

## Cài đặt & Import chuẩn

```ts
import { createBody, solveProjectileMotion } from 'fastmechanicdynamics';
import { buildProjectileScene } from 'fastmechanicdynamics/ir';
import { renderSvg } from 'fastmechanicdynamics/svg';
```

8 subpath chuẩn: `.`, `./ir`, `./svg`, `./canvas`, `./themes`, `./errors`, `./serialization`, `./types`.

## Ví dụ nhanh

```ts
const res = solveProjectileMotion({ v0: 20, angleDeg: 45, gravity: 10 });
const scene = buildProjectileScene(res, { theme: 'sgk-vietnam' });
const svg = renderSvg(scene, { background: null });
```
