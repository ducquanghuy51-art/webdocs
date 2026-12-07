export interface RemotionBridgeConfig {
    id: string;
    width: number;
    height: number;
    fps: number;
    durationInFrames: number;
}
export interface RemotionTimelineSnapshot {
    frame: number | null;
    config: RemotionBridgeConfig | null;
    isRemotionActive: boolean;
}
export declare function useRemotionVideoConfig(): RemotionBridgeConfig | null;
export declare function useRemotionTimelineSnapshot(): RemotionTimelineSnapshot;
