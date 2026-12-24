# Getting Started with `fastelectromagnetics`

`fastelectromagnetics` (`v2.0.0`) là thư viện TypeScript thuần (zero-dependency, ESM, `deepFreeze`) cho Tĩnh điện học, Mạch điện DC/AC, Từ trường, Cảm ứng Điện từ & Sóng Điện từ kèm `SceneIR`.

## Cài đặt & Import chuẩn

```ts
import { createPointCharge, computeCoulombForce, createEmWave, analyzeEmWave } from 'fastelectromagnetics';
import { buildEmWaveScene } from 'fastelectromagnetics/ir';
import { renderSvg } from 'fastelectromagnetics/svg';
```

8 subpath chuẩn: `.`, `./ir`, `./svg`, `./canvas`, `./themes`, `./errors`, `./serialization`, `./types`.

## Ví dụ nhanh

```ts
const wave = analyzeEmWave(createEmWave('em1', { frequency: 1e8, electricAmplitude: 50 }));
const scene = buildEmWaveScene(wave, { theme: 'sgk-vietnam' });
const svg = renderSvg(scene, { background: null });
```
