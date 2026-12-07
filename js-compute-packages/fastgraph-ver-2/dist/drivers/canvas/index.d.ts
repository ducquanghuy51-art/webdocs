import { type BuildSceneInput } from '../../ir/index.js';
import type { Canvas2DContextLike, CanvasLike, CanvasRenderOptions, CanvasRenderSummary, SceneIR } from '../../types/index.js';
/** Canvas 2D driver accepting either a Canvas element or 2D rendering context. */
export declare class CanvasDriver {
    #private;
    constructor(defaultOptions?: CanvasRenderOptions);
    render(sceneOrTarget: SceneIR | BuildSceneInput, target: CanvasLike | Canvas2DContextLike, options?: CanvasRenderOptions): CanvasRenderSummary;
}
/** Render a SceneIR or entity onto a Canvas element or 2D context. */
export declare function renderCanvas(sceneOrTarget: SceneIR | BuildSceneInput, target: CanvasLike | Canvas2DContextLike, options?: CanvasRenderOptions): CanvasRenderSummary;
