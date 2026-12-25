# Getting Started with `fastorganicchemistry`

`fastorganicchemistry` (`v2.0.0`) là thư viện TypeScript thuần (zero-dependency, ESM, `deepFreeze`) cho Hóa học hữu cơ: Hiđrocacbon, Ancol–Phenol, Anđehit–Xeton, Axit cacboxylic–Este–Lipit, Cacbohiđrat, Amin–Amino axit–Peptit, Polime & Phổ IR/MS kèm `SceneIR`.

## Cài đặt & Import chuẩn

```ts
import { createPresetMolecule, nameIupac, predictMarkovnikovAddition } from 'fastorganicchemistry';
import { buildMoleculeScene, buildIrSpectrumScene } from 'fastorganicchemistry/ir';
import { renderSvg } from 'fastorganicchemistry/svg';
```

8 subpath chuẩn: `.`, `./ir`, `./svg`, `./canvas`, `./themes`, `./errors`, `./serialization`, `./types`.

## Ví dụ nhanh

```ts
const mol = createPresetMolecule('ea', 'ethyl-acetate');
const scene = buildMoleculeScene(mol, { theme: 'sgk-vietnam' });
const svg = renderSvg(scene);
```
