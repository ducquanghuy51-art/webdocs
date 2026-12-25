# Getting Started with `fastinorganicchemistry`

`fastinorganicchemistry` (`v2.0.0`) là thư viện TypeScript thuần (zero-dependency, ESM, `deepFreeze`) cho Hóa học vô cơ: Halogen, Nitơ–Lưu huỳnh, Đại cương kim loại, Nhóm IA/IIA, Nước cứng, Kim loại chuyển tiếp 3d & Phức chất kèm `SceneIR`.

## Cài đặt & Import chuẩn

```ts
import { createCoordinationComplex, analyzeCoordinationComplex, solveCo2IntoAlkali } from 'fastinorganicchemistry';
import { buildComplexGeometryScene, buildCrystalLatticeScene } from 'fastinorganicchemistry/ir';
import { renderSvg } from 'fastinorganicchemistry/svg';
```

8 subpath chuẩn: `.`, `./ir`, `./svg`, `./canvas`, `./themes`, `./errors`, `./serialization`, `./types`.

## Ví dụ nhanh

```ts
const complex = createCoordinationComplex('cu_nh3', {
  formula: '[Cu(NH3)4(H2O)2]2+',
  centralMetal: 'Cu',
  oxidationState: 2,
  ligands: [{ formula: 'NH3', count: 4 }, { formula: 'H2O', count: 2 }],
  geometry: 'octahedral',
  color: 'Xanh thẫm',
});
const scene = buildComplexGeometryScene(complex, { theme: 'sgk-vietnam' });
const svg = renderSvg(scene);
```
