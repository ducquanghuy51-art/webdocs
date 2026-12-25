import { type VisualThemeInput } from '@webdocs/domain-visuals/theme';
export interface VideoDomainVisualProps {
    readonly startFrame?: number;
    readonly durationFrames?: number;
    readonly beatDelayFrames?: number;
    readonly progress?: number;
    readonly theme?: VisualThemeInput;
}
export type RemotionDomainVisualProps = VideoDomainVisualProps;
/**
 * Map Remotion VideoTheme names/modes to @webdocs/domain-visuals theme inputs.
 */
export declare function resolveVideoDomainTheme(themeName?: string): VisualThemeInput;
/**
 * Compute deterministic 0..1 animation progress from useSafeFrame().
 */
export declare function useDomainVisualProgress(startFrame?: number, durationFrames?: number): number;
export declare function useResolvedVideoDomainContext(props: VideoDomainVisualProps): {
    progress: number;
    theme: VisualThemeInput;
    medium: 'video';
};
