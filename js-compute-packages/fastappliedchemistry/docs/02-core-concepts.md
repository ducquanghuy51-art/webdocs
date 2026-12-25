# Core Concepts (`fastappliedchemistry`)

- **Thực thể bất biến:** `CombustibleFuelEntity`, `CrudeOilFeedEntity`, `OrganicSubstrateEntity`, `CoordinationComplexEntity`, `TitrationExperimentEntity`, `SceneIR` đều được `deepFreeze`.
- **12 mã lỗi chuẩn (`fastappliedchemistry/errors`):** `FastAppliedChemistryError`, `isFastAppliedChemistryError`, `isFastAppliedChemistryErrorCode`, `FASTAPPLIEDCHEMISTRY_ERROR_CODES`.
- **12 Theme WCAG AA & bộ 10 API chuẩn (`fastappliedchemistry/themes`):** `THEMES` (`THEME_SPECS`), `THEME_IDS`, `getTheme`, `defineTheme`, `resolveTheme`, `withTheme`, `relativeLuminance`, `contrastRatio`, `resolveContrastSafeColor`, `toThemeCssVars`.
- **Cấu hình toàn cục & Context:** `VERSION`, `VERSION_DATE`, `requireVersion`, `configureGlobal`, `getGlobalSetup`, `createContext`, `defaultContext`.
