/**
 * Pure closed-form mathematical utilities for generative backdrops (0 React, 0 DOM).
 * Every function is deterministic, seek-safe O(1)/bounded-O(N), and NaN-guarded.
 */
export declare const smoothstep01: (t: number) => number;
export declare function backdropSmoothstep(edge0: number, edge1: number, x: number): number;
/**
 * Deterministic stateless PRNG mapping an arbitrary string seed to [0, 1).
 */
export declare function seededBackdropUnit(seed: string): number;
/**
 * Attenuates opacity/density inside a central focal basin to preserve figure-ground readability.
 */
export declare function computeQuietZoneAttenuation(px: number, py: number, width: number, height: number, strength: number, radiusRatio?: number, center?: [number, number]): number;
/**
 * Smooth edge fade in px around the four borders of a rectangular stage to eliminate boundary pop-in seams.
 */
export declare function computeEdgeFadeOpacity(px: number, py: number, width: number, height: number, fadePx?: number): number;
/**
 * Seamless 2*pi-periodic trigonometric harmonic scalar field mapped on a 4D torus phase.
 * Guaranteed exact equality at theta = 0 and theta = 2*pi.
 */
export declare function evaluateToroidalHarmonicField(nx: number, ny: number, theta: number, seedOffset?: number, frequency?: number): number;
export interface HarmonicRibbonPathInput {
    width: number;
    height: number;
    levelIndex: number;
    totalLevels: number;
    theta: number;
    frequency?: number;
    amplitude?: number;
    stepPx?: number;
}
export interface HarmonicRibbonPathResult {
    pathD: string;
    skirtPathD: string;
    baselineY: number;
}
/**
 * Computes flowing layered silk wave SVG paths with closed-form harmonic interference.
 */
export declare function sampleHarmonicRibbonPath({ width, height, levelIndex, totalLevels, theta, frequency, amplitude, stepPx, }: HarmonicRibbonPathInput): HarmonicRibbonPathResult;
export interface ContourIsolinesInput {
    width: number;
    height: number;
    cols?: number;
    rows?: number;
    levels?: number;
    theta: number;
    frequency?: number;
    amplitude?: number;
    seedOffset?: number;
}
export interface ContourIsolineBand {
    levelIndex: number;
    threshold: number;
    pathD: string;
}
/**
 * Deterministic Marching-Squares topographic isoline generator over periodic harmonic fields.
 */
export declare function sampleContourIsolines({ width, height, cols, rows, levels, theta, frequency, amplitude, seedOffset, }: ContourIsolinesInput): ContourIsolineBand[];
export interface AmbientFlowStreamsInput {
    width: number;
    height: number;
    count?: number;
    steps?: number;
    stepLengthPx?: number;
    theta: number;
    seedPrefix?: string;
}
export interface AmbientFlowStream {
    id: string;
    pathD: string;
    phaseOffset: number;
}
/**
 * Divergence-free RK2 curl-flow streamline generator using closed-form streamfunction.
 */
export declare function traceAmbientFlowStreams({ width, height, count, steps, stepLengthPx, theta, seedPrefix, }: AmbientFlowStreamsInput): AmbientFlowStream[];
export interface ConstellationNode {
    id: string;
    x: number;
    y: number;
    radius: number;
    opacity: number;
}
export interface ConstellationEdge {
    id: string;
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    opacity: number;
}
export interface ConstellationNetworkInput {
    width: number;
    height: number;
    count: number;
    theta: number;
    connectRadiusPx?: number;
    quietStrength?: number;
    marginPx?: number;
    seedPrefix?: string;
}
export declare function buildConstellationNetwork({ width, height, count, theta, connectRadiusPx, quietStrength, marginPx, seedPrefix, }: ConstellationNetworkInput): {
    nodes: ConstellationNode[];
    edges: ConstellationEdge[];
};
export interface HorizonFloorGridInput {
    width: number;
    height: number;
    vanishXRatio?: number;
    horizonYRatio?: number;
    travelPhase?: number;
    radialCount?: number;
    horizontalCount?: number;
}
export interface HorizonFloorGridResult {
    horizonY: number;
    vanishX: number;
    radialLines: Array<{
        x1: number;
        y1: number;
        x2: number;
        y2: number;
    }>;
    horizontalLines: Array<{
        y: number;
        opacity: number;
    }>;
}
export declare function projectHorizonFloorGrid({ width, height, vanishXRatio, horizonYRatio, travelPhase, radialCount, horizontalCount, }: HorizonFloorGridInput): HorizonFloorGridResult;
