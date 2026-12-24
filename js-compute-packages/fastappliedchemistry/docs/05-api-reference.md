# API Reference (`fastappliedchemistry`)

## Dữ liệu & Khởi tạo (`fastappliedchemistry`)
- `FUEL_PRESETS`, `FERTILIZER_PRESETS`
- `createCombustibleFuel`, `createCrudeOilFeed`, `createOrganicSubstrate`, `createCoordinationComplex`, `createTitrationExperiment`

## Lõi tính toán ứng dụng (`fastappliedchemistry`)
- Cháy nổ & An toàn: `analyzeFireTriangle`, `classifyFireAndExtinguisher`, `computeCombustionAndExplosion`
- Phân bón: `computeFertilizerNutrition`, `formulateNpkBlend`, `checkFertilizerCompatibility`, `computeCropFertilizerPlan`
- Dầu mỏ: `simulateFractionalDistillation`, `computeRefiningProcess`, `computeOctaneAndBiofuel`
- Cơ chế hữu cơ & Phức chất: `analyzeBondCleavageAndStability`, `simulateOrganicMechanism`, `analyzeComplexVB`, `analyzeComplexCFT`, `computeComplexEquilibrium`
- Hóa tin học & Chuẩn độ: `computeMolecularMass`, `balanceChemicalEquation`, `computeTitrationCurve`, `analyzeLabExperiment`, `analyzeMolecularGraph`

## Dựng hình `SceneIR` (`fastappliedchemistry/ir`)
- `createSceneBuilder`, `getSceneLatexLabels`, `hitTestScene`
- `buildFireTriangleScene`, `buildDistillationColumnScene`, `buildMechanismScene`, `buildCrystalFieldScene`, `buildTitrationLabScene`, `buildEsterApparatusScene`

## Driver, Theme & Tuần tự hóa
- `fastappliedchemistry/svg` (`renderSvg`, `SvgDriver`)
- `fastappliedchemistry/canvas` (`renderCanvas`, `CanvasDriver`)
- `fastappliedchemistry/themes` (10 API chuẩn + `THEME_SPECS`, `listThemes`)
- `fastappliedchemistry/serialization` (`encodeJson`, `decodeJson`, `createDataTable`, `toCsv`)
