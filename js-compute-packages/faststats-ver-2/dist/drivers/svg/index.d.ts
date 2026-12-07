import { type BuildSceneInput } from '../../ir/index.js';
import type { SceneIR, SvgRenderOptions } from '../../types/index.js';
/** SSR-safe SVG string driver for faststats. */
export declare class SvgDriver {
    #private;
    constructor(defaultOptions?: SvgRenderOptions);
    renderToString(sceneOrTarget: SceneIR | BuildSceneInput, options?: SvgRenderOptions): string;
}
/** Render a SceneIR or entity directly to an SSR-safe SVG string. */
export declare function renderSvg(sceneOrTarget: SceneIR | BuildSceneInput, options?: SvgRenderOptions): string;
