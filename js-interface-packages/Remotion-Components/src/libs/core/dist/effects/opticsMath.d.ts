export type CalloutRouting = 'elbow-45' | 'orthogonal' | 'straight';
export type CalloutPlacement = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'left' | 'right' | 'auto';
export interface ElbowCalloutPathInput {
    anchorX: number;
    anchorY: number;
    labelX: number;
    labelY: number;
    routing?: CalloutRouting;
    cornerRadius?: number;
}
export interface ElbowCalloutPathResult {
    pathD: string;
    elbowPoints: Array<{
        x: number;
        y: number;
    }>;
    endX: number;
    endY: number;
    isRightward: boolean;
    textAlign: 'left' | 'right';
}
export declare function computeElbowCalloutPath({ anchorX, anchorY, labelX, labelY, routing, cornerRadius, }: ElbowCalloutPathInput): ElbowCalloutPathResult;
export interface AutoCalloutLabelPointInput {
    anchorX: number;
    anchorY: number;
    placement?: CalloutPlacement;
    distancePx?: number;
    boundsWidth?: number;
    boundsHeight?: number;
}
export declare function resolveAutoCalloutLabelPoint({ anchorX, anchorY, placement, distancePx, boundsWidth, boundsHeight, }: AutoCalloutLabelPointInput): {
    x: number;
    y: number;
    resolvedPlacement: Exclude<CalloutPlacement, 'auto'>;
};
export interface VerticalCalloutItemInput {
    id: string;
    y: number;
    side?: 'left' | 'right';
}
export interface VerticalCalloutRelaxOptions {
    minGapPx?: number;
    minY?: number;
    maxY?: number;
}
/**
 * Deterministic 1D vertical de-overlap pass preserving relative top-to-bottom order
 * for callout labels grouped by side ('left' | 'right').
 */
export declare function relaxVerticalCalloutPositions<T extends VerticalCalloutItemInput>(items: T[], options?: VerticalCalloutRelaxOptions): Array<T & {
    relaxedY: number;
}>;
export interface ParallaxLayerTransformInput {
    z: number;
    perspectivePx?: number;
    cameraOffsetX?: number;
    cameraOffsetY?: number;
    preserveSize?: boolean;
}
export interface ParallaxLayerTransformResult {
    scale: number;
    parallaxGain: number;
    translateX: number;
    translateY: number;
}
export declare function computeParallaxLayerTransform({ z, perspectivePx, cameraOffsetX, cameraOffsetY, preserveSize, }: ParallaxLayerTransformInput): ParallaxLayerTransformResult;
export declare function computeDofBlurPx(z: number, focusZ?: number, dofScale?: number, deadzone?: number, maxBlurPx?: number): number;
export interface FresnelSheenResult {
    sheenX: number;
    sheenY: number;
    specularIntensity: number;
    fresnelRim: number;
}
export declare function computeFresnelSheenParams(rotateXDeg: number, rotateYDeg: number, shininess?: number): FresnelSheenResult;
export interface CameraViewportTransformInput {
    canvasWidth: number;
    canvasHeight: number;
    focusX: number;
    focusY: number;
    zoom: number;
    rotationDeg?: number;
    shakeX?: number;
    shakeY?: number;
}
export declare function computeCameraViewportTransform({ canvasWidth, canvasHeight, focusX, focusY, zoom, rotationDeg, shakeX, shakeY, }: CameraViewportTransformInput): string;
export interface CameraShakeSampleInput {
    elapsedSec: number;
    durationSec: number;
    amplitudePx: number;
    direction?: [number, number];
    frequencyHz?: number;
    dampingLambda?: number;
    phaseX?: number;
    phaseY?: number;
}
export declare function evaluateCameraShake({ elapsedSec, durationSec, amplitudePx, direction, frequencyHz, dampingLambda, phaseX, phaseY, }: CameraShakeSampleInput): {
    x: number;
    y: number;
};
