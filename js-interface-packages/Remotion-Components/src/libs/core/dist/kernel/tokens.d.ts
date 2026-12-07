import type { PerceptualSpringConfig, SpringPresetName } from '../timeline/motionMath';
export interface VideoThemeElevationShadows {
    sm: string;
    md: string;
    lg: string;
    floating: string;
}
export interface VideoThemeEffects {
    spotlightBackdrop: string;
    spotlightRing: string;
    glassBg: string;
    glassBorder: string;
    glassBlurPx: number;
    sheenColor: string;
    highlightMarker: string;
    highlightStroke: string;
    glowStrength: number;
    grainOpacity: number;
    auroraPalette: [string, string, string];
    /** Opaque fallback surface when quality='fast' disables backdrop blur. */
    glassFallbackBg: string;
    /** Top-left 45deg directional specular rim highlight for Liquid Glass surfaces. */
    glassRimTopLeft: string;
    /** Bottom-right shadowed edge rim for Liquid Glass surfaces. */
    glassRimBottomRight: string;
    /** Layered contact + ambient shadow elevations tuned per theme. */
    elevationShadows: VideoThemeElevationShadows;
    /** Default leader stroke and background halo separation colors for LeaderCallout. */
    calloutLineColor: string;
    calloutHaloColor: string;
    /** Edge vignette color for AtmosphericVignette. */
    vignetteColor: string;
    /** Secondary chromatic dispersion tint pair for PrismSplitReveal & optical trails. */
    prismColors: [string, string];
}
export interface VideoThemeLayout {
    radiusSm: number;
    radiusMd: number;
    radiusLg: number;
    strokeThin: number;
    strokeBase: number;
    strokeBold: number;
    panelPadding: number;
}
export interface VideoThemeMotion {
    defaultDamping: number;
    defaultStiffness: number;
    /** Asymmetric exit duration multiplier relative to entrance duration (Material 3 / Apple default: 0.7). */
    exitSpeedMultiplier: number;
    /** Perceptual spring presets tuned to each theme's visual personality. */
    springs: Record<SpringPresetName, PerceptualSpringConfig>;
}
export interface VideoTheme {
    mode: 'dark' | 'light';
    colors: {
        background: string;
        surface: string;
        surfaceElevated: string;
        surfaceOverlay: string;
        surfaceCode: string;
        surfaceCodeHeader: string;
        border: string;
        borderSubtle: string;
        textPrimary: string;
        textSecondary: string;
        textMuted: string;
        textOnAccent: string;
        accent: string;
        accentSoft: string;
        grid: string;
        axis: string;
        success: string;
        warning: string;
        danger: string;
        seriesPalette: string[];
    };
    typography: {
        fontFamily: string;
        monoFamily: string;
        titleSize: number;
        headingSize: number;
        subtitleSize: number;
        bodySize: number;
        labelSize: number;
        captionSize: number;
        codeSize: number;
        lineHeightRatio: number;
        mathScale?: number;
    };
    layout: VideoThemeLayout;
    motion: VideoThemeMotion;
    effects: VideoThemeEffects;
}
export interface PartialVideoTheme {
    mode?: 'dark' | 'light';
    colors?: Partial<VideoTheme['colors']>;
    typography?: Partial<VideoTheme['typography']>;
    layout?: Partial<VideoThemeLayout>;
    motion?: Partial<Omit<VideoThemeMotion, 'springs'>> & {
        springs?: Partial<Record<SpringPresetName, Partial<PerceptualSpringConfig>>>;
    };
    effects?: Partial<Omit<VideoThemeEffects, 'elevationShadows'>> & {
        elevationShadows?: Partial<VideoThemeElevationShadows>;
    };
}
export declare const DARK_THEME: VideoTheme;
export declare const LIGHT_THEME: VideoTheme;
export declare const ACADEMIC_PAPER_THEME: VideoTheme;
export declare const HIGH_CONTRAST_THEME: VideoTheme;
export declare const DEFAULT_THEME: VideoTheme;
export interface MotionTimingProps {
    delayFrames?: number;
    durationFrames?: number;
    /** Delay in seconds (converted via active `fps` when `delayFrames` is omitted). */
    delaySec?: number;
    /** Duration in seconds (converted via active `fps` when `durationFrames` is omitted). */
    durationSec?: number;
}
