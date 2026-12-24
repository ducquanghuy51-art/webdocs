# API Reference (`fastmechanicdynamics`)

## Lõi tính toán (`fastmechanicdynamics`)
- `createBody(id, options)` — Khởi tạo chất điểm bất biến.
- `solveProjectileMotion(options)` — Giải bài toán chuyển động ném xiên (`range`, `maxHeight`, `flightTime`).
- `VERSION`, `configureGlobal`, `createContext`.

## Dựng hình `SceneIR` (`fastmechanicdynamics/ir`)
- `createSceneBuilder`, `buildScene`
- `buildFreeBodyScene`, `buildInclinedPlaneScene`, `buildPulleyScene`, `buildProjectileScene`, `buildCollisionScene`, `buildKinematicsGraphScene`, `buildPhaseCircleScene`, `buildWaveScene`

## Driver & Tiện ích
- `fastmechanicdynamics/svg` (`renderSvg`, `SvgDriver`)
- `fastmechanicdynamics/canvas` (`renderCanvas`, `CanvasDriver`)
- `fastmechanicdynamics/serialization` (`encodeJson`, `decodeJson`, `toCsv`)
