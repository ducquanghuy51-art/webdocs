# Core Concepts (`fastorganicchemistry`)

- **Thực thể bất biến:** `OrganicFormulaEntity`, `MoleculeEntity`, `IrSpectrumEntity`, `MsSpectrumEntity`, `PolymerEntity`, `SceneIR` đều được `deepFreeze`.
- **12 mã lỗi chuẩn (`fastorganicchemistry/errors`):** `FastOrganicChemistryError`, `isFastOrganicChemistryError`, `isFastOrganicChemistryErrorCode`, `FAST_ORGANIC_CHEMISTRY_ERROR_CODES`.
- **12 Theme WCAG AA & bộ 10 API chuẩn (`fastorganicchemistry/themes`):** `THEMES`, `THEME_IDS`, `getTheme`, `defineTheme`, `resolveTheme`, `withTheme`, `relativeLuminance`, `contrastRatio`, `resolveContrastSafeColor`, `toThemeCssVars`.
- **Cấu hình toàn cục & Context:** `VERSION`, `requireVersion`, `configureGlobal`, `getGlobalSetup`, `createContext`, `defaultContext`.
