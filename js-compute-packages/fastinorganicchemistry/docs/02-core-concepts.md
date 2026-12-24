# Core Concepts (`fastinorganicchemistry`)

- **Thực thể bất biến:** `InorganicSubstanceEntity`, `MetalSampleEntity`, `AlloySpecEntity`, `HardWaterSampleEntity`, `CoordinationComplexEntity`, `SceneIR` đều được `deepFreeze`.
- **12 mã lỗi chuẩn (`fastinorganicchemistry/errors`):** `FastInorganicChemistryError`, `isFastInorganicChemistryError`, `isFastInorganicChemistryErrorCode`, `FASTINORGANICCHEMISTRY_ERROR_CODES`.
- **12 Theme WCAG AA & bộ 10 API chuẩn (`fastinorganicchemistry/themes`):** `THEMES`, `THEME_IDS`, `getTheme`, `defineTheme`, `resolveTheme`, `withTheme`, `relativeLuminance`, `contrastRatio`, `resolveContrastSafeColor`, `toThemeCssVars`.
- **Cấu hình toàn cục & Context:** `VERSION`, `VERSION_DATE`, `requireVersion`, `configureGlobal`, `getGlobalSetup`, `createContext`, `defaultContext`.
