# Getting Started with `fastnuclearquantum`

`fastnuclearquantum` (`v2.0.0`) là thư viện TypeScript thuần (zero-dependency, ESM, `deepFreeze`) cho Quang điện, Mẫu nguyên tử Bohr, Tia X, Cấu trúc Hạt nhân, Phản ứng Hạt nhân & Phóng xạ kèm `SceneIR`.

## Cài đặt & Import chuẩn

```ts
import { createPhotocell, createPhoton, computePhotoelectricEffect, METAL_WORK_FUNCTIONS } from 'fastnuclearquantum';
import { buildBohrEnergyScene } from 'fastnuclearquantum/ir';
import { renderSvg } from 'fastnuclearquantum/svg';
```

8 subpath chuẩn: `.`, `./ir`, `./svg`, `./canvas`, `./themes`, `./errors`, `./serialization`, `./types`.

## Ví dụ nhanh

```ts
const scene = buildBohrEnergyScene({ atomicNumberZ: 1, maxLevelN: 5, theme: 'sgk-vietnam' });
const svg = renderSvg(scene, { background: null });
```
