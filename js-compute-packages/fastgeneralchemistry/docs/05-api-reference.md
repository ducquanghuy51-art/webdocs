# API Reference (`fastgeneralchemistry`)

## Dữ liệu & Thực thể (`fastgeneralchemistry`)
- `CHEMISTRY_CONSTANTS`, `STANDARD_ENTHALPIES`, `BOND_ENERGIES`, `ACID_BASE_CONSTANTS`, `STANDARD_POTENTIALS`
- `getElementData`, `listElements`, `parseChemicalFormula`, `convertUnit`
- `createElement`, `createElectronConfig`, `createMolecule`, `createChemicalEquation`, `createReactionThermodynamics`, `createAqueousSolution`, `createElectrochemicalCell`, `createElectrolyticCell`

## Lõi tính toán (`fastgeneralchemistry`)
- Nguyên tử & Tuần hoàn: `computeElectronConfiguration`, `locateInPeriodicTable`, `comparePeriodicTrends`
- Liên kết hóa học: `classifyChemicalBond`, `analyzeLewisAndVsepr`, `analyzeIntermolecularForces`
- Oxi hóa–khử & Nhiệt động: `computeOxidationStates`, `balanceRedoxEquation`, `computeReactionEnthalpy`
- Động học, Cân bằng & pH: `computeReactionRate`, `computeChemicalEquilibrium`, `predictLeChatelierShift`, `computeAqueousPh`, `computeTitrationCurve`
- Điện hóa học: `predictRedoxSpontaneity`, `computeGalvaniCell`, `computeElectrolysis`

## Dựng hình `SceneIR` (`fastgeneralchemistry/ir`)
- `createSceneBuilder`, `buildScene`, `fitViewport`, `toViewportPoint`, `niceTicks`, `axesLayer`, `legendLayer`, `hitTestScene`, `getSceneLatexLabels`
- `buildBohrAtomScene`, `buildOrbitalBoxScene`, `buildMoleculeGeometryScene`, `buildEnergyProfileScene`, `buildKineticsEquilibriumScene`, `buildTitrationCurveScene`, `buildGalvaniCellScene`, `buildElectrolyticCellScene`

## Driver, Theme & Tuần tự hóa
- `fastgeneralchemistry/svg` (`renderSvg`, `SvgDriver`)
- `fastgeneralchemistry/canvas` (`renderCanvas`, `CanvasDriver`)
- `fastgeneralchemistry/themes` (10 API chuẩn + `isThemeId`, `isWcagAA`, `listThemes`)
- `fastgeneralchemistry/serialization` (`encodeJson`, `decodeJson`, `toTable`, `toCsv`)
