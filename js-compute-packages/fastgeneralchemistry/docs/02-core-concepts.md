# Core Concepts (`fastgeneralchemistry`)

- **Thực thể bất biến:** `ElementEntity`, `ElectronConfigEntity`, `MoleculeEntity`, `ChemicalEquationEntity`, `ReactionThermodynamicsEntity`, `AqueousSolutionEntity`, `ElectrochemicalCellEntity`, `ElectrolyticCellEntity`, `SceneIR` đều được `deepFreeze`.
- **12 mã lỗi chuẩn (`fastgeneralchemistry/errors`):** `FastGeneralChemistryError`, `isFastGeneralChemistryError`, `isFastGeneralChemistryErrorCode`, `FASTGENERALCHEMISTRY_ERROR_CODES`.
- **12 Theme WCAG AA & bộ 10 API chuẩn (`fastgeneralchemistry/themes`):** `THEMES`, `THEME_IDS`, `getTheme`, `defineTheme`, `resolveTheme`, `withTheme`, `relativeLuminance`, `contrastRatio`, `resolveContrastSafeColor`, `toThemeCssVars`.
- **Cấu hình toàn cục & Context:** `VERSION`, `VERSION_DATE`, `requireVersion`, `configureGlobal`, `getGlobalSetup`, `resetGlobalSetup`, `createContext`, `defaultContext`.
