# Getting Started with `fastgeneralchemistry`

`fastgeneralchemistry` (`v2.0.0`) là thư viện TypeScript thuần (zero-dependency, ESM, `deepFreeze`) cho Hóa học đại cương: Cấu tạo nguyên tử, Bảng tuần hoàn (118 nguyên tố), Liên kết hóa học (Lewis/VSEPR), Oxi hóa–khử, Nhiệt động học, Động hóa học, Cân bằng hóa học, pH & Điện hóa học kèm `SceneIR`.

## Cài đặt & Import chuẩn

```ts
import { computeElectronConfiguration, balanceRedoxEquation, computeGalvaniCell } from 'fastgeneralchemistry';
import { buildBohrAtomScene, buildGalvaniCellScene } from 'fastgeneralchemistry/ir';
import { renderSvg } from 'fastgeneralchemistry/svg';
```

8 subpath chuẩn: `.`, `./ir`, `./svg`, `./canvas`, `./themes`, `./errors`, `./serialization`, `./types`.

## Ví dụ nhanh

```ts
const scene = buildBohrAtomScene(12, { theme: 'sgk-vietnam' });
const svg = renderSvg(scene, { themeId: 'blueprint-cad' });
```
